// ========================================================
// AUDIO INSTRUMENTS (CORE): Felt Piano, Plucked Strings,
// Warm Bass, Pad, Ocarina, Celesta & Low-Level Percussion
// ========================================================
function createCoreInstruments(engine) {
    const stringCache = new Map();
    const pianoCache = new Map();

    // 1. Beloved "Mèo Đen" Studio Felt Grand Piano (Unison detuned strings + 2.6s sustain pedal!)
    function getPianoBuffer(midi) {
        if (pianoCache.has(midi)) return pianoCache.get(midi);

        const sr = engine.ctx.sampleRate;
        const freq = engine.m2f(midi);
        const dur = 2.6;
        const len = Math.floor(sr * dur);
        const buf = engine.ctx.createBuffer(1, len, sr);
        const out = buf.getChannelData(0);

        const baseAmps = [1.0, 0.40, 0.17, 0.07, 0.028];
        const maxH = midi > 76 ? 3 : (midi > 64 ? 4 : 5);

        for (let h = 1; h <= maxH; h++) {
            const amp = baseAmps[h - 1] * (midi > 70 ? Math.pow(0.72, h - 1) : 1.0);
            const inharm = Math.sqrt(1 + 0.00025 * h * h);
            const f1 = freq * h * inharm;
            if (f1 > sr * 0.40) break;

            const w1 = (2 * Math.PI * f1) / sr;
            const c1 = Math.cos(w1), s1 = Math.sin(w1);
            let re1 = 1, im1 = 0;

            const useUnison = h <= 2;
            const w2 = w1 * 1.00055;
            const c2 = Math.cos(w2), s2 = Math.sin(w2);
            let re2 = 1, im2 = 0;

            const decayPerSample = Math.exp(-(0.80 + h * 0.58) / sr);
            let env = amp * (useUnison ? 0.26 : 0.42);

            for (let i = 0; i < len; i++) {
                const nr1 = re1 * c1 - im1 * s1;
                im1 = re1 * s1 + im1 * c1;
                re1 = nr1;

                let sample = im1;
                if (useUnison) {
                    const nr2 = re2 * c2 - im2 * s2;
                    im2 = re2 * s2 + im2 * c2;
                    re2 = nr2;
                    sample += im2;
                }
                out[i] += sample * env;
                env *= decayPerSample;
            }
        }

        let peak = 0.001;
        const scan = Math.min(len, Math.floor(sr * 0.2));
        for (let i = 0; i < scan; i++) {
            const a = Math.abs(out[i]);
            if (a > peak) peak = a;
        }
        const norm = 0.78 / peak;
        for (let i = 0; i < len; i++) out[i] *= norm;

        const attSamples = Math.floor(sr * 0.007);
        const relSamples = Math.floor(sr * 0.06);
        for (let i = 0; i < attSamples; i++) {
            out[i] *= 0.5 * (1 - Math.cos((Math.PI * i) / attSamples));
        }
        for (let i = 0; i < relSamples; i++) {
            out[len - 1 - i] *= (i / relSamples);
        }

        pianoCache.set(midi, buf);
        return buf;
    }

    function pianoAt(midi, vol, when, dest, durGate) {
        if (!engine.ctx) return;
        const buf = getPianoBuffer(midi);
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource();
        src.buffer = buf;

        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(vol, t0);
        if (durGate) {
            g.gain.setValueAtTime(vol, t0 + durGate * 0.72);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + durGate);
        }

        // Gentle natural stereo piano spread (low notes slightly left, high notes slightly right)
        if (engine.ctx.createStereoPanner && dest !== engine.fxGain) {
            const pan = engine.ctx.createStereoPanner();
            pan.pan.setValueAtTime(Math.max(-0.45, Math.min(0.45, (midi - 64) * 0.018)), t0);
            src.connect(g);
            g.connect(pan);
            pan.connect(dest || engine.bgmGain);
        } else {
            src.connect(g);
            g.connect(dest || engine.bgmGain);
        }

        if (engine.reverbSend) {
            const rg = engine.ctx.createGain();
            rg.gain.value = durGate ? 0.42 : 0.78;
            g.connect(rg);
            rg.connect(engine.reverbSend);
        }
        src.start(t0);
        if (durGate) src.stop(t0 + durGate + 0.04);
    }

    function pianoChordAt(midis, vol, when, rollSec) {
        const per = vol / Math.sqrt(midis.length);
        const roll = rollSec === undefined ? 0.032 : rollSec;
        midis.forEach((m, i) => {
            pianoAt(m, per * (i === midis.length - 1 ? 1.10 : 0.90), when + i * roll);
        });
    }

    // 2. Warm Mellow Karplus-Strong Acoustic Plucked String ('guitar' | 'harp' | 'zither' | 'ukulele')
    // Always smoothed & warm-body filtered so ZERO metallic harshness ever occurs!
    function getPluckedBuffer(style, midi) {
        const key = style + ':' + midi;
        if (stringCache.has(key)) return stringCache.get(key);

        const sr = engine.ctx.sampleRate;
        const freq = engine.m2f(midi);
        const dur = style === 'ukulele' ? 1.45 : 2.3;
        const len = Math.floor(sr * dur);
        const buf = engine.ctx.createBuffer(1, len, sr);
        const out = buf.getChannelData(0);

        const N = Math.max(10, Math.round(sr / freq));
        // Always >= 5 smoothing passes so strings sound like warm wood & silk/nylon, never harsh wire!
        const smoothPasses = style === 'harp' ? 8 : (style === 'guitar' ? 7 : (style === 'ukulele' ? 6 : 5));
        const ring = new Float32Array(N);
        for (let i = 0; i < N; i++) {
            const pos = i / N;
            const tri = pos < 0.32 ? (pos / 0.32) : ((1 - pos) / 0.68);
            ring[i] = (Math.random() * 2 - 1) * 0.42 + (tri * 2 - 1) * 0.58;
        }
        for (let p = 0; p < smoothPasses; p++) {
            let prev = ring[N - 1];
            for (let i = 0; i < N; i++) {
                const cur = ring[i];
                ring[i] = 0.5 * (cur + prev);
                prev = cur;
            }
        }
        let mean = 0;
        for (let i = 0; i < N; i++) mean += ring[i];
        mean /= N;
        for (let i = 0; i < N; i++) out[i] = ring[i] - mean;

        const decay = style === 'ukulele' ? 0.9935 : 0.9968;
        const damp = style === 'zither' ? 0.44 : 0.50;
        for (let i = N; i < len; i++) {
            out[i] = decay * ((1 - damp) * out[i - N] + damp * out[i - N + 1]);
        }

        let peak = 0.001;
        for (let i = 0; i < N * 3 && i < len; i++) {
            const a = Math.abs(out[i]);
            if (a > peak) peak = a;
        }
        const norm = 0.76 / peak;
        for (let i = 0; i < len; i++) out[i] *= norm;

        const att = Math.floor(sr * 0.005);
        const rel = Math.floor(sr * 0.05);
        for (let i = 0; i < att; i++) out[i] *= (i / att);
        for (let i = 0; i < rel; i++) out[len - 1 - i] *= (i / rel);

        stringCache.set(key, buf);
        return buf;
    }

    function stringAt(style, midi, vol, when, dest) {
        if (!engine.ctx) return;
        const buf = getPluckedBuffer(style, midi);
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource();
        src.buffer = buf;

        // Warm wooden soundboard lowpass so high plucks are velvety smooth
        const flt = engine.ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(style === 'zither' ? 2100 : 1750, t0);

        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(vol, t0);

        src.connect(flt);
        flt.connect(g);
        g.connect(dest || engine.bgmGain);

        if (engine.reverbSend) {
            const rg = engine.ctx.createGain();
            rg.gain.value = vol * 0.72;
            flt.connect(rg);
            rg.connect(engine.reverbSend);
        }
        src.start(t0);
    }

    function strumAt(style, midis, vol, when, rollSec, upStrum) {
        const ordered = upStrum ? midis.slice().reverse() : midis;
        const per = vol / Math.sqrt(ordered.length);
        const step = rollSec === undefined ? 0.025 : rollSec;
        ordered.forEach((m, i) => stringAt(style, m, per, when + i * step));
    }

    // Tropical Rosewood Marimba (fundamental + soft woody 4th-harmonic mallet pop)
    function marimbaAt(midi, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o4 = engine.ctx.createOscillator();
        o1.type = 'sine'; o4.type = 'sine';
        o1.frequency.setValueAtTime(f, t0);
        o4.frequency.setValueAtTime(f * 3.98, t0);
        const g1 = engine.ctx.createGain(), g4 = engine.ctx.createGain();
        g1.gain.setValueAtTime(0.0001, t0); g1.gain.linearRampToValueAtTime(vol, t0 + 0.004); g1.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
        g4.gain.setValueAtTime(0.0001, t0); g4.gain.linearRampToValueAtTime(vol * 0.22, t0 + 0.003); g4.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
        o1.connect(g1); o4.connect(g4); g1.connect(engine.bgmGain); g4.connect(engine.bgmGain);
        if (engine.reverbSend) { const rg = engine.ctx.createGain(); rg.gain.value = 0.55; g1.connect(rg); rg.connect(engine.reverbSend); }
        o1.start(t0); o4.start(t0); o1.stop(t0 + 0.45); o4.stop(t0 + 0.06);
    }

    // 3. Deep Velvet Acoustic Upright / Sub Bass (Zero noise-burst thump, 100% warm round bass!)
    function bassAt(midi, dur, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator();
        const o2 = engine.ctx.createOscillator();
        const g = engine.ctx.createGain();

        o1.type = 'sine';
        o2.type = 'triangle';
        o1.frequency.setValueAtTime(f, t0);
        o2.frequency.setValueAtTime(f * 2, t0);

        const g2 = engine.ctx.createGain();
        g2.gain.setValueAtTime(0.18, t0);
        g2.gain.exponentialRampToValueAtTime(0.02, t0 + Math.min(0.25, dur * 0.5));

        const flt = engine.ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(320, t0);

        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g);
        o2.connect(g2);
        g2.connect(flt);
        flt.connect(g);
        g.connect(engine.bgmGain);

        o1.start(t0);
        o2.start(t0);
        o1.stop(t0 + dur + 0.03);
        o2.stop(t0 + dur + 0.03);
    }

    // 3b. Soft Bowed Sub-Bass (Smooth sine swell for Nocturne/Ambient Register Expanse, zero percussive punch)
    function softSubBassAt(midi, dur, vol, when) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const o1 = engine.ctx.createOscillator();
        const g = engine.ctx.createGain();
        o1.type = 'sine';
        o1.frequency.setValueAtTime(engine.m2f(midi), t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.14);
        g.gain.setValueAtTime(vol * 0.85, t0 + dur * 0.65);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(g);
        g.connect(engine.bgmGain);
        o1.start(t0);
        o1.stop(t0 + dur + 0.05);
    }

    // 4. Cashmere-Warm Velvet Cello / Choir Pad (Pure Sine + Soft Octave, 0% buzz!)
    function warmPadAt(midis, dur, vol, when, attackSec) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const per = vol / Math.sqrt(midis.length);
        const att = attackSec || Math.min(0.65, dur * 0.38);
        midis.forEach((m, idx) => {
            const f = engine.m2f(m);
            const osc = engine.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f * (1 + (idx % 2 === 0 ? 0.001 : -0.001)), t0);

            const g = engine.ctx.createGain();
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(per, t0 + att);
            g.gain.setValueAtTime(per * 0.85, t0 + dur * 0.68);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

            osc.connect(g);
            g.connect(engine.bgmGain);
            if (engine.reverbSend) g.connect(engine.reverbSend);

            osc.start(t0);
            osc.stop(t0 + dur + 0.05);
        });
    }

    // 5. Silky Breathy Ocarina / Bamboo Xiao Flute (Pure warm sine + soft 2nd harmonic, capped warm!)
    function softFluteAt(midi, dur, vol, when, graceMidi) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        // Keep in warm, sweet register (never shrill!)
        const safeMidi = midi > 79 ? midi - 12 : midi;
        const targetF = engine.m2f(safeMidi);
        const startF = graceMidi ? engine.m2f(graceMidi > 79 ? graceMidi - 12 : graceMidi) : targetF;

        const osc = engine.ctx.createOscillator();
        const over = engine.ctx.createOscillator();
        const overG = engine.ctx.createGain();
        osc.type = 'sine';
        over.type = 'sine';
        osc.frequency.setValueAtTime(startF, t0);
        over.frequency.setValueAtTime(startF * 2, t0);
        if (startF !== targetF) {
            osc.frequency.exponentialRampToValueAtTime(targetF, t0 + 0.12);
            over.frequency.exponentialRampToValueAtTime(targetF * 2, t0 + 0.12);
        }
        overG.gain.value = 0.14;

        // Gentle delayed breath vibrato
        const lfo = engine.ctx.createOscillator();
        const lfoG = engine.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(4.8, t0);
        lfoG.gain.setValueAtTime(0.01, t0);
        lfoG.gain.linearRampToValueAtTime(targetF * 0.0065, t0 + Math.min(0.35, dur * 0.45));
        lfo.connect(lfoG);
        lfoG.connect(osc.frequency);

        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.14, dur * 0.28));
        g.gain.setValueAtTime(vol * 0.84, t0 + dur * 0.72);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        osc.connect(g);
        over.connect(overG);
        overG.connect(g);
        g.connect(engine.bgmGain);
        if (engine.reverbSend) g.connect(engine.reverbSend);

        lfo.start(t0);
        osc.start(t0);
        over.start(t0);
        lfo.stop(t0 + dur + 0.04);
        osc.stop(t0 + dur + 0.04);
        over.stop(t0 + dur + 0.04);
    }

    // 6. Pure Crystal Celesta / Music-Box / Vibraphone Droplet
    function celestaAt(midi, dur, vol, when, panVal) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator();
        const g1 = engine.ctx.createGain();
        o1.type = 'sine';
        o1.frequency.setValueAtTime(f, t0);

        g1.gain.setValueAtTime(0.0001, t0);
        g1.gain.linearRampToValueAtTime(vol, t0 + 0.008);
        g1.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1);
        if (panVal && engine.ctx.createStereoPanner) {
            const pan = engine.ctx.createStereoPanner();
            pan.pan.setValueAtTime(panVal, t0);
            g1.connect(pan);
            pan.connect(engine.bgmGain);
        } else {
            g1.connect(engine.bgmGain);
        }
        if (engine.reverbSend) g1.connect(engine.reverbSend);

        o1.start(t0);
        o1.stop(t0 + dur + 0.03);
    }

    // ---- Low-level Scheduled Noise / Percussion / Retro Helpers ----
    function toneAt(type, fStart, fEnd, dur, vol, when, dest, cutoff) {
        if (!engine.ctx) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const osc = engine.ctx.createOscillator();
        const g = engine.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(20, fStart), t0);
        if (fEnd && fEnd !== fStart) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, fEnd), t0 + dur);
        }
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.007, dur * 0.18));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        if (cutoff) {
            const flt = engine.ctx.createBiquadFilter();
            flt.type = 'lowpass';
            flt.frequency.setValueAtTime(cutoff, t0);
            osc.connect(flt);
            flt.connect(g);
        } else {
            osc.connect(g);
        }
        g.connect(dest || engine.bgmGain);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
    }

    function noiseAt(fType, fStart, fEnd, q, dur, vol, when, dest) {
        if (!engine.ctx || !engine.noiseBuf) return;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource();
        src.buffer = engine.noiseBuf;
        src.loop = true;

        const flt = engine.ctx.createBiquadFilter();
        flt.type = fType || 'bandpass';
        flt.frequency.setValueAtTime(fStart, t0);
        if (fEnd && fEnd !== fStart) {
            flt.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), t0 + dur);
        }
        flt.Q.setValueAtTime(q || 1.1, t0);

        const g = engine.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.015, dur * 0.22));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        src.connect(flt);
        flt.connect(g);
        g.connect(dest || engine.bgmGain);
        src.start(t0, Math.random() * 1.3, dur + 0.03);
    }

    function fmKey(carrierFreq, ratio, modIndex, dur, vol, delaySec) {
        if (!engine.ctx) return;
        const t0 = engine.ctx.currentTime + (delaySec || 0);
        const car = engine.ctx.createOscillator();
        const mod = engine.ctx.createOscillator();
        const modG = engine.ctx.createGain();
        const outG = engine.ctx.createGain();
        car.type = 'sine';
        mod.type = 'sine';
        car.frequency.setValueAtTime(carrierFreq, t0);
        mod.frequency.setValueAtTime(carrierFreq * ratio, t0);
        modG.gain.setValueAtTime(carrierFreq * modIndex, t0);
        modG.gain.exponentialRampToValueAtTime(0.1, t0 + dur * 0.75);
        outG.gain.setValueAtTime(0.0001, t0);
        outG.gain.linearRampToValueAtTime(vol, t0 + 0.004);
        outG.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        mod.connect(modG);
        modG.connect(car.frequency);
        car.connect(outG);
        outG.connect(engine.fxGain);
        mod.start(t0);
        car.start(t0);
        mod.stop(t0 + dur + 0.02);
        car.stop(t0 + dur + 0.02);
    }

    function softKickAt(vol, when) {
        toneAt('sine', 92, 36, 0.16, vol || 0.14, when, engine.bgmGain, 190);
    }

    function softBrushAt(vol, dur, when) {
        noiseAt('highpass', 5200, 4600, 0.7, dur || 0.06, vol || 0.024, when, engine.bgmGain);
    }


    return {
        pianoAt, pianoChordAt,
        stringAt, strumAt, marimbaAt,
        bassAt, softSubBassAt,
        warmPadAt, softFluteAt, celestaAt,
        toneAt, noiseAt, fmKey,
        softKickAt, softBrushAt
    };
}
