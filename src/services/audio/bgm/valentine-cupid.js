// 20. Valentine Cupid: AUDIO v2 (Batch 10) — 96-Step Sweet French Chanson d'Amour (3/4 Waltz · ~24.5s)
// 1. Paris Letter (0..23) -> 2. La Vie en Rose Accordion (24..47) -> 3. Seine Starlight Bbm6 Solo (48..71) -> 4. Whispered Turnaround (72..95)
SoundService.registerBgm('valentine-cupid', (a) => {
    const { pianoAt, bassAt, uprightBassAt, jazzBrushAt, celestaAt, accordionAt, nylonGuitarAt } = a;
    return {
        sec: 0.255, len: 96,
        tick: (s, t) => {
            const bar = Math.floor(s / 6), sub = s % 6;
            const prog = [
                // 1. Paris Letter: Fmaj7 -> Am7 -> Dm9 -> C9sus4
                { b: 41, g: [53, 57, 60, 64, 69] }, { b: 45, g: [52, 57, 60, 64, 67] },
                { b: 38, g: [50, 53, 57, 60, 64] }, { b: 48, g: [53, 55, 58, 62, 67] },
                // 2. La Vie en Rose: Gm9 -> C13 -> Fmaj7 -> D7b9
                { b: 43, g: [50, 53, 58, 62, 65] }, { b: 48, g: [52, 57, 58, 62, 64] },
                { b: 41, g: [53, 57, 60, 64, 69] }, { b: 38, g: [50, 54, 57, 60, 63] },
                // 3. Seine Starlight: Bbmaj7 -> Bbm6 -> Am7 -> D7
                { b: 46, g: [50, 53, 57, 62, 65] }, { b: 46, g: [49, 53, 55, 62, 65] },
                { b: 45, g: [52, 55, 60, 64, 67] }, { b: 38, g: [50, 54, 57, 60, 64] },
                // 4. Whispered Turnaround: Gm9 -> C13 -> Fmaj7 -> C9sus4
                { b: 43, g: [50, 53, 58, 62, 65] }, { b: 48, g: [52, 57, 58, 62, 64] },
                { b: 41, g: [53, 57, 60, 64, 69] }, { b: 48, g: [53, 55, 58, 62, 67] }
            ];
            const ch = prog[bar];

            // 1) Flowing Fingerstyle Nylon Guitar Arpeggio
            const gScale = (bar >= 8 && bar <= 11) ? 0.85 : 1.0;
            if (sub === 0) {
                nylonGuitarAt(ch.b + 12, 0.118 * gScale, t, -0.24);
                nylonGuitarAt(ch.g[1], 0.070 * gScale, t + 0.055, -0.16);
            } else if (sub === 1) {
                nylonGuitarAt(ch.g[2], 0.075 * gScale, t, -0.12);
            } else if (sub === 2) {
                nylonGuitarAt(ch.g[3], 0.082 * gScale, t, -0.18);
            } else if (sub === 3) {
                nylonGuitarAt(ch.g[4], 0.070 * gScale, t, -0.06);
            } else if (sub === 4) {
                nylonGuitarAt(ch.g[3], 0.076 * gScale, t, -0.14);
            } else if (sub === 5) {
                nylonGuitarAt(ch.g[2], 0.065 * gScale, t, -0.20);
            }

            // 2) Warm Bass / Upright Bass
            if (sub === 0) {
                if (bar < 4 || bar >= 14) bassAt(ch.b, 1.50, 0.098, t);
                else uprightBassAt(ch.b, 1.42, 0.118, t);
            } else if (sub === 5 && bar >= 4 && bar <= 12) {
                const nextB = prog[(bar + 1) % 16].b;
                uprightBassAt(nextB + (nextB > ch.b ? -1 : 1), 0.34, 0.062, t);
            }

            // 3) Soft Parisian Brush Swish (Sections 2 & 3)
            if (bar >= 4 && bar <= 11) {
                if (sub === 2) jazzBrushAt(0.020, 0.15, t, true);
                if (sub === 4) jazzBrushAt(0.014, 0.09, t, false);
            }

            // 4) Sweet Singing Felt Piano (gentle low-mid chord touch in Section 3 so Accordion shines cleanly)
            if (bar >= 8 && bar <= 11 && sub === 0) {
                pianoAt(ch.g[1], 0.062, t, null, 1.35);
                pianoAt(ch.g[3], 0.056, t + 0.025, null, 1.35);
            }
            const pMel = {
                0: [81, 0.132, 1.4], 3: [79, 0.118, 0.7], 4: [77, 0.122, 0.85],
                6: [76, 0.130, 1.3], 10: [72, 0.118, 0.85],
                12: [77, 0.132, 1.2], 15: [76, 0.118, 0.7], 16: [74, 0.122, 0.85],
                18: [72, 0.128, 1.1], 22: [76, 0.118, 0.55], 23: [77, 0.124, 0.55],
                24: [79, 0.088, 1.2], 30: [81, 0.088, 1.2], 36: [81, 0.092, 1.3], 42: [78, 0.085, 1.1],
                72: [79, 0.128, 1.3], 76: [77, 0.116, 0.85],
                78: [76, 0.128, 1.3], 82: [79, 0.118, 0.85],
                84: [77, 0.132, 1.5], 88: [72, 0.114, 0.9],
                90: [74, 0.122, 1.0], 94: [77, 0.116, 0.52], 95: [79, 0.124, 0.52]
            };
            if (pMel[s]) pianoAt(pMel[s][0], pMel[s][1], t, null, pMel[s][2]);

            // 5) Velvety Sweet Parisian Musette Accordion
            const acc = {
                18: [72, 1.25, 0.068, 70],
                24: [79, 1.15, 0.095, 77], 27: [81, 0.60, 0.092, 79], 28: [79, 0.80, 0.088, null],
                30: [76, 1.15, 0.095, 74], 34: [72, 0.78, 0.086, null],
                36: [81, 1.20, 0.098, 79], 39: [84, 0.65, 0.096, 81], 40: [81, 0.85, 0.092, null],
                42: [78, 1.10, 0.094, 76], 46: [79, 0.50, 0.088, null], 47: [81, 0.50, 0.094, null],
                48: [86, 1.48, 0.104, 84], 52: [84, 0.78, 0.092, null],
                54: [85, 1.48, 0.105, 86], 58: [81, 0.78, 0.092, null],
                60: [84, 1.38, 0.100, 81], 64: [79, 0.78, 0.088, null],
                66: [81, 1.15, 0.096, 79], 70: [77, 0.52, 0.086, null], 71: [79, 0.52, 0.092, null],
                72: [81, 1.45, 0.088, 79], 78: [79, 1.35, 0.072, 77], 84: [77, 1.50, 0.062, 76]
            };
            if (acc[s]) accordionAt(acc[s][0], acc[s][1], acc[s][2], t, acc[s][3]);

            // 6) Paris Fairy-Light Celesta Sparkles (in breathing gaps)
            const cel = { 4: 88, 16: 86, 28: 88, 38: 93, 51: 93, 63: 91, 76: 89, 86: 88 };
            if (cel[s]) celestaAt(cel[s], 1.35, 0.048, t + 0.03, s % 2 === 0 ? 0.32 : -0.28);
        }
    };
});
