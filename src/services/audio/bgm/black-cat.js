// 12. Black Cat: AUDIO v2 PILOT #1 — 144-Step Natural Nocturne (Ebb & Flow + 2-Bar Rain Breath Loop, ~41s)
// 1. Tĩnh lặng (0..31): Soft dark Dm9 opening (no loop jolt) + rain + Pad blooms early on Bar 3
// 2. Ấm áp (32..63): Seamless melodic continuation + warm Cello-Pad
// 3. Khoảng thở (64..95): Textural thinning — sparse floating notes & distant Celesta over rain
// 4. Nở rộ êm (96..127): 4-octave register expanse + deep bowed sub-bass + held peak E6
// 5. Lắng đọng (128..143): 2-bar rain breath tail easing invisibly back into Bar 0
SoundService.registerBgm('black-cat', (a) => {
    const { pianoAt, pianoChordAt, softSubBassAt, warmPadAt, celestaAt, noiseAt } = a;
    return {
        sec: 0.285, len: 144,
        tick: (s, t) => {
            // Soft continuous midnight rain (slightly more present during Section 5 stillness)
            if (s % 2 === 0) {
                const rainVol = s >= 128 ? 0.024 : 0.021;
                noiseAt('bandpass', 2200 + Math.random() * 600, 1550, 0.85, 0.28, rainVol, t, null);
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
    };
});
