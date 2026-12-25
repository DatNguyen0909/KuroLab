// 6. Fox Chibi: FIXED! Mellow Spirited-Away Twilight (Warm Koto + Felt Piano + Soft Ocarina)
SoundService.registerBgm('fox-chibi', (a) => {
    const { pianoChordAt, stringAt, warmPadAt, softFluteAt } = a;
    return {
        sec: 0.25, len: 32,
        tick: (s, t) => {
            // Warm consonant Japanese pentatonic (Dm9 - Bbmaj7 - Cadd9 - Am7) - zero harsh half-steps!
            const bars = [[50, 57, 60, 65], [46, 53, 58, 62], [48, 55, 60, 64], [45, 52, 57, 60]];
            const c = bars[Math.floor(s / 8)];
            const sub = s % 8;
            if (sub === 0) {
                pianoChordAt(c, 0.13, t, 0.035);
                warmPadAt([c[0], c[1], c[2]], 1.9, 0.048, t);
            }
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            stringAt('zither', c[pat[sub]] + 12, 0.075, t);
            const twilight = { 2: [74, 1.0, 72], 6: [72, 0.6], 8: [69, 1.2], 18: [72, 0.9, 69], 22: [74, 0.7], 24: [69, 1.4] };
            if (twilight[s]) softFluteAt(twilight[s][0], twilight[s][1], 0.062, t, twilight[s][2]);
        }
    };
});
