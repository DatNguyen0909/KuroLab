// 15. Code Cat: AUDIO v2 (Batch 1) — 128-Step Cozy Lo-Fi Hip-Hop Study Beat with Micro-Swing (~28.2s)
// 1. Vinyl & Jazz Intro (0..31) -> 2. Boom-Bap Groove (32..63) -> 3. Neo-Soul Nylon Guitar Solo (64..95) -> 4. Drum-Drop Breathe (96..127)
SoundService.registerBgm('code-cat', (a) => {
    const { pianoAt, pianoChordAt, stringAt, bassAt, warmPadAt, celestaAt, softKickAt, softBrushAt, noiseAt } = a;
    return {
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
                noiseAt('bandpass', 2600 + Math.random() * 900, 1900, 1.4, 0.09, 0.012, ts, null);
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
                if (sub === 4) noiseAt('bandpass', 1550, 950, 1.15, 0.075, 0.048, t, null);
                if (sub % 2 === 0) softBrushAt(0.019, 0.032, t);
                if (sub === 7) softBrushAt(0.013, 0.025, ts);
            } else if (mov === 3) {
                if (bar < 14) {
                    if (sub === 0) softKickAt(0.115, t);
                    if (sub === 4) noiseAt('bandpass', 1400, 900, 1.1, 0.07, 0.034, t, null);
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
    };
});
