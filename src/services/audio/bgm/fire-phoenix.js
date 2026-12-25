// 2. Fire Phoenix: Majestic Cinematic Felt Piano + Concert Harp + Warm Swelling Pad
SoundService.registerBgm('fire-phoenix', (a) => {
    const { pianoAt, stringAt, warmPadAt, softKickAt } = a;
    return {
        sec: 0.24, len: 32,
        tick: (s, t) => {
            const bars = [[50, 57, 62, 65], [46, 53, 58, 62], [53, 60, 65, 69], [48, 55, 60, 64]];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            if (sub === 0) {
                warmPadAt([c[0], c[1], c[2]], 1.9, 0.07, t);
                softKickAt(0.12, t);
                pianoAt(c[0] - 12, 0.14, t);
            }
            const arp = [0, 1, 2, 3, 2, 1, 2, 3];
            stringAt('harp', c[arp[sub]], 0.085, t);
            const anthem = { 0: 74, 3: 77, 6: 81, 8: 79, 12: 77, 16: 81, 20: 84, 24: 79, 28: 76 };
            if (anthem[s]) pianoAt(anthem[s], 0.16, t);
        }
    };
});
