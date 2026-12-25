// 4. Wise Owl: AUDIO v2 (Batch 8) — 128-Step Authentic Guofeng Confucian Study (Yu Mode Am: Guqin, Guzheng Rou-Xian & Crystal Dizi, ~34.6s)
// 1. Open-5th Guqin & Gua Zou (0..31) -> 2. Guzheng & Dizi Call-Response (32..63) -> 3. Moonlight Guofeng Refrain overhanging to s=96 (64..95) -> 4. Lingering Return (96..127)
SoundService.registerBgm('wise-owl', (a) => {
    const { guqinAt, guzhengAt, guzhengGlissAt, shinobueNoteAt } = a;
    return {
        sec: 0.27, len: 128,
        tick: (s, t) => {
            const bars = [
                { d: [45, 52], g: [57, 60, 64, 67] }, { d: [43, 50], g: [55, 57, 62, 67] },
                { d: [41, 48], g: [53, 55, 60, 64] }, { d: [40, 47], g: [52, 55, 59, 62] },
                { d: [41, 48], g: [53, 55, 60, 64] }, { d: [43, 50], g: [55, 57, 62, 67] },
                { d: [40, 47], g: [52, 55, 59, 62] }, { d: [45, 52], g: [57, 60, 64, 67] },
                { d: [50, 57], g: [57, 60, 62, 64] }, { d: [40, 47], g: [55, 59, 62, 64] },
                { d: [41, 48], g: [57, 60, 64, 67] }, { d: [43, 50], g: [55, 57, 62, 67] },
                { d: [41, 48], g: [53, 55, 60, 64] }, { d: [43, 50], g: [55, 57, 62, 67] },
                { d: [40, 47], g: [52, 55, 59, 62] }, { d: [45, 52], g: [57, 60, 64, 67] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const b = bars[bar];
            const isEdge = (bar === 0 || bar >= 14);

            // Open-5th Ancient Guqin Drone + Flowing Pentatonic Guzheng Water Pattern
            if (sub === 0) {
                guqinAt(b.d[0], isEdge ? 0.135 : 0.148, t, 0, -0.25);
                guqinAt(b.d[1], isEdge ? 0.090 : 0.105, t + 0.045, 0, -0.15);
            }
            if (sub === 2) guzhengAt(b.g[1], 0.072, t);
            if (sub === 4) guzhengAt(b.g[2], 0.080, t);
            if (sub === 5) guzhengAt(b.g[3], 0.068, t + 0.01);
            if (sub === 7 && bar % 2 === 0) guzhengAt(b.g[2], 0.062, t);

            // Cascading Pentatonic Gua Zou Sweeps
            if (s === 0) guzhengGlissAt([57, 60, 62, 64, 67, 69], 0.088, t, 0.036);
            if (s === 30) guzhengGlissAt([60, 62, 64, 67, 69], 0.088, t, 0.035);
            if (s === 62) guzhengGlissAt([64, 67, 69, 72, 74], 0.095, t, 0.032);
            if (s === 124) guzhengGlissAt([69, 67, 64, 62, 60, 57], 0.082, t, 0.048);

            // 1. Poetic Yu-Mode Guzheng Melody with Rou Xian press (0..31)
            const z1 = {
                4: [69, 'press'], 6: [72, 0], 7: [74, 0],
                8: [76, 'press'], 11: [74, 0], 12: [72, 0], 14: [69, 0],
                16: [67, 0], 18: [69, 0], 20: [72, 'press'], 22: [69, 0],
                24: [67, 0], 26: [64, 'press']
            };
            if (z1[s]) guzhengAt(z1[s][0], 0.140, t + 0.008, z1[s][1]);

            // 2. Guzheng & Crystal Dizi Flute Call-Response (32..63)
            const z2 = {
                32: [72, 0], 34: [74, 0], 36: [76, 'press'], 38: [74, 0],
                48: [69, 0], 50: [72, 0], 52: [74, 'press'], 54: [72, 0]
            };
            if (z2[s]) guzhengAt(z2[s][0], 0.140, t + 0.008, z2[s][1]);

            const fl2 = {
                40: [79, 0.45, 76], 42: [76, 0.45, 0], 44: [74, 1.15, 76],
                56: [76, 0.45, 74], 58: [79, 0.45, 0], 60: [81, 1.25, 79]
            };
            if (fl2[s]) shinobueNoteAt(fl2[s][0], fl2[s][1], 0.086, t, fl2[s][2]);

            // 3. Guofeng Moonlight Dizi Flute Refrain overhanging onto s=96 (64..95)
            const fl3 = {
                64: [79, 0.28, 76], 65: [81, 0.28, 0], 66: [84, 0.52, 81], 68: [81, 0.52, 0], 70: [79, 1.10, 81],
                72: [76, 0.28, 74], 73: [79, 0.28, 0], 74: [81, 0.52, 79], 76: [79, 0.52, 0], 78: [76, 1.05, 79],
                80: [81, 0.50, 79], 82: [84, 0.50, 0], 84: [86, 1.15, 84], 88: [84, 0.50, 86], 90: [81, 0.50, 0],
                92: [79, 0.95, 81], 95: [76, 0.28, 0], 96: [81, 1.65, 79]
            };
            if (fl3[s]) shinobueNoteAt(fl3[s][0], fl3[s][1], s === 96 ? 0.082 : 0.095, t, fl3[s][2]);

            // 4. Lingering Confucian Return (96..127)
            const z4 = {
                100: [76, 'press'], 102: [74, 0], 104: [72, 0], 106: [69, 0],
                108: [67, 'press'], 112: [64, 0], 114: [67, 0], 116: [69, 'press'], 120: [69, 0]
            };
            if (z4[s]) guzhengAt(z4[s][0], bar >= 14 ? 0.125 : 0.138, t + 0.008, z4[s][1]);
        }
    };
});
