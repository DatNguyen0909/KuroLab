// 10. Ice Penguin: AUDIO v2 (Batch 9) — 128-Step Cozy Arctic Snowfall, Penguin Waddle & Northern Lights (~27.5s)
// 1. First Snowfall (0..31) -> 2. Playful Penguin Waddle Pizzicato (32..63) -> 3. Aurora Borealis Music-Box (64..95) -> 4. Igloo Hearth Return (96..127)
SoundService.registerBgm('ice-penguin', (a) => {
    const { pianoAt, warmPadAt, musicBoxAt, pizzAt } = a;
    return {
        sec: 0.215, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 48, c: [48, 55, 60, 64] }, { r: 45, c: [45, 52, 57, 60] },
                { r: 53, c: [53, 60, 65, 69] }, { r: 43, c: [43, 50, 55, 59] },
                { r: 48, c: [48, 55, 60, 64] }, { r: 52, c: [52, 59, 64, 67] },
                { r: 53, c: [53, 60, 65, 69] }, { r: 43, c: [50, 55, 60, 62] },
                { r: 53, c: [53, 60, 64, 69] }, { r: 43, c: [55, 59, 62, 67] },
                { r: 52, c: [52, 59, 62, 67] }, { r: 45, c: [45, 52, 57, 64] },
                { r: 50, c: [50, 57, 60, 64] }, { r: 43, c: [43, 50, 55, 59] },
                { r: 48, c: [48, 55, 60, 64] }, { r: 43, c: [43, 50, 55, 59] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const isEdge = (bar === 0 || bar >= 14);

            // 1. First Snowfall (0..31)
            if (mov === 0) {
                const pat = [0, 1, 2, 3, 2, 1, 2, 3];
                pianoAt(b.c[pat[sub]], isEdge ? 0.075 : 0.085, t);
                const m1 = { 0: 76, 3: 79, 6: 84, 8: 81, 12: 76, 16: 77, 19: 81, 22: 79, 24: 74, 28: 79, 30: 76 };
                if (m1[s]) {
                    pianoAt(m1[s], s === 0 ? 0.125 : 0.138, t + 0.006);
                    musicBoxAt(m1[s], 0.85, 0.048, t + 0.01, (s % 4 === 0 ? -0.22 : 0.22));
                }
                if (s === 28) pizzAt(55, 0.085, t, -0.15);
                if (s === 30) pizzAt(59, 0.095, t, 0.15);
            }

            // 2. Playful Penguin Waddle (32..63)
            if (mov === 1) {
                if (sub === 0) { pizzAt(b.r, 0.135, t, -0.24); pianoAt(b.r, 0.085, t, null, 0.20); }
                if (sub === 4) { pizzAt(b.r + 7, 0.115, t, 0.24); }
                if (sub === 2 || sub === 6) {
                    pianoAt(b.c[2], 0.075, t, null, 0.15);
                    pizzAt(b.c[3], 0.082, t, (sub === 2 ? 0.18 : -0.18));
                }
                const wad = {
                    32: 76, 34: 79, 36: 84, 38: 83, 40: 79, 42: 76, 44: 79, 46: 83,
                    48: 81, 50: 79, 52: 77, 54: 76, 56: 74, 58: 76, 60: 79, 62: 81
                };
                if (wad[s]) {
                    pianoAt(wad[s], 0.132, t, null, 0.22);
                    musicBoxAt(wad[s] + 12, 0.72, 0.038, t + 0.01, (s % 4 === 0 ? -0.26 : 0.26));
                }
                if (s === 60) warmPadAt([53, 60, 64], 1.5, 0.032, t, 0.55);
            }

            // 3. Northern Lights Aurora (64..95)
            if (mov === 2) {
                if (sub === 0) {
                    warmPadAt([b.c[0], b.c[2], b.c[3]], 2.1, 0.048, t, 0.55);
                    pianoAt(b.r, 0.105, t);
                    pizzAt(b.r, 0.075, t, -0.20);
                }
                if (sub === 2 || sub === 5) pianoAt(b.c[sub === 2 ? 2 : 3], 0.072, t);
                const aur = {
                    64: 81, 66: 84, 68: 88, 70: 84, 72: 83, 75: 79, 76: 79,
                    80: 79, 82: 83, 84: 86, 86: 83, 88: 84, 90: 81, 92: 79, 94: 77
                };
                if (aur[s]) {
                    musicBoxAt(aur[s], 1.35, 0.062, t + 0.008, (s % 4 === 0 ? -0.32 : 0.32));
                    if (sub === 0 || sub === 4) pianoAt(aur[s] - 12, 0.095, t + 0.01);
                }
            }

            // 4. Igloo Hearth Return (96..127)
            if (mov === 3) {
                const pat = [0, 1, 2, 3, 2, 1, 2, 3];
                pianoAt(b.c[pat[sub]], isEdge ? 0.075 : 0.085, t);
                if (bar < 14 && sub === 0) warmPadAt([b.c[0], b.c[2]], 1.8, 0.032, t, 0.5);
                const m4 = { 96: 77, 99: 81, 102: 79, 104: 74, 108: 79, 112: 76, 115: 79, 118: 84, 120: 79, 124: 74 };
                if (m4[s]) {
                    pianoAt(m4[s], bar >= 14 ? 0.122 : 0.136, t + 0.006);
                    musicBoxAt(m4[s], 0.90, bar >= 14 ? 0.042 : 0.048, t + 0.01, (s % 4 === 0 ? -0.20 : 0.20));
                }
            }
        }
    };
});
