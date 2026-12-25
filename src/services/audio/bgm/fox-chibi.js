// 6. Fox Chibi: AUDIO v2 (Batch 10) — 128-Step Naruto Kitsune OST (~28.2s)
// Cohesive 4-section Japanese Em9 arc: Unifying Shamisen + Piano thread, gradual Taiko fade, and A->A'->B->A'' Shinobue Flute
SoundService.registerBgm('fox-chibi', (a) => {
    const { pianoAt, pianoChordAt, warmPadAt, bassAt, shamisenAt, taikoAt, shinobueNoteAt, suzuBellAt } = a;
    return {
        sec: 0.22, len: 128,
        tick: (s, t) => {
            const bar = Math.floor(s / 8), sub = s % 8, mov = Math.floor(s / 32);
            const prog = [
                // 1. Konoha Twilight (Em9 -> Cmaj7 -> D6 -> Bm7)
                { b: 40, p: [52, 59, 62, 66], sh: [64, 67, 71, 74, 76] },
                { b: 48, p: [48, 55, 59, 64], sh: [60, 64, 67, 71, 76] },
                { b: 50, p: [50, 57, 62, 66], sh: [62, 66, 69, 74, 76] },
                { b: 47, p: [47, 54, 59, 62], sh: [59, 62, 66, 71, 74] },
                // 2. Kitsune Stride (Em9 -> Cmaj7 -> D6 -> Bm7)
                { b: 40, p: [52, 59, 62, 66], sh: [64, 67, 71, 74, 76] },
                { b: 48, p: [48, 55, 59, 64], sh: [60, 64, 67, 71, 76] },
                { b: 50, p: [50, 57, 62, 66], sh: [62, 66, 69, 74, 76] },
                { b: 47, p: [47, 54, 59, 62], sh: [59, 62, 66, 71, 74] },
                // 3. Nine-Tails Moonlit Chorus (Cmaj7 -> D6 -> Bm7 -> Em9)
                { b: 48, p: [48, 55, 59, 64], sh: [60, 64, 67, 71, 76] },
                { b: 50, p: [50, 57, 62, 66], sh: [62, 66, 69, 74, 76] },
                { b: 47, p: [47, 54, 59, 66], sh: [59, 62, 66, 71, 74] },
                { b: 40, p: [52, 59, 62, 67], sh: [64, 67, 71, 74, 76] },
                // 4. Autumn Leaves Return (Cmaj7 -> D6 -> Bm7 -> Em9)
                { b: 48, p: [48, 55, 59, 64], sh: [60, 64, 67, 71, 76] },
                { b: 50, p: [50, 57, 62, 66], sh: [62, 66, 69, 74, 76] },
                { b: 47, p: [47, 54, 59, 62], sh: [59, 62, 66, 71, 74] },
                { b: 40, p: [52, 59, 62, 66], sh: [64, 67, 71, 74, 76] }
            ];
            const ch = prog[bar];

            // 1) Unifying Emotional Naruto Piano Thread
            if (sub === 0) {
                pianoChordAt(ch.p, 0.102, t, 0.032);
                bassAt(ch.b, 1.78, (mov === 1 || mov === 2) ? 0.122 : 0.105, t);
                warmPadAt([ch.p[0], ch.p[1], ch.p[3]], 1.85, 0.030, t);
            }
            if (sub === 2) pianoAt(ch.p[1] + 12, mov === 1 ? 0.072 : 0.084, t, null, 0.85);
            if (sub === 4) pianoAt(ch.p[2] + 12, mov === 1 ? 0.075 : 0.088, t, null, 0.95);
            if (sub === 6 && s < 126) pianoAt(ch.p[3] + 12, mov === 1 ? 0.068 : 0.078, t, null, 0.78);
            if (s === 126) pianoAt(71, 0.088, t, null, 0.55);
            if (s === 127) pianoAt(74, 0.094, t, null, 0.55);

            // 2) Continuous Shamisen Thread (anchors across all 4 sections, blooms in Sections 2-3)
            if (sub === 0) shamisenAt(ch.sh[0], mov === 0 || bar >= 14 ? 0.082 : 0.108, t, 0, -0.22);
            if (sub === 4) shamisenAt(ch.sh[2], mov === 0 || bar >= 14 ? 0.078 : 0.100, t, -55, 0.18);
            if ((bar >= 2 && bar <= 13) && sub === 6) {
                shamisenAt(ch.sh[3], bar < 4 || bar >= 12 ? 0.076 : 0.098, t, 0, -0.14);
            }
            if (mov === 1 || mov === 2) {
                if (sub === 2) shamisenAt(ch.sh[1], 0.095, t, 0, 0.12);
                if (sub === 3) shamisenAt(ch.sh[2], 0.098, t, -60, -0.18);
                if (sub === 7 && (bar === 7 || bar === 11)) shamisenAt(ch.sh[4], 0.092, t, 0, 0.22);
            }

            // 3) Gradual Taiko Drum Arc (soft cue in bar 3, steady in 2-3, gentle decay in bar 12-13)
            if (bar === 3) {
                if (sub === 0) taikoAt(0.070, t, false);
                if (sub === 6) taikoAt(0.080, t, false);
                if (sub === 7) taikoAt(0.055, t, true);
            } else if (mov === 1 || mov === 2) {
                if (sub === 0) taikoAt(mov === 2 ? 0.128 : 0.115, t, false);
                if (sub === 3) taikoAt(0.078, t, false);
                if (sub === 4) taikoAt(0.062, t, true);
                if (sub === 6 && mov === 2) taikoAt(0.085, t, false);
            } else if (bar === 12) {
                if (sub === 0) taikoAt(0.090, t, false);
                if (sub === 4) taikoAt(0.048, t, true);
            } else if (bar === 13 && sub === 0) {
                taikoAt(0.062, t, false);
            }

            // 4) Unified Naruto Shinobue Flute Motif (A -> A' -> B -> A'')
            const flute = {
                0: [76, 1.10, 0.080, 74], 4: [83, 0.85, 0.084, 81],
                8: [81, 0.95, 0.082, 83], 12: [79, 0.85, 0.080, null],
                16: [78, 1.15, 0.082, 79], 22: [76, 0.65, 0.078, null],
                24: [74, 1.15, 0.078, 76], 30: [76, 0.50, 0.078, null],
                32: [76, 0.95, 0.084, 74], 36: [83, 0.85, 0.088, 81],
                40: [86, 0.90, 0.090, 83], 44: [83, 0.80, 0.086, null],
                48: [81, 0.95, 0.086, 83], 52: [79, 0.80, 0.084, null],
                56: [78, 1.05, 0.084, 79], 62: [81, 0.55, 0.086, 79],
                64: [83, 1.15, 0.092, 81], 70: [86, 0.55, 0.088, null],
                72: [88, 1.25, 0.094, 86], 78: [86, 0.55, 0.086, null],
                80: [83, 0.95, 0.090, 86], 84: [81, 0.85, 0.088, 83],
                88: [79, 1.20, 0.090, 81], 94: [78, 0.55, 0.082, null],
                96: [76, 1.45, 0.082, 78], 104: [79, 0.95, 0.074, 78],
                108: [78, 0.80, 0.072, null], 112: [76, 1.10, 0.072, 74],
                118: [74, 0.70, 0.068, null], 120: [76, 1.40, 0.070, 74]
            };
            if (flute[s]) shinobueNoteAt(flute[s][0], flute[s][1], flute[s][2], t, flute[s][3]);

            // 5) Subtle Suzu Wind-Chime at transitions
            if (s === 31 || s === 96 || s === 124) suzuBellAt(0.020, t);
        }
    };
});
