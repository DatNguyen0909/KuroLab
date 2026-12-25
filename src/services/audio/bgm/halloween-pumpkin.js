// 18. Halloween Pumpkin: AUDIO v2 (Batch 6) — 96-Step Coraline 3/4 Antique Music-Box & Pizzicato Waltz (~21.9s)
// 1. Antique Music-Box (0..23) -> 2. Tiptoeing Pizzicato (24..47) -> 3. Moonlight Detour & Theremin (48..71) -> 4. Seamless Coraline Reprise (72..95)
SoundService.registerBgm('halloween-pumpkin', (a) => {
    const { pianoAt, bassAt, warmPadAt, musicBoxAt, pizzAt, thereminWhisperAt } = a;
    return {
        sec: 0.228, len: 96,
        tick: (s, t) => {
            const bars = [
                { r: 45, c: [52, 57, 60, 64] }, { r: 41, c: [53, 57, 60, 64] },
                { r: 50, c: [57, 62, 65, 69] }, { r: 40, c: [52, 56, 59, 62] },
                { r: 45, c: [57, 60, 64, 69] }, { r: 50, c: [57, 62, 65, 69] },
                { r: 47, c: [56, 59, 62, 65] }, { r: 40, c: [52, 56, 59, 64] },
                { r: 41, c: [53, 57, 60, 64] }, { r: 49, c: [55, 58, 61, 64] },
                { r: 50, c: [57, 60, 64, 65] }, { r: 46, c: [53, 58, 62, 65] },
                { r: 45, c: [52, 57, 60, 64] }, { r: 41, c: [53, 57, 60, 64] },
                { r: 50, c: [57, 62, 65, 69] }, { r: 40, c: [52, 56, 59, 62] }
            ];
            const bar = Math.floor(s / 6);
            const beat = s % 6;
            const mov = Math.floor(s / 24);
            const b = bars[bar];

            // Shared warm bass anchor across all sections
            if (beat === 0 && bar !== 15) {
                bassAt(b.r - 12, 1.25, mov === 2 ? 0.088 : (bar === 0 ? 0.095 : 0.108), t);
            }

            // 1. Coraline Antique Music-Box (0..23) + Pizzicato Bridge into Section 2
            if (mov === 0) {
                const wp = [0, 1, 2, 3, 2, 1];
                pianoAt(b.c[wp[beat]], beat === 0 ? 0.105 : 0.068, t);

                const m1 = { 0: 76, 2: 77, 4: 76, 6: 81, 10: 76, 12: 77, 14: 76, 16: 74, 18: 76, 22: 75 };
                if (m1[s]) {
                    musicBoxAt(m1[s], 0.95, 0.068, t, (s % 4 === 0 ? -0.20 : 0.20), -8);
                    pianoAt(m1[s] - 12, 0.092, t + 0.008);
                }
                if (s === 20) pizzAt(52, 0.085, t, 0.20);
                if (s === 22) pizzAt(56, 0.098, t, 0.12);
                if (s === 23) pizzAt(59, 0.112, t, -0.05);
            }

            // 2. Sneaky Pizzicato Pumpkin Dance (24..47) + Soft Piano Thread & Bridge into Section 3
            if (mov === 1) {
                if (beat === 0) {
                    pizzAt(b.r, 0.148, t, -0.25);
                    pianoAt(b.c[0], 0.064, t + 0.012);
                }
                if (beat === 2 || beat === 4) {
                    pizzAt(b.c[0], 0.102, t, 0.15);
                    pizzAt(b.c[1], 0.092, t + 0.006, 0.28);
                }
                const pizMel = {
                    24: 76, 26: 77, 27: 76, 28: 72,
                    30: 74, 32: 77, 34: 81,
                    36: 80, 38: 77, 40: 74,
                    42: 76, 44: 80, 46: 83
                };
                if (pizMel[s]) {
                    pizzAt(pizMel[s], 0.140, t, -0.10);
                    if (beat === 0 || s === 46) musicBoxAt(pizMel[s] + 12, 0.78, 0.044, t + 0.01, 0.30, -8);
                }
                if (s === 42) warmPadAt([56, 59, 64], 1.55, 0.032, t, 0.50);
                if (s === 46) pianoAt(64, 0.088, t);
                if (s === 47) musicBoxAt(80, 0.72, 0.052, t, -0.20, -8);
            }

            // 3. Ghostly Moonlight Detour & Theremin (48..71) + Subtle Pizzicato Pulse & Bridge into Section 4
            if (mov === 2) {
                if (bar === 11 && beat === 3) {
                    pianoAt(40, 0.110, t); pianoAt(56, 0.088, t + 0.02); pianoAt(59, 0.085, t + 0.04); pianoAt(62, 0.090, t + 0.06);
                } else if (beat === 0) {
                    pianoAt(b.r, 0.110, t);
                    b.c.forEach((m, i) => pianoAt(m, 0.074, t + 0.024 * (i + 1)));
                    warmPadAt([b.c[0], b.c[2]], 1.45, 0.035, t, 0.35);
                    pizzAt(b.r, 0.088, t, -0.22);
                }
                if (bar < 11 && beat === 4) pizzAt(b.c[1], 0.065, t, 0.24);

                const moonBox = {
                    48: 81, 50: 79, 52: 76, 54: 79, 56: 76, 58: 73,
                    60: 74, 62: 77, 64: 81, 66: 82, 68: 81, 69: 80, 70: 77, 71: 76
                };
                if (moonBox[s]) musicBoxAt(moonBox[s], 1.05, 0.064, t + 0.008, (s % 4 === 0 ? -0.30 : 0.30), -8);

                if (s === 52) thereminWhisperAt(76, 79, 0.95, 0.036, t);
                if (s === 64) thereminWhisperAt(81, 80, 1.05, 0.035, t);
            }

            // 4. Coraline Reprise -> Seamless Loop to Am (72..95)
            if (mov === 3) {
                const isLast = (bar === 15);
                const wp = [0, 1, 2, 3, 2, 1];
                if (!isLast || beat <= 4) {
                    pianoAt(b.c[wp[beat]], isLast ? 0.072 : (beat === 0 ? 0.102 : 0.066), t);
                }
                if (bar < 14 && beat === 4) pizzAt(b.c[2], 0.078, t, 0.24);

                const m4 = { 72: 76, 74: 77, 76: 76, 78: 81, 82: 76, 84: 77, 86: 76, 88: 74, 90: 76, 93: 75, 95: 76 };
                if (m4[s]) {
                    musicBoxAt(m4[s], 0.98, isLast ? 0.056 : 0.066, t, (s % 4 === 0 ? -0.18 : 0.18), -8);
                    if (!isLast) pianoAt(m4[s] - 12, 0.088, t + 0.008);
                }
            }
        }
    };
});
