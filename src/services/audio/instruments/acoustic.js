// ========================================================
// AUDIO INSTRUMENTS (ACOUSTIC & SYNTH v2): Guzheng, Xiao,
// Bamboo Flute, Koto, Music Box, Furin, Upright Bass,
// Vibraphone, Wire Brush, Cane-Reed Sax, Marimba, Space & Cyber
// ========================================================
function createAcousticInstruments(engine) {
    const kotoCache = new Map();
    const pipaCache = new Map();
    const guqinCache = new Map();
    const nylonCache = new Map();
    const shamisenCache = new Map();

    // ---- Audio v2 Physical-Modeling Acoustic Helpers (Guzheng, Deep Bamboo Xiao, Upright Bass, Vibraphone, Wire Brush, Cane-Reed Saxophone) ----
    const guzhengCache = new Map();
    let reedCurve = null;

    function getReedCurve() {
        if (reedCurve) return reedCurve;
        const n = 2048;
        const curve = new Float32Array(n);
        for (let i = 0; i < n; i++) {
            const x = (i * 2) / n - 1;
            curve[i] = Math.tanh(x * 2.6 + 0.35 * x * x) - 0.12 * x * x;
        }
        reedCurve = curve;
        return curve;
    }

    function getGuzhengBuffer(midi) {
        if (guzhengCache.has(midi)) return guzhengCache.get(midi);
        const sr = engine.ctx.sampleRate;
        const freq = engine.m2f(midi);
        const dur = midi < 55 ? 3.2 : 2.5;
        const len = Math.floor(sr * dur);
        const buf = engine.ctx.createBuffer(1, len, sr);
        const out = buf.getChannelData(0);
        const N = Math.max(12, Math.round(sr / freq));
        const pickDelay = Math.max(1, Math.round(N / 7));
        const raw = new Float32Array(N);
        const ring = new Float32Array(N);
        for (let i = 0; i < N; i++) raw[i] = (Math.random() * 2 - 1) * 0.72 + (2 * (i / N) - 1) * 0.28;
        for (let i = 0; i < N; i++) ring[i] = raw[i] - 0.65 * raw[(i - pickDelay + N) % N];
        let prev = ring[N - 1];
        for (let i = 0; i < N; i++) { const cur = ring[i]; ring[i] = 0.68 * cur + 0.32 * prev; prev = cur; }
        let mean = 0; for (let i = 0; i < N; i++) mean += ring[i]; mean /= N;
        for (let i = 0; i < N; i++) out[i] = ring[i] - mean;
        const decay = midi < 55 ? 0.9982 : (midi > 76 ? 0.9955 : 0.9972);
        const damp = midi < 55 ? 0.26 : 0.34;
        for (let i = N; i < len; i++) out[i] = decay * ((1 - damp) * out[i - N] + damp * out[i - N + 1]);
        let peak = 0.001;
        for (let i = 0; i < Math.min(len, N * 4); i++) { const a = Math.abs(out[i]); if (a > peak) peak = a; }
        const norm = 0.80 / peak;
        for (let i = 0; i < len; i++) out[i] *= norm;
        const att = Math.floor(sr * 0.0018), rel = Math.floor(sr * 0.08);
        for (let i = 0; i < att; i++) out[i] *= (i / att);
        for (let i = 0; i < rel; i++) out[len - 1 - i] *= (i / rel);
        guzhengCache.set(midi, buf);
        return buf;
    }

    function guzhengAt(midi, vol, when, bendSemitones) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource();
        src.buffer = getGuzhengBuffer(midi);
        if (bendSemitones === 'press') {
            src.detune.setValueAtTime(0, t0);
            src.detune.setValueAtTime(0, t0 + 0.12);
            src.detune.linearRampToValueAtTime(65, t0 + 0.28);
            src.detune.linearRampToValueAtTime(15, t0 + 0.55);
            src.detune.linearRampToValueAtTime(0, t0 + 0.80);
        } else if (bendSemitones) {
            src.playbackRate.setValueAtTime(Math.pow(2, bendSemitones / 12), t0);
            src.playbackRate.exponentialRampToValueAtTime(1.0, t0 + 0.14);
        } else {
            src.playbackRate.setValueAtTime(1.006, t0);
            src.playbackRate.exponentialRampToValueAtTime(1.0, t0 + 0.025);
        }
        const lp = engine.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(midi < 55 ? 2500 : 5400, t0);
        lp.frequency.exponentialRampToValueAtTime(midi < 55 ? 780 : 1650, t0 + 0.65);
        const body = engine.ctx.createBiquadFilter();
        body.type = 'peaking';
        body.frequency.setValueAtTime(midi < 55 ? 240 : 880, t0);
        body.Q.setValueAtTime(1.4, t0);
        body.gain.setValueAtTime(3.2, t0);
        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(vol, t0);
        src.connect(lp); lp.connect(body); body.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner();
            pan.pan.setValueAtTime(Math.max(-0.42, Math.min(0.42, (midi - 65) * 0.016)), t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = vol * 0.62; body.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0);
    }

    function guzhengGlissAt(midis, vol, when, stepSec) {
        const step = stepSec === undefined ? 0.030 : stepSec;
        const per = vol / Math.sqrt(midis.length);
        midis.forEach((m, i) => guzhengAt(m, per * (0.75 + 0.35 * (i / Math.max(1, midis.length - 1))), when + i * step));
    }

    function bambooXiaoPhrase(notes, dur, vol, when) {
        if (!engine.ctx || !engine.noiseBuf || !notes.length) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator(), o3 = engine.ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'sine'; o3.type = 'sine';
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain(), g3 = engine.ctx.createGain();
        g1.gain.value = 1.0;
        g2.gain.setValueAtTime(0.10, t0);
        g2.gain.linearRampToValueAtTime(0.24, t0 + Math.min(0.60, dur * 0.40));
        g2.gain.exponentialRampToValueAtTime(0.08, t0 + dur);
        g3.gain.value = 0.045;

        const firstF = engine.m2f(notes[0][0]);
        [o1, o2, o3].forEach((osc, idx) => {
            const m = idx + 1;
            osc.frequency.setValueAtTime(firstF * 0.986 * m, t0);
            osc.frequency.exponentialRampToValueAtTime(firstF * m, t0 + 0.09);
            for (let i = 1; i < notes.length; i++) {
                const nt = t0 + notes[i][1];
                const nf = engine.m2f(notes[i][0]) * m;
                osc.frequency.setValueAtTime(engine.m2f(notes[i - 1][0]) * m, Math.max(t0 + 0.091, nt - 0.04));
                osc.frequency.exponentialRampToValueAtTime(nf, nt + 0.065);
            }
        });

        const lastNote = notes[notes.length - 1];
        const sustainStart = t0 + lastNote[1];
        const sustainF = engine.m2f(lastNote[0]);
        const lfo = engine.ctx.createOscillator(), lfoPitch = engine.ctx.createGain();
        lfo.type = 'sine'; lfo.frequency.setValueAtTime(4.1, t0);
        lfoPitch.gain.setValueAtTime(0.0001, t0);
        lfoPitch.gain.setValueAtTime(0.0001, sustainStart + 0.25);
        lfoPitch.gain.linearRampToValueAtTime(sustainF * 0.0058, sustainStart + 0.95);
        lfoPitch.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        lfo.connect(lfoPitch); lfoPitch.connect(o1.frequency);

        const woodLP = engine.ctx.createBiquadFilter();
        woodLP.type = 'lowpass';
        woodLP.frequency.setValueAtTime(1050, t0);
        woodLP.frequency.linearRampToValueAtTime(1650, t0 + Math.min(0.60, dur * 0.40));
        woodLP.frequency.exponentialRampToValueAtTime(850, t0 + dur);

        const toneGain = engine.ctx.createGain();
        toneGain.gain.setValueAtTime(0.0001, t0);
        toneGain.gain.linearRampToValueAtTime(vol * 0.68, t0 + 0.24);
        toneGain.gain.linearRampToValueAtTime(vol * 0.85, t0 + Math.min(0.75, dur * 0.45));
        toneGain.gain.setValueAtTime(vol * 0.72, t0 + dur * 0.72);
        toneGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1); o2.connect(g2); o3.connect(g3);
        g1.connect(woodLP); g2.connect(woodLP); g3.connect(woodLP);
        woodLP.connect(toneGain);

        const breathSrc = engine.ctx.createBufferSource();
        breathSrc.buffer = engine.noiseBuf; breathSrc.loop = true;

        const tubeRes = engine.ctx.createBiquadFilter();
        tubeRes.type = 'bandpass';
        tubeRes.frequency.setValueAtTime(firstF, t0);
        for (let i = 1; i < notes.length; i++) {
            tubeRes.frequency.exponentialRampToValueAtTime(engine.m2f(notes[i][0]), t0 + notes[i][1] + 0.06);
        }
        tubeRes.Q.setValueAtTime(9.5, t0);
        const tubeGain = engine.ctx.createGain();
        tubeGain.gain.setValueAtTime(0.0001, t0);
        tubeGain.gain.linearRampToValueAtTime(vol * 0.38, t0 + 0.22);
        tubeGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const airBP = engine.ctx.createBiquadFilter();
        airBP.type = 'bandpass'; airBP.frequency.setValueAtTime(1300, t0); airBP.Q.setValueAtTime(1.2, t0);
        const airGain = engine.ctx.createGain();
        airGain.gain.setValueAtTime(0.0001, t0);
        airGain.gain.linearRampToValueAtTime(vol * 0.22, t0 + 0.10);
        airGain.gain.linearRampToValueAtTime(vol * 0.14, t0 + Math.min(0.55, dur * 0.40));
        airGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.06);

        breathSrc.connect(tubeRes); tubeRes.connect(tubeGain);
        breathSrc.connect(airBP); airBP.connect(airGain);

        const mix = engine.ctx.createGain(); mix.gain.value = 1.0;
        toneGain.connect(mix); tubeGain.connect(mix); airGain.connect(mix);
        mix.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.62; mix.connect(rg); rg.connect(engine.reverbSend); }

        o1.start(t0); o2.start(t0); o3.start(t0); lfo.start(t0);
        breathSrc.start(t0, Math.random() * 1.5, dur + 0.12);
        const stopT = t0 + dur + 0.08;
        o1.stop(stopT); o2.stop(stopT); o3.stop(stopT); lfo.stop(stopT);
    }

    // On-Beat Acoustic Vietnamese Bamboo Flute (Sweet G4-G5 register, woody breath, crisp Quan Ho grace bend)
    function bambooFluteNoteAt(midi, dur, vol, when, graceMidi) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const targetF = engine.m2f(midi);
        const startF = graceMidi ? engine.m2f(graceMidi) : targetF * 0.986;
        const slideDur = graceMidi ? 0.085 : 0.055;
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator(), o3 = engine.ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'sine'; o3.type = 'sine';
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain(), g3 = engine.ctx.createGain();
        g1.gain.value = 1.0;
        g2.gain.setValueAtTime(0.14, t0);
        g2.gain.linearRampToValueAtTime(0.28, t0 + Math.min(0.28, dur * 0.4));
        g2.gain.exponentialRampToValueAtTime(0.08, t0 + dur);
        g3.gain.value = 0.055;

        [o1, o2, o3].forEach((osc, idx) => {
            const m = idx + 1;
            osc.frequency.setValueAtTime(startF * m, t0);
            osc.frequency.exponentialRampToValueAtTime(targetF * m, t0 + slideDur);
        });

        let lfo = null;
        if (dur > 0.45) {
            lfo = engine.ctx.createOscillator();
            const lfoG = engine.ctx.createGain();
            lfo.type = 'sine'; lfo.frequency.setValueAtTime(4.4, t0);
            lfoG.gain.setValueAtTime(0.0001, t0);
            lfoG.gain.setValueAtTime(0.0001, t0 + 0.18);
            lfoG.gain.linearRampToValueAtTime(targetF * 0.0062, t0 + Math.min(0.65, dur * 0.7));
            lfo.connect(lfoG); lfoG.connect(o1.frequency);
        }

        const woodLP = engine.ctx.createBiquadFilter();
        woodLP.type = 'lowpass';
        woodLP.frequency.setValueAtTime(1250, t0);
        woodLP.frequency.linearRampToValueAtTime(1900, t0 + Math.min(0.25, dur * 0.35));
        woodLP.frequency.exponentialRampToValueAtTime(980, t0 + dur);

        const toneGain = engine.ctx.createGain();
        toneGain.gain.setValueAtTime(0.0001, t0);
        toneGain.gain.linearRampToValueAtTime(vol * 0.85, t0 + Math.min(0.09, dur * 0.25));
        toneGain.gain.setValueAtTime(vol * 0.80, t0 + dur * 0.72);
        toneGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1); o2.connect(g2); o3.connect(g3);
        g1.connect(woodLP); g2.connect(woodLP); g3.connect(woodLP);
        woodLP.connect(toneGain);

        const breathSrc = engine.ctx.createBufferSource(); breathSrc.buffer = engine.noiseBuf; breathSrc.loop = true;
        const tubeRes = engine.ctx.createBiquadFilter(); tubeRes.type = 'bandpass'; tubeRes.frequency.setValueAtTime(targetF, t0); tubeRes.Q.setValueAtTime(9.5, t0);
        const tubeGain = engine.ctx.createGain();
        tubeGain.gain.setValueAtTime(0.0001, t0); tubeGain.gain.linearRampToValueAtTime(vol * 0.42, t0 + 0.08); tubeGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const airBP = engine.ctx.createBiquadFilter(); airBP.type = 'bandpass'; airBP.frequency.setValueAtTime(1380, t0); airBP.Q.setValueAtTime(1.2, t0);
        const airGain = engine.ctx.createGain();
        airGain.gain.setValueAtTime(0.0001, t0); airGain.gain.linearRampToValueAtTime(vol * 0.24, t0 + 0.04);
        airGain.gain.exponentialRampToValueAtTime(vol * 0.12, t0 + Math.min(0.22, dur * 0.5));
        airGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.04);

        breathSrc.connect(tubeRes); tubeRes.connect(tubeGain);
        breathSrc.connect(airBP); airBP.connect(airGain);

        const mix = engine.ctx.createGain(); mix.gain.value = 1.0;
        toneGain.connect(mix); tubeGain.connect(mix); airGain.connect(mix);
        mix.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.65; mix.connect(rg); rg.connect(engine.reverbSend); }

        o1.start(t0); o2.start(t0); o3.start(t0); if (lfo) lfo.start(t0);
        breathSrc.start(t0, Math.random() * 1.5, dur + 0.08);
        const stopT = t0 + dur + 0.05;
        o1.stop(stopT); o2.stop(stopT); o3.stop(stopT); if (lfo) lfo.stop(stopT);
    }

    function uprightBassAt(midi, dur, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'triangle';
        o1.frequency.setValueAtTime(f * 1.007, t0); o1.frequency.exponentialRampToValueAtTime(f, t0 + 0.032);
        o2.frequency.setValueAtTime(f * 2.014, t0); o2.frequency.exponentialRampToValueAtTime(f * 2, t0 + 0.032);
        const g2 = engine.ctx.createGain();
        g2.gain.setValueAtTime(0.30, t0); g2.gain.exponentialRampToValueAtTime(0.03, t0 + 0.24);
        const lp = engine.ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.setValueAtTime(480, t0); lp.frequency.exponentialRampToValueAtTime(200, t0 + 0.25);
        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.010); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(engine.bgmGain);
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.04); o2.stop(t0 + dur + 0.04);
    }

    function vibesAt(midi, dur, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o4 = engine.ctx.createOscillator();
        o1.type = 'sine'; o4.type = 'sine';
        o1.frequency.setValueAtTime(f, t0); o4.frequency.setValueAtTime(f * 4, t0);
        const g4 = engine.ctx.createGain();
        g4.gain.setValueAtTime(0.10, t0); g4.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
        const trem = engine.ctx.createGain(); trem.gain.setValueAtTime(0.84, t0);
        const lfo = engine.ctx.createOscillator(), lfoG = engine.ctx.createGain();
        lfo.type = 'sine'; lfo.frequency.setValueAtTime(5.2, t0); lfoG.gain.setValueAtTime(0.16, t0);
        lfo.connect(lfoG); lfoG.connect(trem.gain);
        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(vol, t0 + 0.009); env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(trem); o4.connect(g4); g4.connect(trem); trem.connect(env); env.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.68; env.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o4.start(t0); lfo.start(t0);
        const stopT = t0 + dur + 0.04; o1.stop(stopT); o4.stop(stopT); lfo.stop(stopT);
    }

    function jazzBrushAt(vol, dur, when, isSwish) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = engine.noiseBuf; src.loop = true;
        const bp = engine.ctx.createBiquadFilter(); bp.type = 'bandpass';
        bp.frequency.setValueAtTime(isSwish ? 3500 : 5200, t0);
        bp.frequency.exponentialRampToValueAtTime(isSwish ? 2300 : 4000, t0 + dur);
        bp.Q.setValueAtTime(isSwish ? 0.9 : 1.3, t0);
        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + (isSwish ? dur * 0.25 : 0.008));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(bp); bp.connect(g); g.connect(engine.bgmGain);
        src.start(t0, Math.random() * 1.4, dur + 0.03);
    }

    function saxNoteAt(midi, dur, vol, when, scoopCents) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);
        const oSaw = engine.ctx.createOscillator(), o2f = engine.ctx.createOscillator();
        oSaw.type = 'sawtooth'; o2f.type = 'sine';
        const startRatio = scoopCents ? Math.pow(2, scoopCents / 1200) : 0.985;
        const scoopDur = scoopCents ? 0.075 : 0.035;
        oSaw.frequency.setValueAtTime(f * startRatio, t0);
        oSaw.frequency.exponentialRampToValueAtTime(f, t0 + scoopDur);
        o2f.frequency.setValueAtTime(f * 2 * startRatio, t0);
        o2f.frequency.exponentialRampToValueAtTime(f * 2, t0 + scoopDur);

        let lfo = null;
        if (dur > 0.45) {
            lfo = engine.ctx.createOscillator();
            const lfoG = engine.ctx.createGain();
            lfo.type = 'sine'; lfo.frequency.setValueAtTime(5.3, t0);
            lfoG.gain.setValueAtTime(0.0001, t0);
            lfoG.gain.setValueAtTime(0.0001, t0 + 0.18);
            lfoG.gain.linearRampToValueAtTime(f * 0.010, t0 + Math.min(0.55, dur * 0.65));
            lfo.connect(lfoG); lfoG.connect(oSaw.frequency);
        }

        const driveG = engine.ctx.createGain();
        driveG.gain.setValueAtTime(0.25, t0);
        driveG.gain.linearRampToValueAtTime(0.75, t0 + 0.028);
        driveG.gain.exponentialRampToValueAtTime(0.52, t0 + Math.min(0.18, dur * 0.5));
        driveG.gain.exponentialRampToValueAtTime(0.18, t0 + dur);
        const g2 = engine.ctx.createGain(); g2.gain.value = 0.42;

        const shaper = engine.ctx.createWaveShaper();
        shaper.curve = getReedCurve();
        shaper.oversample = '2x';

        const hp = engine.ctx.createBiquadFilter();
        hp.type = 'highpass'; hp.frequency.setValueAtTime(Math.max(240, f * 0.85), t0); hp.Q.value = 0.8;
        const f1 = engine.ctx.createBiquadFilter();
        f1.type = 'peaking'; f1.frequency.setValueAtTime(1250, t0); f1.Q.value = 1.9; f1.gain.value = 7.5;
        const f2 = engine.ctx.createBiquadFilter();
        f2.type = 'peaking'; f2.frequency.setValueAtTime(2650, t0); f2.Q.value = 2.2; f2.gain.value = 4.5;
        const lp = engine.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3600, t0);
        lp.frequency.exponentialRampToValueAtTime(2250, t0 + 0.14);
        lp.frequency.exponentialRampToValueAtTime(1350, t0 + dur);
        lp.Q.value = 0.9;

        const airSrc = engine.ctx.createBufferSource(); airSrc.buffer = engine.noiseBuf; airSrc.loop = true;
        const airBP = engine.ctx.createBiquadFilter(); airBP.type = 'bandpass'; airBP.frequency.value = 2200; airBP.Q.value = 1.8;
        const airG = engine.ctx.createGain();
        airG.gain.setValueAtTime(0.0001, t0);
        airG.gain.linearRampToValueAtTime(vol * 0.16, t0 + 0.018);
        airG.gain.exponentialRampToValueAtTime(vol * 0.055, t0 + 0.10);
        airG.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(vol, t0 + 0.022);
        env.gain.setValueAtTime(vol * 0.88, t0 + dur * 0.72);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        oSaw.connect(driveG); o2f.connect(g2); g2.connect(driveG);
        driveG.connect(shaper); shaper.connect(hp);
        hp.connect(f1); f1.connect(f2); f2.connect(lp); lp.connect(env);
        airSrc.connect(airBP); airBP.connect(airG);

        const mix = engine.ctx.createGain(); mix.gain.value = 1.0;
        env.connect(mix); airG.connect(mix);
        mix.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.72; mix.connect(rg); rg.connect(engine.reverbSend); }

        oSaw.start(t0); o2f.start(t0); if (lfo) lfo.start(t0);
        airSrc.start(t0, Math.random() * 1.5, dur + 0.05);
        const stopT = t0 + dur + 0.04;
        oSaw.stop(stopT); o2f.stop(stopT); if (lfo) lfo.stop(stopT);
    }

    // Cosmic Sci-Fi Analog Space Pad & Stereo Glass Starlight Pluck
    function spacePadAt(midis, dur, vol, when, brightHz) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const per = vol / Math.sqrt(midis.length);
        const lp = engine.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(420, t0);
        lp.frequency.linearRampToValueAtTime(brightHz || 1150, t0 + dur * 0.45);
        lp.frequency.exponentialRampToValueAtTime(380, t0 + dur);
        lp.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.85; lp.connect(rg); rg.connect(engine.reverbSend); }

        midis.forEach((m, idx) => {
            const f = engine.m2f(m);
            const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
            o1.type = 'triangle'; o2.type = 'sine';
            o1.frequency.setValueAtTime(f * (1 + (idx % 2 === 0 ? 0.0022 : -0.0022)), t0);
            o2.frequency.setValueAtTime(f * 2, t0);
            const g = engine.ctx.createGain(), g2 = engine.ctx.createGain();
            g2.gain.value = 0.22;
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(per, t0 + Math.min(0.85, dur * 0.42));
            g.gain.setValueAtTime(per * 0.86, t0 + dur * 0.70);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
            o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp);
            o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.06); o2.stop(t0 + dur + 0.06);
        });
    }

    function spacePluckAt(midi, dur, vol, when, cutoffHz) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'triangle';
        o1.frequency.setValueAtTime(f, t0); o2.frequency.setValueAtTime(f * 2, t0);
        const g2 = engine.ctx.createGain();
        g2.gain.setValueAtTime(0.24, t0); g2.gain.exponentialRampToValueAtTime(0.01, t0 + 0.18);
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(cutoffHz || 2400, t0);
        lp.frequency.exponentialRampToValueAtTime(750, t0 + dur);
        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner();
            pan.pan.setValueAtTime(Math.max(-0.55, Math.min(0.55, Math.sin(midi * 0.7) * 0.5)), t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.82; g.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.04); o2.stop(t0 + dur + 0.04);
    }

    // Japanese Koto (Karplus-Strong silk string + ivory tsume pluck + optional oshide bend)
    function getKotoBuffer(midi) {
        if (kotoCache.has(midi)) return kotoCache.get(midi);
        const sr = engine.ctx.sampleRate, freq = engine.m2f(midi), len = Math.floor(sr * 2.1);
        const buf = engine.ctx.createBuffer(1, len, sr), out = buf.getChannelData(0);
        const N = Math.max(10, Math.round(sr / freq)), ring = new Float32Array(N);
        const pluckPos = Math.max(2, Math.floor(N / 6));
        for (let i = 0; i < N; i++) {
            const tri = i < pluckPos ? (i / pluckPos) : ((N - i) / (N - pluckPos));
            ring[i] = (Math.random() * 2 - 1) * 0.48 + (tri * 2 - 1) * 0.52;
        }
        for (let p = 0; p < 2; p++) {
            let prev = ring[N - 1];
            for (let i = 0; i < N; i++) { const cur = ring[i]; ring[i] = 0.62 * cur + 0.38 * prev; prev = cur; }
        }
        let mean = 0; for (let i = 0; i < N; i++) mean += ring[i]; mean /= N;
        for (let i = 0; i < N; i++) out[i] = ring[i] - mean;
        const damp = midi > 76 ? 0.9942 : 0.9960;
        for (let i = N; i < len; i++) out[i] = damp * (0.56 * out[i - N] + 0.44 * out[i - N + 1]);
        let peak = 0.001;
        for (let i = 0; i < Math.min(len, N * 4); i++) { const a = Math.abs(out[i]); if (a > peak) peak = a; }
        const norm = 0.80 / peak; for (let i = 0; i < len; i++) out[i] *= norm;
        const att = Math.floor(sr * 0.0022), rel = Math.floor(sr * 0.05);
        for (let i = 0; i < att; i++) out[i] *= (i / att);
        for (let i = 0; i < rel; i++) out[len - 1 - i] *= (i / rel);
        kotoCache.set(midi, buf);
        return buf;
    }

    function kotoAt(midi, vol, when, bendCents, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = getKotoBuffer(midi);
        if (bendCents) {
            src.detune.setValueAtTime(0, t0);
            src.detune.setValueAtTime(0, t0 + 0.07);
            src.detune.linearRampToValueAtTime(bendCents, t0 + 0.19);
            src.detune.linearRampToValueAtTime(bendCents * 0.4, t0 + 0.42);
        }
        const body = engine.ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 1350; body.Q.value = 1.4; body.gain.value = 3.2;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3800, t0);
        lp.frequency.exponentialRampToValueAtTime(1450, t0 + 0.65);

        const g = engine.ctx.createGain(); g.gain.setValueAtTime(vol, t0);
        src.connect(body); body.connect(lp); lp.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner();
            pan.pan.setValueAtTime(panVal !== undefined ? panVal : Math.max(-0.4, Math.min(0.4, (midi - 68) * 0.022)), t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.62; g.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0);
    }

    // Wooden Music Box (Crystalline tine + fast metallic ping + optional antique detune)
    function musicBoxAt(midi, dur, vol, when, panVal, detuneCents) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain();
        o1.type = 'sine'; o1.frequency.setValueAtTime(f, t0);
        o2.type = 'sine'; o2.frequency.setValueAtTime(f * 2.756, t0);
        if (detuneCents) { o1.detune.value = detuneCents; o2.detune.value = detuneCents * 1.4; }

        g1.gain.setValueAtTime(0.0001, t0);
        g1.gain.linearRampToValueAtTime(vol, t0 + 0.004);
        g1.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        g2.gain.setValueAtTime(0.0001, t0);
        g2.gain.linearRampToValueAtTime(vol * 0.22, t0 + 0.003);
        g2.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.min(0.14, dur * 0.25));

        const mix = engine.ctx.createGain();
        o1.connect(g1); o2.connect(g2); g1.connect(mix); g2.connect(mix);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0, t0);
            mix.connect(pan); pan.connect(engine.bgmGain);
        } else { mix.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.72; mix.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.03); o2.stop(t0 + dur + 0.03);
    }

    // Furin / Suzu Japanese Glass Wind-Chime
    function suzuBellAt(vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        [2349, 3136, 3520].forEach((hz, idx) => {
            const o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(hz, t0 + idx * 0.045);
            g.gain.setValueAtTime(0.0001, t0 + idx * 0.045);
            g.gain.linearRampToValueAtTime(vol * (1 - idx * 0.22), t0 + idx * 0.045 + 0.006);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + idx * 0.045 + 0.9);
            o.connect(g); g.connect(engine.bgmGain);
            if (engine.reverbSend) g.connect(engine.reverbSend);
            o.start(t0 + idx * 0.045); o.stop(t0 + idx * 0.045 + 0.95);
        });
    }

    // Clean Futuristic Cyber-Pluck (Filtered sawtooth/triangle with silky stereo drift)
    function cyberPluckAt(midi, dur, vol, when, cutoffHz, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        o1.type = 'sawtooth'; o2.type = 'triangle';
        o1.frequency.setValueAtTime(f, t0); o2.frequency.setValueAtTime(f * 1.003, t0);
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain();
        g1.gain.value = 0.42; g2.gain.value = 0.65;

        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(cutoffHz || 2200, t0);
        lp.frequency.exponentialRampToValueAtTime(480, t0 + dur);
        lp.Q.value = 1.6;

        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(vol, t0 + 0.007);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1); o2.connect(g2); g1.connect(lp); g2.connect(lp); lp.connect(env);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0, t0);
            env.connect(pan); pan.connect(engine.bgmGain);
        } else { env.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.52; env.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.03); o2.stop(t0 + dur + 0.03);
    }

    // Playful AI Robotic "Boop-Beep" Formant Chirp
    function aiChirpAt(midiFrom, midiTo, dur, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const o = engine.ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.setValueAtTime(engine.m2f(midiFrom), t0);
        o.frequency.exponentialRampToValueAtTime(engine.m2f(midiTo), t0 + dur * 0.45);
        const bp = engine.ctx.createBiquadFilter(); bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1600, t0); bp.Q.value = 1.4;
        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(bp); bp.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0, t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.60; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); o.stop(t0 + dur + 0.03);
    }

    // Japanese Onsen Shishi-Odoshi (Hollow Bamboo Fountain Clack)
    function shishiOdoshiAt(vol, when) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        [392, 625].forEach((hz, idx) => {
            const o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(hz * 1.06, t0);
            o.frequency.exponentialRampToValueAtTime(hz, t0 + 0.025);
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(vol * (idx === 0 ? 1.0 : 0.45), t0 + 0.003);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + (idx === 0 ? 0.16 : 0.09));
            o.connect(g); g.connect(engine.bgmGain);
            if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.75; g.connect(rg); rg.connect(engine.reverbSend); }
            o.start(t0); o.stop(t0 + 0.20);
        });
        const src = engine.ctx.createBufferSource(); src.buffer = engine.noiseBuf; src.loop = true;
        const bp = engine.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 4.2;
        const ng = engine.ctx.createGain();
        ng.gain.setValueAtTime(0.0001, t0); ng.gain.linearRampToValueAtTime(vol * 0.52, t0 + 0.002);
        ng.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.028);
        src.connect(bp); bp.connect(ng); ng.connect(engine.bgmGain);
        src.start(t0, Math.random() * 1.2, 0.04);
    }

    // Onsen Spring Water Droplet ("Plip!")
    function waterDropAt(midi, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f * 0.68, t0);
        o.frequency.exponentialRampToValueAtTime(f * 1.28, t0 + 0.065);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0, t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.85; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); o.stop(t0 + 0.22);
    }

    // Crystal-Clear High Shinobue / Dizi Bamboo Flute (Crisp articulation + 5.6 Hz singing vibrato)
    function shinobueNoteAt(midi, dur, vol, when, graceMidi) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);

        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'sine';
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain();
        g1.gain.value = 1.0;
        g2.gain.setValueAtTime(0.08, t0);
        g2.gain.linearRampToValueAtTime(0.18, t0 + Math.min(0.12, dur * 0.25));
        g2.gain.exponentialRampToValueAtTime(0.05, t0 + dur);

        if (graceMidi) {
            const gf = engine.m2f(graceMidi);
            [o1, o2].forEach((osc, idx) => {
                const m = idx + 1;
                osc.frequency.setValueAtTime(gf * m, t0);
                osc.frequency.exponentialRampToValueAtTime(f * m, t0 + 0.042);
            });
        } else {
            o1.frequency.setValueAtTime(f, t0);
            o2.frequency.setValueAtTime(f * 2, t0);
        }

        let lfo = null;
        if (dur > 0.42) {
            lfo = engine.ctx.createOscillator();
            const lfoG = engine.ctx.createGain();
            lfo.type = 'sine'; lfo.frequency.setValueAtTime(5.6, t0);
            lfoG.gain.setValueAtTime(0.0001, t0);
            lfoG.gain.setValueAtTime(0.0001, t0 + 0.16);
            lfoG.gain.linearRampToValueAtTime(f * 0.0095, t0 + Math.min(0.45, dur * 0.48));
            lfoG.gain.setValueAtTime(f * 0.0095, Math.max(t0 + 0.46, t0 + dur - 0.25));
            lfoG.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
            lfo.connect(lfoG); lfoG.connect(o1.frequency);
        }

        const env = engine.ctx.createGain();
        const att = Math.min(0.055, dur * 0.22);
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(vol, t0 + att);
        if (dur > 0.50) env.gain.setValueAtTime(vol * 0.92, t0 + dur * 0.65);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const airSrc = engine.ctx.createBufferSource(); airSrc.buffer = engine.noiseBuf; airSrc.loop = true;
        const airBP = engine.ctx.createBiquadFilter();
        airBP.type = 'bandpass';
        airBP.frequency.setValueAtTime(Math.min(3400, f * 1.8), t0);
        airBP.Q.setValueAtTime(2.6, t0);
        const airG = engine.ctx.createGain();
        airG.gain.setValueAtTime(0.0001, t0);
        airG.gain.linearRampToValueAtTime(vol * 0.16, t0 + 0.025);
        airG.gain.exponentialRampToValueAtTime(vol * 0.04, t0 + Math.min(0.14, dur * 0.45));
        airG.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const mix = engine.ctx.createGain();
        o1.connect(g1); o2.connect(g2); g1.connect(env); g2.connect(env);
        env.connect(mix);
        airSrc.connect(airBP); airBP.connect(airG); airG.connect(mix);

        mix.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.95; mix.connect(rg); rg.connect(engine.reverbSend); }

        o1.start(t0); o2.start(t0); if (lfo) lfo.start(t0);
        airSrc.start(t0, Math.random() * 1.4, dur + 0.06);
        const stopT = t0 + dur + 0.04;
        o1.stop(stopT); o2.stop(stopT); if (lfo) lfo.stop(stopT);
    }

    // Cheeky Orchestral Pizzicato Strings (Woody plucked violin/cello)
    function pizzAt(midi, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        o1.type = 'triangle'; o2.type = 'sawtooth';
        o1.frequency.setValueAtTime(f * 1.009, t0); o1.frequency.exponentialRampToValueAtTime(f, t0 + 0.022);
        o2.frequency.setValueAtTime(f * 1.009, t0); o2.frequency.exponentialRampToValueAtTime(f, t0 + 0.022);
        const g2 = engine.ctx.createGain(); g2.gain.value = 0.30;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(Math.min(2600, f * 5.2), t0);
        lp.frequency.exponentialRampToValueAtTime(Math.max(380, f * 1.5), t0 + 0.22);
        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(vol, t0 + 0.006);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(env);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0, t0);
            env.connect(pan); pan.connect(engine.bgmGain);
        } else { env.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.50; env.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o2.start(t0); o1.stop(t0 + 0.32); o2.stop(t0 + 0.32);
    }

    // Silky Ghostly Theremin Whisper
    function thereminWhisperAt(mFrom, mTo, dur, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const o = engine.ctx.createOscillator(), lfo = engine.ctx.createOscillator(), lfoG = engine.ctx.createGain(), g = engine.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(engine.m2f(mFrom), t0);
        o.frequency.exponentialRampToValueAtTime(engine.m2f(mTo), t0 + dur * 0.55);
        lfo.type = 'sine'; lfo.frequency.value = 5.6;
        lfoG.gain.value = engine.m2f(mTo) * 0.011;
        lfo.connect(lfoG); lfoG.connect(o.frequency);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + dur * 0.28);
        g.gain.setValueAtTime(vol * 0.82, t0 + dur * 0.68); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.85; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); lfo.start(t0); o.stop(t0 + dur + 0.04); lfo.stop(t0 + dur + 0.04);
    }

    // Chinese Pipa Lute (Crisp woody percussive pluck + Lunzhi tremolo roll)
    function getPipaBuffer(midi) {
        if (pipaCache.has(midi)) return pipaCache.get(midi);
        const sr = engine.ctx.sampleRate, freq = engine.m2f(midi), len = Math.floor(sr * 1.15);
        const buf = engine.ctx.createBuffer(1, len, sr), out = buf.getChannelData(0);
        const N = Math.max(10, Math.round(sr / freq)), ring = new Float32Array(N);
        const pluckPos = Math.max(2, Math.floor(N / 8));
        for (let i = 0; i < N; i++) {
            const tri = i < pluckPos ? (i / pluckPos) : ((N - i) / (N - pluckPos));
            ring[i] = (Math.random() * 2 - 1) * 0.55 + (tri * 2 - 1) * 0.45;
        }
        let prev = ring[N - 1];
        for (let i = 0; i < N; i++) { const cur = ring[i]; ring[i] = 0.68 * cur + 0.32 * prev; prev = cur; }
        let mean = 0; for (let i = 0; i < N; i++) mean += ring[i]; mean /= N;
        for (let i = 0; i < N; i++) out[i] = ring[i] - mean;
        const damp = midi > 76 ? 0.9905 : 0.9928;
        for (let i = N; i < len; i++) out[i] = damp * (0.58 * out[i - N] + 0.42 * out[i - N + 1]);
        let peak = 0.001;
        for (let i = 0; i < Math.min(len, N * 4); i++) { const a = Math.abs(out[i]); if (a > peak) peak = a; }
        const norm = 0.80 / peak; for (let i = 0; i < len; i++) out[i] *= norm;
        const att = Math.floor(sr * 0.0018), rel = Math.floor(sr * 0.04);
        for (let i = 0; i < att; i++) out[i] *= (i / att);
        for (let i = 0; i < rel; i++) out[len - 1 - i] *= (i / rel);
        pipaCache.set(midi, buf);
        return buf;
    }

    function pipaAt(midi, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = getPipaBuffer(midi);
        const body = engine.ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 1650; body.Q.value = 1.6; body.gain.value = 3.8;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(4200, t0); lp.frequency.exponentialRampToValueAtTime(1600, t0 + 0.35);
        const g = engine.ctx.createGain(); g.gain.setValueAtTime(vol, t0);
        src.connect(body); body.connect(lp); lp.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0.12, t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.55; g.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0);
    }

    function pipaRollAt(midi, vol, when, panVal) {
        [0, 0.055, 0.110, 0.165].forEach((dt, i) => {
            pipaAt(midi, vol * (0.72 + i * 0.09), when + dt, panVal);
        });
    }

    // Chinese Wooden Muyu Temple Block
    function muyuAt(vol, when, high) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = high ? 920 : 640;
        const o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f * 1.18, t0); o.frequency.exponentialRampToValueAtTime(f, t0 + 0.016);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.075);
        o.connect(g); g.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.45; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); o.stop(t0 + 0.09);
    }

    // Ceramic Tea-Cup Clink
    function teaClinkAt(vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        [2780, 4120].forEach((hz, idx) => {
            const o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(hz, t0);
            g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol * (idx === 0 ? 1.0 : 0.42), t0 + 0.003);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + (idx === 0 ? 0.24 : 0.12));
            o.connect(g); g.connect(engine.bgmGain);
            if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.68; g.connect(rg); rg.connect(engine.reverbSend); }
            o.start(t0); o.stop(t0 + 0.28);
        });
    }

    // Ethereal Distant Sky-Whale Song
    function whaleSongAt(mStart, mMid, mEnd, dur, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'sine';
        const g2 = engine.ctx.createGain(); g2.gain.value = 0.14;
        [o1, o2].forEach((osc, idx) => {
            const m = idx + 1;
            osc.frequency.setValueAtTime(engine.m2f(mStart) * m, t0);
            osc.frequency.exponentialRampToValueAtTime(engine.m2f(mMid) * m, t0 + dur * 0.45);
            osc.frequency.exponentialRampToValueAtTime(engine.m2f(mEnd) * m, t0 + dur);
        });
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 680;
        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(vol, t0 + dur * 0.35);
        env.gain.linearRampToValueAtTime(vol * 0.72, t0 + dur * 0.70); env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(env);
        const dry = engine.ctx.createGain(); dry.gain.value = 0.25;
        env.connect(dry); dry.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 1.15; env.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.06); o2.stop(t0 + dur + 0.06);
    }

    // Ancient 7-String Guqin (Cổ Cầm — Deep, woody, mellow scholar silk-string with slow slide)
    function getGuqinBuffer(midi) {
        if (guqinCache.has(midi)) return guqinCache.get(midi);
        const sr = engine.ctx.sampleRate, freq = engine.m2f(midi), len = Math.floor(sr * 3.0);
        const buf = engine.ctx.createBuffer(1, len, sr), out = buf.getChannelData(0);
        const N = Math.max(10, Math.round(sr / freq)), ring = new Float32Array(N);
        const pluckPos = Math.max(2, Math.floor(N / 3));
        for (let i = 0; i < N; i++) {
            const tri = i < pluckPos ? (i / pluckPos) : ((N - i) / (N - pluckPos));
            ring[i] = (Math.random() * 2 - 1) * 0.28 + (tri * 2 - 1) * 0.72;
        }
        for (let p = 0; p < 6; p++) {
            let prev = ring[N - 1];
            for (let i = 0; i < N; i++) { const cur = ring[i]; ring[i] = 0.52 * cur + 0.48 * prev; prev = cur; }
        }
        let mean = 0; for (let i = 0; i < N; i++) mean += ring[i]; mean /= N;
        for (let i = 0; i < N; i++) out[i] = ring[i] - mean;
        for (let i = N; i < len; i++) out[i] = 0.9975 * (0.52 * out[i - N] + 0.48 * out[i - N + 1]);
        let peak = 0.001; for (let i = 0; i < Math.min(len, N * 4); i++) peak = Math.max(peak, Math.abs(out[i]));
        for (let i = 0; i < len; i++) out[i] *= (0.78 / peak);
        const att = Math.floor(sr * 0.009), rel = Math.floor(sr * 0.08);
        for (let i = 0; i < att; i++) out[i] *= 0.5 * (1 - Math.cos((Math.PI * i) / att));
        for (let i = 0; i < rel; i++) out[len - 1 - i] *= (i / rel);
        guqinCache.set(midi, buf);
        return buf;
    }

    function guqinAt(midi, vol, when, slideSemi, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = getGuqinBuffer(midi);
        if (slideSemi) { src.detune.setValueAtTime(slideSemi * 100, t0); src.detune.linearRampToValueAtTime(0, t0 + 0.26); }
        const body = engine.ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 420; body.Q.value = 1.1; body.gain.value = 3.8;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1650, t0); lp.frequency.exponentialRampToValueAtTime(720, t0 + 1.2);
        const g = engine.ctx.createGain(); g.gain.setValueAtTime(vol, t0);
        src.connect(body); body.connect(lp); lp.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || -0.15, t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.78; g.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0);
    }

    // Ultra-Soft Deep Ancient Temple Drum (Tanggu)
    function softTangguAt(vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const o = engine.ctx.createOscillator(), g = engine.ctx.createGain(), lp = engine.ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.setValueAtTime(92, t0); o.frequency.exponentialRampToValueAtTime(46, t0 + 0.22);
        lp.type = 'lowpass'; lp.frequency.value = 155;
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.018); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.78);
        o.connect(lp); lp.connect(g); g.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.62; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); o.stop(t0 + 0.82);
    }

    // Abyssal Predator Sub-Brass Pressure Swell (Subnautica / Hans Zimmer deep-sea dread)
    function abyssalSwellAt(midi, dur, vol, when, brightHz) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator(), oSub = engine.ctx.createOscillator();
        o1.type = 'sawtooth'; o2.type = 'sawtooth'; oSub.type = 'sine';
        o1.frequency.setValueAtTime(f * 0.996, t0);
        o2.frequency.setValueAtTime(f * 1.004, t0);
        oSub.frequency.setValueAtTime(f * 0.5, t0);
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain(), gSub = engine.ctx.createGain();
        g1.gain.value = 0.42; g2.gain.value = 0.42; gSub.gain.value = 0.65;

        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(140, t0);
        lp.frequency.exponentialRampToValueAtTime(brightHz || 460, t0 + dur * 0.48);
        lp.frequency.exponentialRampToValueAtTime(125, t0 + dur);
        lp.Q.value = 1.8;

        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(vol, t0 + dur * 0.40);
        env.gain.setValueAtTime(vol * 0.88, t0 + dur * 0.68);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1); o2.connect(g2); oSub.connect(gSub);
        g1.connect(lp); g2.connect(lp); gSub.connect(lp);
        lp.connect(env); env.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.85; env.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o2.start(t0); oSub.start(t0);
        const stopT = t0 + dur + 0.06; o1.stop(stopT); o2.stop(stopT); oSub.stop(stopT);
    }

    // Jaws-Inspired Creeping Low Contrabass Shark Pulse
    function sharkBassAt(midi, dur, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        o1.type = 'triangle'; o2.type = 'sawtooth';
        o1.frequency.setValueAtTime(f, t0); o2.frequency.setValueAtTime(f * 1.003, t0);
        const g2 = engine.ctx.createGain(); g2.gain.value = 0.35;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(340, t0); lp.frequency.exponentialRampToValueAtTime(145, t0 + dur);
        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(vol, t0 + 0.045);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(env); env.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.55; env.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.04); o2.stop(t0 + dur + 0.04);
    }

    // Lone Submarine Sonar Ping
    function sonarPingAt(midi, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.4);
        o.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0, t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 1.25; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); o.stop(t0 + 2.5);
    }

    // Underwater Rising Air-Bubble Cluster
    function bubbleClusterAt(vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        [[72, 0, -0.35], [75, 0.10, 0.08], [79, 0.21, 0.36]].forEach(([m, dt, p]) => {
            const f = engine.m2f(m), o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(f * 0.62, t0 + dt);
            o.frequency.exponentialRampToValueAtTime(f * 1.30, t0 + dt + 0.065);
            g.gain.setValueAtTime(0.0001, t0 + dt); g.gain.linearRampToValueAtTime(vol, t0 + dt + 0.008);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.14);
            o.connect(g);
            if (engine.ctx.createStereoPanner) {
                const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(p, t0 + dt);
                g.connect(pan); pan.connect(engine.bgmGain);
            } else { g.connect(engine.bgmGain); }
            if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.85; g.connect(rg); rg.connect(engine.reverbSend); }
            o.start(t0 + dt); o.stop(t0 + dt + 0.17);
        });
    }

    // Sweet Velvety Parisian Musette Accordion (3 pure warm triangle/sine reeds, zero sawtooth buzz)
    function accordionAt(midi, dur, vol, when, graceMidi) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const targetF = engine.m2f(midi);
        const startF = graceMidi ? engine.m2f(graceMidi) : targetF * 0.996;
        const slideDur = graceMidi ? 0.060 : 0.025;

        const oC = engine.ctx.createOscillator(), oL = engine.ctx.createOscillator(), oR = engine.ctx.createOscillator(), oH = engine.ctx.createOscillator();
        oC.type = 'triangle'; oL.type = 'sine'; oR.type = 'triangle'; oH.type = 'sine';
        const gC = engine.ctx.createGain(), gL = engine.ctx.createGain(), gR = engine.ctx.createGain(), gH = engine.ctx.createGain();
        gC.gain.value = 0.58; gL.gain.value = 0.36; gR.gain.value = 0.24; gH.gain.value = 0.10;

        oC.frequency.setValueAtTime(startF, t0); oC.frequency.exponentialRampToValueAtTime(targetF, t0 + slideDur);
        oL.frequency.setValueAtTime(startF, t0); oL.frequency.exponentialRampToValueAtTime(targetF, t0 + slideDur);
        oR.frequency.setValueAtTime(startF, t0); oR.frequency.exponentialRampToValueAtTime(targetF, t0 + slideDur);
        oH.frequency.setValueAtTime(startF * 2, t0); oH.frequency.exponentialRampToValueAtTime(targetF * 2, t0 + slideDur);
        oL.detune.value = -7.5; oR.detune.value = 8.0;

        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1350, t0);
        lp.frequency.linearRampToValueAtTime(1600, t0 + Math.min(0.24, dur * 0.35));
        lp.frequency.exponentialRampToValueAtTime(980, t0 + dur);

        const env = engine.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(vol * 0.85, t0 + Math.min(0.085, dur * 0.24));
        env.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.28, dur * 0.48));
        env.gain.setValueAtTime(vol * 0.88, t0 + dur * 0.74);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        oC.connect(gC); oL.connect(gL); oR.connect(gR); oH.connect(gH);
        gC.connect(lp); gL.connect(lp); gR.connect(lp); gH.connect(lp);
        lp.connect(env);

        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(0.10, t0);
            env.connect(pan); pan.connect(engine.bgmGain);
        } else { env.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.68; env.connect(rg); rg.connect(engine.reverbSend); }

        oC.start(t0); oL.start(t0); oR.start(t0); oH.start(t0);
        const stopT = t0 + dur + 0.05;
        oC.stop(stopT); oL.stop(stopT); oR.stop(stopT); oH.stop(stopT);
    }

    // Warm Nylon-String Acoustic Guitar (Karplus-Strong soft flesh pluck)
    function getNylonBuffer(midi) {
        if (nylonCache.has(midi)) return nylonCache.get(midi);
        const sr = engine.ctx.sampleRate, freq = engine.m2f(midi), len = Math.floor(sr * 2.1);
        const buf = engine.ctx.createBuffer(1, len, sr), out = buf.getChannelData(0);
        const N = Math.max(10, Math.round(sr / freq)), ring = new Float32Array(N);
        const pluckPos = Math.max(2, Math.floor(N / 4.2));
        for (let i = 0; i < N; i++) {
            const tri = i < pluckPos ? (i / pluckPos) : ((N - i) / (N - pluckPos));
            ring[i] = (Math.random() * 2 - 1) * 0.26 + (tri * 2 - 1) * 0.74;
        }
        for (let p = 0; p < 4; p++) {
            let prev = ring[N - 1];
            for (let i = 0; i < N; i++) { const cur = ring[i]; ring[i] = 0.56 * cur + 0.44 * prev; prev = cur; }
        }
        let mean = 0; for (let i = 0; i < N; i++) mean += ring[i]; mean /= N;
        for (let i = 0; i < N; i++) out[i] = ring[i] - mean;
        const damp = midi > 68 ? 0.9942 : 0.9964;
        for (let i = N; i < len; i++) out[i] = damp * (0.58 * out[i - N] + 0.42 * out[i - N + 1]);
        let peak = 0.001;
        for (let i = 0; i < Math.min(len, N * 4); i++) { const a = Math.abs(out[i]); if (a > peak) peak = a; }
        const norm = 0.78 / peak; for (let i = 0; i < len; i++) out[i] *= norm;
        const att = Math.floor(sr * 0.005), rel = Math.floor(sr * 0.06);
        for (let i = 0; i < att; i++) out[i] *= (i / att);
        for (let i = 0; i < rel; i++) out[len - 1 - i] *= (i / rel);
        nylonCache.set(midi, buf);
        return buf;
    }

    function nylonGuitarAt(midi, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = getNylonBuffer(midi);
        const bodyLow = engine.ctx.createBiquadFilter(); bodyLow.type = 'peaking'; bodyLow.frequency.value = 230; bodyLow.Q.value = 1.2; bodyLow.gain.value = 3.0;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2100, t0); lp.frequency.exponentialRampToValueAtTime(920, t0 + 0.75);
        const g = engine.ctx.createGain(); g.gain.setValueAtTime(vol, t0);
        src.connect(bodyLow); bodyLow.connect(lp); lp.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal !== undefined ? panVal : -0.22, t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.56; g.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0);
    }

    // Japanese Shamisen (Crisp bachi plectrum snap + dry woody skin resonance)
    function getShamisenBuffer(midi) {
        if (shamisenCache.has(midi)) return shamisenCache.get(midi);
        const sr = engine.ctx.sampleRate, freq = engine.m2f(midi), len = Math.floor(sr * 1.15);
        const buf = engine.ctx.createBuffer(1, len, sr), out = buf.getChannelData(0);
        const N = Math.max(10, Math.round(sr / freq)), ring = new Float32Array(N);
        const pluckPos = Math.max(2, Math.floor(N / 7.5));
        for (let i = 0; i < N; i++) {
            const tri = i < pluckPos ? (i / pluckPos) : ((N - i) / (N - pluckPos));
            ring[i] = (Math.random() * 2 - 1) * 0.62 + (tri * 2 - 1) * 0.38;
        }
        let prev = ring[N - 1];
        for (let i = 0; i < N; i++) { const cur = ring[i]; ring[i] = 0.72 * cur + 0.28 * prev; prev = cur; }
        let mean = 0; for (let i = 0; i < N; i++) mean += ring[i]; mean /= N;
        for (let i = 0; i < N; i++) out[i] = ring[i] - mean;
        const damp = midi > 72 ? 0.9865 : 0.9905;
        for (let i = N; i < len; i++) out[i] = damp * (0.58 * out[i - N] + 0.42 * out[i - N + 1]);
        let peak = 0.001;
        for (let i = 0; i < Math.min(len, N * 4); i++) { const a = Math.abs(out[i]); if (a > peak) peak = a; }
        const norm = 0.82 / peak; for (let i = 0; i < len; i++) out[i] *= norm;
        const att = Math.floor(sr * 0.0015), rel = Math.floor(sr * 0.035);
        for (let i = 0; i < att; i++) out[i] *= (i / att);
        for (let i = 0; i < rel; i++) out[len - 1 - i] *= (i / rel);
        shamisenCache.set(midi, buf);
        return buf;
    }

    function shamisenAt(midi, vol, when, bendCents, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = getShamisenBuffer(midi);
        if (bendCents) {
            src.detune.setValueAtTime(bendCents, t0);
            src.detune.exponentialRampToValueAtTime(1, t0 + 0.09);
        }
        const skin = engine.ctx.createBiquadFilter(); skin.type = 'peaking'; skin.frequency.value = 960; skin.Q.value = 1.6; skin.gain.value = 4.2;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(4200, t0); lp.frequency.exponentialRampToValueAtTime(1550, t0 + 0.32);

        const g = engine.ctx.createGain(); g.gain.setValueAtTime(vol, t0);
        src.connect(skin); skin.connect(lp); lp.connect(g);
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal !== undefined ? panVal : -0.18, t0);
            g.connect(pan); pan.connect(engine.bgmGain);
        } else { g.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.42; g.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0);
    }

    // Japanese Taiko Drum (Deep "Don" + optional warm wooden "Ka" rim tap)
    function taikoAt(vol, when, isRim) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        if (isRim) {
            const o = engine.ctx.createOscillator(), bp = engine.ctx.createBiquadFilter(), g = engine.ctx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(520, t0); o.frequency.exponentialRampToValueAtTime(290, t0 + 0.038);
            bp.type = 'bandpass'; bp.frequency.value = 680; bp.Q.value = 1.6;
            g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol * 0.55, t0 + 0.004);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.065);
            o.connect(bp); bp.connect(g); g.connect(engine.bgmGain);
            if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.35; g.connect(rg); rg.connect(engine.reverbSend); }
            o.start(t0); o.stop(t0 + 0.08);
            return;
        }
        const o = engine.ctx.createOscillator(), lp = engine.ctx.createBiquadFilter(), g = engine.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(118, t0);
        o.frequency.exponentialRampToValueAtTime(62, t0 + 0.09);
        lp.type = 'lowpass'; lp.frequency.value = 210;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.009);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
        o.connect(lp); lp.connect(g); g.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.45; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); o.stop(t0 + 0.46);
    }

    // Warm Golden Christmas Tubular Chime (Lush deep holiday bell glow)
    function christmasChimeAt(midi, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const ratios = [1, 2.0, 2.76], weights = [0.70, 0.22, 0.08], durs = [2.6, 1.5, 0.65];
        const mix = engine.ctx.createGain();
        ratios.forEach((r, i) => {
            const o = engine.ctx.createOscillator(), g = engine.ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(f * r, t0);
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(vol * weights[i], t0 + 0.016);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + durs[i]);
            o.connect(g); g.connect(mix);
            o.start(t0); o.stop(t0 + durs[i] + 0.04);
        });
        if (engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner(); pan.pan.setValueAtTime(panVal || 0, t0);
            mix.connect(pan); pan.connect(engine.bgmGain);
        } else { mix.connect(engine.bgmGain); }
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.92; mix.connect(rg); rg.connect(engine.reverbSend); }
    }

    // Silky Snow-Shimmer Sleigh Bell (Filtered airy noise only, zero sine pings)
    function sleighBellAt(vol, when, isAccent) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const dur = isAccent ? 0.30 : 0.18;
        const src = engine.ctx.createBufferSource(); src.buffer = engine.noiseBuf; src.loop = true;
        const bp = engine.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 7200; bp.Q.value = 1.8;
        const ng = engine.ctx.createGain();
        ng.gain.setValueAtTime(0.0001, t0); ng.gain.linearRampToValueAtTime(vol * 0.42, t0 + 0.025);
        ng.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(bp); bp.connect(ng); ng.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.65; ng.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0, Math.random() * 1.2, dur + 0.04);
    }

    // Vietnamese Lion-Dance Drum & Soft Chập Cheng Cymbal (Natural membrane + filtered brass noise)
    function lionDrumAt(vol, when, type) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        if (type === 'cymbal') {
            if (!engine.noiseBuf) return;
            const src = engine.ctx.createBufferSource(); src.buffer = engine.noiseBuf; src.loop = true;
            const bp = engine.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 4600; bp.Q.value = 1.1;
            const g = engine.ctx.createGain();
            g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol * 0.46, t0 + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
            src.connect(bp); bp.connect(g); g.connect(engine.bgmGain);
            if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.52; g.connect(rg); rg.connect(engine.reverbSend); }
            src.start(t0, Math.random() * 1.2, 0.28);
            return;
        }
        const o = engine.ctx.createOscillator(), lp = engine.ctx.createBiquadFilter(), g = engine.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(138, t0); o.frequency.exponentialRampToValueAtTime(68, t0 + 0.08);
        lp.type = 'lowpass'; lp.frequency.value = 215;
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.010);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
        o.connect(lp); lp.connect(g); g.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.45; g.connect(rg); rg.connect(engine.reverbSend); }
        o.start(t0); o.stop(t0 + 0.38);
    }

    // Soft Festive Brass Gong Shimmer (Warm Tết opening wash)
    function festiveGongAt(vol, when) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = engine.noiseBuf; src.loop = true;
        const bp = engine.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 1.1;
        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol * 0.38, t0 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.4);
        src.connect(bp); bp.connect(g); g.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.72; g.connect(rg); rg.connect(engine.reverbSend); }
        src.start(t0, Math.random() * 1.2, 1.45);
    }

    return {
        guzhengAt, guzhengGlissAt, guqinAt, softTangguAt, pipaAt, pipaRollAt, muyuAt, teaClinkAt,
        bambooXiaoPhrase, bambooFluteNoteAt, shinobueNoteAt,
        uprightBassAt, vibesAt, jazzBrushAt, saxNoteAt,
        spacePadAt, spacePluckAt,
        kotoAt, musicBoxAt, suzuBellAt, shishiOdoshiAt, waterDropAt,
        pizzAt, thereminWhisperAt, whaleSongAt,
        abyssalSwellAt, sharkBassAt, sonarPingAt, bubbleClusterAt,
        accordionAt, nylonGuitarAt, shamisenAt, taikoAt,
        christmasChimeAt, sleighBellAt, lionDrumAt, festiveGongAt,
        cyberPluckAt, aiChirpAt
    };
}
