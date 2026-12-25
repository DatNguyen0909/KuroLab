// 20. Valentine Cupid: Intimate Fingerstyle Nylon Guitar & Romantic Felt Jazz Piano Ballad!
SoundService.registerBgm('valentine-cupid', (a) => {
    const { pianoAt, stringAt, bassAt } = a;
    return {
        sec: 0.24, len: 32,
        tick: (s, t) => {
            const bars = [[53, 57, 60, 64], [55, 59, 62, 65], [52, 55, 59, 64], [57, 60, 64, 67]];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            if (sub === 0) bassAt(c[0] - 12, 1.8, 0.125, t);
            const finger = [0, 1, 2, 3, 2, 1, 2, 3];
            stringAt('guitar', c[finger[sub]], 0.095, t);
            const rom = { 2: 76, 5: 77, 8: 74, 14: 72, 18: 74, 21: 76, 24: 79, 28: 76 };
            if (rom[s]) pianoAt(rom[s], 0.155, t);
        }
    };
});
