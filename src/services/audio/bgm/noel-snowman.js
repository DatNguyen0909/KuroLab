// 13. Noel Snowman: FIXED! Zero-Stutter Flowing Fireside Christmas Piano & Celesta Ballad!
SoundService.registerBgm('noel-snowman', (a) => {
    const { pianoAt, warmPadAt, celestaAt } = a;
    return {
        sec: 0.23, len: 32, // Steady, silky-smooth flowing 4/4 cradle arpeggio (0% hiccup!)
        tick: (s, t) => {
            const bars = [
                [48, 55, 60, 64], // Cmaj7
                [45, 52, 57, 64], // Am9
                [53, 60, 65, 69], // Fmaj7
                [43, 50, 55, 62]  // G6
            ];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;

            // Continuous, seamless left-hand Felt Piano cradle arpeggio!
            const cradle = [0, 1, 2, 3, 2, 1, 2, 3];
            pianoAt(c[cradle[sub]], sub === 0 ? 0.135 : 0.082, t);
            if (sub === 0) warmPadAt([c[0], c[2], c[3]], 1.85, 0.055, t);

            // Flowing, heartwarming fireside Christmas melody (Piano + Celesta)
            const xmas = {
                0: 76, 2: 79, 4: 76, 6: 72,
                8: 76, 10: 79, 12: 81,
                16: 81, 18: 79, 20: 77, 22: 76,
                24: 74, 28: 79
            };
            if (xmas[s]) {
                pianoAt(xmas[s], 0.165, t);
                celestaAt(xmas[s] + 12, 0.85, 0.035, t);
            }
        }
    };
});
