// 4. Wise Owl: Peaceful Fingerpicked Nylon Guitar & Nocturnal Felt Piano
SoundService.registerBgm('wise-owl', (a) => {
    const { pianoAt, stringAt } = a;
    return {
        sec: 0.27, len: 32,
        tick: (s, t) => {
            const bars = [[52, 59, 64, 67], [48, 55, 60, 64], [45, 52, 57, 64], [47, 54, 59, 66]];
            const c = bars[Math.floor(s / 8)];
            const pick = [0, 1, 2, 3, 2, 1, 2, 1];
            stringAt('guitar', c[pick[s % 8]], s % 8 === 0 ? 0.13 : 0.085, t);
            const mel = { 2: 76, 6: 74, 10: 72, 14: 71, 18: 69, 22: 72, 26: 71 };
            if (mel[s]) pianoAt(mel[s], 0.14, t);
        }
    };
});
