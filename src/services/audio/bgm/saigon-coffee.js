// 24. Chim Lạc Cà Phê: AUDIO v2 (Batch 4) — 128-Step 100% Acoustic "Bèo Dạt Mây Trôi ★" (~35.8s)
// Pure Acoustic Dan Tranh (F2-D3 clean root + An-Yin bends + high breath-gap sweeps) & On-Beat Bamboo Flute!
SoundService.registerBgm('saigon-coffee', (a) => {
    const { guzhengAt, guzhengGlissAt, bambooFluteNoteAt } = a;
    return {
        sec: 0.28, len: 128,
        tick: (s, t) => {
            const bars = [
                { bass: 48, c: [48, 55, 60, 64] }, { bass: 45, c: [45, 52, 57, 60] },
                { bass: 41, c: [41, 48, 53, 57] }, { bass: 43, c: [43, 50, 55, 60] },
                { bass: 48, c: [48, 55, 60, 64] }, { bass: 45, c: [45, 52, 57, 60] },
                { bass: 50, c: [50, 57, 60, 64] }, { bass: 48, c: [48, 55, 60, 64] },
                { bass: 48, c: [48, 55, 60, 64] }, { bass: 45, c: [45, 52, 57, 60] },
                { bass: 41, c: [41, 48, 57, 60] }, { bass: 43, c: [43, 50, 55, 62] },
                { bass: 45, c: [45, 52, 57, 60] }, { bass: 50, c: [50, 57, 60, 64] },
                { bass: 43, c: [43, 50, 55, 60] }, { bass: 48, c: [48, 55, 60, 64] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const human = (sub === 0) ? 0 : (sub % 2 === 1 ? 0.012 : 0.005);
            const isEdge = (bar === 0 || bar >= 14);

            // Clean Dan Tranh Root Pluck & Flowing Water Accompaniment
            if (sub === 0) {
                guzhengAt(b.bass, isEdge ? 0.145 : 0.162, t);
                if (mov === 2) guzhengAt(b.c[1], 0.095, t + 0.045);
            }
            const zVol = isEdge ? 0.105 : (mov === 2 ? 0.125 : 0.118);
            if (sub === 1) guzhengAt(b.c[1] + 12, zVol * 0.84, t + human);
            if (sub === 2) guzhengAt(b.c[2] + 12, zVol, t + human);
            if (sub === 4) guzhengAt(b.c[3] + 12, zVol * 0.92, t + human);
            if (sub === 6) guzhengAt(b.c[2] + 12, zVol * 0.80, t + human);

            // Part 1: Solo Dan Tranh (Phrase 1 & 2 with An-Yin bends)
            const z1 = {
                0: [79, -2], 3: [76, 0], 4: [72, 0], 6: [74, 0], 7: [76, 0],
                8: [79, -2], 11: [76, 0], 12: [74, 0], 14: [72, 0], 15: [69, 0],
                16: [72, -3], 20: [76, 0], 22: [79, 0], 23: [81, 0],
                24: [79, 0], 27: [81, 0], 28: [79, 0], 30: [76, 0], 31: [74, 0]
            };
            if (z1[s]) guzhengAt(z1[s][0], s === 0 ? 0.142 : 0.165, t + human, z1[s][1]);

            // Part 2: On-Beat Vietnamese Bamboo Flute (Phrase 3 & 4)
            const f2 = {
                32: [72, 1.05, 74], 36: [76, 0.55, 0], 38: [76, 0.30, 0], 39: [74, 0.30, 0],
                40: [72, 0.55, 0], 42: [69, 0.55, 0], 44: [72, 0.55, 0], 46: [74, 0.30, 0], 47: [76, 0.30, 0],
                48: [79, 0.58, 76], 50: [76, 0.52, 0], 52: [74, 0.52, 0], 54: [72, 0.30, 0], 55: [69, 0.35, 0],
                56: [72, 0.55, 74], 58: [74, 0.30, 0], 59: [76, 0.30, 0], 60: [72, 1.15, 0]
            };
            if (f2[s]) bambooFluteNoteAt(f2[s][0], f2[s][1], 0.084, t, f2[s][2]);

            // Sparkling high-register Dan Tranh sweeps in breath gaps
            if (s === 62) guzhengGlissAt([67, 69, 72, 74, 76], 0.118, t, 0.028);
            if (s === 78) guzhengGlissAt([69, 72, 74, 76, 79], 0.118, t, 0.028);

            // Part 3: Full Quan Ho Ensemble (Phrase 1 & 2 on Bamboo Flute)
            const f3 = {
                64: [79, 0.85, 76], 67: [76, 0.32, 0], 68: [72, 0.56, 0], 70: [74, 0.30, 0], 71: [76, 0.30, 0],
                72: [79, 0.85, 76], 75: [76, 0.32, 0], 76: [74, 0.56, 0], 78: [72, 0.30, 0], 79: [69, 0.45, 0],
                80: [72, 1.05, 69], 84: [76, 0.55, 0], 86: [79, 0.32, 0], 87: [81, 0.32, 0],
                88: [79, 0.85, 81], 91: [81, 0.32, 0], 92: [79, 0.55, 0], 94: [76, 0.30, 0], 95: [74, 0.32, 0]
            };
            if (f3[s]) bambooFluteNoteAt(f3[s][0], f3[s][1], 0.090, t, f3[s][2]);

            // Part 4: Peaceful Resolution -> Seamless return to Bar 0
            const f4 = {
                96: [72, 1.05, 74], 100: [76, 0.55, 0], 102: [74, 0.45, 0],
                104: [72, 1.10, 69], 108: [74, 0.55, 0], 110: [72, 0.90, 0]
            };
            if (f4[s]) bambooFluteNoteAt(f4[s][0], f4[s][1], 0.072, t, f4[s][2]);

            if (s === 114) guzhengAt(74, 0.135, t + human, -2);
            if (s === 118) guzhengAt(76, 0.128, t + human);
            if (s === 120) guzhengAt(72, 0.125, t + human);
            if (s === 124) guzhengGlissAt([67, 69, 72, 76], 0.105, t, 0.048);
        }
    };
});
