// 14. Tet Lion: Flowing Spring Peach-Blossom Silk Zither, Felt Piano & Soft Flute
SoundService.registerBgm('tet-lion', (a) => {
    const { pianoAt, stringAt, warmPadAt, softFluteAt } = a;
    return {
        sec: 0.23, len: 32,
        tick: (s, t) => {
            const bars = [[53, 60, 65, 69], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64]];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            stringAt('zither', c[pat[sub]], sub === 0 ? 0.115 : 0.075, t);
            if (sub === 0) warmPadAt([c[0], c[1], c[2]], 1.85, 0.05, t);
            const xuan = { 0: 77, 2: 81, 4: 79, 6: 77, 8: 74, 12: 77, 16: 79, 18: 81, 20: 84, 24: 79, 28: 77 };
            if (xuan[s]) {
                pianoAt(xuan[s], 0.145, t);
                if (s % 4 === 0) softFluteAt(xuan[s], 0.85, 0.048, t);
            }
        }
    };
});
