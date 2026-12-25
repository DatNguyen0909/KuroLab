// 9. Gangster Pawn: AUDIO v2 (Batch 2) — 96-Step 12/8 Noir Jazz Quartet + Cane-Reed Saxophone Spotlight (~23.0s)
// 1. Piano Trio Groove (0..23) -> 2. Call & Response (24..47) -> 3. Tongued Reed-Sax Spotlight (48..71) -> 4. Trio Return & Loop (72..95)
SoundService.registerBgm('gangster-pawn', (a) => {
    const { pianoAt, pianoChordAt, uprightBassAt, vibesAt, jazzBrushAt, saxNoteAt } = a;
    return {
        sec: 0.24, len: 96,
        tick: (s, t) => {
            const bars = [
                { c: [48, 55, 58, 62], b1: 36, b2: 43 }, { c: null,             b1: 34, b2: 41 },
                { c: [53, 56, 60, 63], b1: 41, b2: 44 }, { c: [55, 60, 62, 65], b1: 43, b2: 38 },
                { c: [48, 55, 58, 62], b1: 36, b2: 39 }, { c: [51, 55, 58, 62], b1: 39, b2: 43 },
                { c: [53, 56, 60, 63], b1: 41, b2: 44 }, { c: [55, 59, 63, 65], b1: 43, b2: 38 },
                { c: [56, 60, 67],     b1: 44, b2: 39 }, { c: [55, 59, 63],     b1: 43, b2: 38 },
                { c: [48, 55, 58],     b1: 36, b2: 43 }, { c: [48, 52, 58],     b1: 36, b2: 40 },
                { c: [53, 56, 60, 63], b1: 41, b2: 39 }, { c: [50, 56, 60, 65], b1: 38, b2: 41 },
                { c: [55, 59, 63, 65], b1: 43, b2: 39 }, { c: [55, 60, 62, 65], b1: 43, b2: 38 }
            ];
            const bar = Math.floor(s / 6);
            const sub = s % 6;
            const mov = Math.floor(s / 24);
            const b = bars[bar];

            // Walking Upright Contrabass & Wire Brush Swing
            if (sub === 0) {
                uprightBassAt(b.b1, 0.70, bar === 15 ? 0.175 : 0.190, t);
                jazzBrushAt(0.032, 0.16, t, true);
            } else if (sub === 3) {
                uprightBassAt(b.b2, 0.66, bar === 15 ? 0.162 : 0.178, t);
                jazzBrushAt(0.026, 0.13, t, true);
            } else if (sub === 5) {
                jazzBrushAt(0.020, 0.045, t, false);
            }

            // Smoky Left-Hand Jazz Piano Comping (shell voicings during Part 3 Sax Spotlight)
            if (sub === 0 && b.c) {
                const cVol = mov === 2 ? 0.110 : ((bar === 0 || bar >= 14) ? 0.128 : 0.142);
                pianoChordAt(b.c, cVol, t, 0.028);
            } else if (sub === 4 && b.c && mov !== 2 && bar % 2 === 1) {
                pianoChordAt([b.c[0], b.c[1], b.c[2]], 0.075, t, 0.016);
            }

            // Part 1: Pure Piano Trio + Motor Vibraphone Hook
            const p1 = { 2: 79, 4: 77, 6: 75, 9: 72, 14: 75, 16: 77, 18: 79, 21: 77 };
            if (p1[s]) { pianoAt(p1[s], 0.155, t); vibesAt(p1[s], 1.05, 0.052, t + 0.008); }

            // Part 2: Piano Calls (Bars 4-5) -> Tongued Reed-Saxophone Answers (Bars 6-7)
            const p2 = { 26: 82, 28: 79, 30: 77, 33: 75 };
            if (p2[s]) { pianoAt(p2[s], 0.158, t); vibesAt(p2[s], 1.05, 0.054, t + 0.008); }
            const sax2 = { 36: [67, 0.22, -45], 37: [69, 0.22, 0], 38: [70, 0.26, 0], 39: [67, 0.92, -30] };
            if (sax2[s]) saxNoteAt(sax2[s][0], sax2[s][1], 0.088, t, sax2[s][2]);

            // Part 3: Cane-Reed Saxophone Spotlight
            const sax3 = {
                48: [67, 0.20, -40], 49: [70, 0.20, 0], 50: [72, 0.22, 0], 51: [75, 0.85, -60],
                55: [74, 0.22, 0], 56: [72, 0.20, 0], 57: [71, 0.24, 0], 58: [67, 0.72, -35],
                60: [75, 0.24, -55], 61: [74, 0.22, 0], 62: [72, 0.22, 0], 63: [70, 0.24, 0], 64: [67, 0.78, -30],
                67: [66, 0.20, -40], 68: [65, 0.22, 0], 69: [63, 0.62, 0]
            };
            if (sax3[s]) saxNoteAt(sax3[s][0], sax3[s][1], 0.092, t, sax3[s][2]);
            if (s === 70) vibesAt(79, 1.15, 0.052, t);

            // Part 4: Trio Reprise & Seamless Bass Turnaround
            const p4 = { 74: 79, 76: 77, 78: 75, 81: 72, 85: 74, 88: 75, 90: 74 };
            if (p4[s]) {
                const hush = s >= 85 ? 0.130 : 0.150;
                pianoAt(p4[s], hush, t);
                vibesAt(p4[s], 1.15, s >= 85 ? 0.044 : 0.050, t + 0.008);
            }
        }
    };
});
