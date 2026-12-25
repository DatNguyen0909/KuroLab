// 1. Jade Dragon: AUDIO v2 (Batch 2) — 128-Step 100% Acoustic Pentatonic Guzheng & Deep Bamboo Xiao (~34.6s)
// Zero synth pads! Deep plucked Guzheng bass strings + An-Yin bends + Gua-Zou glissandos + gentle D4-D5 Bamboo Xiao!
SoundService.registerBgm('jade-dragon', (a) => {
    const { guzhengAt, guzhengGlissAt, bambooXiaoPhrase } = a;
    return {
        sec: 0.27, len: 128,
        tick: (s, t) => {
            const bars = [
                { bass: 50, c: [50, 57, 62, 65] }, { bass: 46, c: [46, 53, 58, 62] },
                { bass: 43, c: [43, 50, 55, 60] }, { bass: 45, c: [45, 52, 57, 60] },
                { bass: 38, c: [50, 57, 62, 65] }, { bass: 46, c: [46, 53, 58, 62] },
                { bass: 41, c: [41, 48, 53, 60] }, { bass: 48, c: [48, 55, 60, 62] },
                { bass: 34, c: [46, 53, 58, 65] }, { bass: 36, c: [48, 55, 60, 67] },
                { bass: 33, c: [45, 52, 57, 64] }, { bass: 38, c: [50, 57, 62, 69] },
                { bass: 43, c: [43, 50, 55, 62] }, { bass: 41, c: [41, 48, 53, 60] },
                { bass: 43, c: [43, 50, 55, 60] }, { bass: 45, c: [45, 52, 57, 60] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const human = (sub === 0) ? 0 : (sub % 2 === 1 ? 0.012 : 0.005);
            const isEdge = (bar === 0 || bar >= 14);

            // Plucked Guzheng bass string
            if (sub === 0) {
                guzhengAt(b.bass, isEdge ? 0.16 : (mov === 2 ? 0.22 : 0.19), t);
                if (mov === 1 || mov === 2) guzhengAt(b.c[1], 0.125, t + 0.045);
            }

            // Rippling Guzheng accompaniment
            const zVol = isEdge ? 0.118 : (mov === 2 ? 0.150 : 0.135);
            if (sub === 1) guzhengAt(b.c[1] + 12, zVol * 0.85, t + human);
            if (sub === 2) guzhengAt(b.c[2] + 12, zVol, t + human);
            if (sub === 4) guzhengAt(b.c[3] + 12, zVol * 0.94, t + human);
            if (sub === 6) guzhengAt(b.c[2] + 12, zVol * 0.84, t + human);

            // Ch.1: Solo Guzheng melody with An-Yin pressed bends
            const zMel1 = {
                2: [74, 0], 5: [77, -1], 6: [74, 0],
                10: [72, 0], 13: [74, -2], 14: [69, 0],
                18: [72, 0], 21: [74, 0], 22: [77, -1],
                26: [74, 0], 29: [72, 0]
            };
            if (zMel1[s]) guzhengAt(zMel1[s][0], s === 2 ? 0.145 : 0.168, t + human, zMel1[s][1]);

            // Ch.2: Gentle deep Bamboo Xiao floating behind Guzheng (balanced 0.72 ratio baked in)
            if (s === 32) bambooXiaoPhrase([[67, 0], [65, 0.20], [62, 0.42]], 2.15, 0.066, t);
            if (s === 40) bambooXiaoPhrase([[65, 0], [67, 0.22], [69, 0.46]], 2.15, 0.068, t);
            if (s === 48) bambooXiaoPhrase([[69, 0], [67, 0.22], [65, 0.44]], 2.05, 0.068, t);
            if (s === 56) bambooXiaoPhrase([[65, 0], [67, 0.24]], 2.20, 0.065, t);

            // Ch.3: Gua-Zou Guzheng Glissandos + Soaring Xiao
            if (s === 64) guzhengGlissAt([58, 62, 65, 69, 74, 77], 0.195, t, 0.032);
            if (s === 72) guzhengGlissAt([60, 62, 64, 67, 72, 76], 0.190, t, 0.032);
            if (s === 80) guzhengGlissAt([57, 60, 64, 67, 72, 76], 0.195, t, 0.032);
            if (s === 88) guzhengGlissAt([62, 65, 69, 72, 74, 77], 0.200, t, 0.034);

            if (s === 66) bambooXiaoPhrase([[69, 0], [72, 0.22], [74, 0.46]], 2.1, 0.074, t);
            if (s === 74) bambooXiaoPhrase([[74, 0], [72, 0.24]], 2.0, 0.071, t);
            if (s === 82) bambooXiaoPhrase([[72, 0], [69, 0.22]], 2.0, 0.072, t);
            if (s === 90) bambooXiaoPhrase([[67, 0], [65, 0.22], [62, 0.45]], 2.15, 0.066, t);

            // Ch.4: Xiao fades into mist -> Solo Guzheng glides back to Bar 0
            if (s === 96)  bambooXiaoPhrase([[65, 0], [62, 0.26]], 2.15, 0.059, t);
            if (s === 104) bambooXiaoPhrase([[62, 0], [60, 0.28]], 2.25, 0.052, t);

            if (s === 114) guzhengAt(74, 0.142, t + human, -2);
            if (s === 118) guzhengAt(72, 0.132, t + human);
            if (s === 122) guzhengAt(69, 0.125, t + human);
            if (s === 126) guzhengAt(72, 0.120, t + human);
        }
    };
});
