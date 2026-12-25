// 19. Mid-Autumn Carp: Moonlit Lotus Pond (Flowing Nylon Guitar, Silk Đàn Tranh & Felt Piano)
SoundService.registerBgm('midautumn-carp', (a) => {
    const { pianoAt, stringAt, warmPadAt } = a;
    return {
        sec: 0.25, len: 32,
        tick: (s, t) => {
            const bars = [[55, 62, 67, 71], [52, 59, 64, 67], [48, 55, 60, 64], [50, 57, 62, 66]];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            if (sub === 0) {
                warmPadAt([c[0], c[1], c[2]], 2.0, 0.052, t);
                stringAt('guitar', c[0] - 12, 0.13, t);
            }
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            stringAt('zither', c[pat[sub]], 0.082, t);
            const moon = { 0: 79, 4: 76, 6: 74, 8: 76, 12: 71, 16: 72, 20: 74, 24: 76, 28: 74 };
            if (moon[s]) pianoAt(moon[s], 0.155, t);
        }
    };
});
