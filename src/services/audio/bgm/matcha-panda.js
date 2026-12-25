// 23. Matcha Panda: AUDIO v2 (Batch 7) — 128-Step Chinese Courtyard Pipa, Guzheng, Muyu & Dizi Call-Response (~26.2s)
// 1. Bamboo Courtyard Pipa (0..31) -> 2. Muyu Woodblock & Lunzhi Tremolo (32..63) -> 3. Dizi & Pipa Call-Response (64..95) -> 4. Tea-Cup Turnaround (96..127)
SoundService.registerBgm('matcha-panda', (a) => {
    const { guzhengAt, guzhengGlissAt, pipaAt, pipaRollAt, muyuAt, teaClinkAt, shinobueNoteAt } = a;
    return {
        sec: 0.205, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 50, z: [62, 66, 69, 74] }, { r: 47, z: [59, 62, 66, 71] },
                { r: 43, z: [55, 59, 62, 66] }, { r: 45, z: [57, 62, 64, 69] },
                { r: 50, z: [62, 66, 69, 74] }, { r: 42, z: [54, 57, 61, 66] },
                { r: 43, z: [55, 59, 62, 66] }, { r: 45, z: [57, 62, 64, 69] },
                { r: 52, z: [59, 62, 64, 67] }, { r: 45, z: [57, 61, 64, 66] },
                { r: 47, z: [59, 62, 66, 71] }, { r: 43, z: [55, 59, 62, 69] },
                { r: 50, z: [62, 66, 69, 74] }, { r: 47, z: [59, 62, 66, 71] },
                { r: 43, z: [55, 59, 62, 66] }, { r: 45, z: [57, 62, 64, 69] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const isEdge = (bar === 0 || bar >= 14);

            // Continuous Chinese Guzheng bass & silk-string accompaniment
            if (sub === 0) guzhengAt(b.r, isEdge ? 0.125 : 0.140, t);
            if (sub === 2) guzhengAt(b.z[1], 0.082, t);
            if (sub === 4) guzhengAt(b.z[2], 0.088, t);
            if (sub === 6) guzhengAt(b.z[1], 0.075, t);

            // Playful Chinese wooden Muyu temple-block groove (Parts 2, 3, Bars 12-13)
            if (mov === 1 || mov === 2 || bar === 12 || bar === 13) {
                if (sub === 0 || sub === 4) muyuAt(0.055, t, false);
                if (sub === 2 || sub === 6) muyuAt(0.042, t, true);
                if (sub === 7 && bar % 2 === 1) muyuAt(0.036, t, true);
            }

            // Ceramic tea-cup clink & crisp Guzheng glissandos at transitions
            if (s === 30 || s === 126) teaClinkAt(0.024, t);
            if (s === 62) guzhengGlissAt([62, 64, 66, 69, 71, 74], 0.105, t, 0.025);
            if (s === 94) guzhengGlissAt([69, 71, 74, 76, 78], 0.100, t, 0.026);

            // 1. Bouncy Chinese Courtyard Pipa Melody (0..31)
            const p1 = {
                0: 74, 1: 76, 2: 78, 4: 81, 6: 78, 8: 76, 10: 74, 12: 71, 14: 74,
                16: 71, 17: 74, 18: 76, 20: 78, 22: 76, 24: 74, 26: 71, 28: 69
            };
            if (p1[s]) pipaAt(p1[s], s === 0 ? 0.125 : 0.138, t, 0.15);

            // 2. Joyful Pipa + Lunzhi Tremolo Rolls (32..63)
            const p2 = {
                32: 74, 33: 76, 34: 78, 36: 81, 38: 83, 40: 81, 42: 78, 44: 76,
                48: 74, 49: 76, 50: 78, 52: 81, 54: 78, 56: 76, 58: 74, 60: 73
            };
            if (p2[s]) {
                if (s === 36 || s === 44 || s === 52) pipaRollAt(p2[s], 0.125, t, 0.18);
                else pipaAt(p2[s], 0.140, t, 0.15);
            }

            // 3. Dizi Flute <-> Pipa Call & Response (64..95)
            const fluteAsk = {
                64: [76, 0.22, 74], 65: [78, 0.22, 0], 66: [81, 0.42, 78], 68: [78, 0.22, 0], 69: [76, 0.65, 78],
                80: [81, 0.22, 78], 81: [83, 0.22, 0], 82: [86, 0.42, 83], 84: [83, 0.22, 0], 85: [81, 0.65, 83]
            };
            if (fluteAsk[s]) shinobueNoteAt(fluteAsk[s][0], fluteAsk[s][1], 0.088, t, fluteAsk[s][2]);

            const pipaAns = { 72: 74, 73: 76, 74: 78, 76: 76, 78: 74, 88: 78, 89: 81, 90: 83, 92: 81, 94: 78 };
            if (pipaAns[s]) {
                if (s === 78 || s === 92) pipaRollAt(pipaAns[s], 0.125, t, 0.20);
                else pipaAt(pipaAns[s], 0.138, t, 0.18);
            }

            // 4. Warm Courtyard Return -> Seamless Loop to Bar 0 (96..127)
            const p4 = {
                96: 74, 97: 76, 98: 78, 100: 81, 102: 78, 104: 76, 106: 74, 108: 71,
                112: 71, 114: 74, 116: 76, 118: 78, 120: 76, 122: 74, 124: 73
            };
            if (p4[s]) {
                if (s === 100) pipaRollAt(p4[s], 0.120, t, 0.16);
                else pipaAt(p4[s], bar >= 14 ? 0.122 : 0.136, t, 0.15);
            }
        }
    };
});
