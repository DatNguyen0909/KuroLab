// 23. Matcha Panda: Warm Tea-House Lo-Fi Felt Piano & Gentle Nylon Guitar
SoundService.registerBgm('matcha-panda', (a) => {
    const { pianoAt, stringAt, bassAt } = a;
    return {
        sec: 0.23, len: 32,
        tick: (s, t) => {
            const bars = [[53, 57, 60, 64], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            if (sub === 0) {
                bassAt(c[0] - 12, 1.7, 0.12, t);
                c.forEach((n, i) => pianoAt(n, 0.085, t + i * 0.025));
            }
            const lofi = { 3: 72, 6: 76, 10: 74, 14: 72, 18: 77, 21: 76, 26: 72, 29: 74 };
            if (lofi[s]) stringAt('guitar', lofi[s], 0.12, t);
        }
    };
});
