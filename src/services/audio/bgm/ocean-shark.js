// 8. Ocean Shark: AUDIO v2 (Batch 9) — 128-Step Deep Abyssal Predator (Subnautica x Jaws Phrygian C-Db, Abyssal Swell & Sonar, ~30.7s)
// 1. Dark Water C-Db Pulse (0..31) -> 2. Predator Circling + Abyssal Swell (32..63) -> 3. Bottomless Trench Tritone F#dim7 (64..95) -> 4. Vanishing into Darkness (96..127)
SoundService.registerBgm('ocean-shark', (a) => {
    const { pianoAt, stringAt, abyssalSwellAt, sharkBassAt, sonarPingAt, bubbleClusterAt, noiseAt } = a;
    return {
        sec: 0.24, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 36, r2: 37, c: [48, 55, 60, 61] }, { r: 37, r2: 36, c: [49, 56, 60, 63] },
                { r: 36, r2: 37, c: [48, 55, 60, 63] }, { r: 43, r2: 37, c: [47, 55, 60, 61] },
                { r: 36, r2: 37, c: [48, 55, 60, 61] }, { r: 37, r2: 36, c: [49, 56, 60, 63] },
                { r: 34, r2: 37, c: [46, 53, 56, 61] }, { r: 43, r2: 37, c: [47, 55, 59, 61] },
                { r: 41, r2: 42, c: [53, 56, 60, 67] }, { r: 37, r2: 36, c: [49, 56, 60, 63] },
                { r: 42, r2: 43, c: [54, 57, 60, 63] }, { r: 43, r2: 37, c: [47, 55, 59, 61] },
                { r: 36, r2: 37, c: [48, 55, 60, 61] }, { r: 37, r2: 36, c: [49, 56, 60, 63] },
                { r: 36, r2: 37, c: [48, 55, 60, 63] }, { r: 43, r2: 37, c: [47, 55, 60, 61] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const isEdge = (bar === 0 || bar >= 14);

            // Deep underwater pressure rumble every 4 bars
            if (s % 32 === 0) noiseAt('lowpass', 240, 110, 0.8, 4.2, 0.036, t, null);

            // Creeping Jaws-inspired C <-> Db shark pulse
            if (sub === 0) sharkBassAt(b.r, 0.85, isEdge ? 0.140 : 0.162, t);
            if (sub === 2 && mov !== 2) sharkBassAt(b.r2, 0.42, isEdge ? 0.105 : 0.128, t);
            if (sub === 4 && (mov === 1 || bar === 12 || bar === 13)) sharkBassAt(b.r, 0.72, 0.148, t);
            if (sub === 6 && mov === 1) sharkBassAt(b.r2, 0.38, 0.118, t);

            // Abyssal pressure brass swell
            if (sub === 0 && (mov === 1 || mov === 2 || bar === 12)) {
                abyssalSwellAt(b.r + 12, 2.05, mov === 2 ? 0.118 : 0.095, t, mov === 2 ? 520 : 400);
            }

            // Dark underwater harp currents
            if (sub === 1 || sub === 5) stringAt('harp', b.c[1] + 12, 0.058, t);
            if (sub === 3 || sub === 7) stringAt('harp', b.c[3] + 12, 0.052, t);

            // Lone submarine sonar pings & rising bubbles
            if (s === 0 || s === 48 || s === 96) sonarPingAt(79, 0.044, t, -0.35);
            if (s === 64) sonarPingAt(85, 0.042, t, 0.35);
            if (s === 67) sonarPingAt(84, 0.032, t, -0.25);
            if (s === 30 || s === 62 || s === 126) bubbleClusterAt(0.036, t);

            // Haunting Phrygian Piano melody
            const p1 = { 4: 72, 6: 73, 8: 72, 12: 67, 16: 75, 20: 73, 24: 71, 28: 67 };
            if (p1[s]) pianoAt(p1[s], 0.132, t + 0.01);

            const p2 = {
                32: [72, 60], 35: [73, 61], 36: [72, 60], 40: [75, 63], 44: [73, 61],
                48: [77, 65], 52: [73, 61], 56: [71, 59], 60: [73, 61], 62: [72, 60]
            };
            if (p2[s]) { pianoAt(p2[s][1], 0.095, t); pianoAt(p2[s][0], 0.142, t + 0.012); }

            const p3 = { 66: 80, 70: 79, 74: 73, 78: 72, 82: 78, 86: 75, 90: 73, 94: 71 };
            if (p3[s]) pianoAt(p3[s], 0.136, t + 0.012);

            const p4 = { 100: 72, 102: 73, 104: 72, 108: 67, 112: 75, 116: 73, 120: 71 };
            if (p4[s]) pianoAt(p4[s], bar >= 14 ? 0.118 : 0.132, t + 0.01);
        }
    };
});
