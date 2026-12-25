// 19. Mid-Autumn Carp: AUDIO v2 (Batch 11) — 128-Step Serene Moonlit Lotus Pond (~32.6s)
// Pure Acoustic Tranquility: Nylon Guitar + Đàn Tranh + Soft Pipa + Balanced Crystal Bamboo Flute (zero percussion)
SoundService.registerBgm('midautumn-carp', (a) => {
    const { warmPadAt, bassAt, celestaAt, nylonGuitarAt, guzhengAt, guzhengGlissAt, pipaAt, pipaRollAt, shinobueNoteAt } = a;
    const hum = (ms) => (Math.random() * 2 - 1) * (ms / 1000);
    return {
        sec: 0.255, len: 128,
        tick: (s, t) => {
            const bar = Math.floor(s / 8), sub = s % 8, mov = Math.floor(s / 32);
            const prog = [
                // 1. Trăng Lên Êm Đềm (Gmaj7 -> Em9 -> Cmaj7 -> D6/9)
                { b: 43, n: [55, 59, 62, 67], g: [67, 69, 71, 74, 76] },
                { b: 40, n: [52, 55, 59, 64], g: [64, 67, 69, 71, 76] },
                { b: 48, n: [55, 60, 64, 67], g: [64, 67, 69, 72, 76] },
                { b: 50, n: [54, 57, 62, 66], g: [62, 66, 69, 71, 74] },
                // 2. Đèn Lồng Đêm Thu (Gmaj7 -> Em9 -> Am9 -> D6/9)
                { b: 43, n: [55, 59, 62, 67], g: [67, 69, 71, 74, 76] },
                { b: 40, n: [52, 55, 59, 64], g: [64, 67, 69, 71, 76] },
                { b: 45, n: [52, 57, 60, 64], g: [64, 67, 69, 72, 76] },
                { b: 50, n: [54, 57, 62, 66], g: [62, 66, 69, 71, 74] },
                // 3. Xuân Giang Hoa Nguyệt (Cmaj7 -> D6 -> Bm7 -> Em9)
                { b: 48, n: [55, 60, 64, 67], g: [64, 67, 69, 72, 76] },
                { b: 50, n: [54, 57, 62, 66], g: [62, 66, 69, 71, 74] },
                { b: 47, n: [54, 59, 62, 66], g: [62, 66, 69, 71, 74] },
                { b: 40, n: [52, 55, 59, 64], g: [64, 67, 69, 71, 76] },
                // 4. Mặt Hồ An Lành (Am9 -> D6/9 -> Gmaj7 -> D6/9)
                { b: 45, n: [52, 57, 60, 64], g: [64, 67, 69, 72, 76] },
                { b: 50, n: [54, 57, 62, 66], g: [62, 66, 69, 71, 74] },
                { b: 43, n: [55, 59, 62, 67], g: [67, 69, 71, 74, 76] },
                { b: 50, n: [54, 57, 62, 66], g: [62, 66, 69, 71, 74] }
            ];
            const ch = prog[bar];
            const h = hum(10);

            // 1) Serene Nylon Guitar Cradle & Warm Pad
            if (sub === 0) {
                nylonGuitarAt(ch.b + 12, 0.100, t + h, -0.26);
                bassAt(ch.b, 2.10, 0.092, t);
                warmPadAt([ch.n[0], ch.n[1], ch.n[3]], 2.15, 0.034, t);
            }
            if (sub === 2) nylonGuitarAt(ch.n[1], 0.072, t + h, -0.20);
            if (sub === 4) nylonGuitarAt(ch.n[2], 0.078, t + h, -0.14);
            if (sub === 6) nylonGuitarAt(ch.n[3], 0.070, t + h, -0.22);

            // 2) Flowing Đàn Tranh & Soft Pipa Moonbeams
            if (sub === 0) guzhengAt(ch.g[0], 0.082, t + 0.018 + h, null, 0.20);
            if (sub === 3) guzhengAt(ch.g[2], 0.078, t + h, (bar % 2 === 1 ? 'press' : null), 0.28);
            if (sub === 5 && (mov === 1 || mov === 2)) pipaAt(ch.g[3], 0.064, t + h, -0.22);
            if (sub === 7 && (bar === 3 || bar === 7 || bar === 11)) {
                guzhengGlissAt([ch.g[0], ch.g[1], ch.g[2], ch.g[4]], 0.062, t, 0.050);
            }
            if (s === 48 || s === 80) pipaRollAt(ch.g[3], 0.058, t, 5, -0.20);
            if (s === 126) guzhengAt(74, 0.080, t + h, null, 0.16);
            if (s === 127) guzhengAt(76, 0.086, t + h, null, 0.22);

            // 3) Balanced Serene Crystal Bamboo Flute (lowered ~32% for gentle moonlit tranquility)
            const fl = {
                0: [79, 1.30, 0.052, 76], 4: [83, 1.00, 0.055, 81],
                8: [81, 1.15, 0.054, 83], 12: [79, 1.00, 0.052, null],
                16: [76, 1.35, 0.054, 74], 22: [74, 0.75, 0.048, null],
                24: [76, 1.35, 0.050, 74], 30: [74, 0.65, 0.048, null],
                32: [79, 1.20, 0.054, 76], 36: [83, 1.00, 0.056, 81],
                40: [86, 1.25, 0.058, 83], 46: [83, 0.70, 0.052, null],
                48: [81, 1.20, 0.055, 83], 52: [79, 1.00, 0.054, 76],
                56: [81, 1.35, 0.055, 79], 62: [79, 0.65, 0.052, null],
                64: [83, 1.40, 0.058, 81], 70: [86, 0.68, 0.055, null],
                72: [88, 1.55, 0.060, 86], 78: [86, 0.68, 0.054, null],
                80: [83, 1.20, 0.056, 86], 84: [81, 1.05, 0.055, 83],
                88: [79, 1.45, 0.056, 81], 94: [76, 0.65, 0.050, null],
                96: [79, 1.80, 0.050, 76], 104: [76, 1.20, 0.045, 74],
                112: [79, 1.30, 0.046, 76], 118: [76, 0.75, 0.042, null],
                120: [74, 1.55, 0.044, 76]
            };
            if (fl[s]) shinobueNoteAt(fl[s][0], fl[s][1], fl[s][2], t + hum(7), fl[s][3]);

            if (s === 68 || s === 114) celestaAt(91, 1.55, 0.032, t + 0.02, 0.28);
        }
    };
});
