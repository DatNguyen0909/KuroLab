// 18. Halloween Pumpkin: FIXED! Enchanting "Coraline" Moonlight Felt Piano & Music-Box Nocturne!
SoundService.registerBgm('halloween-pumpkin', (a) => {
    const { pianoAt, bassAt, warmPadAt, celestaAt } = a;
    return {
        sec: 0.23, len: 24, // Smooth 3/4 Mysterious Fairy-Tale Waltz (Zero harsh buzz!)
        tick: (s, t) => {
            const bars = [[45, 52, 57, 60], [41, 48, 53, 57], [50, 57, 62, 65], [40, 47, 52, 56]]; // Am - F - Dm - E
            const c = bars[Math.floor(s / 6)];
            const beat = s % 6;
            if (beat === 0) {
                bassAt(c[0] - 12, 1.3, 0.13, t);
                warmPadAt([c[1], c[2]], 1.35, 0.048, t);
            }
            const waltzPat = [0, 1, 2, 3, 2, 1];
            pianoAt(c[waltzPat[beat]], beat === 0 ? 0.12 : 0.075, t);

            const magic = { 0: 76, 2: 77, 4: 76, 6: 81, 10: 76, 12: 77, 14: 76, 16: 74, 18: 76 };
            if (magic[s]) {
                pianoAt(magic[s], 0.15, t);
                celestaAt(magic[s] + 12, 0.75, 0.042, t);
            }
        }
    };
});
