// 17. Cloud Whale: AUDIO v2 (Batch 7) — 96-Step Heartfelt Ghibli Sunset Lullaby & Distant Sky-Whale Song (~25.4s)
// 1. Sunset Lullaby A1 (0..23) -> 2. Cloud Harmony & Whale Echo A2 (24..47) -> 3. Bittersweet Fm6 Sunset Bloom B (48..71) -> 4. Tender Return A3 (72..95)
SoundService.registerBgm('cloud-whale', (a) => {
    const { pianoAt, stringAt, warmPadAt, celestaAt, whaleSongAt } = a;
    return {
        sec: 0.265, len: 96,
        tick: (s, t) => {
            const bars = [
                { r: 53, c: [53, 60, 64, 69] }, { r: 55, c: [55, 59, 62, 67] },
                { r: 52, c: [52, 59, 62, 67] }, { r: 45, c: [45, 52, 57, 64] },
                { r: 50, c: [50, 57, 60, 64] }, { r: 43, c: [55, 59, 62, 64] },
                { r: 48, c: [48, 55, 59, 64] }, { r: 48, c: [48, 55, 58, 62] },
                { r: 53, c: [53, 60, 64, 69] }, { r: 53, c: [53, 56, 60, 62] },
                { r: 52, c: [52, 59, 62, 67] }, { r: 45, c: [45, 52, 57, 64] },
                { r: 50, c: [50, 57, 60, 64] }, { r: 55, c: [55, 59, 62, 67] },
                { r: 52, c: [52, 59, 62, 67] }, { r: 45, c: [45, 52, 57, 64] }
            ];
            const bar = Math.floor(s / 6);
            const beat = s % 6;
            const mov = Math.floor(s / 24);
            const b = bars[bar];
            const isEdge = (bar === 0 || bar === 15);

            // Continuous gentle 3/4 Cloud-Harp cradle & cashmere pad
            const pat = [0, 1, 2, 3, 2, 1];
            if (beat < 5) {
                stringAt('harp', b.c[pat[beat]] + 12, isEdge ? 0.052 : 0.062, t + beat * 0.004);
            }
            if (beat === 0) {
                pianoAt(b.r, isEdge ? 0.105 : 0.122, t);
                warmPadAt([b.c[0], b.c[2], b.c[3]], 1.95, mov === 2 ? 0.056 : 0.046, t, 0.55);
            }

            // Distant ethereal Sky-Whale Song answering in the sunset air
            if (s === 40) whaleSongAt(57, 60, 55, 3.2, 0.052, t);
            if (s === 68) whaleSongAt(60, 64, 57, 3.6, 0.055, t);

            // A1 (0..23): Singing tender rising melody + pickup into A2
            const a1 = {
                0: 72, 2: 76, 4: 79, 6: 83, 9: 81, 10: 79,
                12: 76, 14: 74, 16: 72, 18: 76, 20: 74, 22: 72, 23: 74
            };
            if (a1[s]) pianoAt(a1[s], s === 0 ? 0.125 : 0.145, t + 0.012);

            // A2 (24..47): Warm 3rd/6th piano harmony + pickup into B
            const a2 = {
                24: [77, 69], 26: [76, 69], 28: [74, 65], 30: [79, 71], 33: [76, 67], 34: [74, 67],
                36: [76, 67], 38: [79, 72], 40: [84, 76], 42: [83, 74], 44: [81, 72], 46: [79, 70], 47: [77, 69]
            };
            if (a2[s]) {
                pianoAt(a2[s][1], 0.085, t);
                pianoAt(a2[s][0], 0.148, t + 0.016);
            }

            // B (48..71): Bittersweet Ghibli Sunset Bloom (Fmaj9 -> Fm6 -> Em9 -> Am9)
            const bMel = {
                48: [81, 72], 50: [83, 74], 52: [84, 76],
                54: [80, 72], 57: [79, 71], 58: [77, 68],
                60: [79, 71], 62: [76, 67], 64: [74, 67],
                66: [76, 69], 69: [74, 67], 70: [72, 64]
            };
            if (bMel[s]) {
                pianoAt(bMel[s][1], 0.090, t);
                pianoAt(bMel[s][0], 0.150, t + 0.018);
                if (s === 48 || s === 54 || s === 60) celestaAt(bMel[s][0] + 12, 1.85, 0.026, t + 0.04, (s === 54 ? -0.30 : 0.30));
            }

            // A3 (72..95): Tender Lullaby Return -> Seamless breath into Bar 0
            const a3 = { 72: 77, 74: 76, 76: 74, 78: 79, 81: 76, 82: 74, 84: 76, 86: 74, 88: 72, 90: 74, 93: 71, 94: 72 };
            if (a3[s]) {
                pianoAt(a3[s], bar >= 14 ? 0.118 : 0.138, t + 0.012);
                if (s === 78 || s === 90) celestaAt(a3[s] + 12, 1.9, 0.024, t + 0.05, 0.22);
            }
        }
    };
});
