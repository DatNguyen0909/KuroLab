// 22. Onsen Capybara: Tranquil Japanese Koto, Warm Felt Piano & Steam Mist
SoundService.registerBgm('onsen-capybara', (a) => {
    const { pianoAt, stringAt, bassAt } = a;
    return {
        sec: 0.26, len: 32,
        tick: (s, t) => {
            const bars = [[50, 57, 62, 64], [48, 55, 60, 64], [45, 52, 57, 62], [43, 50, 55, 62]];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            if (sub === 0) bassAt(c[0] - 12, 1.9, 0.11, t);
            if (sub % 2 === 0) stringAt('zither', c[(sub / 2) % 4] + 12, 0.09, t);
            const zen = { 2: 74, 6: 76, 10: 72, 14: 74, 18: 76, 22: 79, 26: 74, 30: 72 };
            if (zen[s]) pianoAt(zen[s], 0.14, t);
        }
    };
});
