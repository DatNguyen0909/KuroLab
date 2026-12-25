// 13. Noel Snowman: AUDIO v2 (Batch 11) — 96-Step Lyrical Fireside Christmas Waltz (3/4 · ~25.4s)
// Studio Felt Grand Piano flowing cradle + Warm Strings + Golden Christmas Chimes & Fm6/C -> Cmaj9 Finale
SoundService.registerBgm('noel-snowman', (a) => {
    const { pianoAt, warmPadAt, bassAt, uprightBassAt, celestaAt, jazzBrushAt, christmasChimeAt, sleighBellAt } = a;
    const hum = (ms) => (Math.random() * 2 - 1) * (ms / 1000);
    return {
        sec: 0.265, len: 96,
        tick: (s, t) => {
            const bar = Math.floor(s / 6), sub = s % 6;
            const prog = [
                // 1. Fireside Hearth (Cmaj7 -> Am9 -> Fmaj7 -> G9sus4)
                { b: 36, c: [48, 55, 59, 64, 67] }, { b: 45, c: [52, 57, 59, 64, 67] },
                { b: 41, c: [53, 57, 60, 64, 69] }, { b: 43, c: [50, 55, 57, 60, 67] },
                // 2. Snowfall Jazz Waltz (Em7 -> A7 -> Dm9 -> G13)
                { b: 40, c: [52, 55, 59, 62, 67] }, { b: 45, c: [52, 55, 61, 64, 69] },
                { b: 38, c: [50, 53, 57, 60, 65] }, { b: 43, c: [53, 57, 59, 64, 67] },
                // 3. Christmas Eve Magic (Fmaj7 -> Fm6 -> Em7 -> A7)
                { b: 41, c: [53, 57, 60, 64, 69] }, { b: 41, c: [53, 56, 60, 62, 68] },
                { b: 40, c: [52, 55, 59, 64, 67] }, { b: 45, c: [52, 55, 61, 64, 69] },
                // 4. Midnight Chimes Finale (Dm9 -> G13b9 -> Fm6/C -> Cmaj9)
                { b: 38, c: [50, 53, 57, 60, 65] }, { b: 43, c: [53, 56, 59, 64, 67] },
                { b: 36, c: [48, 53, 56, 60, 68] }, { b: 36, c: [48, 55, 59, 62, 67] }
            ];
            const ch = prog[bar];
            const h = hum(9);

            // 1) Flowing Studio Felt Grand Piano cradle arpeggio + warm strings
            if (sub === 0) {
                pianoAt(ch.c[0], 0.115, t + h);
                if (bar < 4 || bar >= 14) bassAt(ch.b, 1.85, 0.100, t);
                else uprightBassAt(ch.b, 1.65, 0.112, t);
                warmPadAt([ch.c[1], ch.c[2], ch.c[3]], 1.85, bar >= 8 ? 0.038 : 0.030, t);
            } else if (sub === 1) {
                pianoAt(ch.c[1], 0.068, t + h);
            } else if (sub === 2) {
                pianoAt(ch.c[2], 0.076, t + h);
            } else if (sub === 3) {
                pianoAt(ch.c[3], 0.066, t + h);
            } else if (sub === 4) {
                pianoAt(ch.c[2], 0.064, t + h);
            } else if (sub === 5) {
                pianoAt(ch.c[1], 0.056, t + h);
            }

            // 2) Whisper-soft snow shimmer & brush
            if (bar >= 4 && bar <= 11) {
                if (sub === 2) jazzBrushAt(0.013, 0.16, t, true);
                if (sub === 0 && bar % 2 === 0) sleighBellAt(0.038, t, false);
            }
            if (bar === 14 && sub === 0) sleighBellAt(0.046, t, true);

            // 3) Lyrical Fireside Christmas Piano Melody
            const pMel = {
                0: [76, 0.145], 3: [79, 0.125], 4: [76, 0.130],
                6: [72, 0.142], 10: [74, 0.120],
                12: [76, 0.145], 15: [79, 0.128], 16: [81, 0.136],
                18: [79, 0.138], 22: [76, 0.120], 23: [79, 0.128],
                24: [83, 0.148], 27: [81, 0.126], 28: [79, 0.132],
                30: [76, 0.144], 34: [73, 0.122],
                36: [77, 0.146], 39: [79, 0.128], 40: [81, 0.136],
                42: [79, 0.140], 46: [79, 0.122], 47: [81, 0.132],
                72: [81, 0.146], 75: [79, 0.126], 76: [77, 0.132],
                78: [79, 0.146], 81: [83, 0.134], 82: [81, 0.132],
                84: [80, 0.152], 88: [79, 0.130],
                90: [76, 0.145], 94: [72, 0.120], 95: [74, 0.128]
            };
            if (pMel[s]) pianoAt(pMel[s][0], pMel[s][1], t + 0.008 + hum(7));

            // 4) Snowfall Celesta & Golden Christmas Chimes Finale
            const cel = {
                4: [88, 0.042], 16: [93, 0.042], 28: [91, 0.044], 40: [93, 0.044],
                48: [84, 0.088], 51: [81, 0.078], 52: [84, 0.082],
                54: [86, 0.092], 57: [84, 0.080], 58: [80, 0.086],
                60: [83, 0.088], 64: [79, 0.080],
                66: [81, 0.086], 70: [79, 0.076], 71: [81, 0.082],
                72: [84, 0.072]
            };
            if (cel[s]) celestaAt(cel[s][0], 1.55, cel[s][1], t + 0.012 + hum(6), (s % 4 === 0 ? 0.22 : -0.22));

            if (s === 72) christmasChimeAt(72, 0.085, t, -0.25);
            if (s === 78) christmasChimeAt(79, 0.082, t, 0.25);
            if (s === 84) {
                christmasChimeAt(72, 0.092, t, 0);
                [80, 84, 87, 91, 96].forEach((m, i) => celestaAt(m, 1.45, 0.044, t + 0.06 + i * 0.078, -0.3 + i * 0.15));
            }
            if (s === 90) {
                christmasChimeAt(84, 0.078, t, 0.15);
                [91, 88, 84].forEach((m, i) => celestaAt(m, 1.45, 0.040, t + 0.12 + i * 0.098, 0.25 - i * 0.25));
            }
        }
    };
});
