// 5. Moon Witch: AUDIO v2 (Batch 1) — 96-Step 3/4 Enchanted Fantasy Waltz (~23.0s)
// Ch.1 (0..23): Music-Box Celesta & Harp Waltz in Em -> Ch.2 (24..47): Relative Major Lift (Gmaj7) + Piano duet
// Ch.3 (48..71): Shooting-Star Ocarina (softFluteAt) -> Ch.4 (72..95): Bass-free Harp & B7 whisper loop back to Em9
SoundService.registerBgm('moon-witch', (a) => {
    const { pianoAt, stringAt, bassAt, warmPadAt, softFluteAt, celestaAt } = a;
    return {
        sec: 0.24, len: 96,
        tick: (s, t) => {
            const bars = [
                // Ch.1: Hộp Nhạc Ánh Trăng (0..3)
                { c: [52, 59, 64, 66], bass: null },
                { c: [48, 55, 60, 64], bass: 36 },
                { c: [45, 52, 57, 64], bass: 33 },
                { c: [47, 54, 57, 64], bass: 35 },
                // Ch.2: Bay Giữa Trời Sao — Relative Major Lift (4..7)
                { c: [43, 50, 59, 66], bass: 43 },
                { c: [50, 57, 62, 66], bass: 38 },
                { c: [52, 59, 64, 67], bass: 40 },
                { c: [48, 55, 60, 64], bass: 36 },
                // Ch.3: Gió Sao Băng — Ghibli Waltz + Ocarina (8..11)
                { c: [45, 52, 57, 64], bass: 33 },
                { c: [50, 57, 60, 66], bass: 38 },
                { c: [43, 50, 59, 66], bass: 43 },
                { c: [48, 55, 60, 64], bass: 36 },
                // Ch.4: Xoay Váy Khép Vòng (12..15)
                { c: [45, 52, 57, 64], bass: 33 },
                { c: [48, 55, 60, 64], bass: 36 },
                { c: [47, 54, 57, 64], bass: null },
                { c: [47, 54, 59, 63], bass: null }
            ];
            const bar = Math.floor(s / 6);
            const beat = s % 6;
            const mov = Math.floor(s / 24);
            const b = bars[bar];

            // 3/4 Harp Waltz lilt (matched soft edge on Bar 0 & Bars 14-15)
            const pat = [0, 1, 2, 3, 2, 1];
            const isQuietEdge = (bar === 0 || bar >= 14);
            const harpBase = isQuietEdge ? 0.058 : (mov === 2 ? 0.080 : 0.072);
            const harpVol = beat === 0 ? harpBase * 1.15 : ((beat === 2 || beat === 4) ? harpBase * 0.92 : harpBase * 0.78);
            stringAt('harp', b.c[pat[beat]] + 12, harpVol, t);

            // Waltz Bass & Velvet Pad
            if (beat === 0) {
                if (b.bass) {
                    const bassVol = bar === 1 ? 0.090 : (bar === 13 ? 0.085 : 0.118);
                    bassAt(b.bass, 1.32, bassVol, t);
                }
                if (bar >= 1 && bar <= 13) {
                    const padVol = (bar === 1 || bar === 13) ? 0.028 : (mov === 2 ? 0.052 : 0.042);
                    warmPadAt([b.c[1], b.c[2]], 1.48, padVol, t, 0.55);
                }
            }

            if (mov === 1 && (beat === 2 || beat === 4)) {
                pianoAt(b.c[2] + 12, 0.062, t);
            }

            // Ch.1: Music-Box Celesta
            const m1 = { 2: 76, 4: 79, 6: 83, 9: 81, 11: 79, 12: 81, 15: 79, 17: 76, 18: 78, 21: 79 };
            if (m1[s]) celestaAt(m1[s], 0.95, s === 2 ? 0.048 : 0.062, t);

            // Ch.2: Relative Major Lift — Felt Piano + Celesta Duet
            const m2 = { 24: 83, 27: 81, 29: 79, 30: 81, 33: 83, 35: 86, 36: 83, 39: 79, 41: 76, 42: 79, 45: 81 };
            if (m2[s]) {
                pianoAt(m2[s], 0.145, t);
                celestaAt(m2[s], 0.85, 0.040, t + 0.012);
            }

            // Ch.3: Shooting-Star Ocarina + Piano Harmony
            const flute3 = {
                48: [76, 1.25, 74],
                54: [78, 0.70, 0], 57: [76, 0.65, 0],
                60: [79, 1.25, 76],
                66: [76, 0.75, 0], 69: [74, 0.65, 0]
            };
            if (flute3[s]) {
                softFluteAt(flute3[s][0], flute3[s][1], 0.068, t, flute3[s][2]);
                pianoAt(flute3[s][0] + 12, 0.115, t + 0.015);
            }

            // Ch.4: Spinning Turnaround easing softly back into Em9
            const m4 = {
                72: [81, true], 75: [79, false],
                78: [76, true], 81: [74, false],
                84: [76, false], 87: [74, false],
                90: [75, false]
            };
            if (m4[s]) {
                const fade = s === 90 ? 0.044 : (s >= 84 ? 0.052 : 0.058);
                if (m4[s][1]) pianoAt(m4[s][0], 0.12, t);
                celestaAt(m4[s][0], 1.05, fade, t + 0.01);
            }
        }
    };
});
