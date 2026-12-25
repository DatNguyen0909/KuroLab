// 16. Pixel Knight: AUDIO v2 (Batch 3) — 128-Step Unified 16-Bar Nintendo-Style 8-Bit Quest (~18.6s)
// ONE uninterrupted NES Triangle Bass + Pulse Arp + Snare groove across A1 (Question) -> A2 (Answer) -> B (Soaring) -> A3 (Turnaround to C5)
SoundService.registerBgm('pixel-knight', (a) => {
    const { m2f, toneAt, noiseAt } = a;
    return {
        sec: 0.145, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 48, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                { r: 45, arp: [12, 15, 19, 24] }, { r: 41, arp: [12, 16, 19, 24] },
                { r: 48, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                { r: 41, arp: [12, 16, 19, 24] }, { r: 48, arp: [12, 16, 19, 24] },
                { r: 41, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                { r: 52, arp: [12, 15, 19, 24] }, { r: 45, arp: [12, 15, 19, 24] },
                { r: 41, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] },
                { r: 48, arp: [12, 16, 19, 24] }, { r: 43, arp: [12, 16, 19, 24] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const b = bars[bar];

            // Uninterrupted NES Rhythm Section
            if (sub % 2 === 0) {
                const p = (sub % 4 === 0) ? b.r : b.r + 12;
                toneAt('triangle', m2f(p), m2f(p), 0.115, 0.11, t, null);
            }
            toneAt('square', m2f(b.r + b.arp[sub % 4]), m2f(b.r + b.arp[sub % 4]), 0.08, 0.022, t, null, 2100);
            if (sub === 4) noiseAt('bandpass', 1800, 900, 1.0, 0.055, 0.052, t, null);

            // A1 (0..31): Original Question phrase
            const m1 = { 0: 72, 2: 76, 4: 79, 6: 84, 8: 83, 12: 79, 16: 81, 18: 76, 20: 72, 24: 77, 26: 79, 28: 83 };
            if (m1[s]) toneAt('square', m2f(m1[s]), m2f(m1[s]), 0.20, 0.048, t, null, 2600);

            // A2 (32..63): Answer resolving warmly to C5
            const m2 = {
                32: [72, 67], 34: [76, 72], 36: [79, 76], 38: [84, 79],
                40: [83, 79], 44: [79, 74],
                48: [81, 77], 50: [79, 74], 52: [77, 72], 54: [76, 72],
                56: [74, 71], 58: [76, 72], 60: [72, 67]
            };
            if (m2[s]) {
                toneAt('square', m2f(m2[s][0]), m2f(m2[s][0]), 0.21, 0.048, t, null, 2600);
                toneAt('square', m2f(m2[s][1]), m2f(m2[s][1]), 0.19, 0.020, t, null, 1900);
            }

            // B (64..95): Soaring expansion
            const m3 = {
                64: [77, 72], 66: [81, 77], 68: [84, 79], 70: [86, 81],
                72: [83, 79], 76: [79, 74],
                80: [79, 76], 82: [83, 79], 84: [84, 79], 86: [83, 79],
                88: [81, 76], 92: [76, 72]
            };
            if (m3[s]) {
                toneAt('square', m2f(m3[s][0]), m2f(m3[s][0]), 0.21, 0.048, t, null, 2650);
                toneAt('square', m2f(m3[s][1]), m2f(m3[s][1]), 0.19, 0.022, t, null, 1950);
            }

            // A3 (96..127): Turnaround walking D5 -> C5 (step 0)
            const m4 = {
                96: [77, 72], 98: [81, 77], 100: [84, 79],
                104: [83, 79], 108: [79, 74],
                112: [76, 72], 114: [79, 76], 116: [84, 79],
                120: [79, 74], 122: [77, 74], 124: [74, 71], 126: [74, 71]
            };
            if (m4[s]) {
                toneAt('square', m2f(m4[s][0]), m2f(m4[s][0]), 0.20, 0.047, t, null, 2600);
                toneAt('square', m2f(m4[s][1]), m2f(m4[s][1]), 0.18, 0.020, t, null, 1900);
            }
        }
    };
});
