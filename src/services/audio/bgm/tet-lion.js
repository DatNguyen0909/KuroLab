// 14. Tet Lion: AUDIO v2 (Batch 11) — 128-Step Bustling Vietnamese-Chinese Spring Festival (~24.3s)
// Traditional C Major Gong Mode: Pipa Luân Chỉ + Đàn Tranh Gua Zou + Lion Drum & Chập Cheng + Balanced Crystal Flute
SoundService.registerBgm('tet-lion', (a) => {
    const { bassAt, guzhengAt, guzhengGlissAt, pipaAt, pipaRollAt, shinobueNoteAt, lionDrumAt, festiveGongAt } = a;
    const hum = (ms) => (Math.random() * 2 - 1) * (ms / 1000);
    return {
        sec: 0.19, len: 128,
        tick: (s, t) => {
            const bar = Math.floor(s / 8), sub = s % 8, mov = Math.floor(s / 32);
            const prog = [
                // 1. Khai Xuân Rộn Ràng (C6 -> G6 -> Am7 -> G6)
                { b: 48, g: [60, 64, 67, 69, 72] }, { b: 43, g: [62, 67, 69, 71, 74] },
                { b: 45, g: [60, 64, 67, 69, 72] }, { b: 43, g: [62, 64, 67, 69, 74] },
                // 2. Múa Lân Phố Xuân (C6 -> Fmaj7 -> G6 -> C6)
                { b: 48, g: [60, 64, 67, 69, 72] }, { b: 41, g: [60, 62, 65, 69, 72] },
                { b: 43, g: [62, 64, 67, 69, 74] }, { b: 48, g: [60, 64, 67, 69, 72] },
                // 3. Hội Xuân Tưng Bừng (Fmaj7 -> G6 -> Em7 -> Am7)
                { b: 41, g: [60, 62, 65, 69, 72] }, { b: 43, g: [62, 67, 69, 71, 74] },
                { b: 40, g: [64, 67, 69, 71, 76] }, { b: 45, g: [60, 64, 67, 69, 72] },
                // 4. Chúc Tết Khép Vòng (Dm7 -> G6 -> C6 -> G6)
                { b: 38, g: [62, 65, 69, 72, 74] }, { b: 43, g: [62, 64, 67, 69, 74] },
                { b: 48, g: [60, 64, 67, 69, 72] }, { b: 43, g: [62, 64, 67, 69, 74] }
            ];
            const ch = prog[bar];
            const h = hum(8);

            if (s === 0 || s === 64) festiveGongAt(0.082, t);
            if (sub === 0) bassAt(ch.b, 0.78, 0.112, t);
            if (sub === 4) bassAt(ch.b - 5, 0.68, 0.086, t);

            // 1) Humanized Pipa + Đàn Tranh festive ensemble
            if (sub === 0) { pipaAt(ch.g[0], 0.108, t + h, -0.24); guzhengAt(ch.g[2], 0.092, t + 0.012 + h, null, 0.22); }
            if (sub === 2) pipaAt(ch.g[2], 0.092, t + h, -0.15);
            if (sub === 3 && (mov === 1 || mov === 2)) pipaAt(ch.g[3], 0.078, t + h, -0.20);
            if (sub === 4) { guzhengAt(ch.g[4], 0.098, t + h, (bar % 2 === 1 ? 'press' : null), 0.24); pipaAt(ch.g[1], 0.086, t + 0.01 + h, -0.22); }
            if (sub === 6 && s < 126) guzhengAt(ch.g[3], 0.088, t + h, null, 0.26);
            if (sub === 7 && (bar === 3 || bar === 7 || bar === 11)) pipaAt(ch.g[2], 0.084, t + h, -0.12);

            if (s === 0 || s === 32 || s === 64 || s === 96) {
                guzhengGlissAt([ch.g[0], ch.g[1], ch.g[2], ch.g[3], ch.g[4]], 0.072, t, 0.028);
            }
            if (s === 24 || s === 56 || s === 88) pipaRollAt(ch.g[4], 0.082, t, 5, -0.18);
            if (s === 126) pipaAt(67, 0.092, t + h, -0.15);
            if (s === 127) guzhengAt(69, 0.098, t + h, null, 0.15);

            // 2) Warm Lion Drum + Soft Chập Cheng Cymbal
            if (bar < 4) {
                if (sub === 0) lionDrumAt(0.088, t, 'don');
                if (sub === 4) lionDrumAt(0.074, t, 'don');
                if (bar === 3 && sub === 6) lionDrumAt(0.098, t, 'don');
                if (bar === 3 && sub === 7) lionDrumAt(0.078, t, 'cymbal');
            } else if (mov === 1 || mov === 2) {
                if (sub === 0) lionDrumAt(0.118, t, 'don');
                if (sub === 2) lionDrumAt(0.084, t, 'don');
                if (sub === 3) lionDrumAt(0.080, t, 'cymbal');
                if (sub === 4) lionDrumAt(0.108, t, 'don');
                if (sub === 6) lionDrumAt(0.086, t, 'don');
                if (sub === 7 && bar % 2 === 1) lionDrumAt(0.076, t, 'cymbal');
            } else {
                if (sub === 0) lionDrumAt(bar < 14 ? 0.096 : 0.084, t, 'don');
                if (sub === 4) lionDrumAt(0.076, t, 'don');
                if (sub === 6 && bar < 14) lionDrumAt(0.064, t, 'cymbal');
            }

            // 3) Balanced Crystal Bamboo Flute (lowered ~32% for silky blend with Pipa & Đàn Tranh)
            const fl = {
                0: [79, 0.65, 0.056, 76], 3: [81, 0.38, 0.054, null], 4: [84, 0.58, 0.058, 81],
                8: [86, 0.82, 0.060, 84], 12: [84, 0.48, 0.055, null], 14: [81, 0.38, 0.054, null],
                16: [79, 0.68, 0.056, 76], 20: [81, 0.58, 0.056, 79], 24: [76, 0.88, 0.055, 74], 30: [79, 0.42, 0.055, 76],
                32: [84, 0.60, 0.058, 81], 35: [81, 0.38, 0.055, null], 36: [79, 0.52, 0.055, null],
                40: [81, 0.72, 0.058, 79], 44: [84, 0.54, 0.058, 81], 46: [86, 0.40, 0.058, null],
                48: [88, 0.80, 0.061, 86], 52: [86, 0.56, 0.058, null], 56: [84, 0.86, 0.060, 81], 62: [81, 0.42, 0.056, 79],
                64: [88, 0.94, 0.062, 86], 70: [86, 0.44, 0.056, null],
                72: [84, 0.86, 0.061, 86], 78: [81, 0.44, 0.055, null],
                80: [84, 0.72, 0.060, 81], 84: [86, 0.68, 0.061, 84],
                88: [88, 0.98, 0.062, 86], 94: [86, 0.44, 0.056, null],
                96: [84, 1.12, 0.056, 86], 104: [81, 0.76, 0.054, 79], 108: [79, 0.66, 0.052, null],
                112: [79, 0.84, 0.054, 76], 118: [76, 0.56, 0.050, null], 120: [74, 1.00, 0.052, 76]
            };
            if (fl[s]) shinobueNoteAt(fl[s][0], fl[s][1], fl[s][2], t + hum(6), fl[s][3]);
        }
    };
});
