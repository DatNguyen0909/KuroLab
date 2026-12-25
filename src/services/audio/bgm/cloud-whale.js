// 17. Cloud Whale: Soaring Studio-Ghibli Felt Grand Piano & Concert Harp Waltz
SoundService.registerBgm('cloud-whale', (a) => {
    const { pianoAt, stringAt, warmPadAt } = a;
    return {
        sec: 0.24, len: 24,
        tick: (s, t) => {
            const bars = [[53, 60, 64, 69], [55, 59, 62, 67], [52, 59, 64, 67], [45, 52, 57, 64]];
            const c = bars[Math.floor(s / 6)];
            const beat = s % 6;
            if (beat === 0) {
                pianoAt(c[0], 0.145, t);
                warmPadAt([c[0], c[2], c[3]], 1.45, 0.055, t);
            }
            const pat = [0, 1, 2, 3, 2, 1];
            stringAt('harp', c[pat[beat]] + 12, 0.08, t);
            const sky = { 0: 76, 3: 79, 6: 83, 9: 81, 12: 79, 15: 76, 18: 81, 21: 79 };
            if (sky[s]) pianoAt(sky[s], 0.165, t);
        }
    };
});
