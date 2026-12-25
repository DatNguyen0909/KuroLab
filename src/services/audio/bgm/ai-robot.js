// 11. AI Robot: AUDIO v2 (Batch 5) — 128-Step Cyber-Chill Glitch Dialogue & Zero-G Matrix (~21.5s)
// 1. Active Pulse (0..31) -> 2. Bot Dialogue with AI Chirp (32..63) -> 3. Zero-G Dorian Breakdown (64..95) -> 4. Re-Sync Groove (96..127)
SoundService.registerBgm('ai-robot', (a) => {
    const { bassAt, warmPadAt, celestaAt, cyberPluckAt, aiChirpAt, softKickAt, noiseAt } = a;
    return {
        sec: 0.168, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 40, arp: [64, 67, 71, 76, 74, 71, 67, 71] }, { r: 43, arp: [67, 71, 74, 79, 76, 74, 71, 74] },
                { r: 45, arp: [69, 72, 76, 79, 76, 72, 69, 72] }, { r: 48, arp: [67, 71, 72, 76, 74, 72, 71, 67] },
                { r: 40, arp: [64, 67, 71, 76, 74, 71, 67, 71] }, { r: 43, arp: [67, 71, 74, 79, 76, 74, 71, 74] },
                { r: 45, arp: [69, 72, 76, 79, 76, 72, 69, 72] }, { r: 47, arp: [66, 71, 74, 76, 74, 71, 69, 66] },
                { r: 48, arp: [71, 74, 76, 79, 76, 74, 71, 74] }, { r: 47, arp: [69, 71, 74, 78, 74, 71, 69, 71] },
                { r: 45, arp: [67, 72, 76, 79, 76, 72, 69, 72] }, { r: 50, arp: [69, 72, 74, 79, 76, 74, 72, 69] },
                { r: 40, arp: [64, 67, 71, 76, 74, 71, 67, 71] }, { r: 48, arp: [67, 71, 72, 76, 74, 72, 71, 67] },
                { r: 45, arp: [69, 72, 76, 79, 76, 72, 69, 72] }, { r: 47, arp: [66, 71, 74, 76, 74, 71, 69, 66] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];
            const isZeroG = (mov === 2);

            // Stereo Filtered Cyber-Pluck Arp + Data-Packet Double-Tap
            const pan = (sub % 2 === 0 ? -0.34 : 0.34);
            if (isZeroG) {
                if (sub !== 3 && sub !== 7) cyberPluckAt(b.arp[sub], 0.44, 0.044, t, 1650, pan);
            } else {
                cyberPluckAt(b.arp[sub], 0.28, 0.050, t, 2250, pan);
                if ((mov === 1 || mov === 3) && sub === 6 && bar % 2 === 1) {
                    cyberPluckAt(b.arp[sub] + 12, 0.14, 0.036, t + 0.084, 2900, -pan);
                }
            }

            // Active Electro Groove in Parts 1, 2, 4 — Drops out completely in Part 3 (Zero-G)
            if (!isZeroG) {
                if (sub === 0) softKickAt(0.128, t);
                if (sub === 5 && bar % 2 === 1) softKickAt(0.082, t);
                if (sub === 4) noiseAt('bandpass', 2400, 1400, 1.5, 0.042, 0.034, t, null);
                if (sub % 2 === 0) noiseAt('highpass', 6400, 5400, 0.8, 0.019, 0.017, t, null);
                if (sub === 7 && (bar === 3 || bar === 7 || bar === 15)) {
                    noiseAt('highpass', 7200, 6200, 0.9, 0.016, 0.022, t, null);
                    noiseAt('highpass', 7600, 6500, 0.9, 0.016, 0.022, t + 0.084, null);
                }
            } else if (s === 94 || s === 95) {
                noiseAt('bandpass', 3200, 2200, 2.0, 0.024, 0.030, t, null);
                if (s === 95) noiseAt('bandpass', 3800, 2600, 2.0, 0.022, 0.032, t + 0.084, null);
            }

            // Sub-Bass & Zero-G Pad
            if (sub === 0) {
                bassAt(b.r, isZeroG ? 1.45 : 1.15, isZeroG ? 0.105 : 0.125, t);
                if (isZeroG) warmPadAt([b.r + 12, b.r + 19, b.r + 24], 1.50, 0.042, t, 0.42);
            }

            // 1. Minimal Neon Glass Hook
            const m1 = { 0: 76, 6: 74, 16: 79, 22: 76 };
            if (m1[s]) celestaAt(m1[s], 0.85, 0.048, t, -0.20);

            // 2. Bot Dialogue (Glass Bell asks -> AI Chirp answers)
            const bellAsk = { 32: 76, 34: 79, 40: 78, 42: 74, 48: 76, 50: 79, 56: 81, 58: 78 };
            if (bellAsk[s]) celestaAt(bellAsk[s], 0.75, 0.052, t, -0.28);
            const botReply = {
                36: [79, 83], 38: [83, 81], 44: [76, 79], 46: [74, 71],
                52: [81, 84], 54: [84, 79], 60: [78, 76], 62: [76, 79]
            };
            if (botReply[s]) aiChirpAt(botReply[s][0], botReply[s][1], 0.24, 0.068, t, 0.30);

            // 3. Zero-G Matrix Echoes
            const zEcho = { 64: 83, 68: 79, 72: 81, 76: 78, 80: 79, 84: 76, 88: 74, 92: 78 };
            if (zEcho[s]) celestaAt(zEcho[s], 1.25, 0.050, t, (s % 8 === 0 ? -0.35 : 0.35));
            if (s === 70) aiChirpAt(74, 79, 0.32, 0.052, t, 0.22);
            if (s === 86) aiChirpAt(79, 76, 0.32, 0.052, t, -0.22);

            // 4. Re-Sync Callback & Cache-Flush into Bar 0
            const m4 = { 96: 76, 98: 79, 104: 79, 106: 76, 112: 76, 114: 72, 120: 74 };
            if (m4[s]) celestaAt(m4[s], 0.80, 0.050, t, -0.22);
            if (s === 100) aiChirpAt(81, 83, 0.22, 0.062, t, 0.28);
            if (s === 116) aiChirpAt(76, 79, 0.22, 0.062, t, 0.28);
            if (s === 124) aiChirpAt(78, 76, 0.26, 0.056, t, 0.10);
        }
    };
});
