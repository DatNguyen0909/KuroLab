// 7. Sakura Bunny: AUDIO v2 (Batch 5) — 128-Step Japanese Koto × Music Box × Ghibli Bunny-Hop (~27.5s)
// 1. Koto & Music Box (0..31) -> 2. Bunny-Hop Staccato Piano (32..63) -> 3. Ghibli Harmonic Detour Gm6->Bbmaj7->C6 (64..95) -> 4. Furin Return (96..127)
SoundService.registerBgm('sakura-bunny', (a) => {
    const { pianoAt, bassAt, kotoAt, musicBoxAt, suzuBellAt, noiseAt } = a;
    return {
        sec: 0.215, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 50, c: [62, 66, 69, 73] }, { r: 47, c: [59, 62, 66, 73] },
                { r: 43, c: [59, 62, 66, 67] }, { r: 45, c: [62, 64, 66, 69] },
                { r: 50, c: [62, 66, 69, 73] }, { r: 42, c: [61, 64, 66, 69] },
                { r: 43, c: [59, 62, 66, 71] }, { r: 45, c: [62, 64, 67, 71] },
                { r: 43, c: [59, 62, 66, 71] }, { r: 43, c: [58, 62, 64, 67] },
                { r: 42, c: [61, 64, 66, 69] }, { r: 46, c: [58, 62, 65, 69] },
                { r: 50, c: [62, 66, 69, 73] }, { r: 47, c: [59, 62, 66, 73] },
                { r: 52, c: [59, 62, 66, 67] }, { r: 45, c: [62, 64, 66, 69] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];

            // 1. Japanese Koto & Music Box Duet (0..31)
            if (mov === 0) {
                if (sub === 0) kotoAt(b.r + 12, 0.135, t, 0, -0.25);
                if (sub === 3) kotoAt(b.c[1], 0.088, t, 0, -0.10);
                if (sub === 5) kotoAt(b.c[2], 0.082, t, 0, 0.15);
                if (sub === 7 && bar % 2 === 1) kotoAt(b.c[3], 0.070, t, 0, 0.28);

                const k1 = {
                    0: [74, 0], 2: [76, 0], 4: [78, 35], 6: [81, 0],
                    8: [78, 0], 11: [76, 0], 12: [74, 0],
                    16: [71, 0], 18: [74, 0], 20: [76, 40], 22: [78, 0],
                    24: [76, 0], 28: [74, 0], 30: [73, 0]
                };
                if (k1[s]) {
                    kotoAt(k1[s][0], 0.135, t + 0.006, k1[s][1], 0.18);
                    if (sub === 0 || sub === 4) musicBoxAt(k1[s][0] + 12, 1.1, 0.026, t + 0.015, -0.30);
                }
                if (s === 0) suzuBellAt(0.015, t);
            }

            // 2. Playful Bunny-Hop Staccato Piano + Koto Call-Response (32..63)
            if (mov === 1) {
                if (sub === 0) {
                    pianoAt(b.r, 0.118, t, null, 0.24);
                    bassAt(b.r, 0.28, 0.075, t);
                }
                if (sub === 3 || sub === 6) {
                    pianoAt(b.c[0], 0.085, t, null, 0.16);
                    pianoAt(b.c[1], 0.080, t + 0.008, null, 0.16);
                }
                if (sub === 2 || sub === 6) noiseAt('bandpass', 2600, 1900, 3.5, 0.022, 0.016, t, null);

                const pHop = {
                    32: 74, 34: 78, 35: 81, 40: 78, 42: 76, 43: 73,
                    48: 71, 50: 74, 51: 78, 56: 76, 58: 78, 59: 81
                };
                if (pHop[s]) pianoAt(pHop[s], 0.135, t, null, 0.22);

                const kAns = {
                    36: [83, 0], 38: [81, 35], 44: [76, 0], 46: [74, 0],
                    52: [81, 0], 54: [78, 40], 60: [79, 0], 62: [78, 0]
                };
                if (kAns[s]) kotoAt(kAns[s][0], 0.125, t, kAns[s][1], 0.26);
            }

            // 3. Studio Ghibli Harmonic Detour: Gm6 -> Bbmaj7 -> C6 (64..95)
            if (mov === 2) {
                if (bar === 11 && sub === 4) {
                    pianoAt(48, 0.115, t); pianoAt(60, 0.092, t + 0.018); pianoAt(64, 0.088, t + 0.036); pianoAt(69, 0.095, t + 0.054);
                    kotoAt(79, 0.115, t + 0.06, 0, 0.25);
                } else if (sub === 0) {
                    pianoAt(b.r, 0.118, t);
                    b.c.forEach((m, i) => pianoAt(m, 0.082, t + 0.022 * (i + 1)));
                    if (bar === 9) suzuBellAt(0.018, t + 0.04);
                }

                const gMel = {
                    64: 78, 66: 81, 68: 83, 70: 81, 72: 79, 75: 76, 76: 74,
                    80: 73, 82: 76, 84: 78, 86: 81, 88: 82, 90: 81, 92: 79, 94: 76
                };
                if (gMel[s]) {
                    musicBoxAt(gMel[s], 1.25, 0.062, t + 0.008, (s % 4 === 0 ? -0.25 : 0.25));
                    if (sub === 0 || sub === 4) kotoAt(gMel[s] - 12, 0.095, t + 0.012, 0, -0.15);
                }
            }

            // 4. Gentle Koto Return & Furin Wind-Chime Turnaround (96..127)
            if (mov === 3) {
                if (bar < 14) {
                    if (sub === 0) pianoAt(b.r, 0.105, t, null, 0.26);
                    if (sub === 3 || sub === 6) pianoAt(b.c[1], 0.075, t, null, 0.18);
                } else {
                    if (sub === 0) kotoAt(b.r + 12, 0.118, t, 0, -0.22);
                    if (sub === 3) kotoAt(b.c[1], 0.078, t, 0, -0.08);
                    if (sub === 5) kotoAt(b.c[2], 0.072, t, 0, 0.15);
                }

                const k4 = {
                    96: [74, 0], 98: [78, 0], 100: [81, 35], 102: [78, 0],
                    104: [76, 0], 108: [74, 0],
                    112: [71, 0], 114: [74, 0], 116: [76, 0],
                    120: [74, 0], 124: [73, 0]
                };
                if (k4[s]) {
                    kotoAt(k4[s][0], bar >= 14 ? 0.118 : 0.130, t + 0.006, k4[s][1], 0.18);
                    if (s === 112 || s === 120) musicBoxAt(k4[s][0] + 12, 1.15, 0.028, t + 0.012, -0.25);
                }
                if (s === 124) suzuBellAt(0.014, t);
            }
        }
    };
});
