// ========================================================
// AUDIO KEYSTROKES & DONE CHIMES (SFX v2):
// 24 Bespoke Theme Typing Synthesizers + 24 Bespoke Done Chimes
// All SFX route strictly through engine.fxGain so they work
// even when BGM is muted!
// ========================================================
function createKeystrokeSynths(engine, inst) {
    const { pianoAt, stringAt, toneAt, noiseAt, fmKey } = inst;
    const fxPluckCache = new Map();

    // ---- fxGain-routed SFX v2 Helpers (matches sfx_v2_24themes_draft.html 1-to-1) ----
    function ksPluckFx(midi, vol, when, cfg) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const key = cfg.id + ':' + midi;
        let buf = fxPluckCache.get(key);
        if (!buf) {
            const sr = engine.ctx.sampleRate, freq = engine.m2f(midi), len = Math.floor(sr * (cfg.len || 1.25));
            buf = engine.ctx.createBuffer(1, len, sr);
            const out = buf.getChannelData(0);
            const N = Math.max(10, Math.round(sr / freq)), ring = new Float32Array(N);
            const pp = Math.max(2, Math.floor(N / (cfg.pos || 5.5)));
            const nAmt = cfg.noise || 0.42;
            for (let i = 0; i < N; i++) {
                const tri = i < pp ? (i / pp) : ((N - i) / (N - pp));
                ring[i] = (Math.random() * 2 - 1) * nAmt + (tri * 2 - 1) * (1 - nAmt);
            }
            for (let p = 0; p < (cfg.smooth || 2); p++) {
                let prev = ring[N - 1];
                for (let i = 0; i < N; i++) { const cur = ring[i]; ring[i] = 0.6 * cur + 0.4 * prev; prev = cur; }
            }
            let mean = 0; for (let i = 0; i < N; i++) mean += ring[i]; mean /= N;
            for (let i = 0; i < N; i++) out[i] = ring[i] - mean;
            const damp = cfg.damp || 0.994;
            for (let i = N; i < len; i++) out[i] = damp * (0.56 * out[i - N] + 0.44 * out[i - N + 1]);
            let pk = 0.001; for (let i = 0; i < Math.min(len, N * 4); i++) { const a = Math.abs(out[i]); if (a > pk) pk = a; }
            const norm = 0.80 / pk; for (let i = 0; i < len; i++) out[i] *= norm;
            const att = Math.floor(sr * (cfg.att || 0.003)); for (let i = 0; i < att; i++) out[i] *= (i / att);
            fxPluckCache.set(key, buf);
        }
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        const src = engine.ctx.createBufferSource(); src.buffer = buf;
        const lp = engine.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cfg.lp || 3200;
        const g = engine.ctx.createGain(); g.gain.setValueAtTime(vol, t0);
        src.connect(lp); lp.connect(g); g.connect(dest);
        src.start(t0);
    }

    const guzhengFx  = (m, v, w) => ksPluckFx(m, v, w, { id: 'gz', pos: 5.5, noise: 0.42, smooth: 2, damp: 0.996, lp: 3300 });
    const kotoFx     = (m, v, w) => ksPluckFx(m, v, w, { id: 'kt', pos: 6.0, noise: 0.48, smooth: 2, damp: 0.994, lp: 3600 });
    const pipaFx     = (m, v, w) => ksPluckFx(m, v, w, { id: 'pp', pos: 7.0, noise: 0.54, smooth: 1, damp: 0.990, lp: 3600 });
    const shamisenFx = (m, v, w) => ksPluckFx(m, v, w, { id: 'sh', pos: 7.5, noise: 0.62, smooth: 1, damp: 0.986, lp: 4000 });
    const nylonFx    = (m, v, w) => ksPluckFx(m, v, w, { id: 'ny', pos: 4.2, noise: 0.24, smooth: 4, damp: 0.995, lp: 2000 });
    const guqinFx    = (m, v, w) => ksPluckFx(m, v, w, { id: 'gq', pos: 3.2, noise: 0.20, smooth: 5, damp: 0.996, lp: 1300 });

    function celestaFx(midi, dur, vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        toneAt('sine', f, f, dur, vol, t0, dest);
        toneAt('sine', f * 3, f * 3, 0.14, vol * 0.14, t0, dest);
    }

    function musicBoxFx(midi, dur, vol, when, detuneCents) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain();
        o1.type = 'sine'; o2.type = 'sine';
        o1.frequency.setValueAtTime(f, t0); o2.frequency.setValueAtTime(f * 2.756, t0);
        if (detuneCents) { o1.detune.value = detuneCents; o2.detune.value = detuneCents * 1.4; }
        g1.gain.setValueAtTime(0.0001, t0); g1.gain.linearRampToValueAtTime(vol, t0 + 0.004); g1.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        g2.gain.setValueAtTime(0.0001, t0); g2.gain.linearRampToValueAtTime(vol * 0.22, t0 + 0.003); g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
        o1.connect(g1); o2.connect(g2); g1.connect(dest); g2.connect(dest);
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.03); o2.stop(t0 + 0.15);
    }

    function shinobueFx(midi, dur, vol, when, graceMidi) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        const g1 = engine.ctx.createGain(), g2 = engine.ctx.createGain(), env = engine.ctx.createGain();
        o1.type = 'sine'; o2.type = 'sine'; g1.gain.value = 1.0; g2.gain.value = 0.14;
        if (graceMidi) {
            const gf = engine.m2f(graceMidi);
            o1.frequency.setValueAtTime(gf, t0); o1.frequency.exponentialRampToValueAtTime(f, t0 + 0.042);
            o2.frequency.setValueAtTime(gf * 2, t0); o2.frequency.exponentialRampToValueAtTime(f * 2, t0 + 0.042);
        } else { o1.frequency.setValueAtTime(f, t0); o2.frequency.setValueAtTime(f * 2, t0); }
        env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(vol, t0 + 0.045);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(g1); o2.connect(g2); g1.connect(env); g2.connect(env); env.connect(dest);
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.04); o2.stop(t0 + dur + 0.04);
    }

    function accordionFx(midi, dur, vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        const o1 = engine.ctx.createOscillator(), o2 = engine.ctx.createOscillator();
        const lp = engine.ctx.createBiquadFilter(), env = engine.ctx.createGain();
        o1.type = 'triangle'; o2.type = 'sine'; o1.frequency.value = f; o2.frequency.value = f; o2.detune.value = 8;
        lp.type = 'lowpass'; lp.frequency.value = 1450;
        env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(vol, t0 + 0.06); env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(lp); o2.connect(lp); lp.connect(env); env.connect(dest);
        o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.04); o2.stop(t0 + dur + 0.04);
    }

    function marimbaFx(midi, vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        toneAt('sine', f, f, 0.34, vol, t0, dest);
        toneAt('sine', f * 4, f * 4, 0.045, vol * 0.25, t0, dest);
    }

    function pizzFx(midi, vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        toneAt('triangle', f * 1.01, f, 0.22, vol, t0, dest, 1400);
    }

    function suzuBellFx(vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        [2349, 3136, 3520].forEach((hz, i) => toneAt('sine', hz, hz, 0.7, vol * (1 - i * 0.24), t0 + i * 0.04, dest));
    }

    function waterDropFx(midi, vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        toneAt('sine', f * 0.72, f * 1.24, 0.14, vol, t0, dest);
    }

    function teaClinkFx(vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime);
        [2850, 4120].forEach((hz, i) => toneAt('sine', hz, hz, 0.26, vol * (i === 0 ? 1 : 0.42), t0, dest));
    }

    function christmasChimeFx(midi, vol, when) {
        if (!engine.ctx) return;
        const dest = engine.fxGain || engine.masterGain;
        const t0 = Math.max(engine.ctx.currentTime, when || engine.ctx.currentTime), f = engine.m2f(midi);
        [1, 2.0, 2.76].forEach((r, i) => toneAt('sine', f * r, f * r, 1.5 - i * 0.4, vol * [0.7, 0.22, 0.08][i], t0, dest));
    }

    // ========================================================
    // PART 1: 24 BESPOKE KEYSTROKE SYNTHESIZERS (SFX v2)
    // ========================================================
    const KEY_SYNTHS = {
        'black-cat': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain, sc = [60, 62, 63, 67, 70, 72];
            if (sp) {
                [60, 67, 70, 74].forEach((m, i) => pianoAt(m, 0.12, t + i * 0.035, dest, 0.65));
                toneAt('triangle', 640, 880, 0.09, 0.06, t + 0.05, dest, 1400);
                toneAt('triangle', 880, 520, 0.14, 0.055, t + 0.13, dest, 1200);
            } else {
                pianoAt(sc[engine.getKeyToggle() % sc.length], 0.145, t, dest, 0.48);
                noiseAt('bandpass', 3200, 1800, 2.0, 0.018, 0.045, t, dest);
            }
        },
        'saigon-coffee': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                [65, 69, 72, 77].forEach((m, i) => guzhengFx(m, 0.11, t + i * 0.028));
                teaClinkFx(0.065, t + 0.05);
            } else {
                const hz = [2450, 2780, 3120, 2600][engine.getKeyToggle() % 4];
                toneAt('sine', hz, hz * 0.99, 0.065, 0.075, t, dest);
                toneAt('sine', hz * 1.48, hz * 1.47, 0.04, 0.032, t, dest);
                toneAt('triangle', 165, 88, 0.032, 0.11, t, dest, 650);
            }
        },
        'code-cat': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            const body = sp ? 108 : (152 + (engine.getKeyToggle() % 4) * 9 + (Math.random() - 0.5) * 10);
            toneAt('triangle', body, body * 0.52, sp ? 0.072 : 0.046, sp ? 0.24 : 0.19, t, dest, 760);
            noiseAt('bandpass', sp ? 1550 : 2550, 1100, 2.6, 0.020, 0.17, t, dest);
            if (sp) toneAt('sine', 78, 48, 0.08, 0.15, t, dest);
        },
        'matcha-panda': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain, sc = [62, 65, 67, 69, 72];
            if (sp) {
                [62, 67, 69, 74].forEach((m, i) => pipaFx(m, 0.12, t + i * 0.032));
                teaClinkFx(0.06, t + 0.08);
            } else {
                pipaFx(sc[engine.getKeyToggle() % sc.length], 0.13, t);
                toneAt('sine', 420 + (engine.getKeyToggle() % 2) * 55, 340, 0.035, 0.075, t, dest, 900);
            }
        },
        'onsen-capybara': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                toneAt('sine', 410, 385, 0.12, 0.16, t, dest);
                toneAt('sine', 640, 610, 0.07, 0.08, t, dest);
                waterDropFx(74, 0.11, t + 0.06);
            } else {
                const drops = [69, 71, 74, 76, 78];
                waterDropFx(drops[engine.getKeyToggle() % drops.length], 0.125, t);
            }
        },
        'wise-owl': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                guqinFx(57, 0.14, t);
                toneAt('sine', 440, 405, 0.14, 0.10, t + 0.02, dest, 850);
                toneAt('sine', 420, 365, 0.22, 0.11, t + 0.17, dest, 800);
            } else {
                const notes = [57, 60, 62, 64, 67];
                guqinFx(notes[engine.getKeyToggle() % notes.length], 0.14, t);
                noiseAt('bandpass', 2400, 1400, 1.4, 0.028, 0.055, t, dest);
            }
        },
        'sakura-bunny': (sp) => {
            const t = engine.ctx.currentTime, sc = [74, 76, 78, 81, 83];
            if (sp) {
                [74, 78, 81].forEach((m, i) => kotoFx(m, 0.12, t + i * 0.028));
                suzuBellFx(0.032, t + 0.05);
            } else {
                const m = sc[engine.getKeyToggle() % sc.length];
                kotoFx(m, 0.12, t);
                musicBoxFx(m + 12, 0.35, 0.042, t + 0.005);
            }
        },
        'ice-penguin': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                noiseAt('bandpass', 2100, 950, 1.3, 0.075, 0.14, t, dest);
                [76, 79, 83].forEach((m, i) => musicBoxFx(m, 0.55, 0.07, t + i * 0.035));
            } else {
                noiseAt('bandpass', 1900 + (engine.getKeyToggle() % 2) * 350, 900, 1.4, 0.042, 0.12, t, dest);
                pizzFx([72, 74, 76, 79][engine.getKeyToggle() % 4], 0.12, t + 0.006);
            }
        },
        'noel-snowman': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                [72, 76, 79].forEach((m, i) => pianoAt(m, 0.12, t + i * 0.04, dest, 0.65));
                christmasChimeFx(84, 0.065, t + 0.06);
            } else {
                pianoAt([72, 74, 76, 79, 81][engine.getKeyToggle() % 5], 0.135, t, dest, 0.50);
                noiseAt('bandpass', 6800, 5600, 1.8, 0.045, 0.045, t, dest);
            }
        },
        'valentine-cupid': (sp) => {
            const t = engine.ctx.currentTime;
            if (sp) {
                [65, 69, 72, 77].forEach((m, i) => nylonFx(m, 0.12, t + i * 0.032));
                accordionFx(81, 0.38, 0.065, t + 0.06);
            } else {
                nylonFx([65, 69, 72, 74, 77][engine.getKeyToggle() % 5], 0.145, t);
            }
        },
        'summer-corgi': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                [60, 64, 67, 72].forEach((m, i) => stringAt('ukulele', m, 0.125, t + i * 0.022, dest));
                marimbaFx(76, 0.11, t + 0.07);
            } else {
                const sc = [64, 67, 69, 72, 76];
                if (engine.getKeyToggle() % 2 === 0) stringAt('ukulele', sc[engine.getKeyToggle() % 5], 0.14, t, dest);
                else marimbaFx(sc[engine.getKeyToggle() % 5], 0.145, t);
            }
        },
        'jade-dragon': (sp) => {
            const t = engine.ctx.currentTime;
            if (sp) {
                [62, 65, 67, 69, 74].forEach((m, i) => guzhengFx(m, 0.115, t + i * 0.024));
            } else {
                guzhengFx([62, 65, 69, 72, 74][engine.getKeyToggle() % 5], 0.14, t);
            }
        },
        'fox-chibi': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                toneAt('sine', 122, 62, 0.24, 0.18, t, dest, 220);
                [64, 67, 71, 76].forEach((m, i) => shamisenFx(m, 0.12, t + i * 0.028));
            } else {
                shamisenFx([64, 67, 71, 74, 76][engine.getKeyToggle() % 5], 0.14, t);
            }
        },
        'tet-lion': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                toneAt('sine', 142, 68, 0.22, 0.20, t, dest, 220);
                noiseAt('bandpass', 4600, 3800, 1.2, 0.16, 0.11, t + 0.02, dest);
                [72, 76, 79].forEach((m, i) => guzhengFx(m, 0.10, t + i * 0.025));
            } else {
                toneAt('sine', 150 + (engine.getKeyToggle() % 2) * 25, 76, 0.075, 0.12, t, dest, 260);
                guzhengFx([72, 74, 76, 79, 81][engine.getKeyToggle() % 5], 0.115, t + 0.008);
            }
        },
        'midautumn-carp': (sp) => {
            const t = engine.ctx.currentTime;
            if (sp) {
                [67, 71, 74, 79].forEach((m, i) => guzhengFx(m, 0.105, t + i * 0.032));
                celestaFx(91, 0.65, 0.045, t + 0.08);
            } else {
                const m = [67, 69, 71, 74, 76][engine.getKeyToggle() % 5];
                nylonFx(m, 0.11, t);
                if (engine.getKeyToggle() % 2 === 0) guzhengFx(m + 12, 0.065, t + 0.012);
            }
        },
        'fire-phoenix': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                noiseAt('bandpass', 320, 2400, 1.6, 0.18, 0.16, t, dest);
                [69, 72, 74, 77, 81].forEach((m, i) => guzhengFx(m, 0.11, t + i * 0.022));
            } else {
                noiseAt('bandpass', 1200 + (engine.getKeyToggle() % 3) * 450, 2800, 2.2, 0.045, 0.12, t, dest);
                guzhengFx([69, 72, 74, 77][engine.getKeyToggle() % 4], 0.115, t + 0.008);
            }
        },
        'ocean-shark': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                toneAt('sine', engine.m2f(79), engine.m2f(79), 0.55, 0.11, t, dest);
                [0, 0.045, 0.09].forEach((d, i) => waterDropFx(68 + i * 4, 0.09, t + d));
            } else {
                const f = [340, 410, 480][engine.getKeyToggle() % 3];
                toneAt('sine', f, f * 1.42, 0.065, 0.11, t, dest);
                toneAt('sine', 110, 72, 0.055, 0.10, t, dest, 240);
            }
        },
        'gangster-pawn': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                noiseAt('bandpass', 1700, 3400, 2.2, 0.075, 0.16, t, dest);
                fmKey(2349.3, 2.41, 1.8, 0.42, 0.13, 0.06);
            } else {
                noiseAt('bandpass', 3500, 1700, 2.8, 0.022, 0.20, t, dest);
                fmKey(440 + (engine.getKeyToggle() % 3) * 38, 3.1, 2.1, 0.028, 0.11, 0);
                toneAt('triangle', 142, 68, 0.032, 0.15, t, dest);
            }
        },
        'moon-witch': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                [76, 79, 83, 88].forEach((m, i) => celestaFx(m, 0.65, 0.068, t + i * 0.032));
                toneAt('sine', 280, 680, 0.09, 0.08, t + 0.02, dest);
            } else {
                const m = [76, 79, 81, 83, 86][engine.getKeyToggle() % 5];
                stringAt('harp', m, 0.12, t, dest);
                celestaFx(m + 12, 0.35, 0.038, t + 0.01);
            }
        },
        'cloud-whale': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                [65, 69, 72, 76].forEach((m, i) => stringAt('harp', m, 0.12, t + i * 0.038, dest));
                toneAt('sine', 420, 560, 0.28, 0.055, t + 0.06, dest);
            } else {
                stringAt('harp', [65, 67, 69, 72, 74][engine.getKeyToggle() % 5], 0.135, t, dest);
            }
        },
        'halloween-pumpkin': (sp) => {
            const t = engine.ctx.currentTime;
            if (sp) {
                [69, 72, 76, 81].forEach((m, i) => musicBoxFx(m, 0.65, 0.075, t + i * 0.04, -14));
            } else {
                const m = [69, 72, 75, 76, 81][engine.getKeyToggle() % 5];
                musicBoxFx(m, 0.38, 0.072, t, -14);
                pizzFx(m - 12, 0.095, t);
            }
        },
        'space-astronaut': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                noiseAt('bandpass', 2200, 1800, 1.8, 0.04, 0.10, t, dest);
                toneAt('sine', 2475, 2475, 0.09, 0.10, t + 0.04, dest);
                toneAt('sine', 1975, 1975, 0.06, 0.07, t + 0.13, dest);
            } else {
                const hi = [1480, 1760, 2093, 1660][engine.getKeyToggle() % 4];
                toneAt('sine', hi, hi * 0.72, 0.048, 0.085, t, dest);
                fmKey(hi * 0.5, 1.5, 1.2, 0.045, 0.065, 0);
            }
        },
        'ai-robot': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                toneAt('triangle', 680, 1280, 0.07, 0.10, t, dest, 2400);
                toneAt('triangle', 1420, 960, 0.06, 0.09, t + 0.065, dest, 2400);
                toneAt('triangle', 1050, 1760, 0.09, 0.10, t + 0.125, dest, 2600);
            } else {
                const pairs = [[760, 1180], [1120, 820], [920, 1480], [1340, 1020]];
                const p = pairs[engine.getKeyToggle() % 4];
                toneAt('triangle', p[0], p[1], 0.042, 0.095, t, dest, 2200);
            }
        },
        'pixel-knight': (sp) => {
            const t = engine.ctx.currentTime, dest = engine.fxGain;
            if (sp) {
                toneAt('square', 987.77, 987.77, 0.055, 0.068, t, dest, 3200);
                toneAt('square', 1318.5, 1318.5, 0.18, 0.068, t + 0.055, dest, 3200);
            } else {
                const f = [440, 523.25, 587.33, 659.25, 783.99][engine.getKeyToggle() % 5];
                toneAt('square', f, f * 1.15, 0.042, 0.060, t, dest, 2500);
            }
        }
    };

    // ========================================================
    // PART 2: 24 BESPOKE DONE NOTIFICATION CHIMES (SFX v2)
    // ========================================================
    const DONE_CHIMES = {
        'black-cat': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            [60, 67, 70, 74, 75].forEach((m, i) => pianoAt(m, 0.13, t + i * 0.095, dest));
            toneAt('triangle', 660, 880, 0.09, 0.045, t + 0.36, dest, 1300);
            toneAt('triangle', 880, 580, 0.15, 0.040, t + 0.44, dest, 1200);
        },
        'saigon-coffee': () => {
            const t = engine.ctx.currentTime + 0.015;
            [65, 69, 72, 77, 81].forEach((m, i) => guzhengFx(m, 0.13, t + i * 0.085));
            teaClinkFx(0.07, t + 0.38);
        },
        'code-cat': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            [65, 69, 72, 76, 79].forEach((m, i) => {
                toneAt('sine', engine.m2f(m), engine.m2f(m), 0.72, 0.085, t + i * 0.065, dest, 2000);
                toneAt('triangle', engine.m2f(m), engine.m2f(m), 0.30, 0.030, t + i * 0.065, dest, 1500);
            });
        },
        'matcha-panda': () => {
            const t = engine.ctx.currentTime + 0.015;
            [62, 67, 69, 74].forEach((m, i) => pipaFx(m, 0.13, t + i * 0.075));
            for (let i = 0; i < 4; i++) pipaFx(74, 0.09, t + 0.30 + i * 0.045);
            teaClinkFx(0.075, t + 0.48);
        },
        'onsen-capybara': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            toneAt('sine', 400, 380, 0.14, 0.15, t, dest);
            waterDropFx(74, 0.10, t + 0.10);
            shinobueFx(78, 0.38, 0.065, t + 0.18, 76);
            shinobueFx(81, 0.65, 0.072, t + 0.42, 78);
        },
        'wise-owl': () => {
            const t = engine.ctx.currentTime + 0.015;
            [57, 64, 69, 72].forEach((m, i) => guqinFx(m, 0.13, t + i * 0.10));
            shinobueFx(76, 0.65, 0.055, t + 0.32, 74);
        },
        'sakura-bunny': () => {
            const t = engine.ctx.currentTime + 0.015;
            [74, 78, 81, 86].forEach((m, i) => kotoFx(m, 0.125, t + i * 0.075));
            musicBoxFx(86, 0.9, 0.06, t + 0.24);
            suzuBellFx(0.038, t + 0.30);
        },
        'ice-penguin': () => {
            const t = engine.ctx.currentTime + 0.015;
            [76, 79, 83, 88].forEach((m, i) => musicBoxFx(m, 0.95, 0.085, t + i * 0.085));
            celestaFx(91, 1.0, 0.055, t + 0.32);
        },
        'noel-snowman': () => {
            const t = engine.ctx.currentTime + 0.015;
            christmasChimeFx(72, 0.095, t);
            christmasChimeFx(79, 0.090, t + 0.16);
            christmasChimeFx(84, 0.105, t + 0.32);
            [76, 79, 84, 88].forEach((m, i) => celestaFx(m, 0.9, 0.045, t + 0.34 + i * 0.055));
        },
        'valentine-cupid': () => {
            const t = engine.ctx.currentTime + 0.015;
            [65, 69, 72].forEach((m, i) => nylonFx(m, 0.11, t + i * 0.05));
            accordionFx(77, 0.35, 0.08, t + 0.10);
            accordionFx(81, 0.75, 0.095, t + 0.30);
            celestaFx(88, 0.9, 0.055, t + 0.36);
        },
        'summer-corgi': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            [60, 64, 67, 72].forEach((m, i) => stringAt('ukulele', m, 0.13, t + i * 0.03, dest));
            [72, 76, 79, 84].forEach((m, i) => marimbaFx(m, 0.12, t + 0.14 + i * 0.075));
        },
        'jade-dragon': () => {
            const t = engine.ctx.currentTime + 0.015;
            [62, 65, 67, 69, 74, 77, 81].forEach((m, i) => guzhengFx(m, 0.11, t + i * 0.045));
            shinobueFx(86, 0.72, 0.060, t + 0.32, 81);
        },
        'fox-chibi': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            toneAt('sine', 120, 60, 0.32, 0.18, t, dest, 220);
            [64, 71, 74, 76].forEach((m, i) => shamisenFx(m, 0.13, t + i * 0.07));
            shinobueFx(83, 0.65, 0.065, t + 0.28, 79);
        },
        'tet-lion': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            toneAt('sine', 142, 68, 0.22, 0.19, t, dest, 220);
            toneAt('sine', 148, 70, 0.20, 0.17, t + 0.12, dest, 220);
            noiseAt('bandpass', 4600, 3800, 1.2, 0.26, 0.13, t + 0.24, dest);
            [72, 74, 76, 79, 84].forEach((m, i) => guzhengFx(m, 0.115, t + 0.12 + i * 0.055));
        },
        'midautumn-carp': () => {
            const t = engine.ctx.currentTime + 0.015;
            [67, 71, 74, 79, 83].forEach((m, i) => guzhengFx(m, 0.11, t + i * 0.075));
            shinobueFx(83, 0.78, 0.058, t + 0.34, 79);
        },
        'fire-phoenix': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            noiseAt('bandpass', 300, 2600, 1.5, 0.28, 0.15, t, dest);
            toneAt('sine', 110, 52, 0.36, 0.18, t, dest, 190);
            [62, 65, 69, 74, 77, 81].forEach((m, i) => guzhengFx(m, 0.115, t + 0.05 + i * 0.045));
            shinobueFx(86, 0.70, 0.065, t + 0.32, 81);
        },
        'ocean-shark': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            toneAt('sine', engine.m2f(79), engine.m2f(79), 0.95, 0.12, t, dest);
            toneAt('sine', engine.m2f(84), engine.m2f(84), 0.85, 0.09, t + 0.22, dest);
            [0, 0.07, 0.14].forEach((d, i) => waterDropFx(70 + i * 4, 0.085, t + 0.16 + d));
        },
        'gangster-pawn': () => {
            const t = engine.ctx.currentTime + 0.015;
            fmKey(2349.3, 2.41, 1.8, 0.45, 0.12, 0);
            [62, 65, 69, 72, 76].forEach((m, i) => celestaFx(m, 0.95, 0.068, t + 0.10 + i * 0.065));
        },
        'moon-witch': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            [76, 79, 83, 86, 88].forEach((m, i) => {
                stringAt('harp', m, 0.11, t + i * 0.065, dest);
                celestaFx(m + 12, 0.75, 0.045, t + i * 0.065);
            });
        },
        'cloud-whale': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            toneAt('sine', 340, 520, 0.52, 0.075, t, dest);
            toneAt('sine', 520, 440, 0.45, 0.055, t + 0.35, dest);
            [65, 69, 72, 76, 79].forEach((m, i) => stringAt('harp', m, 0.12, t + 0.06 + i * 0.08, dest));
        },
        'halloween-pumpkin': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            [69, 72, 75, 76, 81].forEach((m, i) => musicBoxFx(m, 0.85, 0.082, t + i * 0.085, -14));
            toneAt('sine', 740, 880, 0.45, 0.045, t + 0.25, dest);
        },
        'space-astronaut': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            [72, 79, 83, 88].forEach((m, i) => {
                toneAt('sine', engine.m2f(m), engine.m2f(m), 0.65, 0.09, t + i * 0.09, dest);
                celestaFx(m + 12, 0.75, 0.035, t + i * 0.09);
            });
        },
        'ai-robot': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            [72, 76, 79].forEach((m, i) => toneAt('triangle', engine.m2f(m), engine.m2f(m), 0.16, 0.09, t + i * 0.065, dest, 2400));
            toneAt('triangle', 880, 1568, 0.18, 0.11, t + 0.21, dest, 2800);
            toneAt('sine', 1568, 1760, 0.24, 0.08, t + 0.34, dest);
        },
        'pixel-knight': () => {
            const t = engine.ctx.currentTime + 0.015, dest = engine.fxGain || engine.masterGain;
            const offsets = [0, 0.08, 0.16, 0.24, 0.36, 0.44];
            [[72, 0.08], [76, 0.08], [79, 0.08], [84, 0.12], [79, 0.08], [84, 0.34]].forEach(([m, d], i) => {
                toneAt('square', engine.m2f(m), engine.m2f(m), d, 0.075, t + offsets[i], dest, 3400);
            });
        }
    };

    KEY_SYNTHS._doneChimes = DONE_CHIMES;
    return KEY_SYNTHS;
}
