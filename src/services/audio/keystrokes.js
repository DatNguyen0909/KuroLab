// ========================================================
// AUDIO KEYSTROKES: 24 Bespoke Theme Typing Synthesizers
// ========================================================
function createKeystrokeSynths(engine, inst) {
    const { pianoAt, stringAt, toneAt, noiseAt, fmKey } = inst;

    // PART 1: 21 BESPOKE KEYSTROKE SYNTHESIZERS (Immediate engine.ctx.currentTime)
    // ========================================================
    const KEY_SYNTHS = {
        'jade-dragon': (sp) => {
            const now = engine.ctx.currentTime;
            const notes = sp ? [62, 65, 69, 74, 77] : [62, 67, 74].map(n => n + (engine.getKeyToggle() % 3) * 2);
            notes.forEach((m, i) => stringAt('zither', m, 0.14, now + i * 0.022, engine.fxGain));
        },
        'fire-phoenix': (sp) => {
            const now = engine.ctx.currentTime;
            noiseAt('bandpass', 280, sp ? 2000 : 1500, 1.8, sp ? 0.15 : 0.08, 0.15, now, engine.fxGain);
            stringAt('harp', sp ? 74 : (65 + (engine.getKeyToggle() % 4) * 2), 0.14, now + 0.01, engine.fxGain);
        },
        'space-astronaut': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                noiseAt('bandpass', 2200, 1800, 1.8, 0.05, 0.13, now, engine.fxGain);
                toneAt('sine', 2475, 2475, 0.08, 0.12, now + 0.045, engine.fxGain);
                noiseAt('bandpass', 2000, 1600, 2.0, 0.045, 0.10, now + 0.13, engine.fxGain);
            } else {
                const hi = 1650 + (engine.getKeyToggle() % 3) * 260;
                fmKey(hi, 1.5, 1.8, 0.06, 0.09, 0);
                toneAt('sine', hi * 1.15, 540, 0.06, 0.08, now, engine.fxGain);
            }
        },
        'wise-owl': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                toneAt('sine', 466, 435, 0.14, 0.13, now, engine.fxGain, 900);
                toneAt('sine', 455, 392, 0.24, 0.14, now + 0.16, engine.fxGain, 900);
            } else {
                const pitches = [690, 740, 640];
                fmKey(pitches[engine.getKeyToggle() % 3], 1.47, 1.9, 0.065, 0.14, 0);
                noiseAt('bandpass', 2600, 1800, 1.4, 0.03, 0.07, now + 0.01, engine.fxGain);
            }
        },
        'moon-witch': (sp) => {
            const now = engine.ctx.currentTime;
            const notes = sp ? [76, 79, 83, 88] : [76 + (engine.getKeyToggle() % 4) * 2, 83 + (engine.getKeyToggle() % 3) * 2];
            notes.forEach((m, i) => stringAt('harp', m, 0.13, now + i * 0.025, engine.fxGain));
            if (sp) toneAt('sine', 240, 620, 0.08, 0.11, now + 0.02, engine.fxGain);
        },
        'fox-chibi': (sp) => {
            const now = engine.ctx.currentTime;
            fmKey(sp ? 1180 : 1450, 1.62, 2.4, 0.06, 0.13, 0);
            stringAt('zither', sp ? 62 : (69 + (engine.getKeyToggle() % 4) * 2), 0.14, now + 0.015, engine.fxGain);
        },
        'sakura-bunny': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                pianoAt(77, 0.17, now, engine.fxGain);
                pianoAt(81, 0.19, now + 0.06, engine.fxGain);
            } else {
                const f0 = 310 + (engine.getKeyToggle() % 3) * 35;
                toneAt('sine', f0, f0 * 1.85, 0.09, 0.13, now, engine.fxGain);
            }
        },
        'ocean-shark': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                pianoAt(48, 0.22, now, engine.fxGain);
                pianoAt(55, 0.20, now + 0.08, engine.fxGain);
            } else {
                [0, 0.028, 0.056].forEach((d, i) => {
                    const bf = 230 + i * 105 + (engine.getKeyToggle() % 2) * 40;
                    toneAt('sine', bf, bf * 2.05, 0.05, 0.10, now + d, engine.fxGain);
                });
            }
        },
        'gangster-pawn': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                noiseAt('bandpass', 1600, 3200, 2.2, 0.075, 0.16, now, engine.fxGain);
                fmKey(2349.3, 2.41, 1.8, 0.36, 0.14, 0.065);
            } else {
                noiseAt('bandpass', 3400, 1800, 2.6, 0.024, 0.19, now, engine.fxGain);
                fmKey(420 + (engine.getKeyToggle() % 3) * 35, 3.1, 2.1, 0.03, 0.12, 0);
                toneAt('triangle', 145, 70, 0.032, 0.14, now, engine.fxGain);
            }
        },
        'ice-penguin': (sp) => {
            const now = engine.ctx.currentTime;
            noiseAt('bandpass', 1800 + (engine.getKeyToggle() % 2) * 350, 950, 1.4, 0.05, 0.14, now, engine.fxGain);
            pianoAt(sp ? 84 : (76 + (engine.getKeyToggle() % 4) * 2), 0.14, now + 0.01, engine.fxGain);
        },
        'ai-robot': (sp) => {
            const now = engine.ctx.currentTime;
            const pool = [720, 980, 1320, 1760, 2180, 620, 1540];
            const count = sp ? 5 : 3;
            for (let i = 0; i < count; i++) {
                const f1 = pool[(engine.getKeyToggle() + i * 2) % pool.length];
                const f2 = pool[(engine.getKeyToggle() + i * 3 + 1) % pool.length];
                toneAt('sine', f1, f2, 0.03, 0.10, now + i * 0.03, engine.fxGain);
            }
        },
        'black-cat': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                toneAt('triangle', 620, 900, 0.11, 0.11, now, engine.fxGain, 1700);
                toneAt('triangle', 900, 510, 0.18, 0.11, now + 0.09, engine.fxGain, 1500);
            } else {
                pianoAt(69 + (engine.getKeyToggle() % 5) * 2, 0.16, now, engine.fxGain);
            }
        },
        'noel-snowman': (sp) => {
            const now = engine.ctx.currentTime;
            noiseAt('highpass', 6000, 6000, 1.2, 0.04, 0.065, now, engine.fxGain);
            if (sp) {
                [72, 76, 79].forEach((m, i) => pianoAt(m, 0.15, now + i * 0.055, engine.fxGain));
            } else {
                pianoAt(72 + (engine.getKeyToggle() % 5) * 2, 0.14, now, engine.fxGain);
            }
        },
        'tet-lion': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                toneAt('sine', 155, 58, 0.20, 0.20, now, engine.fxGain);
                [65, 69, 72, 77].forEach((m, i) => stringAt('zither', m, 0.14, now + i * 0.025, engine.fxGain));
            } else {
                const pent = [65, 67, 69, 72, 74];
                stringAt('zither', pent[engine.getKeyToggle() % pent.length], 0.15, now, engine.fxGain);
            }
        },
        'code-cat': (sp) => {
            const now = engine.ctx.currentTime;
            const bodyFreq = sp ? 115 : (168 + (Math.random() - 0.5) * 22);
            toneAt('triangle', bodyFreq, bodyFreq * 0.56, sp ? 0.068 : 0.048, sp ? 0.22 : 0.17, now, engine.fxGain, 880);
            noiseAt('bandpass', sp ? 1650 : 2400, 1400, 2.8, 0.022, 0.16, now, engine.fxGain);
        },
        'pixel-knight': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                toneAt('square', 987.77, 987.77, 0.06, 0.07, now, engine.fxGain, 3200);
                toneAt('square', 1318.5, 1318.5, 0.18, 0.07, now + 0.06, engine.fxGain, 3200);
            } else {
                const steps = [440, 523.25, 587.33, 659.25, 783.99];
                const f = steps[engine.getKeyToggle() % steps.length];
                toneAt('square', f, f * 1.18, 0.045, 0.06, now, engine.fxGain, 2600);
            }
        },
        'cloud-whale': (sp) => {
            const now = engine.ctx.currentTime;
            const chordNotes = sp ? [65, 69, 72, 76] : [65 + (engine.getKeyToggle() % 5) * 2];
            chordNotes.forEach((m, i) => stringAt('harp', m, 0.15, now + i * 0.03, engine.fxGain));
        },
        'halloween-pumpkin': (sp) => {
            const now = engine.ctx.currentTime;
            const notes = [69, 72, 76, 77, 81];
            if (sp) {
                [69, 72, 76, 81].forEach((m, i) => pianoAt(m, 0.14, now + i * 0.04, engine.fxGain));
            } else {
                fmKey(engine.m2f(notes[engine.getKeyToggle() % notes.length]), 2.0, 1.1, 0.08, 0.11, 0);
            }
        },
        'midautumn-carp': (sp) => {
            const now = engine.ctx.currentTime;
            const pent = [67, 69, 71, 74, 76];
            if (sp) {
                [67, 71, 74, 79].forEach((m, i) => stringAt('zither', m, 0.14, now + i * 0.028, engine.fxGain));
            } else {
                stringAt('zither', pent[engine.getKeyToggle() % pent.length], 0.15, now, engine.fxGain);
            }
        },
        'valentine-cupid': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                [65, 69, 72, 76].forEach((m, i) => stringAt('guitar', m, 0.15, now + i * 0.032, engine.fxGain));
            } else {
                const rom = [65, 69, 72, 74, 76];
                stringAt('guitar', rom[engine.getKeyToggle() % rom.length], 0.16, now, engine.fxGain);
            }
        },
        'summer-corgi': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                [60, 64, 67, 72].forEach((m, i) => stringAt('ukulele', m, 0.14, now + i * 0.02, engine.fxGain));
            } else {
                const uke = [60, 64, 67, 69, 72];
                stringAt('ukulele', uke[engine.getKeyToggle() % uke.length], 0.16, now, engine.fxGain);
            }
        },
        'onsen-capybara': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                toneAt('sine', 420, 260, 0.08, 0.16, now, engine.fxGain, 1200);
                [64, 69, 71, 76].forEach((m, i) => stringAt('zither', m, 0.13, now + i * 0.032, engine.fxGain));
            } else {
                const drop = [520, 587, 659, 740, 830];
                const f = drop[engine.getKeyToggle() % drop.length];
                toneAt('sine', f * 0.85, f * 1.15, 0.055, 0.11, now, engine.fxGain, 1600);
            }
        },
        'matcha-panda': (sp) => {
            const now = engine.ctx.currentTime;
            const bodyFreq = sp ? 128 : (182 + (engine.getKeyToggle() % 3) * 14);
            toneAt('triangle', bodyFreq, bodyFreq * 0.6, sp ? 0.06 : 0.045, sp ? 0.19 : 0.15, now, engine.fxGain, 950);
            pianoAt(sp ? 74 : (67 + (engine.getKeyToggle() % 4) * 2), 0.11, now + 0.01, engine.fxGain);
        },
        'saigon-coffee': (sp) => {
            const now = engine.ctx.currentTime;
            if (sp) {
                // Warm Vietnamese pentatonic Đàn Tranh pluck + iced glass clink
                stringAt('zither', 79, 0.14, now, engine.fxGain);
                stringAt('zither', 84, 0.11, now + 0.055, engine.fxGain);
                pianoAt(76, 0.09, now + 0.02, engine.fxGain);
            } else {
                const clink = [72, 74, 76, 79, 81];
                fmKey(engine.m2f(clink[engine.getKeyToggle() % clink.length]), 2.6, 0.85, 0.055, 0.09, 0);
                toneAt('triangle', 155, 85, 0.035, 0.12, now, engine.fxGain, 800);
            }
        }
    };


    return KEY_SYNTHS;
}
