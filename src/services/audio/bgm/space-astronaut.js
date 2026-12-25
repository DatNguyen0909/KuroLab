// 3. Space Astronaut: AUDIO v2 (Batch 4) — 128-Step Cosmic Sci-Fi Nebula Ambient (~28.2s)
// Analog filter-swept Space Pad + Stereo Glass Starlight Arp + Deep Orbit Sub-Bass + Dual-Octave Cosmic Bells
SoundService.registerBgm('space-astronaut', (a) => {
    const { softSubBassAt, spacePadAt, spacePluckAt } = a;
    return {
        sec: 0.22, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 45, c: [45, 52, 57, 64], sub: null }, { r: 41, c: [41, 48, 53, 60], sub: null },
                { r: 48, c: [48, 55, 60, 67], sub: null }, { r: 43, c: [43, 50, 55, 62], sub: null },
                { r: 45, c: [45, 52, 59, 64], sub: 33 },   { r: 41, c: [41, 48, 55, 60], sub: 41 },
                { r: 48, c: [48, 55, 62, 67], sub: 36 },   { r: 43, c: [43, 50, 57, 62], sub: 43 },
                { r: 41, c: [41, 48, 55, 64], sub: 41 },   { r: 43, c: [43, 50, 57, 64], sub: 43 },
                { r: 40, c: [40, 47, 54, 62], sub: 40 },   { r: 45, c: [45, 52, 59, 64], sub: 33 },
                { r: 50, c: [50, 57, 60, 64], sub: 38 },   { r: 41, c: [41, 48, 55, 60], sub: 41 },
                { r: 40, c: [40, 47, 52, 59], sub: null }, { r: 43, c: [43, 50, 55, 60], sub: null }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const isEdge = (bar === 0 || bar >= 14);

            if (sub === 0) {
                const padVol = isEdge ? 0.048 : (mov === 2 ? 0.082 : 0.065);
                const bright = isEdge ? 750 : (mov === 2 ? 1550 : (mov === 1 ? 1150 : 880));
                spacePadAt(b.c, 2.05, padVol, t, bright);
                if (b.sub) softSubBassAt(b.sub, 1.85, (bar === 4 || bar === 13) ? 0.105 : 0.138, t);
            }

            const pat = [12, 16, 19, 24, 19, 16, 19, 24];
            const arpVol = isEdge ? 0.040 : (mov === 2 ? 0.062 : 0.050);
            const arpCut = isEdge ? 1400 : (mov === 2 ? 3200 : (mov === 1 ? 2300 : 1750));
            if (!isEdge || sub % 2 === 0) spacePluckAt(b.r + pat[sub], 0.72, arpVol, t, arpCut);

            const bell1 = { 4: 76, 12: 72, 20: 79, 28: 74 };
            if (bell1[s]) spacePluckAt(bell1[s], 1.65, 0.052, t, 2200);

            const bell2 = { 32: 76, 36: 79, 40: 81, 44: 76, 48: 79, 52: 84, 56: 83, 60: 79 };
            if (bell2[s]) spacePluckAt(bell2[s], 1.85, 0.068, t, 2800);

            const bell3 = {
                64: [81, 69], 68: [84, 72], 72: [83, 71], 76: [86, 74],
                80: [88, 76], 84: [86, 74], 88: [84, 72], 92: [81, 69]
            };
            if (bell3[s]) {
                spacePluckAt(bell3[s][0], 2.1, 0.075, t, 3600);
                spacePluckAt(bell3[s][1], 2.1, 0.058, t + 0.02, 2200);
            }

            const bell4 = { 96: 81, 100: 79, 104: 76, 108: 72, 114: 74, 122: 72 };
            if (bell4[s]) spacePluckAt(bell4[s], 1.9, bar >= 14 ? 0.048 : 0.060, t, 2000);
        }
    };
});
