// ========================================================
// SERVICE: Velvet Studio Acoustic & Lookahead Audio Engine
// - Hardware-clock lookahead scheduler (0.000ms jitter, zero stutter!)
// - Velvet Felt Grand Piano, Warm Mellow Nylon/Harp/Zither,
//   Deep Acoustic Bass & Lush Pad in Stereo Concert Hall Reverb
// - Zero harsh high-harmonic buzz anywhere!
// ========================================================

const SoundService = (function () {
    let ctx = null;
    let masterGain = null;
    let fxGain = null;
    let bgmGain = null;
    let reverbNode = null;
    let reverbSend = null;
    let noiseBuf = null;

    const stringCache = new Map();
    const pianoCache = new Map();

    let state = {
        enabled: true,
        sfxEnabled: true,
        bgmEnabled: false,
        volume: 65,
        themeId: 'jade-dragon',
        ambientMix: { rain: false, fire: false, ocean: false, noise: false }
    };

    const ambientNodes = {}; // { rain, fire, ocean, noise } -> { stop() }

    let lastKeyTime = 0;
    let keyToggle = 0;
    let lookaheadTimer = null;
    let nextStepTime = 0;
    let bgmStep = 0;
    let unlockWired = false;

    const SOUND_META = {
        'jade-dragon':       { vi: 'Ngọc Long Du Vân',        en: 'Jade Cloud Waltz' },
        'fire-phoenix':      { vi: 'Phượng Hoàng Niết Bàn',   en: 'Ashes of Gold' },
        'space-astronaut':   { vi: 'Tinh Vân Mơ Màng',        en: 'Nebula Drift' },
        'wise-owl':          { vi: 'Đêm Thư Viện Cổ',         en: 'Midnight Library' },
        'moon-witch':        { vi: 'Vũ Điệu Ánh Trăng',       en: 'Moonlight Spell' },
        'fox-chibi':         { vi: 'Hoàng Hôn Đền Inari',     en: 'Inari Twilight' },
        'sakura-bunny':      { vi: 'Gió Hoa Anh Đào',         en: 'Sakura Breeze' },
        'ocean-shark':       { vi: 'Sóng Biển Sâu',           en: 'Abyssal Tide' },
        'gangster-pawn':     { vi: 'Jazz Đêm Noir',           en: 'Velvet Noir Jazz' },
        'ice-penguin':       { vi: 'Tuyết Rơi Bắc Cực',       en: 'Arctic Lullaby' },
        'ai-robot':          { vi: 'Nhịp Đập Neon',           en: 'Neon Pulse' },
        'black-cat':         { vi: 'Dạ Khúc Đêm Mưa',         en: 'Rainy Midnight Nocturne' },
        'noel-snowman':      { vi: 'Đêm Noel Ấm Áp',          en: 'Fireside Noel' },
        'tet-lion':          { vi: 'Khúc Xuân Rộn Ràng',      en: 'Spring Festival' },
        'code-cat':          { vi: 'Lo-Fi Đêm Khuya',         en: 'Midnight Lo-Fi' },
        'pixel-knight':      { vi: 'Hành Trình 8-Bit',        en: '8-Bit Quest' },
        'cloud-whale':       { vi: 'Biển Mây Hoàng Hôn',      en: 'Sunset Sky Whale' },
        'halloween-pumpkin': { vi: 'Đêm Trăng Máu',           en: 'Blood Moon Waltz' },
        'midautumn-carp':    { vi: 'Đêm Hội Trăng Rằm',       en: 'Harvest Moon' },
        'valentine-cupid':   { vi: 'Bản Tình Ca Ngọt',        en: 'Sweet Serenade' },
        'summer-corgi':      { vi: 'Nắng Gió Biển Hè',        en: 'Sunny Surf' },
        'onsen-capybara':    { vi: 'Suối Nóng Yuzu',          en: 'Yuzu Onsen' },
        'matcha-panda':      { vi: 'Trà Chiều Rừng Trúc',     en: 'Matcha Tea House' },
        'saigon-coffee':     { vi: 'Bèo Dạt Mây Trôi ★',      en: 'Bèo Dạt Mây Trôi ★' }
    };

    function getMeta(themeId, lang) {
        const item = SOUND_META[themeId] || SOUND_META['jade-dragon'];
        return lang === 'en' ? item.en : item.vi;
    }

    function m2f(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    // True 2.4-second Velvety Stereo Concert Hall Impulse Response
    function buildConcertHallReverb(c) {
        const sr = c.sampleRate;
        const dur = 2.4;
        const len = Math.floor(sr * dur);
        const ir = c.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
            const data = ir.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
                const t = i / sr;
                const env = Math.min(1, t / 0.028) * Math.exp(-t * 2.15);
                const white = Math.random() * 2 - 1;
                // Dark, warm wooden concert hall air absorption (zero metallic ring!)
                const alpha = Math.max(0.05, 0.28 - t * 0.10);
                lp = lp + alpha * (white - lp);
                data[i] = lp * env * 0.58;
            }
        }
        const conv = c.createConvolver();
        conv.buffer = ir;
        return conv;
    }

    let iosAudioUnlocked = false;
    function unlockMobileAudio(c) {
        try {
            // iOS 17+ Safari: switch audioSession from 'ambient' to 'playback' so sound plays even on Silent Switch!
            if (typeof navigator !== 'undefined' && navigator.audioSession) {
                navigator.audioSession.type = 'playback';
            }
        } catch (e) {}
        if (!c) return;
        if (c.state === 'suspended' || c.state === 'interrupted') {
            c.resume().catch(() => {});
        }
        if (!iosAudioUnlocked) {
            iosAudioUnlocked = true;
            try {
                // Play a 1-sample silent Web Audio buffer to unlock iOS WebKit hardware output
                const silent = c.createBuffer(1, 1, 22050);
                const src = c.createBufferSource();
                src.buffer = silent;
                src.connect(c.destination);
                src.start(0);
            } catch (e) {}
            try {
                // Tiny silent HTML5 <audio> pulse forces iOS Safari into Media Playback channel (bypasses Ringer Mute switch)
                if (typeof Audio !== 'undefined') {
                    const a = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
                    a.setAttribute('playsinline', '');
                    a.volume = 0.01;
                    const p = a.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                }
            } catch (e) {}
        }
    }

    function ensureContext() {
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();

            masterGain = ctx.createGain();
            fxGain = ctx.createGain();
            bgmGain = ctx.createGain();
            reverbSend = ctx.createGain();
            reverbSend.gain.value = 0.52;

            reverbNode = buildConcertHallReverb(ctx);

            reverbSend.connect(reverbNode);
            reverbNode.connect(bgmGain);

            fxGain.connect(masterGain);
            bgmGain.connect(masterGain);
            masterGain.connect(ctx.destination);

            // Soft organic pink noise buffer (rain, surf, vinyl, brush, felt)
            const len = Math.floor(ctx.sampleRate * 2.5);
            noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
            const data = noiseBuf.getChannelData(0);
            let b0 = 0, b1 = 0, b2 = 0;
            for (let i = 0; i < len; i++) {
                const w = Math.random() * 2 - 1;
                b0 = 0.997 * b0 + w * 0.029;
                b1 = 0.985 * b1 + w * 0.032;
                b2 = 0.950 * b2 + w * 0.048;
                data[i] = (b0 + b1 + b2 + w * 0.20) * 0.46;
            }

            syncGainValues();
        }
        unlockMobileAudio(ctx);
        return ctx;
    }

    function syncGainValues() {
        if (!masterGain || !ctx) return;
        const v = Math.max(0, Math.min(100, state.volume)) / 100;
        const now = ctx.currentTime;
        masterGain.gain.setTargetAtTime(state.enabled ? v : 0, now, 0.04);
        fxGain.gain.setTargetAtTime(state.sfxEnabled ? 0.90 : 0, now, 0.02);
        bgmGain.gain.setTargetAtTime(state.bgmEnabled ? 0.76 : 0, now, 0.08);
    }

    // ========================================================
    // VELVET STUDIO INSTRUMENTS (Exact Hardware Timestamp `when`)
    // ========================================================

    // 1. Beloved "Mèo Đen" Studio Felt Grand Piano (Unison detuned strings + 2.6s sustain pedal!)
    function getPianoBuffer(midi) {
        if (pianoCache.has(midi)) return pianoCache.get(midi);

        const sr = ctx.sampleRate;
        const freq = m2f(midi);
        const dur = 2.6;
        const len = Math.floor(sr * dur);
        const buf = ctx.createBuffer(1, len, sr);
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

    function pianoAt(midi, vol, when, dest) {
        if (!ctx) return;
        const buf = getPianoBuffer(midi);
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const src = ctx.createBufferSource();
        src.buffer = buf;

        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, t0);

        // Gentle natural stereo piano spread (low notes slightly left, high notes slightly right)
        if (ctx.createStereoPanner && dest !== fxGain) {
            const pan = ctx.createStereoPanner();
            pan.pan.setValueAtTime(Math.max(-0.45, Math.min(0.45, (midi - 64) * 0.018)), t0);
            src.connect(g);
            g.connect(pan);
            pan.connect(dest || bgmGain);
        } else {
            src.connect(g);
            g.connect(dest || bgmGain);
        }

        if (reverbSend) {
            const rg = ctx.createGain();
            rg.gain.value = vol * 0.78;
            src.connect(rg);
            rg.connect(reverbSend);
        }
        src.start(t0);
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

        const sr = ctx.sampleRate;
        const freq = m2f(midi);
        const dur = style === 'ukulele' ? 1.45 : 2.3;
        const len = Math.floor(sr * dur);
        const buf = ctx.createBuffer(1, len, sr);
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
        if (!ctx) return;
        const buf = getPluckedBuffer(style, midi);
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const src = ctx.createBufferSource();
        src.buffer = buf;

        // Warm wooden soundboard lowpass so high plucks are velvety smooth
        const flt = ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(style === 'zither' ? 2100 : 1750, t0);

        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, t0);

        src.connect(flt);
        flt.connect(g);
        g.connect(dest || bgmGain);

        if (reverbSend) {
            const rg = ctx.createGain();
            rg.gain.value = vol * 0.72;
            flt.connect(rg);
            rg.connect(reverbSend);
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
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const f = m2f(midi);
        const o1 = ctx.createOscillator(), o4 = ctx.createOscillator();
        o1.type = 'sine'; o4.type = 'sine';
        o1.frequency.setValueAtTime(f, t0);
        o4.frequency.setValueAtTime(f * 3.98, t0);
        const g1 = ctx.createGain(), g4 = ctx.createGain();
        g1.gain.setValueAtTime(0.0001, t0); g1.gain.linearRampToValueAtTime(vol, t0 + 0.004); g1.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
        g4.gain.setValueAtTime(0.0001, t0); g4.gain.linearRampToValueAtTime(vol * 0.22, t0 + 0.003); g4.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
        o1.connect(g1); o4.connect(g4); g1.connect(bgmGain); g4.connect(bgmGain);
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = 0.55; g1.connect(rg); rg.connect(reverbSend); }
        o1.start(t0); o4.start(t0); o1.stop(t0 + 0.45); o4.stop(t0 + 0.06);
    }

    // 3. Deep Velvet Acoustic Upright / Sub Bass (Zero noise-burst thump, 100% warm round bass!)
    function bassAt(midi, dur, vol, when) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const f = m2f(midi);
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        const g = ctx.createGain();

        o1.type = 'sine';
        o2.type = 'triangle';
        o1.frequency.setValueAtTime(f, t0);
        o2.frequency.setValueAtTime(f * 2, t0);

        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.18, t0);
        g2.gain.exponentialRampToValueAtTime(0.02, t0 + Math.min(0.25, dur * 0.5));

        const flt = ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(320, t0);

        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g);
        o2.connect(g2);
        g2.connect(flt);
        flt.connect(g);
        g.connect(bgmGain);

        o1.start(t0);
        o2.start(t0);
        o1.stop(t0 + dur + 0.03);
        o2.stop(t0 + dur + 0.03);
    }

    // 3b. Soft Bowed Sub-Bass (Smooth sine swell for Nocturne/Ambient Register Expanse, zero percussive punch)
    function softSubBassAt(midi, dur, vol, when) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const o1 = ctx.createOscillator();
        const g = ctx.createGain();
        o1.type = 'sine';
        o1.frequency.setValueAtTime(m2f(midi), t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.14);
        g.gain.setValueAtTime(vol * 0.85, t0 + dur * 0.65);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(g);
        g.connect(bgmGain);
        o1.start(t0);
        o1.stop(t0 + dur + 0.05);
    }

    // 4. Cashmere-Warm Velvet Cello / Choir Pad (Pure Sine + Soft Octave, 0% buzz!)
    function warmPadAt(midis, dur, vol, when, attackSec) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const per = vol / Math.sqrt(midis.length);
        const att = attackSec || Math.min(0.65, dur * 0.38);
        midis.forEach((m, idx) => {
            const f = m2f(m);
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f * (1 + (idx % 2 === 0 ? 0.001 : -0.001)), t0);

            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(per, t0 + att);
            g.gain.setValueAtTime(per * 0.85, t0 + dur * 0.68);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

            osc.connect(g);
            g.connect(bgmGain);
            if (reverbSend) g.connect(reverbSend);

            osc.start(t0);
            osc.stop(t0 + dur + 0.05);
        });
    }

    // 5. Silky Breathy Ocarina / Bamboo Xiao Flute (Pure warm sine + soft 2nd harmonic, capped warm!)
    function softFluteAt(midi, dur, vol, when, graceMidi) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        // Keep in warm, sweet register (never shrill!)
        const safeMidi = midi > 79 ? midi - 12 : midi;
        const targetF = m2f(safeMidi);
        const startF = graceMidi ? m2f(graceMidi > 79 ? graceMidi - 12 : graceMidi) : targetF;

        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const overG = ctx.createGain();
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
        const lfo = ctx.createOscillator();
        const lfoG = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(4.8, t0);
        lfoG.gain.setValueAtTime(0.01, t0);
        lfoG.gain.linearRampToValueAtTime(targetF * 0.0065, t0 + Math.min(0.35, dur * 0.45));
        lfo.connect(lfoG);
        lfoG.connect(osc.frequency);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.14, dur * 0.28));
        g.gain.setValueAtTime(vol * 0.84, t0 + dur * 0.72);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        osc.connect(g);
        over.connect(overG);
        overG.connect(g);
        g.connect(bgmGain);
        if (reverbSend) g.connect(reverbSend);

        lfo.start(t0);
        osc.start(t0);
        over.start(t0);
        lfo.stop(t0 + dur + 0.04);
        osc.stop(t0 + dur + 0.04);
        over.stop(t0 + dur + 0.04);
    }

    // 6. Pure Crystal Celesta / Music-Box / Vibraphone Droplet
    function celestaAt(midi, dur, vol, when) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const f = m2f(midi);
        const o1 = ctx.createOscillator();
        const g1 = ctx.createGain();
        o1.type = 'sine';
        o1.frequency.setValueAtTime(f, t0);

        g1.gain.setValueAtTime(0.0001, t0);
        g1.gain.linearRampToValueAtTime(vol, t0 + 0.008);
        g1.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1);
        g1.connect(bgmGain);
        if (reverbSend) g1.connect(reverbSend);

        o1.start(t0);
        o1.stop(t0 + dur + 0.03);
    }

    // ---- Low-level Scheduled Noise / Percussion / Retro Helpers ----
    function toneAt(type, fStart, fEnd, dur, vol, when, dest, cutoff) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(20, fStart), t0);
        if (fEnd && fEnd !== fStart) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, fEnd), t0 + dur);
        }
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.007, dur * 0.18));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        if (cutoff) {
            const flt = ctx.createBiquadFilter();
            flt.type = 'lowpass';
            flt.frequency.setValueAtTime(cutoff, t0);
            osc.connect(flt);
            flt.connect(g);
        } else {
            osc.connect(g);
        }
        g.connect(dest || bgmGain);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
    }

    function noiseAt(fType, fStart, fEnd, q, dur, vol, when, dest) {
        if (!ctx || !noiseBuf) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        src.loop = true;

        const flt = ctx.createBiquadFilter();
        flt.type = fType || 'bandpass';
        flt.frequency.setValueAtTime(fStart, t0);
        if (fEnd && fEnd !== fStart) {
            flt.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), t0 + dur);
        }
        flt.Q.setValueAtTime(q || 1.1, t0);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.015, dur * 0.22));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        src.connect(flt);
        flt.connect(g);
        g.connect(dest || bgmGain);
        src.start(t0, Math.random() * 1.3, dur + 0.03);
    }

    function fmKey(carrierFreq, ratio, modIndex, dur, vol, delaySec) {
        if (!ctx) return;
        const t0 = ctx.currentTime + (delaySec || 0);
        const car = ctx.createOscillator();
        const mod = ctx.createOscillator();
        const modG = ctx.createGain();
        const outG = ctx.createGain();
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
        outG.connect(fxGain);
        mod.start(t0);
        car.start(t0);
        mod.stop(t0 + dur + 0.02);
        car.stop(t0 + dur + 0.02);
    }

    function softKickAt(vol, when) {
        toneAt('sine', 92, 36, 0.16, vol || 0.14, when, bgmGain, 190);
    }

    function softBrushAt(vol, dur, when) {
        noiseAt('highpass', 5200, 4600, 0.7, dur || 0.06, vol || 0.024, when, bgmGain);
    }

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
        const sr = ctx.sampleRate;
        const freq = m2f(midi);
        const dur = midi < 55 ? 3.2 : 2.5;
        const len = Math.floor(sr * dur);
        const buf = ctx.createBuffer(1, len, sr);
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
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const src = ctx.createBufferSource();
        src.buffer = getGuzhengBuffer(midi);
        if (bendSemitones) {
            src.playbackRate.setValueAtTime(Math.pow(2, bendSemitones / 12), t0);
            src.playbackRate.exponentialRampToValueAtTime(1.0, t0 + 0.14);
        } else {
            src.playbackRate.setValueAtTime(1.006, t0);
            src.playbackRate.exponentialRampToValueAtTime(1.0, t0 + 0.025);
        }
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(midi < 55 ? 2500 : 5400, t0);
        lp.frequency.exponentialRampToValueAtTime(midi < 55 ? 780 : 1650, t0 + 0.65);
        const body = ctx.createBiquadFilter();
        body.type = 'peaking';
        body.frequency.setValueAtTime(midi < 55 ? 240 : 880, t0);
        body.Q.setValueAtTime(1.4, t0);
        body.gain.setValueAtTime(3.2, t0);
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, t0);
        src.connect(lp); lp.connect(body); body.connect(g);
        if (ctx.createStereoPanner) {
            const pan = ctx.createStereoPanner();
            pan.pan.setValueAtTime(Math.max(-0.42, Math.min(0.42, (midi - 65) * 0.016)), t0);
            g.connect(pan); pan.connect(bgmGain);
        } else { g.connect(bgmGain); }
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = vol * 0.62; body.connect(rg); rg.connect(reverbSend); }
        src.start(t0);
    }

    function guzhengGlissAt(midis, vol, when, stepSec) {
        const step = stepSec === undefined ? 0.030 : stepSec;
        const per = vol / Math.sqrt(midis.length);
        midis.forEach((m, i) => guzhengAt(m, per * (0.75 + 0.35 * (i / Math.max(1, midis.length - 1))), when + i * step));
    }

    function bambooXiaoPhrase(notes, dur, vol, when) {
        if (!ctx || !noiseBuf || !notes.length) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), o3 = ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'sine'; o3.type = 'sine';
        const g1 = ctx.createGain(), g2 = ctx.createGain(), g3 = ctx.createGain();
        g1.gain.value = 1.0;
        g2.gain.setValueAtTime(0.10, t0);
        g2.gain.linearRampToValueAtTime(0.24, t0 + Math.min(0.60, dur * 0.40));
        g2.gain.exponentialRampToValueAtTime(0.08, t0 + dur);
        g3.gain.value = 0.045;

        const firstF = m2f(notes[0][0]);
        [o1, o2, o3].forEach((osc, idx) => {
            const m = idx + 1;
            osc.frequency.setValueAtTime(firstF * 0.986 * m, t0);
            osc.frequency.exponentialRampToValueAtTime(firstF * m, t0 + 0.09);
            for (let i = 1; i < notes.length; i++) {
                const nt = t0 + notes[i][1];
                const nf = m2f(notes[i][0]) * m;
                osc.frequency.setValueAtTime(m2f(notes[i - 1][0]) * m, Math.max(t0 + 0.091, nt - 0.04));
                osc.frequency.exponentialRampToValueAtTime(nf, nt + 0.065);
            }
        });

        const lastNote = notes[notes.length - 1];
        const sustainStart = t0 + lastNote[1];
        const sustainF = m2f(lastNote[0]);
        const lfo = ctx.createOscillator(), lfoPitch = ctx.createGain();
        lfo.type = 'sine'; lfo.frequency.setValueAtTime(4.1, t0);
        lfoPitch.gain.setValueAtTime(0.0001, t0);
        lfoPitch.gain.setValueAtTime(0.0001, sustainStart + 0.25);
        lfoPitch.gain.linearRampToValueAtTime(sustainF * 0.0058, sustainStart + 0.95);
        lfoPitch.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        lfo.connect(lfoPitch); lfoPitch.connect(o1.frequency);

        const woodLP = ctx.createBiquadFilter();
        woodLP.type = 'lowpass';
        woodLP.frequency.setValueAtTime(1050, t0);
        woodLP.frequency.linearRampToValueAtTime(1650, t0 + Math.min(0.60, dur * 0.40));
        woodLP.frequency.exponentialRampToValueAtTime(850, t0 + dur);

        const toneGain = ctx.createGain();
        toneGain.gain.setValueAtTime(0.0001, t0);
        toneGain.gain.linearRampToValueAtTime(vol * 0.68, t0 + 0.24);
        toneGain.gain.linearRampToValueAtTime(vol * 0.85, t0 + Math.min(0.75, dur * 0.45));
        toneGain.gain.setValueAtTime(vol * 0.72, t0 + dur * 0.72);
        toneGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1); o2.connect(g2); o3.connect(g3);
        g1.connect(woodLP); g2.connect(woodLP); g3.connect(woodLP);
        woodLP.connect(toneGain);

        const breathSrc = ctx.createBufferSource();
        breathSrc.buffer = noiseBuf; breathSrc.loop = true;

        const tubeRes = ctx.createBiquadFilter();
        tubeRes.type = 'bandpass';
        tubeRes.frequency.setValueAtTime(firstF, t0);
        for (let i = 1; i < notes.length; i++) {
            tubeRes.frequency.exponentialRampToValueAtTime(m2f(notes[i][0]), t0 + notes[i][1] + 0.06);
        }
        tubeRes.Q.setValueAtTime(9.5, t0);
        const tubeGain = ctx.createGain();
        tubeGain.gain.setValueAtTime(0.0001, t0);
        tubeGain.gain.linearRampToValueAtTime(vol * 0.38, t0 + 0.22);
        tubeGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const airBP = ctx.createBiquadFilter();
        airBP.type = 'bandpass'; airBP.frequency.setValueAtTime(1300, t0); airBP.Q.setValueAtTime(1.2, t0);
        const airGain = ctx.createGain();
        airGain.gain.setValueAtTime(0.0001, t0);
        airGain.gain.linearRampToValueAtTime(vol * 0.22, t0 + 0.10);
        airGain.gain.linearRampToValueAtTime(vol * 0.14, t0 + Math.min(0.55, dur * 0.40));
        airGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.06);

        breathSrc.connect(tubeRes); tubeRes.connect(tubeGain);
        breathSrc.connect(airBP); airBP.connect(airGain);

        const mix = ctx.createGain(); mix.gain.value = 1.0;
        toneGain.connect(mix); tubeGain.connect(mix); airGain.connect(mix);
        mix.connect(bgmGain);
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = 0.62; mix.connect(rg); rg.connect(reverbSend); }

        o1.start(t0); o2.start(t0); o3.start(t0); lfo.start(t0);
        breathSrc.start(t0, Math.random() * 1.5, dur + 0.12);
        const stopT = t0 + dur + 0.08;
        o1.stop(stopT); o2.stop(stopT); o3.stop(stopT); lfo.stop(stopT);
    }

    // On-Beat Acoustic Vietnamese Bamboo Flute (Sweet G4-G5 register, woody breath, crisp Quan Ho grace bend)
    function bambooFluteNoteAt(midi, dur, vol, when, graceMidi) {
        if (!ctx || !noiseBuf) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const targetF = m2f(midi);
        const startF = graceMidi ? m2f(graceMidi) : targetF * 0.986;
        const slideDur = graceMidi ? 0.085 : 0.055;
        const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), o3 = ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'sine'; o3.type = 'sine';
        const g1 = ctx.createGain(), g2 = ctx.createGain(), g3 = ctx.createGain();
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
            lfo = ctx.createOscillator();
            const lfoG = ctx.createGain();
            lfo.type = 'sine'; lfo.frequency.setValueAtTime(4.4, t0);
            lfoG.gain.setValueAtTime(0.0001, t0);
            lfoG.gain.setValueAtTime(0.0001, t0 + 0.18);
            lfoG.gain.linearRampToValueAtTime(targetF * 0.0062, t0 + Math.min(0.65, dur * 0.7));
            lfo.connect(lfoG); lfoG.connect(o1.frequency);
        }

        const woodLP = ctx.createBiquadFilter();
        woodLP.type = 'lowpass';
        woodLP.frequency.setValueAtTime(1250, t0);
        woodLP.frequency.linearRampToValueAtTime(1900, t0 + Math.min(0.25, dur * 0.35));
        woodLP.frequency.exponentialRampToValueAtTime(980, t0 + dur);

        const toneGain = ctx.createGain();
        toneGain.gain.setValueAtTime(0.0001, t0);
        toneGain.gain.linearRampToValueAtTime(vol * 0.85, t0 + Math.min(0.09, dur * 0.25));
        toneGain.gain.setValueAtTime(vol * 0.80, t0 + dur * 0.72);
        toneGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(g1); o2.connect(g2); o3.connect(g3);
        g1.connect(woodLP); g2.connect(woodLP); g3.connect(woodLP);
        woodLP.connect(toneGain);

        const breathSrc = ctx.createBufferSource(); breathSrc.buffer = noiseBuf; breathSrc.loop = true;
        const tubeRes = ctx.createBiquadFilter(); tubeRes.type = 'bandpass'; tubeRes.frequency.setValueAtTime(targetF, t0); tubeRes.Q.setValueAtTime(9.5, t0);
        const tubeGain = ctx.createGain();
        tubeGain.gain.setValueAtTime(0.0001, t0); tubeGain.gain.linearRampToValueAtTime(vol * 0.42, t0 + 0.08); tubeGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const airBP = ctx.createBiquadFilter(); airBP.type = 'bandpass'; airBP.frequency.setValueAtTime(1380, t0); airBP.Q.setValueAtTime(1.2, t0);
        const airGain = ctx.createGain();
        airGain.gain.setValueAtTime(0.0001, t0); airGain.gain.linearRampToValueAtTime(vol * 0.24, t0 + 0.04);
        airGain.gain.exponentialRampToValueAtTime(vol * 0.12, t0 + Math.min(0.22, dur * 0.5));
        airGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.04);

        breathSrc.connect(tubeRes); tubeRes.connect(tubeGain);
        breathSrc.connect(airBP); airBP.connect(airGain);

        const mix = ctx.createGain(); mix.gain.value = 1.0;
        toneGain.connect(mix); tubeGain.connect(mix); airGain.connect(mix);
        mix.connect(bgmGain);
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = 0.65; mix.connect(rg); rg.connect(reverbSend); }

        o1.start(t0); o2.start(t0); o3.start(t0); if (lfo) lfo.start(t0);
        breathSrc.start(t0, Math.random() * 1.5, dur + 0.08);
        const stopT = t0 + dur + 0.05;
        o1.stop(stopT); o2.stop(stopT); o3.stop(stopT); if (lfo) lfo.stop(stopT);
    }

    function uprightBassAt(midi, dur, vol, when) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const f = m2f(midi);
        const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'triangle';
        o1.frequency.setValueAtTime(f * 1.007, t0); o1.frequency.exponentialRampToValueAtTime(f, t0 + 0.032);
        o2.frequency.setValueAtTime(f * 2.014, t0); o2.frequency.exponentialRampToValueAtTime(f * 2, t0 + 0.032);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.30, t0); g2.gain.exponentialRampToValueAtTime(0.03, t0 + 0.24);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.setValueAtTime(480, t0); lp.frequency.exponentialRampToValueAtTime(200, t0 + 0.25);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.010); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(bgmGain);
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.04); o2.stop(t0 + dur + 0.04);
    }

    function vibesAt(midi, dur, vol, when) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const f = m2f(midi);
        const o1 = ctx.createOscillator(), o4 = ctx.createOscillator();
        o1.type = 'sine'; o4.type = 'sine';
        o1.frequency.setValueAtTime(f, t0); o4.frequency.setValueAtTime(f * 4, t0);
        const g4 = ctx.createGain();
        g4.gain.setValueAtTime(0.10, t0); g4.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
        const trem = ctx.createGain(); trem.gain.setValueAtTime(0.84, t0);
        const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
        lfo.type = 'sine'; lfo.frequency.setValueAtTime(5.2, t0); lfoG.gain.setValueAtTime(0.16, t0);
        lfo.connect(lfoG); lfoG.connect(trem.gain);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(vol, t0 + 0.009); env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(trem); o4.connect(g4); g4.connect(trem); trem.connect(env); env.connect(bgmGain);
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = 0.68; env.connect(rg); rg.connect(reverbSend); }
        o1.start(t0); o4.start(t0); lfo.start(t0);
        const stopT = t0 + dur + 0.04; o1.stop(stopT); o4.stop(stopT); lfo.stop(stopT);
    }

    function jazzBrushAt(vol, dur, when, isSwish) {
        if (!ctx || !noiseBuf) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
        bp.frequency.setValueAtTime(isSwish ? 3500 : 5200, t0);
        bp.frequency.exponentialRampToValueAtTime(isSwish ? 2300 : 4000, t0 + dur);
        bp.Q.setValueAtTime(isSwish ? 0.9 : 1.3, t0);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + (isSwish ? dur * 0.25 : 0.008));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(bp); bp.connect(g); g.connect(bgmGain);
        src.start(t0, Math.random() * 1.4, dur + 0.03);
    }

    function saxNoteAt(midi, dur, vol, when, scoopCents) {
        if (!ctx || !noiseBuf) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const f = m2f(midi);
        const oSaw = ctx.createOscillator(), o2f = ctx.createOscillator();
        oSaw.type = 'sawtooth'; o2f.type = 'sine';
        const startRatio = scoopCents ? Math.pow(2, scoopCents / 1200) : 0.985;
        const scoopDur = scoopCents ? 0.075 : 0.035;
        oSaw.frequency.setValueAtTime(f * startRatio, t0);
        oSaw.frequency.exponentialRampToValueAtTime(f, t0 + scoopDur);
        o2f.frequency.setValueAtTime(f * 2 * startRatio, t0);
        o2f.frequency.exponentialRampToValueAtTime(f * 2, t0 + scoopDur);

        let lfo = null;
        if (dur > 0.45) {
            lfo = ctx.createOscillator();
            const lfoG = ctx.createGain();
            lfo.type = 'sine'; lfo.frequency.setValueAtTime(5.3, t0);
            lfoG.gain.setValueAtTime(0.0001, t0);
            lfoG.gain.setValueAtTime(0.0001, t0 + 0.18);
            lfoG.gain.linearRampToValueAtTime(f * 0.010, t0 + Math.min(0.55, dur * 0.65));
            lfo.connect(lfoG); lfoG.connect(oSaw.frequency);
        }

        const driveG = ctx.createGain();
        driveG.gain.setValueAtTime(0.25, t0);
        driveG.gain.linearRampToValueAtTime(0.75, t0 + 0.028);
        driveG.gain.exponentialRampToValueAtTime(0.52, t0 + Math.min(0.18, dur * 0.5));
        driveG.gain.exponentialRampToValueAtTime(0.18, t0 + dur);
        const g2 = ctx.createGain(); g2.gain.value = 0.42;

        const shaper = ctx.createWaveShaper();
        shaper.curve = getReedCurve();
        shaper.oversample = '2x';

        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass'; hp.frequency.setValueAtTime(Math.max(240, f * 0.85), t0); hp.Q.value = 0.8;
        const f1 = ctx.createBiquadFilter();
        f1.type = 'peaking'; f1.frequency.setValueAtTime(1250, t0); f1.Q.value = 1.9; f1.gain.value = 7.5;
        const f2 = ctx.createBiquadFilter();
        f2.type = 'peaking'; f2.frequency.setValueAtTime(2650, t0); f2.Q.value = 2.2; f2.gain.value = 4.5;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3600, t0);
        lp.frequency.exponentialRampToValueAtTime(2250, t0 + 0.14);
        lp.frequency.exponentialRampToValueAtTime(1350, t0 + dur);
        lp.Q.value = 0.9;

        const airSrc = ctx.createBufferSource(); airSrc.buffer = noiseBuf; airSrc.loop = true;
        const airBP = ctx.createBiquadFilter(); airBP.type = 'bandpass'; airBP.frequency.value = 2200; airBP.Q.value = 1.8;
        const airG = ctx.createGain();
        airG.gain.setValueAtTime(0.0001, t0);
        airG.gain.linearRampToValueAtTime(vol * 0.16, t0 + 0.018);
        airG.gain.exponentialRampToValueAtTime(vol * 0.055, t0 + 0.10);
        airG.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(vol, t0 + 0.022);
        env.gain.setValueAtTime(vol * 0.88, t0 + dur * 0.72);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        oSaw.connect(driveG); o2f.connect(g2); g2.connect(driveG);
        driveG.connect(shaper); shaper.connect(hp);
        hp.connect(f1); f1.connect(f2); f2.connect(lp); lp.connect(env);
        airSrc.connect(airBP); airBP.connect(airG);

        const mix = ctx.createGain(); mix.gain.value = 1.0;
        env.connect(mix); airG.connect(mix);
        mix.connect(bgmGain);
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = 0.72; mix.connect(rg); rg.connect(reverbSend); }

        oSaw.start(t0); o2f.start(t0); if (lfo) lfo.start(t0);
        airSrc.start(t0, Math.random() * 1.5, dur + 0.05);
        const stopT = t0 + dur + 0.04;
        oSaw.stop(stopT); o2f.stop(stopT); if (lfo) lfo.stop(stopT);
    }

    // Cosmic Sci-Fi Analog Space Pad & Stereo Glass Starlight Pluck
    function spacePadAt(midis, dur, vol, when, brightHz) {
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const per = vol / Math.sqrt(midis.length);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(420, t0);
        lp.frequency.linearRampToValueAtTime(brightHz || 1150, t0 + dur * 0.45);
        lp.frequency.exponentialRampToValueAtTime(380, t0 + dur);
        lp.connect(bgmGain);
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = 0.85; lp.connect(rg); rg.connect(reverbSend); }

        midis.forEach((m, idx) => {
            const f = m2f(m);
            const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
            o1.type = 'triangle'; o2.type = 'sine';
            o1.frequency.setValueAtTime(f * (1 + (idx % 2 === 0 ? 0.0022 : -0.0022)), t0);
            o2.frequency.setValueAtTime(f * 2, t0);
            const g = ctx.createGain(), g2 = ctx.createGain();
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
        if (!ctx) return;
        const t0 = Math.max(ctx.currentTime, when || ctx.currentTime);
        const f = m2f(midi);
        const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'triangle';
        o1.frequency.setValueAtTime(f, t0); o2.frequency.setValueAtTime(f * 2, t0);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.24, t0); g2.gain.exponentialRampToValueAtTime(0.01, t0 + 0.18);
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.setValueAtTime(cutoffHz || 2400, t0);
        lp.frequency.exponentialRampToValueAtTime(750, t0 + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g);
        if (ctx.createStereoPanner) {
            const pan = ctx.createStereoPanner();
            pan.pan.setValueAtTime(Math.max(-0.55, Math.min(0.55, Math.sin(midi * 0.7) * 0.5)), t0);
            g.connect(pan); pan.connect(bgmGain);
        } else { g.connect(bgmGain); }
        if (reverbSend) { const rg = ctx.createGain(); rg.gain.value = 0.82; g.connect(rg); rg.connect(reverbSend); }
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.04); o2.stop(t0 + dur + 0.04);
    }

    // ========================================================
    // PART 1: 21 BESPOKE KEYSTROKE SYNTHESIZERS (Immediate ctx.currentTime)
    // ========================================================
    const KEY_SYNTHS = {
        'jade-dragon': (sp) => {
            const now = ctx.currentTime;
            const notes = sp ? [62, 65, 69, 74, 77] : [62, 67, 74].map(n => n + (keyToggle % 3) * 2);
            notes.forEach((m, i) => stringAt('zither', m, 0.14, now + i * 0.022, fxGain));
        },
        'fire-phoenix': (sp) => {
            const now = ctx.currentTime;
            noiseAt('bandpass', 280, sp ? 2000 : 1500, 1.8, sp ? 0.15 : 0.08, 0.15, now, fxGain);
            stringAt('harp', sp ? 74 : (65 + (keyToggle % 4) * 2), 0.14, now + 0.01, fxGain);
        },
        'space-astronaut': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                noiseAt('bandpass', 2200, 1800, 1.8, 0.05, 0.13, now, fxGain);
                toneAt('sine', 2475, 2475, 0.08, 0.12, now + 0.045, fxGain);
                noiseAt('bandpass', 2000, 1600, 2.0, 0.045, 0.10, now + 0.13, fxGain);
            } else {
                const hi = 1650 + (keyToggle % 3) * 260;
                fmKey(hi, 1.5, 1.8, 0.06, 0.09, 0);
                toneAt('sine', hi * 1.15, 540, 0.06, 0.08, now, fxGain);
            }
        },
        'wise-owl': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                toneAt('sine', 466, 435, 0.14, 0.13, now, fxGain, 900);
                toneAt('sine', 455, 392, 0.24, 0.14, now + 0.16, fxGain, 900);
            } else {
                const pitches = [690, 740, 640];
                fmKey(pitches[keyToggle % 3], 1.47, 1.9, 0.065, 0.14, 0);
                noiseAt('bandpass', 2600, 1800, 1.4, 0.03, 0.07, now + 0.01, fxGain);
            }
        },
        'moon-witch': (sp) => {
            const now = ctx.currentTime;
            const notes = sp ? [76, 79, 83, 88] : [76 + (keyToggle % 4) * 2, 83 + (keyToggle % 3) * 2];
            notes.forEach((m, i) => stringAt('harp', m, 0.13, now + i * 0.025, fxGain));
            if (sp) toneAt('sine', 240, 620, 0.08, 0.11, now + 0.02, fxGain);
        },
        'fox-chibi': (sp) => {
            const now = ctx.currentTime;
            fmKey(sp ? 1180 : 1450, 1.62, 2.4, 0.06, 0.13, 0);
            stringAt('zither', sp ? 62 : (69 + (keyToggle % 4) * 2), 0.14, now + 0.015, fxGain);
        },
        'sakura-bunny': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                pianoAt(77, 0.17, now, fxGain);
                pianoAt(81, 0.19, now + 0.06, fxGain);
            } else {
                const f0 = 310 + (keyToggle % 3) * 35;
                toneAt('sine', f0, f0 * 1.85, 0.09, 0.13, now, fxGain);
            }
        },
        'ocean-shark': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                pianoAt(48, 0.22, now, fxGain);
                pianoAt(55, 0.20, now + 0.08, fxGain);
            } else {
                [0, 0.028, 0.056].forEach((d, i) => {
                    const bf = 230 + i * 105 + (keyToggle % 2) * 40;
                    toneAt('sine', bf, bf * 2.05, 0.05, 0.10, now + d, fxGain);
                });
            }
        },
        'gangster-pawn': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                noiseAt('bandpass', 1600, 3200, 2.2, 0.075, 0.16, now, fxGain);
                fmKey(2349.3, 2.41, 1.8, 0.36, 0.14, 0.065);
            } else {
                noiseAt('bandpass', 3400, 1800, 2.6, 0.024, 0.19, now, fxGain);
                fmKey(420 + (keyToggle % 3) * 35, 3.1, 2.1, 0.03, 0.12, 0);
                toneAt('triangle', 145, 70, 0.032, 0.14, now, fxGain);
            }
        },
        'ice-penguin': (sp) => {
            const now = ctx.currentTime;
            noiseAt('bandpass', 1800 + (keyToggle % 2) * 350, 950, 1.4, 0.05, 0.14, now, fxGain);
            pianoAt(sp ? 84 : (76 + (keyToggle % 4) * 2), 0.14, now + 0.01, fxGain);
        },
        'ai-robot': (sp) => {
            const now = ctx.currentTime;
            const pool = [720, 980, 1320, 1760, 2180, 620, 1540];
            const count = sp ? 5 : 3;
            for (let i = 0; i < count; i++) {
                const f1 = pool[(keyToggle + i * 2) % pool.length];
                const f2 = pool[(keyToggle + i * 3 + 1) % pool.length];
                toneAt('sine', f1, f2, 0.03, 0.10, now + i * 0.03, fxGain);
            }
        },
        'black-cat': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                toneAt('triangle', 620, 900, 0.11, 0.11, now, fxGain, 1700);
                toneAt('triangle', 900, 510, 0.18, 0.11, now + 0.09, fxGain, 1500);
            } else {
                pianoAt(69 + (keyToggle % 5) * 2, 0.16, now, fxGain);
            }
        },
        'noel-snowman': (sp) => {
            const now = ctx.currentTime;
            noiseAt('highpass', 6000, 6000, 1.2, 0.04, 0.065, now, fxGain);
            if (sp) {
                [72, 76, 79].forEach((m, i) => pianoAt(m, 0.15, now + i * 0.055, fxGain));
            } else {
                pianoAt(72 + (keyToggle % 5) * 2, 0.14, now, fxGain);
            }
        },
        'tet-lion': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                toneAt('sine', 155, 58, 0.20, 0.20, now, fxGain);
                [65, 69, 72, 77].forEach((m, i) => stringAt('zither', m, 0.14, now + i * 0.025, fxGain));
            } else {
                const pent = [65, 67, 69, 72, 74];
                stringAt('zither', pent[keyToggle % pent.length], 0.15, now, fxGain);
            }
        },
        'code-cat': (sp) => {
            const now = ctx.currentTime;
            const bodyFreq = sp ? 115 : (168 + (Math.random() - 0.5) * 22);
            toneAt('triangle', bodyFreq, bodyFreq * 0.56, sp ? 0.068 : 0.048, sp ? 0.22 : 0.17, now, fxGain, 880);
            noiseAt('bandpass', sp ? 1650 : 2400, 1400, 2.8, 0.022, 0.16, now, fxGain);
        },
        'pixel-knight': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                toneAt('square', 987.77, 987.77, 0.06, 0.07, now, fxGain, 3200);
                toneAt('square', 1318.5, 1318.5, 0.18, 0.07, now + 0.06, fxGain, 3200);
            } else {
                const steps = [440, 523.25, 587.33, 659.25, 783.99];
                const f = steps[keyToggle % steps.length];
                toneAt('square', f, f * 1.18, 0.045, 0.06, now, fxGain, 2600);
            }
        },
        'cloud-whale': (sp) => {
            const now = ctx.currentTime;
            const chordNotes = sp ? [65, 69, 72, 76] : [65 + (keyToggle % 5) * 2];
            chordNotes.forEach((m, i) => stringAt('harp', m, 0.15, now + i * 0.03, fxGain));
        },
        'halloween-pumpkin': (sp) => {
            const now = ctx.currentTime;
            const notes = [69, 72, 76, 77, 81];
            if (sp) {
                [69, 72, 76, 81].forEach((m, i) => pianoAt(m, 0.14, now + i * 0.04, fxGain));
            } else {
                fmKey(m2f(notes[keyToggle % notes.length]), 2.0, 1.1, 0.08, 0.11, 0);
            }
        },
        'midautumn-carp': (sp) => {
            const now = ctx.currentTime;
            const pent = [67, 69, 71, 74, 76];
            if (sp) {
                [67, 71, 74, 79].forEach((m, i) => stringAt('zither', m, 0.14, now + i * 0.028, fxGain));
            } else {
                stringAt('zither', pent[keyToggle % pent.length], 0.15, now, fxGain);
            }
        },
        'valentine-cupid': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                [65, 69, 72, 76].forEach((m, i) => stringAt('guitar', m, 0.15, now + i * 0.032, fxGain));
            } else {
                const rom = [65, 69, 72, 74, 76];
                stringAt('guitar', rom[keyToggle % rom.length], 0.16, now, fxGain);
            }
        },
        'summer-corgi': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                [60, 64, 67, 72].forEach((m, i) => stringAt('ukulele', m, 0.14, now + i * 0.02, fxGain));
            } else {
                const uke = [60, 64, 67, 69, 72];
                stringAt('ukulele', uke[keyToggle % uke.length], 0.16, now, fxGain);
            }
        },
        'onsen-capybara': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                toneAt('sine', 420, 260, 0.08, 0.16, now, fxGain, 1200);
                [64, 69, 71, 76].forEach((m, i) => stringAt('zither', m, 0.13, now + i * 0.032, fxGain));
            } else {
                const drop = [520, 587, 659, 740, 830];
                const f = drop[keyToggle % drop.length];
                toneAt('sine', f * 0.85, f * 1.15, 0.055, 0.11, now, fxGain, 1600);
            }
        },
        'matcha-panda': (sp) => {
            const now = ctx.currentTime;
            const bodyFreq = sp ? 128 : (182 + (keyToggle % 3) * 14);
            toneAt('triangle', bodyFreq, bodyFreq * 0.6, sp ? 0.06 : 0.045, sp ? 0.19 : 0.15, now, fxGain, 950);
            pianoAt(sp ? 74 : (67 + (keyToggle % 4) * 2), 0.11, now + 0.01, fxGain);
        },
        'saigon-coffee': (sp) => {
            const now = ctx.currentTime;
            if (sp) {
                // Warm Vietnamese pentatonic Đàn Tranh pluck + iced glass clink
                stringAt('zither', 79, 0.14, now, fxGain);
                stringAt('zither', 84, 0.11, now + 0.055, fxGain);
                pianoAt(76, 0.09, now + 0.02, fxGain);
            } else {
                const clink = [72, 74, 76, 79, 81];
                fmKey(m2f(clink[keyToggle % clink.length]), 2.6, 0.85, 0.055, 0.09, 0);
                toneAt('triangle', 155, 85, 0.035, 0.12, now, fxGain, 800);
            }
        }
    };

    // ========================================================
    // PART 2: 21 HARDWARE-SCHEDULED VELVET BGM ARRANGEMENTS
    // Every `tick(s, t)` receives exact hardware timestamp `t`!
    // ========================================================
    const BGM_ENGINES = {
        // 1. Jade Dragon: AUDIO v2 (Batch 2) — 128-Step 100% Acoustic Pentatonic Guzheng & Deep Bamboo Xiao (~34.6s)
        // Zero synth pads! Deep plucked Guzheng bass strings + An-Yin bends + Gua-Zou glissandos + gentle D4-D5 Bamboo Xiao!
        'jade-dragon': {
            sec: 0.27, len: 128,
            tick: (s, t) => {
                const bars = [
                    { bass: 50, c: [50, 57, 62, 65] }, { bass: 46, c: [46, 53, 58, 62] },
                    { bass: 43, c: [43, 50, 55, 60] }, { bass: 45, c: [45, 52, 57, 60] },
                    { bass: 38, c: [50, 57, 62, 65] }, { bass: 46, c: [46, 53, 58, 62] },
                    { bass: 41, c: [41, 48, 53, 60] }, { bass: 48, c: [48, 55, 60, 62] },
                    { bass: 34, c: [46, 53, 58, 65] }, { bass: 36, c: [48, 55, 60, 67] },
                    { bass: 33, c: [45, 52, 57, 64] }, { bass: 38, c: [50, 57, 62, 69] },
                    { bass: 43, c: [43, 50, 55, 62] }, { bass: 41, c: [41, 48, 53, 60] },
                    { bass: 43, c: [43, 50, 55, 60] }, { bass: 45, c: [45, 52, 57, 60] }
                ];
                const bar = Math.floor(s / 8);
                const sub = s % 8;
                const mov = Math.floor(s / 32);
                const b = bars[bar];
                const human = (sub === 0) ? 0 : (sub % 2 === 1 ? 0.012 : 0.005);
                const isEdge = (bar === 0 || bar >= 14);

                // Plucked Guzheng bass string
                if (sub === 0) {
                    guzhengAt(b.bass, isEdge ? 0.16 : (mov === 2 ? 0.22 : 0.19), t);
                    if (mov === 1 || mov === 2) guzhengAt(b.c[1], 0.125, t + 0.045);
                }

                // Rippling Guzheng accompaniment
                const zVol = isEdge ? 0.118 : (mov === 2 ? 0.150 : 0.135);
                if (sub === 1) guzhengAt(b.c[1] + 12, zVol * 0.85, t + human);
                if (sub === 2) guzhengAt(b.c[2] + 12, zVol, t + human);
                if (sub === 4) guzhengAt(b.c[3] + 12, zVol * 0.94, t + human);
                if (sub === 6) guzhengAt(b.c[2] + 12, zVol * 0.84, t + human);

                // Ch.1: Solo Guzheng melody with An-Yin pressed bends
                const zMel1 = {
                    2: [74, 0], 5: [77, -1], 6: [74, 0],
                    10: [72, 0], 13: [74, -2], 14: [69, 0],
                    18: [72, 0], 21: [74, 0], 22: [77, -1],
                    26: [74, 0], 29: [72, 0]
                };
                if (zMel1[s]) guzhengAt(zMel1[s][0], s === 2 ? 0.145 : 0.168, t + human, zMel1[s][1]);

                // Ch.2: Gentle deep Bamboo Xiao floating behind Guzheng (balanced 0.72 ratio baked in)
                if (s === 32) bambooXiaoPhrase([[67, 0], [65, 0.20], [62, 0.42]], 2.15, 0.066, t);
                if (s === 40) bambooXiaoPhrase([[65, 0], [67, 0.22], [69, 0.46]], 2.15, 0.068, t);
                if (s === 48) bambooXiaoPhrase([[69, 0], [67, 0.22], [65, 0.44]], 2.05, 0.068, t);
                if (s === 56) bambooXiaoPhrase([[65, 0], [67, 0.24]], 2.20, 0.065, t);

                // Ch.3: Gua-Zou Guzheng Glissandos + Soaring Xiao
                if (s === 64) guzhengGlissAt([58, 62, 65, 69, 74, 77], 0.195, t, 0.032);
                if (s === 72) guzhengGlissAt([60, 62, 64, 67, 72, 76], 0.190, t, 0.032);
                if (s === 80) guzhengGlissAt([57, 60, 64, 67, 72, 76], 0.195, t, 0.032);
                if (s === 88) guzhengGlissAt([62, 65, 69, 72, 74, 77], 0.200, t, 0.034);

                if (s === 66) bambooXiaoPhrase([[69, 0], [72, 0.22], [74, 0.46]], 2.1, 0.074, t);
                if (s === 74) bambooXiaoPhrase([[74, 0], [72, 0.24]], 2.0, 0.071, t);
                if (s === 82) bambooXiaoPhrase([[72, 0], [69, 0.22]], 2.0, 0.072, t);
                if (s === 90) bambooXiaoPhrase([[67, 0], [65, 0.22], [62, 0.45]], 2.15, 0.066, t);

                // Ch.4: Xiao fades into mist -> Solo Guzheng glides back to Bar 0
                if (s === 96)  bambooXiaoPhrase([[65, 0], [62, 0.26]], 2.15, 0.059, t);
                if (s === 104) bambooXiaoPhrase([[62, 0], [60, 0.28]], 2.25, 0.052, t);

                if (s === 114) guzhengAt(74, 0.142, t + human, -2);
                if (s === 118) guzhengAt(72, 0.132, t + human);
                if (s === 122) guzhengAt(69, 0.125, t + human);
                if (s === 126) guzhengAt(72, 0.120, t + human);
            }
        },
        // 2. Fire Phoenix: Majestic Cinematic Felt Piano + Concert Harp + Warm Swelling Pad
        'fire-phoenix': {
            sec: 0.24, len: 32,
            tick: (s, t) => {
                const bars = [[50, 57, 62, 65], [46, 53, 58, 62], [53, 60, 65, 69], [48, 55, 60, 64]];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                if (sub === 0) {
                    warmPadAt([c[0], c[1], c[2]], 1.9, 0.07, t);
                    softKickAt(0.12, t);
                    pianoAt(c[0] - 12, 0.14, t);
                }
                const arp = [0, 1, 2, 3, 2, 1, 2, 3];
                stringAt('harp', c[arp[sub]], 0.085, t);
                const anthem = { 0: 74, 3: 77, 6: 81, 8: 79, 12: 77, 16: 81, 20: 84, 24: 79, 28: 76 };
                if (anthem[s]) pianoAt(anthem[s], 0.16, t);
            }
        },
        // 3. Space Astronaut: AUDIO v2 (Batch 4) — 128-Step Cosmic Sci-Fi Nebula Ambient (~28.2s)
        // Analog filter-swept Space Pad + Stereo Glass Starlight Arp + Deep Orbit Sub-Bass + Dual-Octave Cosmic Bells
        'space-astronaut': {
            sec: 0.22, len: 128,
            tick: (s, t) => {
                const bars = [
                    { r: 45, c: [45, 52, 57, 64], sub: null }, { r: 41, c: [41, 48, 53, 60], sub: null },
                    { r: 48, c: [48, 55, 60, 67], sub: null }, { r: 43, c: [43, 50, 55, 62], sub: null },
                    { r: 45, c: [45, 52, 59, 64], sub: 33 },   { r: 41, c: [41, 48, 55, 60], sub: 41 },
                    { r: 48, c: [48, 55, 62, 67], sub: 36 },   { r: 43, c: [43, 50, 57, 62], sub: 43 },
                    { r: 41, c: [41, 48, 55, 64], sub: 41 },   { r: 43, c: [43, 50, 57, 64], sub: 43 },
                    { r: 40, c: [40, 47, 54, 62], sub: 40 },   { r: 45, c: [45, 52, 59, 64], sub: 33 },
                    { r: 50, c: [50, 57, 60, 64], sub: 38 },   { r: 41, c: [41, 48, 55, 60], sub: 41 },
                    { r: 40, c: [40, 47, 52, 59], sub: null }, { r: 43, c: [43, 50, 55, 60], sub: null }
                ];
                const bar = Math.floor(s / 8);
                const sub = s % 8;
                const mov = Math.floor(s / 32);
                const b = bars[bar];
                const isEdge = (bar === 0 || bar >= 14);

                if (sub === 0) {
                    const padVol = isEdge ? 0.048 : (mov === 2 ? 0.082 : 0.065);
                    const bright = isEdge ? 750 : (mov === 2 ? 1550 : (mov === 1 ? 1150 : 880));
                    spacePadAt(b.c, 2.05, padVol, t, bright);
                    if (b.sub) softSubBassAt(b.sub, 1.85, (bar === 4 || bar === 13) ? 0.105 : 0.138, t);
                }

                const pat = [12, 16, 19, 24, 19, 16, 19, 24];
                const arpVol = isEdge ? 0.040 : (mov === 2 ? 0.062 : 0.050);
                const arpCut = isEdge ? 1400 : (mov === 2 ? 3200 : (mov === 1 ? 2300 : 1750));
                if (!isEdge || sub % 2 === 0) spacePluckAt(b.r + pat[sub], 0.72, arpVol, t, arpCut);

                const bell1 = { 4: 76, 12: 72, 20: 79, 28: 74 };
                if (bell1[s]) spacePluckAt(bell1[s], 1.65, 0.052, t, 2200);

                const bell2 = { 32: 76, 36: 79, 40: 81, 44: 76, 48: 79, 52: 84, 56: 83, 60: 79 };
                if (bell2[s]) spacePluckAt(bell2[s], 1.85, 0.068, t, 2800);

                const bell3 = {
                    64: [81, 69], 68: [84, 72], 72: [83, 71], 76: [86, 74],
                    80: [88, 76], 84: [86, 74], 88: [84, 72], 92: [81, 69]
                };
                if (bell3[s]) {
                    spacePluckAt(bell3[s][0], 2.1, 0.075, t, 3600);
                    spacePluckAt(bell3[s][1], 2.1, 0.058, t + 0.02, 2200);
                }

                const bell4 = { 96: 81, 100: 79, 104: 76, 108: 72, 114: 74, 122: 72 };
                if (bell4[s]) spacePluckAt(bell4[s], 1.9, bar >= 14 ? 0.048 : 0.060, t, 2000);
            }
        },
        // 4. Wise Owl: Peaceful Fingerpicked Nylon Guitar & Nocturnal Felt Piano
        'wise-owl': {
            sec: 0.27, len: 32,
            tick: (s, t) => {
                const bars = [[52, 59, 64, 67], [48, 55, 60, 64], [45, 52, 57, 64], [47, 54, 59, 66]];
                const c = bars[Math.floor(s / 8)];
                const pick = [0, 1, 2, 3, 2, 1, 2, 1];
                stringAt('guitar', c[pick[s % 8]], s % 8 === 0 ? 0.13 : 0.085, t);
                const mel = { 2: 76, 6: 74, 10: 72, 14: 71, 18: 69, 22: 72, 26: 71 };
                if (mel[s]) pianoAt(mel[s], 0.14, t);
            }
        },
        // 5. Moon Witch: AUDIO v2 (Batch 1) — 96-Step 3/4 Enchanted Fantasy Waltz (~23.0s)
        // Ch.1 (0..23): Music-Box Celesta & Harp Waltz in Em -> Ch.2 (24..47): Relative Major Lift (Gmaj7) + Piano duet
        // Ch.3 (48..71): Shooting-Star Ocarina (softFluteAt) -> Ch.4 (72..95): Bass-free Harp & B7 whisper loop back to Em9
        'moon-witch': {
            sec: 0.24, len: 96,
            tick: (s, t) => {
                const bars = [
                    // Ch.1: Hộp Nhạc Ánh Trăng (0..3)
                    { c: [52, 59, 64, 66], bass: null },
                    { c: [48, 55, 60, 64], bass: 36 },
                    { c: [45, 52, 57, 64], bass: 33 },
                    { c: [47, 54, 57, 64], bass: 35 },
                    // Ch.2: Bay Giữa Trời Sao — Relative Major Lift (4..7)
                    { c: [43, 50, 59, 66], bass: 43 },
                    { c: [50, 57, 62, 66], bass: 38 },
                    { c: [52, 59, 64, 67], bass: 40 },
                    { c: [48, 55, 60, 64], bass: 36 },
                    // Ch.3: Gió Sao Băng — Ghibli Waltz + Ocarina (8..11)
                    { c: [45, 52, 57, 64], bass: 33 },
                    { c: [50, 57, 60, 66], bass: 38 },
                    { c: [43, 50, 59, 66], bass: 43 },
                    { c: [48, 55, 60, 64], bass: 36 },
                    // Ch.4: Xoay Váy Khép Vòng (12..15)
                    { c: [45, 52, 57, 64], bass: 33 },
                    { c: [48, 55, 60, 64], bass: 36 },
                    { c: [47, 54, 57, 64], bass: null },
                    { c: [47, 54, 59, 63], bass: null }
                ];
                const bar = Math.floor(s / 6);
                const beat = s % 6;
                const mov = Math.floor(s / 24);
                const b = bars[bar];

                // 3/4 Harp Waltz lilt (matched soft edge on Bar 0 & Bars 14-15)
                const pat = [0, 1, 2, 3, 2, 1];
                const isQuietEdge = (bar === 0 || bar >= 14);
                const harpBase = isQuietEdge ? 0.058 : (mov === 2 ? 0.080 : 0.072);
                const harpVol = beat === 0 ? harpBase * 1.15 : ((beat === 2 || beat === 4) ? harpBase * 0.92 : harpBase * 0.78);
                stringAt('harp', b.c[pat[beat]] + 12, harpVol, t);

                // Waltz Bass & Velvet Pad
                if (beat === 0) {
                    if (b.bass) {
                        const bassVol = bar === 1 ? 0.090 : (bar === 13 ? 0.085 : 0.118);
                        bassAt(b.bass, 1.32, bassVol, t);
                    }
                    if (bar >= 1 && bar <= 13) {
                        const padVol = (bar === 1 || bar === 13) ? 0.028 : (mov === 2 ? 0.052 : 0.042);
                        warmPadAt([b.c[1], b.c[2]], 1.48, padVol, t, 0.55);
                    }
                }

                if (mov === 1 && (beat === 2 || beat === 4)) {
                    pianoAt(b.c[2] + 12, 0.062, t);
                }

                // Ch.1: Music-Box Celesta
                const m1 = { 2: 76, 4: 79, 6: 83, 9: 81, 11: 79, 12: 81, 15: 79, 17: 76, 18: 78, 21: 79 };
                if (m1[s]) celestaAt(m1[s], 0.95, s === 2 ? 0.048 : 0.062, t);

                // Ch.2: Relative Major Lift — Felt Piano + Celesta Duet
                const m2 = { 24: 83, 27: 81, 29: 79, 30: 81, 33: 83, 35: 86, 36: 83, 39: 79, 41: 76, 42: 79, 45: 81 };
                if (m2[s]) {
                    pianoAt(m2[s], 0.145, t);
                    celestaAt(m2[s], 0.85, 0.040, t + 0.012);
                }

                // Ch.3: Shooting-Star Ocarina + Piano Harmony
                const flute3 = {
                    48: [76, 1.25, 74],
                    54: [78, 0.70, 0], 57: [76, 0.65, 0],
                    60: [79, 1.25, 76],
                    66: [76, 0.75, 0], 69: [74, 0.65, 0]
                };
                if (flute3[s]) {
                    softFluteAt(flute3[s][0], flute3[s][1], 0.068, t, flute3[s][2]);
                    pianoAt(flute3[s][0] + 12, 0.115, t + 0.015);
                }

                // Ch.4: Spinning Turnaround easing softly back into Em9
                const m4 = {
                    72: [81, true], 75: [79, false],
                    78: [76, true], 81: [74, false],
                    84: [76, false], 87: [74, false],
                    90: [75, false]
                };
                if (m4[s]) {
                    const fade = s === 90 ? 0.044 : (s >= 84 ? 0.052 : 0.058);
                    if (m4[s][1]) pianoAt(m4[s][0], 0.12, t);
                    celestaAt(m4[s][0], 1.05, fade, t + 0.01);
                }
            }
        },
        // 6. Fox Chibi: FIXED! Mellow Spirited-Away Twilight (Warm Koto + Felt Piano + Soft Ocarina)
        'fox-chibi': {
            sec: 0.25, len: 32,
            tick: (s, t) => {
                // Warm consonant Japanese pentatonic (Dm9 - Bbmaj7 - Cadd9 - Am7) - zero harsh half-steps!
                const bars = [[50, 57, 60, 65], [46, 53, 58, 62], [48, 55, 60, 64], [45, 52, 57, 60]];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                if (sub === 0) {
                    pianoChordAt(c, 0.13, t, 0.035);
                    warmPadAt([c[0], c[1], c[2]], 1.9, 0.048, t);
                }
                const pat = [0, 1, 2, 3, 2, 1, 2, 3];
                stringAt('zither', c[pat[sub]] + 12, 0.075, t);
                const twilight = { 2: [74, 1.0, 72], 6: [72, 0.6], 8: [69, 1.2], 18: [72, 0.9, 69], 22: [74, 0.7], 24: [69, 1.4] };
                if (twilight[s]) softFluteAt(twilight[s][0], twilight[s][1], 0.062, t, twilight[s][2]);
            }
        },
        // 7. Sakura Bunny: Flowing Yiruma-Style Spring Felt Grand Piano & Acoustic Guitar
        'sakura-bunny': {
            sec: 0.23, len: 32,
            tick: (s, t) => {
                const bars = [[53, 60, 65, 69], [55, 62, 67, 71], [52, 59, 64, 67], [57, 64, 69, 72]];
                const c = bars[Math.floor(s / 8)];
                const pat = [0, 1, 2, 3, 2, 1, 2, 3];
                pianoAt(c[pat[s % 8]], s % 8 === 0 ? 0.13 : 0.085, t);
                const spring = { 0: 77, 2: 79, 4: 81, 6: 84, 8: 83, 12: 79, 16: 76, 18: 79, 20: 81, 24: 77, 28: 76 };
                if (spring[s]) pianoAt(spring[s], 0.16, t + 0.008);
            }
        },
        // 8. Ocean Shark: FIXED! Deep Bioluminescent Ocean (Felt Piano + Harp + Warm Sub-Pad + Tide)
        'ocean-shark': {
            sec: 0.26, len: 32,
            tick: (s, t) => {
                if (s === 0) noiseAt('lowpass', 380, 200, 0.7, 3.4, 0.032, t, bgmGain);
                const bars = [[48, 55, 60, 63], [44, 51, 56, 60], [51, 58, 63, 67], [46, 53, 58, 62]]; // Cm9 - Abmaj7 - Ebmaj7 - Bb6
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                if (sub === 0) {
                    bassAt(c[0] - 12, 2.0, 0.14, t);
                    warmPadAt([c[0], c[1], c[2]], 2.1, 0.062, t);
                }
                const wave = [0, 1, 2, 3, 2, 1, 2, 3];
                stringAt('harp', c[wave[sub]] + 12, 0.075, t);
                const deep = { 0: 72, 4: 74, 8: 75, 12: 72, 16: 79, 20: 77, 24: 74, 28: 70 };
                if (deep[s]) pianoAt(deep[s], 0.15, t);
            }
        },
        // 9. Gangster Pawn: AUDIO v2 (Batch 2) — 96-Step 12/8 Noir Jazz Quartet + Cane-Reed Saxophone Spotlight (~23.0s)
        // 1. Piano Trio Groove (0..23) -> 2. Call & Response (24..47) -> 3. Tongued Reed-Sax Spotlight (48..71) -> 4. Trio Return & Loop (72..95)
        'gangster-pawn': {
            sec: 0.24, len: 96,
            tick: (s, t) => {
                const bars = [
                    { c: [48, 55, 58, 62], b1: 36, b2: 43 }, { c: null,             b1: 34, b2: 41 },
                    { c: [53, 56, 60, 63], b1: 41, b2: 44 }, { c: [55, 60, 62, 65], b1: 43, b2: 38 },
                    { c: [48, 55, 58, 62], b1: 36, b2: 39 }, { c: [51, 55, 58, 62], b1: 39, b2: 43 },
                    { c: [53, 56, 60, 63], b1: 41, b2: 44 }, { c: [55, 59, 63, 65], b1: 43, b2: 38 },
                    { c: [56, 60, 67],     b1: 44, b2: 39 }, { c: [55, 59, 63],     b1: 43, b2: 38 },
                    { c: [48, 55, 58],     b1: 36, b2: 43 }, { c: [48, 52, 58],     b1: 36, b2: 40 },
                    { c: [53, 56, 60, 63], b1: 41, b2: 39 }, { c: [50, 56, 60, 65], b1: 38, b2: 41 },
                    { c: [55, 59, 63, 65], b1: 43, b2: 39 }, { c: [55, 60, 62, 65], b1: 43, b2: 38 }
                ];
                const bar = Math.floor(s / 6);
                const sub = s % 6;
                const mov = Math.floor(s / 24);
                const b = bars[bar];

                // Walking Upright Contrabass & Wire Brush Swing
                if (sub === 0) {
                    uprightBassAt(b.b1, 0.70, bar === 15 ? 0.175 : 0.190, t);
                    jazzBrushAt(0.032, 0.16, t, true);
                } else if (sub === 3) {
                    uprightBassAt(b.b2, 0.66, bar === 15 ? 0.162 : 0.178, t);
                    jazzBrushAt(0.026, 0.13, t, true);
                } else if (sub === 5) {
                    jazzBrushAt(0.020, 0.045, t, false);
                }

                // Smoky Left-Hand Jazz Piano Comping (shell voicings during Part 3 Sax Spotlight)
                if (sub === 0 && b.c) {
                    const cVol = mov === 2 ? 0.110 : ((bar === 0 || bar >= 14) ? 0.128 : 0.142);
                    pianoChordAt(b.c, cVol, t, 0.028);
                } else if (sub === 4 && b.c && mov !== 2 && bar % 2 === 1) {
                    pianoChordAt([b.c[0], b.c[1], b.c[2]], 0.075, t, 0.016);
                }

                // Part 1: Pure Piano Trio + Motor Vibraphone Hook
                const p1 = { 2: 79, 4: 77, 6: 75, 9: 72, 14: 75, 16: 77, 18: 79, 21: 77 };
                if (p1[s]) { pianoAt(p1[s], 0.155, t); vibesAt(p1[s], 1.05, 0.052, t + 0.008); }

                // Part 2: Piano Calls (Bars 4-5) -> Tongued Reed-Saxophone Answers (Bars 6-7)
                const p2 = { 26: 82, 28: 79, 30: 77, 33: 75 };
                if (p2[s]) { pianoAt(p2[s], 0.158, t); vibesAt(p2[s], 1.05, 0.054, t + 0.008); }
                const sax2 = { 36: [67, 0.22, -45], 37: [69, 0.22, 0], 38: [70, 0.26, 0], 39: [67, 0.92, -30] };
                if (sax2[s]) saxNoteAt(sax2[s][0], sax2[s][1], 0.088, t, sax2[s][2]);

                // Part 3: Cane-Reed Saxophone Spotlight
                const sax3 = {
                    48: [67, 0.20, -40], 49: [70, 0.20, 0], 50: [72, 0.22, 0], 51: [75, 0.85, -60],
                    55: [74, 0.22, 0], 56: [72, 0.20, 0], 57: [71, 0.24, 0], 58: [67, 0.72, -35],
                    60: [75, 0.24, -55], 61: [74, 0.22, 0], 62: [72, 0.22, 0], 63: [70, 0.24, 0], 64: [67, 0.78, -30],
                    67: [66, 0.20, -40], 68: [65, 0.22, 0], 69: [63, 0.62, 0]
                };
                if (sax3[s]) saxNoteAt(sax3[s][0], sax3[s][1], 0.092, t, sax3[s][2]);
                if (s === 70) vibesAt(79, 1.15, 0.052, t);

                // Part 4: Trio Reprise & Seamless Bass Turnaround
                const p4 = { 74: 79, 76: 77, 78: 75, 81: 72, 85: 74, 88: 75, 90: 74 };
                if (p4[s]) {
                    const hush = s >= 85 ? 0.130 : 0.150;
                    pianoAt(p4[s], hush, t);
                    vibesAt(p4[s], 1.15, s >= 85 ? 0.044 : 0.050, t + 0.008);
                }
            }
        },
        // 10. Ice Penguin: Cozy Arctic Winter Felt Piano & Crystal Music-Box
        'ice-penguin': {
            sec: 0.23, len: 32,
            tick: (s, t) => {
                const bars = [[48, 55, 60, 64], [45, 52, 57, 60], [53, 60, 65, 69], [43, 50, 55, 59]];
                const c = bars[Math.floor(s / 8)];
                const pat = [0, 1, 2, 3, 2, 1, 2, 3];
                pianoAt(c[pat[s % 8]], 0.085, t);
                const snow = { 0: 76, 3: 79, 6: 84, 8: 81, 12: 76, 16: 77, 19: 81, 22: 79, 24: 74 };
                if (snow[s]) {
                    pianoAt(snow[s], 0.14, t);
                    celestaAt(snow[s], 0.7, 0.045, t);
                }
            }
        },
        // 11. AI Robot: [CLEAN FUTURISTIC ELECTRO] Smooth Ambient Pluck & Warm Sub
        'ai-robot': {
            sec: 0.16, len: 32,
            tick: (s, t) => {
                if (s % 8 === 0) {
                    softKickAt(0.14, t);
                    const roots = [40, 43, 45, 48];
                    bassAt(roots[Math.floor(s / 8)], 1.1, 0.13, t);
                }
                if (s % 4 === 2) softBrushAt(0.022, 0.025, t);
                const arp = [64, 67, 71, 76, 74, 71, 67, 71];
                celestaAt(arp[s % 8], 0.28, 0.052, t);
            }
        },
        // 12. Black Cat: AUDIO v2 PILOT #1 — 144-Step Natural Nocturne (Ebb & Flow + 2-Bar Rain Breath Loop, ~41s)
        // 1. Tĩnh lặng (0..31): Soft dark Dm9 opening (no loop jolt) + rain + Pad blooms early on Bar 3
        // 2. Ấm áp (32..63): Seamless melodic continuation + warm Cello-Pad
        // 3. Khoảng thở (64..95): Textural thinning — sparse floating notes & distant Celesta over rain
        // 4. Nở rộ êm (96..127): 4-octave register expanse + deep bowed sub-bass + held peak E6
        // 5. Lắng đọng (128..143): 2-bar rain breath tail easing invisibly back into Bar 0
        'black-cat': {
            sec: 0.285, len: 144,
            tick: (s, t) => {
                // Soft continuous midnight rain (slightly more present during Section 5 stillness)
                if (s % 2 === 0) {
                    const rainVol = s >= 128 ? 0.024 : 0.021;
                    noiseAt('bandpass', 2200 + Math.random() * 600, 1550, 0.85, 0.28, rainVol, t, bgmGain);
                }

                const bars = [
                    // 1. Tĩnh lặng (0..3) — Bar 0 uses warm dark voicing [50,57,60,64] for zero loop jolt
                    { c: [50, 57, 60, 64] },
                    { c: [43, 50, 57, 59, 64] },
                    { c: [48, 55, 59, 62, 67] },
                    { c: [41, 48, 55, 57, 64] },
                    // 2. Ấm áp (4..7)
                    { c: [50, 57, 60, 64, 69] },
                    { c: [43, 50, 57, 59, 64] },
                    { c: [48, 55, 59, 62, 67] },
                    { c: [45, 52, 55, 59, 64] },
                    // 3. Khoảng thở (8..11)
                    { c: [53, 60, 64, 69] },
                    { c: [52, 59, 62, 67] },
                    { c: [50, 57, 60, 64] },
                    { c: [50, 55, 60, 64] },
                    // 4. Nở rộ êm (12..15)
                    { c: [48, 55, 59, 64, 67], deepBass: 36 },
                    { c: [41, 48, 53, 57, 64], deepBass: 41 },
                    { c: [50, 57, 60, 64, 69], deepBass: 38 },
                    { c: [40, 47, 52, 55, 62], deepBass: 40 },
                    // 5. Lắng đọng — 2-Bar Rain Breath Tail (16..17)
                    { c: [41, 48, 55, 57, 64], deepBass: null },
                    { c: [45, 52, 55, 59, 64], deepBass: null }
                ];

                const bar = Math.floor(s / 8);
                const sub = s % 8;
                const mov = s >= 128 ? 4 : Math.floor(s / 32);
                const b = bars[bar];
                const rubato = (sub === 0) ? 0 : (sub % 2 === 1 ? 0.014 : 0.006);

                // Left-hand harmonic cushion (Bar 0 matches Bar 17's soft roll & volume)
                if (sub === 0) {
                    let vol = 0.14;
                    let roll = 0.044;
                    if (bar === 0) { vol = 0.112; roll = 0.068; }
                    else if (bar === 1) { vol = 0.128; roll = 0.052; }
                    else if (mov === 2) { vol = 0.115; roll = 0.068; }
                    else if (mov === 3) { vol = 0.155; roll = 0.055; }
                    else if (mov === 4) { vol = bar === 16 ? 0.116 : 0.105; roll = bar === 16 ? 0.078 : 0.075; }
                    pianoChordAt(b.c, vol, t, roll);
                } else if (bar < 3 && sub === 5) {
                    pianoAt(b.c[2], bar === 0 ? 0.052 : 0.062, t + rubato);
                } else if ((bar === 3 || mov === 1) && (sub === 3 || sub === 6)) {
                    pianoAt(b.c[sub === 3 ? 2 : 3], bar === 3 ? 0.058 : 0.066, t + rubato);
                } else if (mov === 3 && (sub === 3 || sub === 5)) {
                    if (bar < 15) pianoAt(b.c[sub === 3 ? 1 : 3], 0.068, t + rubato);
                }

                // Pad & Deep Expansive Bowed Sub-Bass
                if (bar === 3 && sub === 0) {
                    warmPadAt([53, 57, 64], 2.7, 0.022, t, 1.55);
                } else if (mov === 1 && sub === 0) {
                    const padVol = bar === 4 ? 0.036 : 0.048;
                    warmPadAt([b.c[0], b.c[2], b.c[3]], 2.6, padVol, t, bar === 4 ? 1.1 : 0.9);
                } else if (mov === 2 && sub === 0) {
                    warmPadAt([b.c[2], b.c[3]], 2.5, 0.032, t, 1.0);
                } else if (mov === 3 && sub === 0) {
                    const fade = bar === 15 ? 0.55 : (bar === 14 ? 0.80 : 1.0);
                    softSubBassAt(b.deepBass, bar === 15 ? 2.1 : 2.4, 0.135 * fade, t);
                    warmPadAt([b.deepBass + 12, b.c[1], b.c[3]], bar === 15 ? 2.3 : 2.6, 0.068 * fade, t, 0.75);
                } else if (bar === 16 && sub === 0) {
                    warmPadAt([53, 57, 64], 2.1, 0.020, t, 0.6);
                }

                // 1. Tĩnh lặng (0..31) — Soft stepwise entry D5 -> E5 -> D5
                const mel1 = {
                    2: [74], 4: [76], 6: [74],
                    10: [72], 13: [71], 14: [69],
                    18: [74, 72], 21: [76], 22: [79],
                    26: [76], 29: [74], 31: [72]
                };
                if (mel1[s]) {
                    const vol = (s === 2) ? 0.112 : ((s === 4 || s === 6) ? 0.126 : (s === 31 ? 0.12 : 0.142));
                    if (mel1[s][1]) pianoAt(mel1[s][1], 0.088, t);
                    pianoAt(mel1[s][0], vol, t + rubato + (mel1[s][1] ? 0.075 : 0));
                }

                // 2. Ấm áp (32..63) — Continuous melodic phrasing from Section 1
                const mel2 = {
                    32: [74], 35: [76, 69], 38: [77, 69],
                    42: [76, 67], 45: [74, 67], 46: [79, 71],
                    50: [81, 72], 53: [79, 71], 54: [76, 67],
                    58: [74, 67], 61: [72, 64]
                };
                if (mel2[s]) {
                    if (mel2[s][1]) pianoAt(mel2[s][1], s === 35 ? 0.078 : 0.095, t + rubato);
                    pianoAt(mel2[s][0], 0.146, t + rubato + (mel2[s][1] ? 0.018 : 0.008));
                }

                // 3. Khoảng thở (64..95) — Exposed floating high notes + distant Celesta
                const mel3 = {
                    66: [81], 70: [79],
                    74: [76], 78: [74],
                    82: [76], 85: [79], 86: [81],
                    90: [79]
                };
                if (mel3[s]) {
                    pianoAt(mel3[s][0], 0.132, t + rubato + 0.02);
                    if (s === 66 || s === 86 || s === 90) {
                        celestaAt(mel3[s][0] + 12, 1.4, 0.024, t + 0.06);
                    }
                }

                // 4. Nở rộ êm (96..127) — 4-octave expanse & held peak E6
                const mel4 = {
                    96: [84, 72], 100: [83, 71], 102: [81, 69],
                    104: [86, 74], 107: [88, 76], 110: [84, 72],
                    112: [81, 72], 116: [79, 71], 118: [76, 67],
                    120: [74], 123: [72], 125: [71]
                };
                if (mel4[s]) {
                    const isClimaxNote = (s === 107);
                    const vTop = bar === 15 ? 0.125 : (isClimaxNote ? 0.168 : 0.152);
                    if (mel4[s][1]) pianoAt(mel4[s][1], 0.105, t + rubato);
                    pianoAt(mel4[s][0], vTop, t + rubato + (isClimaxNote ? 0.032 : 0.018));
                    if (s === 96 || s === 107 || s === 112) {
                        celestaAt(mel4[s][0], 1.45, 0.028, t + 0.03);
                    }
                }

                // 5. Lắng đọng (128..143) — 2-bar rain breath back to Bar 0
                if (s === 131) {
                    pianoAt(69, 0.105, t + 0.02);
                    celestaAt(81, 1.6, 0.022, t + 0.05);
                }
                if (s === 139) {
                    pianoAt(72, 0.100, t + 0.02);
                }
            }
        },
        // 13. Noel Snowman: FIXED! Zero-Stutter Flowing Fireside Christmas Piano & Celesta Ballad!
        'noel-snowman': {
            sec: 0.23, len: 32, // Steady, silky-smooth flowing 4/4 cradle arpeggio (0% hiccup!)
            tick: (s, t) => {
                const bars = [
                    [48, 55, 60, 64], // Cmaj7
                    [45, 52, 57, 64], // Am9
                    [53, 60, 65, 69], // Fmaj7
                    [43, 50, 55, 62]  // G6
                ];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;

                // Continuous, seamless left-hand Felt Piano cradle arpeggio!
                const cradle = [0, 1, 2, 3, 2, 1, 2, 3];
                pianoAt(c[cradle[sub]], sub === 0 ? 0.135 : 0.082, t);
                if (sub === 0) warmPadAt([c[0], c[2], c[3]], 1.85, 0.055, t);

                // Flowing, heartwarming fireside Christmas melody (Piano + Celesta)
                const xmas = {
                    0: 76, 2: 79, 4: 76, 6: 72,
                    8: 76, 10: 79, 12: 81,
                    16: 81, 18: 79, 20: 77, 22: 76,
                    24: 74, 28: 79
                };
                if (xmas[s]) {
                    pianoAt(xmas[s], 0.165, t);
                    celestaAt(xmas[s] + 12, 0.85, 0.035, t);
                }
            }
        },
        // 14. Tet Lion: Flowing Spring Peach-Blossom Silk Zither, Felt Piano & Soft Flute
        'tet-lion': {
            sec: 0.23, len: 32,
            tick: (s, t) => {
                const bars = [[53, 60, 65, 69], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64]];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                const pat = [0, 1, 2, 3, 2, 1, 2, 3];
                stringAt('zither', c[pat[sub]], sub === 0 ? 0.115 : 0.075, t);
                if (sub === 0) warmPadAt([c[0], c[1], c[2]], 1.85, 0.05, t);
                const xuan = { 0: 77, 2: 81, 4: 79, 6: 77, 8: 74, 12: 77, 16: 79, 18: 81, 20: 84, 24: 79, 28: 77 };
                if (xuan[s]) {
                    pianoAt(xuan[s], 0.145, t);
                    if (s % 4 === 0) softFluteAt(xuan[s], 0.85, 0.048, t);
                }
            }
        },
        // 15. Code Cat: AUDIO v2 (Batch 1) — 128-Step Cozy Lo-Fi Hip-Hop Study Beat with Micro-Swing (~28.2s)
        // 1. Vinyl & Jazz Intro (0..31) -> 2. Boom-Bap Groove (32..63) -> 3. Neo-Soul Nylon Guitar Solo (64..95) -> 4. Drum-Drop Breathe (96..127)
        'code-cat': {
            sec: 0.22, len: 128,
            tick: (s, t) => {
                const bars = [
                    // 1. Vinyl & Jazz Intro (0..3)
                    { c: [53, 57, 60, 64, 67], root: 41 },
                    { c: [52, 55, 59, 62, 67], root: 40 },
                    { c: [50, 53, 57, 60, 64], root: 38 },
                    { c: [48, 52, 55, 59, 62], root: 36 },
                    // 2. Boom-Bap Groove (4..7)
                    { c: [53, 57, 60, 64, 67], root: 41 },
                    { c: [52, 55, 59, 62, 67], root: 40 },
                    { c: [50, 53, 57, 60, 64], root: 38 },
                    { c: [43, 50, 53, 57, 62], root: 43 },
                    // 3. Neo-Soul Guitar Solo (8..11)
                    { c: [50, 57, 60, 64, 69], root: 38 },
                    { c: [43, 50, 53, 59, 64], root: 43 },
                    { c: [52, 55, 59, 62, 66], root: 40 },
                    { c: [45, 52, 55, 59, 64], root: 45 },
                    // 4. Drum-Drop Breathe & Seamless Turnaround (12..15)
                    { c: [50, 53, 57, 60, 64], root: 38 },
                    { c: [52, 55, 59, 62, 67], root: 40 },
                    { c: [53, 57, 60, 64, 67], root: 41 },
                    { c: [48, 52, 55, 60, 62], root: null }
                ];
                const bar = Math.floor(s / 8);
                const sub = s % 8;
                const mov = Math.floor(s / 32);
                const b = bars[bar];
                const sw = (sub % 2 === 1) ? 0.024 : 0;
                const ts = t + sw;

                // Dusty vinyl crackle & tape warmth
                if (sub % 2 === 1) {
                    noiseAt('bandpass', 2600 + Math.random() * 900, 1900, 1.4, 0.09, 0.012, ts, bgmGain);
                }

                // Jazz Piano Chords (matched soft entry on Bar 0 & Bar 15)
                if (sub === 0) {
                    const vol = (bar === 0 || bar === 15) ? 0.132 : (mov === 0 ? 0.142 : 0.152);
                    const roll = (bar === 0 || bar >= 14) ? 0.044 : 0.032;
                    pianoChordAt(b.c, vol, t, roll);
                } else if (sub === 5 && (mov === 1 || mov === 2)) {
                    pianoAt(b.c[2], 0.058, ts);
                    pianoAt(b.c[3], 0.052, ts + 0.015);
                }

                // Lo-Fi Boom-Bap Drum Pocket (drops out on Bars 14-15 for clean loop wrap)
                if (mov === 0) {
                    if (bar >= 1 && sub % 2 === 0) softBrushAt(sub === 4 ? 0.020 : 0.013, 0.035, t);
                    if (s === 30) softKickAt(0.075, t);
                    if (s === 31) softKickAt(0.095, ts);
                } else if (mov === 1 || mov === 2) {
                    if (sub === 0) softKickAt(0.148, t);
                    if (sub === 5 && bar % 2 === 0) softKickAt(0.105, ts);
                    if (sub === 3 && bar % 2 === 1) softKickAt(0.095, ts);
                    if (sub === 4) noiseAt('bandpass', 1550, 950, 1.15, 0.075, 0.048, t, bgmGain);
                    if (sub % 2 === 0) softBrushAt(0.019, 0.032, t);
                    if (sub === 7) softBrushAt(0.013, 0.025, ts);
                } else if (mov === 3) {
                    if (bar < 14) {
                        if (sub === 0) softKickAt(0.115, t);
                        if (sub === 4) noiseAt('bandpass', 1400, 900, 1.1, 0.07, 0.034, t, bgmGain);
                        if (sub % 2 === 0) softBrushAt(0.014, 0.03, t);
                    } else if (bar === 14 && (sub === 0 || sub === 4)) {
                        softBrushAt(0.012, 0.03, t);
                    }
                }

                // Warm Lo-Fi Sub-Bass & Neo-Soul Pad
                if ((mov === 1 || mov === 2 || bar === 12 || bar === 13) && b.root) {
                    if (sub === 0) bassAt(b.root, 1.15, mov === 3 ? 0.105 : 0.135, t);
                    else if (sub === 5 && mov !== 3) bassAt(b.root + 7, 0.52, 0.088, ts);
                } else if (bar === 14 && sub === 0) {
                    bassAt(41, 1.35, 0.085, t);
                }

                if (mov === 2 && sub === 0) {
                    warmPadAt([b.c[0], b.c[2], b.c[3]], 1.85, 0.042, t, 0.55);
                } else if (bar === 12 && sub === 0) {
                    warmPadAt([50, 57, 60], 1.9, 0.028, t, 0.6);
                }

                // Fingerstyle Nylon Guitar Licks & Neo-Soul Solo
                const g1 = { 3: 72, 6: 69, 11: 71, 14: 67, 19: 69, 22: 72, 27: 74, 29: 72 };
                if (g1[s]) stringAt('guitar', g1[s], s === 3 ? 0.090 : 0.102, ts);

                const g2 = {
                    34: 72, 35: 74, 37: 76, 39: 72,
                    42: 71, 45: 74, 46: 71,
                    50: 69, 51: 72, 53: 74, 55: 76,
                    58: 74, 60: 72, 62: 69
                };
                if (g2[s]) stringAt('guitar', g2[s], 0.112, ts);

                const g3 = {
                    65: [74, 76], 67: [77], 68: [76], 70: [74],
                    73: [76, 79], 75: [76], 77: [74], 78: [72],
                    81: [74, 76], 83: [79], 85: [81], 86: [79],
                    89: [76], 91: [74], 93: [72], 94: [69]
                };
                if (g3[s]) {
                    if (g3[s][1]) {
                        stringAt('guitar', g3[s][0], 0.085, ts);
                        stringAt('guitar', g3[s][1], 0.122, ts + 0.065);
                    } else {
                        stringAt('guitar', g3[s][0], 0.118, ts);
                    }
                    if (s === 67 || s === 73 || s === 85) {
                        celestaAt(g3[s][0], 0.85, 0.026, ts + 0.02);
                    }
                }

                const g4 = {
                    98: 72, 101: 69,
                    106: 71, 109: 74,
                    114: 76, 117: 72, 119: 69,
                    122: 72, 125: 69
                };
                if (g4[s]) stringAt('guitar', g4[s], bar === 15 ? 0.092 : 0.105, ts);
            }
        },
        // 16. Pixel Knight: AUDIO v2 (Batch 3) — 128-Step Unified 16-Bar Nintendo-Style 8-Bit Quest (~18.6s)
        // ONE uninterrupted NES Triangle Bass + Pulse Arp + Snare groove across A1 (Question) -> A2 (Answer) -> B (Soaring) -> A3 (Turnaround to C5)
        'pixel-knight': {
            sec: 0.145, len: 128,
            tick: (s, t) => {
                const bars = [
                    { r: 48, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                    { r: 45, arp: [12, 15, 19, 24] }, { r: 41, arp: [12, 16, 19, 24] },
                    { r: 48, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                    { r: 41, arp: [12, 16, 19, 24] }, { r: 48, arp: [12, 16, 19, 24] },
                    { r: 41, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                    { r: 52, arp: [12, 15, 19, 24] }, { r: 45, arp: [12, 15, 19, 24] },
                    { r: 41, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                    { r: 48, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] }
                ];
                const bar = Math.floor(s / 8);
                const sub = s % 8;
                const b = bars[bar];

                // Uninterrupted NES Rhythm Section
                if (sub % 2 === 0) {
                    const p = (sub % 4 === 0) ? b.r : b.r + 12;
                    toneAt('triangle', m2f(p), m2f(p), 0.115, 0.11, t, bgmGain);
                }
                toneAt('square', m2f(b.r + b.arp[sub % 4]), m2f(b.r + b.arp[sub % 4]), 0.08, 0.022, t, bgmGain, 2100);
                if (sub === 4) noiseAt('bandpass', 1800, 900, 1.0, 0.055, 0.052, t, bgmGain);

                // A1 (0..31): Original Question phrase
                const m1 = { 0: 72, 2: 76, 4: 79, 6: 84, 8: 83, 12: 79, 16: 81, 18: 76, 20: 72, 24: 77, 26: 79, 28: 83 };
                if (m1[s]) toneAt('square', m2f(m1[s]), m2f(m1[s]), 0.20, 0.048, t, bgmGain, 2600);

                // A2 (32..63): Answer resolving warmly to C5
                const m2 = {
                    32: [72, 67], 34: [76, 72], 36: [79, 76], 38: [84, 79],
                    40: [83, 79], 44: [79, 74],
                    48: [81, 77], 50: [79, 74], 52: [77, 72], 54: [76, 72],
                    56: [74, 71], 58: [76, 72], 60: [72, 67]
                };
                if (m2[s]) {
                    toneAt('square', m2f(m2[s][0]), m2f(m2[s][0]), 0.21, 0.048, t, bgmGain, 2600);
                    toneAt('square', m2f(m2[s][1]), m2f(m2[s][1]), 0.19, 0.020, t, bgmGain, 1900);
                }

                // B (64..95): Soaring expansion
                const m3 = {
                    64: [77, 72], 66: [81, 77], 68: [84, 79], 70: [86, 81],
                    72: [83, 79], 76: [79, 74],
                    80: [79, 76], 82: [83, 79], 84: [84, 79], 86: [83, 79],
                    88: [81, 76], 92: [76, 72]
                };
                if (m3[s]) {
                    toneAt('square', m2f(m3[s][0]), m2f(m3[s][0]), 0.21, 0.048, t, bgmGain, 2650);
                    toneAt('square', m2f(m3[s][1]), m2f(m3[s][1]), 0.19, 0.022, t, bgmGain, 1950);
                }

                // A3 (96..127): Turnaround walking D5 -> C5 (step 0)
                const m4 = {
                    96: [77, 72], 98: [81, 77], 100: [84, 79],
                    104: [83, 79], 108: [79, 74],
                    112: [76, 72], 114: [79, 76], 116: [84, 79],
                    120: [79, 74], 122: [77, 74], 124: [74, 71], 126: [74, 71]
                };
                if (m4[s]) {
                    toneAt('square', m2f(m4[s][0]), m2f(m4[s][0]), 0.20, 0.047, t, bgmGain, 2600);
                    toneAt('square', m2f(m4[s][1]), m2f(m4[s][1]), 0.18, 0.020, t, bgmGain, 1900);
                }
            }
        },
        // 17. Cloud Whale: Soaring Studio-Ghibli Felt Grand Piano & Concert Harp Waltz
        'cloud-whale': {
            sec: 0.24, len: 24,
            tick: (s, t) => {
                const bars = [[53, 60, 64, 69], [55, 59, 62, 67], [52, 59, 64, 67], [45, 52, 57, 64]];
                const c = bars[Math.floor(s / 6)];
                const beat = s % 6;
                if (beat === 0) {
                    pianoAt(c[0], 0.145, t);
                    warmPadAt([c[0], c[2], c[3]], 1.45, 0.055, t);
                }
                const pat = [0, 1, 2, 3, 2, 1];
                stringAt('harp', c[pat[beat]] + 12, 0.08, t);
                const sky = { 0: 76, 3: 79, 6: 83, 9: 81, 12: 79, 15: 76, 18: 81, 21: 79 };
                if (sky[s]) pianoAt(sky[s], 0.165, t);
            }
        },
        // 18. Halloween Pumpkin: FIXED! Enchanting "Coraline" Moonlight Felt Piano & Music-Box Nocturne!
        'halloween-pumpkin': {
            sec: 0.23, len: 24, // Smooth 3/4 Mysterious Fairy-Tale Waltz (Zero harsh buzz!)
            tick: (s, t) => {
                const bars = [[45, 52, 57, 60], [41, 48, 53, 57], [50, 57, 62, 65], [40, 47, 52, 56]]; // Am - F - Dm - E
                const c = bars[Math.floor(s / 6)];
                const beat = s % 6;
                if (beat === 0) {
                    bassAt(c[0] - 12, 1.3, 0.13, t);
                    warmPadAt([c[1], c[2]], 1.35, 0.048, t);
                }
                const waltzPat = [0, 1, 2, 3, 2, 1];
                pianoAt(c[waltzPat[beat]], beat === 0 ? 0.12 : 0.075, t);

                const magic = { 0: 76, 2: 77, 4: 76, 6: 81, 10: 76, 12: 77, 14: 76, 16: 74, 18: 76 };
                if (magic[s]) {
                    pianoAt(magic[s], 0.15, t);
                    celestaAt(magic[s] + 12, 0.75, 0.042, t);
                }
            }
        },
        // 19. Mid-Autumn Carp: Moonlit Lotus Pond (Flowing Nylon Guitar, Silk Đàn Tranh & Felt Piano)
        'midautumn-carp': {
            sec: 0.25, len: 32,
            tick: (s, t) => {
                const bars = [[55, 62, 67, 71], [52, 59, 64, 67], [48, 55, 60, 64], [50, 57, 62, 66]];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                if (sub === 0) {
                    warmPadAt([c[0], c[1], c[2]], 2.0, 0.052, t);
                    stringAt('guitar', c[0] - 12, 0.13, t);
                }
                const pat = [0, 1, 2, 3, 2, 1, 2, 3];
                stringAt('zither', c[pat[sub]], 0.082, t);
                const moon = { 0: 79, 4: 76, 6: 74, 8: 76, 12: 71, 16: 72, 20: 74, 24: 76, 28: 74 };
                if (moon[s]) pianoAt(moon[s], 0.155, t);
            }
        },
        // 20. Valentine Cupid: Intimate Fingerstyle Nylon Guitar & Romantic Felt Jazz Piano Ballad!
        'valentine-cupid': {
            sec: 0.24, len: 32,
            tick: (s, t) => {
                const bars = [[53, 57, 60, 64], [55, 59, 62, 65], [52, 55, 59, 64], [57, 60, 64, 67]];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                if (sub === 0) bassAt(c[0] - 12, 1.8, 0.125, t);
                const finger = [0, 1, 2, 3, 2, 1, 2, 3];
                stringAt('guitar', c[finger[sub]], 0.095, t);
                const rom = { 2: 76, 5: 77, 8: 74, 14: 72, 18: 74, 21: 76, 24: 79, 28: 76 };
                if (rom[s]) pianoAt(rom[s], 0.155, t);
            }
        },
        // 21. Summer Corgi: Breezy Acoustic Beach Guitar, Ukulele & Gentle Ocean Surf
        // 21. Summer Corgi: AUDIO v2 (Batch 3) — 128-Step Tropical Acoustic Beach Ukulele, Guitar & Rosewood Marimba (~27.5s)
        // 1. Morning Surf & Ukulele (0..31) -> 2. Sunny Sand Bounce (32..63) -> 3. Tropical Sunset Marimba (64..95) -> 4. Sea Breeze Wind-Down (96..127)
        'summer-corgi': {
            sec: 0.215, len: 128,
            tick: (s, t) => {
                const bars = [
                    { r: 48, uke: [67, 72, 76] }, { r: 43, uke: [67, 71, 74] },
                    { r: 45, uke: [69, 72, 76] }, { r: 41, uke: [65, 69, 72] },
                    { r: 48, uke: [67, 72, 76] }, { r: 43, uke: [67, 71, 74] },
                    { r: 45, uke: [67, 72, 76] }, { r: 41, uke: [64, 69, 72] },
                    { r: 50, uke: [65, 69, 72] }, { r: 43, uke: [67, 71, 76] },
                    { r: 40, uke: [67, 71, 74] }, { r: 45, uke: [67, 72, 76] },
                    { r: 41, uke: [64, 69, 72] }, { r: 43, uke: [67, 71, 76] },
                    { r: 48, uke: [67, 72, 76] }, { r: 43, uke: [67, 71, 74] }
                ];
                const bar = Math.floor(s / 8);
                const sub = s % 8;
                const mov = Math.floor(s / 32);
                const b = bars[bar];

                // Gentle rolling ocean surf
                if (s % 32 === 0) noiseAt('lowpass', 420, 180, 0.7, 3.2, 0.030, t, bgmGain);

                // Island Ukulele D-DU-UDU strumming (soft matched edge on Bar 0 & Bars 14-15)
                const isEdge = (bar === 0 || bar >= 14);
                const uVol = isEdge ? 0.082 : 0.098;
                if (sub === 0) strumAt('ukulele', b.uke, uVol * 0.95, t, 0.018, false);
                if (sub === 2) strumAt('ukulele', b.uke, uVol, t, 0.016, false);
                if (sub === 3 && !isEdge) strumAt('ukulele', b.uke, uVol * 0.72, t, 0.014, true);
                if (sub === 5 && !isEdge) strumAt('ukulele', b.uke, uVol * 0.75, t, 0.014, true);
                if (sub === 6) strumAt('ukulele', b.uke, uVol * 0.90, t, 0.016, false);

                // Warm Beach Bass & Sand Shaker (exits cleanly at Bar 14)
                if (mov >= 1 && bar < 14) {
                    if (sub === 0 || sub === 4) bassAt(b.r - 12, 0.78, bar === 13 ? 0.095 : 0.125, t);
                    if (sub % 2 === 1) noiseAt('highpass', 5800, 4800, 0.9, 0.032, 0.016, t, bgmGain);
                }

                // 1. Morning Surf Guitar Hook
                const g1 = { 2: 76, 4: 79, 6: 81, 8: 79, 12: 74, 16: 76, 19: 79, 22: 84, 24: 81, 28: 79 };
                if (g1[s]) stringAt('guitar', g1[s], s === 2 ? 0.112 : 0.128, t);

                // 2. Sunny Sand Guitar + Marimba Echoes
                const g2 = {
                    32: 76, 34: 79, 36: 81, 38: 84, 40: 83, 43: 79, 46: 74,
                    48: 76, 51: 79, 54: 81, 56: 84, 58: 81, 60: 79, 62: 76
                };
                if (g2[s]) stringAt('guitar', g2[s], 0.138, t);
                if (s === 38 || s === 46 || s === 56) marimbaAt(g2[s], 0.11, t + 0.01);

                // 3. Tropical Sunset Rosewood Marimba Spotlight
                const m3 = {
                    64: 77, 66: 81, 68: 84, 70: 81, 72: 79, 74: 83, 76: 86, 78: 83,
                    80: 79, 82: 83, 84: 84, 86: 83, 88: 81, 90: 79, 92: 76, 94: 74
                };
                if (m3[s]) {
                    marimbaAt(m3[s], 0.155, t);
                    if (sub === 0 || sub === 4) stringAt('guitar', m3[s] - 12, 0.105, t + 0.015);
                }

                // 4. Sea Breeze Wind-Down -> Seamless Loop back to Bar 0
                const g4 = { 96: 81, 99: 79, 102: 76, 104: 79, 107: 76, 110: 74, 112: 76, 116: 72, 120: 74, 124: 72 };
                if (g4[s]) {
                    stringAt('guitar', g4[s], bar >= 14 ? 0.108 : 0.128, t);
                    if (s === 96 || s === 104) marimbaAt(g4[s], 0.10, t + 0.01);
                }
            }
        },
        // 22. Onsen Capybara: Tranquil Japanese Koto, Warm Felt Piano & Steam Mist
        'onsen-capybara': {
            sec: 0.26, len: 32,
            tick: (s, t) => {
                const bars = [[50, 57, 62, 64], [48, 55, 60, 64], [45, 52, 57, 62], [43, 50, 55, 62]];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                if (sub === 0) bassAt(c[0] - 12, 1.9, 0.11, t);
                if (sub % 2 === 0) stringAt('zither', c[(sub / 2) % 4] + 12, 0.09, t);
                const zen = { 2: 74, 6: 76, 10: 72, 14: 74, 18: 76, 22: 79, 26: 74, 30: 72 };
                if (zen[s]) pianoAt(zen[s], 0.14, t);
            }
        },
        // 23. Matcha Panda: Warm Tea-House Lo-Fi Felt Piano & Gentle Nylon Guitar
        'matcha-panda': {
            sec: 0.23, len: 32,
            tick: (s, t) => {
                const bars = [[53, 57, 60, 64], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]];
                const c = bars[Math.floor(s / 8)];
                const sub = s % 8;
                if (sub === 0) {
                    bassAt(c[0] - 12, 1.7, 0.12, t);
                    c.forEach((n, i) => pianoAt(n, 0.085, t + i * 0.025));
                }
                const lofi = { 3: 72, 6: 76, 10: 74, 14: 72, 18: 77, 21: 76, 26: 72, 29: 74 };
                if (lofi[s]) stringAt('guitar', lofi[s], 0.12, t);
            }
        },
        // 24. Chim Lạc Cà Phê: AUDIO v2 (Batch 4) — 128-Step 100% Acoustic "Bèo Dạt Mây Trôi ★" (~35.8s)
        // Pure Acoustic Dan Tranh (F2-D3 clean root + An-Yin bends + high breath-gap sweeps) & On-Beat Bamboo Flute!
        'saigon-coffee': {
            sec: 0.28, len: 128,
            tick: (s, t) => {
                const bars = [
                    { bass: 48, c: [48, 55, 60, 64] }, { bass: 45, c: [45, 52, 57, 60] },
                    { bass: 41, c: [41, 48, 53, 57] }, { bass: 43, c: [43, 50, 55, 60] },
                    { bass: 48, c: [48, 55, 60, 64] }, { bass: 45, c: [45, 52, 57, 60] },
                    { bass: 50, c: [50, 57, 60, 64] }, { bass: 48, c: [48, 55, 60, 64] },
                    { bass: 48, c: [48, 55, 60, 64] }, { bass: 45, c: [45, 52, 57, 60] },
                    { bass: 41, c: [41, 48, 57, 60] }, { bass: 43, c: [43, 50, 55, 62] },
                    { bass: 45, c: [45, 52, 57, 60] }, { bass: 50, c: [50, 57, 60, 64] },
                    { bass: 43, c: [43, 50, 55, 60] }, { bass: 48, c: [48, 55, 60, 64] }
                ];
                const bar = Math.floor(s / 8);
                const sub = s % 8;
                const mov = Math.floor(s / 32);
                const b = bars[bar];
                const human = (sub === 0) ? 0 : (sub % 2 === 1 ? 0.012 : 0.005);
                const isEdge = (bar === 0 || bar >= 14);

                // Clean Dan Tranh Root Pluck & Flowing Water Accompaniment
                if (sub === 0) {
                    guzhengAt(b.bass, isEdge ? 0.145 : 0.162, t);
                    if (mov === 2) guzhengAt(b.c[1], 0.095, t + 0.045);
                }
                const zVol = isEdge ? 0.105 : (mov === 2 ? 0.125 : 0.118);
                if (sub === 1) guzhengAt(b.c[1] + 12, zVol * 0.84, t + human);
                if (sub === 2) guzhengAt(b.c[2] + 12, zVol, t + human);
                if (sub === 4) guzhengAt(b.c[3] + 12, zVol * 0.92, t + human);
                if (sub === 6) guzhengAt(b.c[2] + 12, zVol * 0.80, t + human);

                // Part 1: Solo Dan Tranh (Phrase 1 & 2 with An-Yin bends)
                const z1 = {
                    0: [79, -2], 3: [76, 0], 4: [72, 0], 6: [74, 0], 7: [76, 0],
                    8: [79, -2], 11: [76, 0], 12: [74, 0], 14: [72, 0], 15: [69, 0],
                    16: [72, -3], 20: [76, 0], 22: [79, 0], 23: [81, 0],
                    24: [79, 0], 27: [81, 0], 28: [79, 0], 30: [76, 0], 31: [74, 0]
                };
                if (z1[s]) guzhengAt(z1[s][0], s === 0 ? 0.142 : 0.165, t + human, z1[s][1]);

                // Part 2: On-Beat Vietnamese Bamboo Flute (Phrase 3 & 4)
                const f2 = {
                    32: [72, 1.05, 74], 36: [76, 0.55, 0], 38: [76, 0.30, 0], 39: [74, 0.30, 0],
                    40: [72, 0.55, 0], 42: [69, 0.55, 0], 44: [72, 0.55, 0], 46: [74, 0.30, 0], 47: [76, 0.30, 0],
                    48: [79, 0.58, 76], 50: [76, 0.52, 0], 52: [74, 0.52, 0], 54: [72, 0.30, 0], 55: [69, 0.35, 0],
                    56: [72, 0.55, 74], 58: [74, 0.30, 0], 59: [76, 0.30, 0], 60: [72, 1.15, 0]
                };
                if (f2[s]) bambooFluteNoteAt(f2[s][0], f2[s][1], 0.084, t, f2[s][2]);

                // Sparkling high-register Dan Tranh sweeps in breath gaps
                if (s === 62) guzhengGlissAt([67, 69, 72, 74, 76], 0.118, t, 0.028);
                if (s === 78) guzhengGlissAt([69, 72, 74, 76, 79], 0.118, t, 0.028);

                // Part 3: Full Quan Ho Ensemble (Phrase 1 & 2 on Bamboo Flute)
                const f3 = {
                    64: [79, 0.85, 76], 67: [76, 0.32, 0], 68: [72, 0.56, 0], 70: [74, 0.30, 0], 71: [76, 0.30, 0],
                    72: [79, 0.85, 76], 75: [76, 0.32, 0], 76: [74, 0.56, 0], 78: [72, 0.30, 0], 79: [69, 0.45, 0],
                    80: [72, 1.05, 69], 84: [76, 0.55, 0], 86: [79, 0.32, 0], 87: [81, 0.32, 0],
                    88: [79, 0.85, 81], 91: [81, 0.32, 0], 92: [79, 0.55, 0], 94: [76, 0.30, 0], 95: [74, 0.32, 0]
                };
                if (f3[s]) bambooFluteNoteAt(f3[s][0], f3[s][1], 0.090, t, f3[s][2]);

                // Part 4: Peaceful Resolution -> Seamless return to Bar 0
                const f4 = {
                    96: [72, 1.05, 74], 100: [76, 0.55, 0], 102: [74, 0.45, 0],
                    104: [72, 1.10, 69], 108: [74, 0.55, 0], 110: [72, 0.90, 0]
                };
                if (f4[s]) bambooFluteNoteAt(f4[s][0], f4[s][1], 0.072, t, f4[s][2]);

                if (s === 114) guzhengAt(74, 0.135, t + human, -2);
                if (s === 118) guzhengAt(76, 0.128, t + human);
                if (s === 120) guzhengAt(72, 0.125, t + human);
                if (s === 124) guzhengGlissAt([67, 69, 72, 76], 0.105, t, 0.048);
            }
        }
    };

    // ========================================================
    // HARDWARE-CLOCK LOOKAHEAD SCHEDULER (0.000ms Jitter!)
    // ========================================================
    function stopBgm() {
        if (lookaheadTimer) {
            clearInterval(lookaheadTimer);
            lookaheadTimer = null;
        }
    }

    function schedulerLoop() {
        if (!ctx || !state.enabled || !state.bgmEnabled) return;
        if (ctx.state !== 'running') return;

        const eng = BGM_ENGINES[state.themeId] || BGM_ENGINES['jade-dragon'];
        // If tab was backgrounded and fell behind >0.5s, resync smoothly without burst
        if (nextStepTime < ctx.currentTime - 0.35) {
            nextStepTime = ctx.currentTime + 0.04;
        }

        // Schedule all notes falling within the next 220ms onto the hardware audio clock!
        while (nextStepTime < ctx.currentTime + 0.22) {
            try {
                eng.tick(bgmStep % eng.len, nextStepTime);
            } catch (e) {}
            nextStepTime += eng.sec;
            bgmStep++;
        }
    }

    function restartBgmIfNeeded() {
        stopBgm();
        if (!state.enabled || !state.bgmEnabled) return;
        const c = ensureContext();
        if (!c) return;
        bgmStep = 0;
        nextStepTime = c.currentTime + 0.05;
        schedulerLoop();
        lookaheadTimer = setInterval(schedulerLoop, 55);
    }

    // ---- Zero-MP3 Ambient Sound Mixer (Rain, Fireplace, Ocean, Velvet Noise) ----
    function buildPinkLoopBuffer(c, seconds) {
        const sr = c.sampleRate;
        const len = Math.floor(sr * seconds);
        const buf = c.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
            const out = buf.getChannelData(ch);
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < len; i++) {
                const w = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + w * 0.0555179;
                b1 = 0.99332 * b1 + w * 0.0750759;
                b2 = 0.96900 * b2 + w * 0.1538520;
                b3 = 0.86650 * b3 + w * 0.3104856;
                b4 = 0.55000 * b4 + w * 0.5329522;
                b5 = -0.7616 * b5 - w * 0.0168980;
                out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.055;
                b6 = w * 0.115926;
            }
        }
        return buf;
    }

    let pinkLoopBuf = null;

    function startAmbientChannel(key) {
        if (ambientNodes[key]) return;
        const c = ensureContext();
        if (!c || !masterGain) return;
        if (!pinkLoopBuf) pinkLoopBuf = buildPinkLoopBuffer(c, 4.0);

        const src = c.createBufferSource();
        src.buffer = pinkLoopBuf;
        src.loop = true;

        const outGain = c.createGain();
        outGain.gain.setValueAtTime(0.0001, c.currentTime);
        outGain.connect(masterGain);

        const cleanupExtras = [];

        if (key === 'rain') {
            const bp = c.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.value = 1100;
            bp.Q.value = 0.55;
            const hp = c.createBiquadFilter();
            hp.type = 'highpass';
            hp.frequency.value = 320;
            src.connect(hp);
            hp.connect(bp);
            bp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.38, c.currentTime + 0.6);
        } else if (key === 'fire') {
            const lp = c.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 175;
            src.connect(lp);
            lp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.55, c.currentTime + 0.6);
            const crackleTimer = setInterval(() => {
                if (!ctx || !ambientNodes.fire || !state.enabled) return;
                if (Math.random() > 0.58) return;
                try {
                    const now = ctx.currentTime;
                    const osc = ctx.createBufferSource();
                    osc.buffer = pinkLoopBuf;
                    const f = ctx.createBiquadFilter();
                    f.type = 'bandpass';
                    f.frequency.value = 1600 + Math.random() * 2400;
                    f.Q.value = 3.2;
                    const g = ctx.createGain();
                    const peak = 0.06 + Math.random() * 0.14;
                    g.gain.setValueAtTime(0.0001, now);
                    g.gain.exponentialRampToValueAtTime(peak, now + 0.004);
                    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
                    osc.connect(f);
                    f.connect(g);
                    g.connect(outGain);
                    osc.start(now, Math.random() * 3.5, 0.03);
                } catch (e) {}
            }, 220);
            cleanupExtras.push(() => clearInterval(crackleTimer));
        } else if (key === 'ocean') {
            const lp = c.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 520;
            lp.Q.value = 0.8;
            const lfo = c.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.value = 0.11;
            const lfoDepth = c.createGain();
            lfoDepth.gain.value = 340;
            lfo.connect(lfoDepth);
            lfoDepth.connect(lp.frequency);
            lfo.start();
            src.connect(lp);
            lp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.46, c.currentTime + 0.8);
            cleanupExtras.push(() => { try { lfo.stop(); lfo.disconnect(); } catch (e) {} });
        } else {
            // Soft velvet brown/pink focus noise
            const lp = c.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 480;
            src.connect(lp);
            lp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.32, c.currentTime + 0.6);
        }

        src.start();
        ambientNodes[key] = {
            stop() {
                cleanupExtras.forEach(fn => { try { fn(); } catch (e) {} });
                try {
                    const now = c.currentTime;
                    outGain.gain.cancelScheduledValues(now);
                    outGain.gain.setValueAtTime(outGain.gain.value, now);
                    outGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
                    setTimeout(() => {
                        try { src.stop(); src.disconnect(); outGain.disconnect(); } catch (e) {}
                    }, 300);
                } catch (e) {}
            }
        };
    }

    function stopAmbientChannel(key) {
        if (!ambientNodes[key]) return;
        try { ambientNodes[key].stop(); } catch (e) {}
        delete ambientNodes[key];
    }

    function syncAmbientMixer() {
        const mix = state.ambientMix || {};
        ['rain', 'fire', 'ocean', 'noise'].forEach(key => {
            if (state.enabled && mix[key]) {
                startAmbientChannel(key);
            } else {
                stopAmbientChannel(key);
            }
        });
    }

    function wireUserGestureUnlock() {
        if (unlockWired || typeof document === 'undefined') return;
        unlockWired = true;
        const unlock = () => {
            if (!state.enabled) return;
            const hasAmbient = state.ambientMix && Object.values(state.ambientMix).some(Boolean);
            if (ctx) {
                unlockMobileAudio(ctx);
                if (ctx.state !== 'running') {
                    ctx.resume().then(() => {
                        if (state.bgmEnabled && !lookaheadTimer) restartBgmIfNeeded();
                        if (hasAmbient) syncAmbientMixer();
                    }).catch(() => {});
                } else {
                    if (state.bgmEnabled && !lookaheadTimer) restartBgmIfNeeded();
                    if (hasAmbient) syncAmbientMixer();
                }
            } else {
                if (state.bgmEnabled) restartBgmIfNeeded();
                if (hasAmbient) syncAmbientMixer();
            }
        };
        document.addEventListener('touchstart', unlock, { passive: true });
        document.addEventListener('touchend', unlock, { passive: true });
        document.addEventListener('click', unlock, { passive: true });
        document.addEventListener('pointerdown', unlock, { passive: true });
        document.addEventListener('keydown', unlock, { passive: true });
    }

    // ---- Public API ----
    function configure(next) {
        const prevTheme = state.themeId;
        const prevBgm = state.bgmEnabled;
        const prevEnabled = state.enabled;

        if (typeof next.enabled === 'boolean') state.enabled = next.enabled;
        if (typeof next.sfxEnabled === 'boolean') state.sfxEnabled = next.sfxEnabled;
        if (typeof next.bgmEnabled === 'boolean') state.bgmEnabled = next.bgmEnabled;
        if (typeof next.aiChimeEnabled === 'boolean') state.aiChimeEnabled = next.aiChimeEnabled;
        if (typeof next.volume === 'number') state.volume = next.volume;
        if (typeof next.themeId === 'string') state.themeId = next.themeId;
        if (next.ambientMix && typeof next.ambientMix === 'object') {
            state.ambientMix = Object.assign({ rain: false, fire: false, ocean: false, noise: false }, next.ambientMix);
        }

        wireUserGestureUnlock();
        if (ctx) syncGainValues();

        if (!state.enabled || !state.bgmEnabled) {
            stopBgm();
        } else if (prevTheme !== state.themeId || !prevBgm || !prevEnabled || !lookaheadTimer) {
            restartBgmIfNeeded();
        }
        syncAmbientMixer();
    }

    function playDoneChime(themeId, force) {
        if (!force && (!state.enabled || state.aiChimeEnabled === false)) return;
        const c = ensureContext();
        if (!c) return;
        const id = themeId || state.themeId || 'jade-dragon';
        const now = c.currentTime + 0.015;
        const dest = fxGain || masterGain;
        try {
            if (id === 'pixel-knight') {
                // Retro 8-bit Stage Clear mini fanfare
                [72, 76, 79, 84].forEach((m, i) => {
                    toneAt('square', m2f(m), m2f(m), i === 3 ? 0.28 : 0.09, 0.085, now + i * 0.085, dest, 3400);
                });
            } else if (id === 'ai-robot' || id === 'space-astronaut') {
                // Clean futuristic crystalline triad
                [76, 81, 88].forEach((m, i) => {
                    toneAt('sine', m2f(m), m2f(m), 0.34, 0.11, now + i * 0.095, dest);
                    toneAt('triangle', m2f(m + 12), m2f(m + 12), 0.18, 0.04, now + i * 0.095, dest);
                });
            } else if (id === 'jade-dragon' || id === 'wise-owl' || id === 'tet-lion' || id === 'midautumn-carp' || id === 'fox-chibi') {
                // East-Asian pentatonic jade chime
                [74, 79, 81, 86].forEach((m, i) => {
                    stringAt('zither', m, 0.16, now + i * 0.09, dest);
                });
            } else if (id === 'code-cat' || id === 'gangster-pawn' || id === 'black-cat') {
                // Warm Lo-fi Rhodes major-7th chime
                [69, 73, 76, 80].forEach((m, i) => {
                    toneAt('sine', m2f(m), m2f(m), 0.42, 0.095, now + i * 0.08, dest, 2200);
                    toneAt('triangle', m2f(m), m2f(m), 0.22, 0.035, now + i * 0.08, dest, 1800);
                });
            } else {
                // Gentle celesta / music-box completion chime
                [76, 80, 83, 88].forEach((m, i) => {
                    stringAt('harp', m, 0.15, now + i * 0.085, dest);
                    toneAt('sine', m2f(m + 12), m2f(m + 12), 0.22, 0.035, now + i * 0.085, dest);
                });
            }
        } catch (e) {}
    }

    function playKeystroke(themeId, isSpecial) {
        if (!state.enabled || !state.sfxEnabled) return;
        const nowMs = Date.now();
        if (nowMs - lastKeyTime < 28) return;
        lastKeyTime = nowMs;
        keyToggle++;

        const c = ensureContext();
        if (!c) return;
        const fn = KEY_SYNTHS[themeId || state.themeId] || KEY_SYNTHS['jade-dragon'];
        try { fn(!!isSpecial); } catch (e) {}
    }

    function playSample(themeId) {
        const c = ensureContext();
        if (!c) return;
        const id = themeId || state.themeId;
        const fn = KEY_SYNTHS[id] || KEY_SYNTHS['jade-dragon'];
        const prevFx = state.sfxEnabled;
        if (!prevFx && fxGain) fxGain.gain.setValueAtTime(0.90, c.currentTime);
        if (masterGain && !state.enabled) masterGain.gain.setValueAtTime(0.65, c.currentTime);
        try {
            keyToggle++;
            fn(false);
            setTimeout(() => { keyToggle++; try { fn(false); } catch (e) {} }, 140);
            setTimeout(() => {
                keyToggle++;
                try { fn(true); } catch (e) {}
                setTimeout(() => syncGainValues(), 480);
            }, 300);
        } catch (e) {}
    }

    return {
        configure,
        playKeystroke,
        playDoneChime,
        playSample,
        getMeta,
        stopBgm
    };
})();
