// 10. Ice Penguin: Cozy Arctic Winter Felt Piano & Crystal Music-Box
SoundService.registerBgm('ice-penguin', (a) => {
    const { pianoAt, celestaAt } = a;
    return {
        sec: 0.23, len: 32,
        tick: (s, t) => {
            const bars = [[48, 55, 60, 64], [45, 52, 57, 60], [53, 60, 65, 69], [43, 50, 55, 59]];
            const c = bars[Math.floor(s / 8)];
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            pianoAt(c[pat[s % 8]], 0.085, t);
            const snow = { 0: 76, 3: 79, 6: 84, 8: 81, 12: 76, 16: 77, 19: 81, 22: 79, 24: 74 };
            if (snow[s]) {
                pianoAt(snow[s], 0.14, t);
                celestaAt(snow[s], 0.7, 0.045, t);
            }
        }
    };
});
