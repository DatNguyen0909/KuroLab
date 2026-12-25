// 22. Onsen Capybara: AUDIO v2 (Batch 6) — 128-Step Chill Onsen Spa, Water Droplets, Shishi-Odoshi & High Shinobue Flute (~30.1s)
// 1. Warm Onsen & Water Drops (0..31) -> 2. Cozy Chill-Spa Sway + Koto (32..63) -> 3. Crystal Shinobue Flute overhanging to s=96 (64..95) -> 4. Tranquil Drift & Shishi-Odoshi Loop (96..127)
SoundService.registerBgm('onsen-capybara', (a) => {
    const { pianoAt, pianoChordAt, bassAt, kotoAt, shishiOdoshiAt, waterDropAt, shinobueNoteAt, softKickAt, noiseAt } = a;
    return {
        sec: 0.235, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 46, c: [58, 62, 65, 69] }, { r: 48, c: [60, 64, 67, 69] },
                { r: 45, c: [57, 60, 64, 67] }, { r: 50, c: [57, 60, 62, 64] },
                { r: 46, c: [58, 62, 65, 69] }, { r: 48, c: [60, 64, 67, 69] },
                { r: 45, c: [57, 60, 64, 67] }, { r: 50, c: [57, 60, 62, 64] },
                { r: 43, c: [55, 58, 62, 65] }, { r: 48, c: [58, 60, 62, 67] },
                { r: 41, c: [57, 60, 64, 69] }, { r: 50, c: [57, 60, 62, 64] },
                { r: 43, c: [55, 58, 62, 65] }, { r: 48, c: [60, 64, 67, 69] },
                { r: 45, c: [57, 60, 64, 67] }, { r: 50, c: [57, 60, 62, 64] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const isEdge = (bar === 0 || bar >= 14);

            // Warm Felt Piano chord cushion + Koto ripples
            if (sub === 0) {
                pianoChordAt(b.c, isEdge ? 0.118 : 0.132, t, 0.032);
                bassAt(b.r - 12, 1.65, isEdge ? 0.088 : 0.112, t);
            }
            if (sub === 3) kotoAt(b.c[1] + 12, 0.072, t, 0, -0.20);
            if (sub === 5) kotoAt(b.c[2] + 12, 0.068, t, 0, 0.22);
            if (sub === 7 && bar % 2 === 1) kotoAt(b.c[3] + 12, 0.060, t, 0, 0.30);

            // Ultra-soft Chill-Spa heartbeat (Parts 2, 3, and Bars 12-13; exits cleanly at Bar 14)
            if (mov === 1 || mov === 2 || bar === 12 || bar === 13) {
                if (sub === 0) softKickAt(0.088, t);
                if (sub === 5 && bar % 2 === 1) softKickAt(0.058, t);
                if (sub === 4) noiseAt('bandpass', 1500, 950, 1.4, 0.055, 0.022, t, null);
                if (sub % 2 === 0) noiseAt('highpass', 5800, 4800, 0.8, 0.020, 0.012, t, null);
            }

            // Signature Onsen Spring Water Droplets & Shishi-Odoshi Bamboo Fountain Clacks
            if (s === 6 || s === 38 || s === 70 || s === 102) waterDropAt(81, 0.054, t, -0.36);
            if (s === 22 || s === 54 || s === 86 || s === 118) waterDropAt(86, 0.048, t, 0.38);
            if (s === 30 || s === 62 || s === 126) shishiOdoshiAt(0.095, t);

            // 1. Warm Onsen Main Theme (0..31)
            const m1 = {
                0: 74, 2: 77, 4: 79, 6: 81, 8: 79, 11: 77, 12: 74,
                16: 72, 18: 74, 20: 77, 22: 79, 24: 77, 28: 74, 30: 72
            };
            if (m1[s]) pianoAt(m1[s], s === 0 ? 0.132 : 0.148, t + 0.008);

            // 2. Cozy Chill Sway + Koto Answer (32..63)
            const m2 = {
                32: 74, 34: 77, 36: 79, 38: 81, 40: 84, 42: 81, 44: 79, 46: 77,
                48: 79, 50: 77, 52: 74, 54: 72, 56: 74, 58: 77, 60: 79
            };
            if (m2[s]) {
                pianoAt(m2[s], 0.148, t + 0.008);
                if (sub === 0 || sub === 4) kotoAt(m2[s], 0.092, t + 0.018, 25, 0.25);
            }

            // 3. Crystal-Clear High Shinobue Bamboo Flute (64..95 -> overhangs smoothly onto s=96!)
            const flute = {
                64: [81, 0.24, 79], 65: [84, 0.24, 0], 66: [86, 0.45, 0], 68: [84, 0.24, 86], 69: [81, 0.24, 0], 70: [79, 1.35, 81],
                80: [79, 0.24, 0],  81: [81, 0.24, 0], 82: [84, 0.45, 81], 84: [86, 0.45, 0], 86: [84, 0.45, 86], 88: [81, 1.30, 84],
                94: [84, 0.24, 0],  95: [86, 0.24, 0], 96: [81, 1.45, 84]
            };
            if (flute[s]) {
                shinobueNoteAt(flute[s][0], flute[s][1], s === 96 ? 0.084 : 0.095, t, flute[s][2]);
            }

            // 4. Tranquil Return (96..127) -> Piano resumes gently at s=100 as flute fades into reverb
            const m4 = { 100: 79, 102: 81, 104: 79, 108: 77, 112: 74, 115: 72, 116: 74, 120: 77, 124: 74 };
            if (m4[s]) {
                pianoAt(m4[s], bar >= 14 ? 0.125 : 0.142, t + 0.008);
                if (s === 100 || s === 112) kotoAt(m4[s], 0.085, t + 0.015, 0, 0.20);
            }
        }
    };
});
