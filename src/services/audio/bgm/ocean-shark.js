// 8. Ocean Shark: FIXED! Deep Bioluminescent Ocean (Felt Piano + Harp + Warm Sub-Pad + Tide)
SoundService.registerBgm('ocean-shark', (a) => {
    const { pianoAt, stringAt, bassAt, warmPadAt, noiseAt } = a;
    return {
        sec: 0.26, len: 32,
        tick: (s, t) => {
            if (s === 0) noiseAt('lowpass', 380, 200, 0.7, 3.4, 0.032, t, null);
            const bars = [[48, 55, 60, 63], [44, 51, 56, 60], [51, 58, 63, 67], [46, 53, 58, 62]]; // Cm9 - Abmaj7 - Ebmaj7 - Bb6
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            if (sub === 0) {
                bassAt(c[0] - 12, 2.0, 0.14, t);
                warmPadAt([c[0], c[1], c[2]], 2.1, 0.062, t);
            }
            const wave = [0, 1, 2, 3, 2, 1, 2, 3];
            stringAt('harp', c[wave[sub]] + 12, 0.075, t);
            const deep = { 0: 72, 4: 74, 8: 75, 12: 72, 16: 79, 20: 77, 24: 74, 28: 70 };
            if (deep[s]) pianoAt(deep[s], 0.15, t);
        }
    };
});
