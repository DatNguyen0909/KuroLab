// 2. Fire Phoenix: AUDIO v2 (Batch 8) — 128-Step Authentic Xianxia Rebirth (Yu Mode Dm: Dm9-Csus2-Bbadd9-Am7, Guzheng, Soft Tanggu & Soaring Dizi, ~30.7s)
// 1. Open-5th Xianxia Guzheng (0..31) -> 2. Noble Guzheng & Piano Duet + Soft Tanggu (32..63) -> 3. Soaring Phoenix Dizi overhanging to s=96 (64..95) -> 4. Lingering Return (96..127)
SoundService.registerBgm('fire-phoenix', (a) => {
    const { pianoAt, warmPadAt, guzhengAt, guzhengGlissAt, softTangguAt, shinobueNoteAt } = a;
    return {
        sec: 0.24, len: 128,
        tick: (s, t) => {
            const bars = [
                { d: [38, 45], g: [50, 53, 57, 62] }, { d: [36, 43], g: [48, 50, 55, 60] },
                { d: [46, 53], g: [53, 55, 58, 62] }, { d: [45, 52], g: [52, 55, 57, 60] },
                { d: [46, 53], g: [53, 55, 58, 62] }, { d: [36, 43], g: [48, 50, 55, 60] },
                { d: [45, 52], g: [52, 55, 57, 60] }, { d: [38, 45], g: [50, 53, 57, 62] },
                { d: [43, 50], g: [55, 57, 58, 62] }, { d: [45, 52], g: [52, 55, 57, 60] },
                { d: [46, 53], g: [53, 55, 58, 62] }, { d: [36, 43], g: [55, 57, 60, 62] },
                { d: [46, 53], g: [53, 55, 58, 62] }, { d: [36, 43], g: [48, 50, 55, 60] },
                { d: [45, 52], g: [52, 55, 57, 60] }, { d: [38, 45], g: [50, 53, 57, 62] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const b = bars[bar];
            const isEdge = (bar === 0 || bar >= 14);

            // Open-5th Xianxia Drone + Flowing Guzheng Fire-Water Ripples + Soft Deep Tanggu
            if (sub === 0) {
                guzhengAt(b.d[0] + 12, isEdge ? 0.125 : 0.142, t);
                guzhengAt(b.d[1] + 12, 0.095, t + 0.035);
                warmPadAt([b.d[0] + 12, b.d[1] + 12, b.g[2]], 2.0, isEdge ? 0.036 : 0.048, t, 0.65);
                if (bar >= 4 && bar < 14) softTangguAt(0.120, t);
            }
            if (sub === 2) guzhengAt(b.g[1] + 12, 0.075, t);
            if (sub === 4) guzhengAt(b.g[2] + 12, 0.082, t);
            if (sub === 5) guzhengAt(b.g[3] + 12, 0.070, t + 0.01);
            if (sub === 7 && bar % 2 === 0) guzhengAt(b.g[2] + 12, 0.065, t);

            // Xianxia Pentatonic Gua Zou Flame Sweeps
            if (s === 0) guzhengGlissAt([50, 53, 55, 57, 60, 62], 0.092, t, 0.030);
            if (s === 30) guzhengGlissAt([62, 65, 67, 69, 72, 74], 0.105, t, 0.028);
            if (s === 62) guzhengGlissAt([65, 67, 69, 72, 74, 77], 0.110, t, 0.026);
            if (s === 124) guzhengGlissAt([74, 72, 69, 67, 65, 62], 0.085, t, 0.042);

            // 1. Poetic Xianxia Guzheng Lead with Rou Xian press (0..31)
            const z1 = {
                4: [74, 'press'], 6: [77, 0], 7: [79, 0],
                8: [81, 'press'], 11: [79, 0], 12: [77, 0], 14: [74, 0],
                16: [72, 0], 18: [74, 0], 20: [77, 'press'], 22: [74, 0],
                24: [72, 0], 26: [69, 'press']
            };
            if (z1[s]) guzhengAt(z1[s][0], 0.145, t + 0.008, z1[s][1]);

            // 2. Noble Guzheng & Warm Felt Piano Open-Octave Duet (32..63)
            const z2 = {
                32: [77, 0], 34: [79, 0], 36: [81, 'press'], 38: [79, 0],
                40: [79, 0], 42: [77, 0], 44: [74, 'press'], 46: [72, 0],
                48: [74, 0], 50: [77, 0], 52: [79, 'press'], 54: [77, 0],
                56: [74, 'press'], 60: [72, 0]
            };
            if (z2[s]) {
                guzhengAt(z2[s][0], 0.145, t + 0.008, z2[s][1]);
                if (sub === 0 || sub === 4) pianoAt(z2[s][0] - 12, 0.105, t + 0.012);
            }

            // 3. Soaring Xianxia Phoenix Dizi Flute overhanging onto s=96 (64..95)
            const fl3 = {
                64: [79, 0.25, 77], 65: [81, 0.25, 0], 66: [84, 0.48, 81], 68: [81, 0.48, 0], 70: [79, 1.05, 81],
                72: [77, 0.25, 74], 73: [79, 0.25, 0], 74: [81, 0.48, 79], 76: [79, 0.48, 0], 78: [77, 1.00, 79],
                80: [81, 0.45, 79], 82: [84, 0.45, 0], 84: [86, 1.15, 84], 88: [84, 0.45, 86], 90: [81, 0.45, 0],
                92: [79, 0.90, 81], 95: [77, 0.25, 0], 96: [74, 1.65, 77]
            };
            if (fl3[s]) shinobueNoteAt(fl3[s][0], fl3[s][1], s === 96 ? 0.084 : 0.098, t, fl3[s][2]);

            // 4. Noble Lingering Return (96..127)
            const z4 = {
                100: [77, 'press'], 102: [79, 0], 104: [81, 'press'], 108: [79, 0],
                112: [77, 0], 114: [74, 0], 116: [72, 'press'], 120: [74, 0]
            };
            if (z4[s]) guzhengAt(z4[s][0], bar >= 14 ? 0.128 : 0.142, t + 0.008, z4[s][1]);
        }
    };
});
