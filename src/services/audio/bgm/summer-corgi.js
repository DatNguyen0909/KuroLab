// 21. Summer Corgi: Breezy Acoustic Beach Guitar, Ukulele & Gentle Ocean Surf
// 21. Summer Corgi: AUDIO v2 (Batch 3) — 128-Step Tropical Acoustic Beach Ukulele, Guitar & Rosewood Marimba (~27.5s)
// 1. Morning Surf & Ukulele (0..31) -> 2. Sunny Sand Bounce (32..63) -> 3. Tropical Sunset Marimba (64..95) -> 4. Sea Breeze Wind-Down (96..127)
SoundService.registerBgm('summer-corgi', (a) => {
    const { stringAt, strumAt, bassAt, marimbaAt, noiseAt } = a;
    return {
        sec: 0.215, len: 128,
        tick: (s, t) => {
            const bars = [
                { r: 48, uke: [67, 72, 76] }, { r: 43, uke: [67, 71, 74] },
                { r: 45, uke: [69, 72, 76] }, { r: 41, uke: [65, 69, 72] },
                { r: 48, uke: [67, 72, 76] }, { r: 43, uke: [67, 71, 74] },
                { r: 45, uke: [67, 72, 76] }, { r: 41, uke: [64, 69, 72] },
                { r: 50, uke: [65, 69, 72] }, { r: 43, uke: [67, 71, 76] },
                { r: 40, uke: [67, 71, 74] }, { r: 45, uke: [67, 72, 76] },
                { r: 41, uke: [64, 69, 72] }, { r: 43, uke: [67, 71, 76] },
                { r: 48, uke: [67, 72, 76] }, { r: 43, uke: [67, 71, 74] }
            ];
            const bar = Math.floor(s / 8);
            const sub = s % 8;
            const mov = Math.floor(s / 32);
            const b = bars[bar];

            // Gentle rolling ocean surf
            if (s % 32 === 0) noiseAt('lowpass', 420, 180, 0.7, 3.2, 0.030, t, null);

            // Island Ukulele D-DU-UDU strumming (soft matched edge on Bar 0 & Bars 14-15)
            const isEdge = (bar === 0 || bar >= 14);
            const uVol = isEdge ? 0.082 : 0.098;
            if (sub === 0) strumAt('ukulele', b.uke, uVol * 0.95, t, 0.018, false);
            if (sub === 2) strumAt('ukulele', b.uke, uVol, t, 0.016, false);
            if (sub === 3 && !isEdge) strumAt('ukulele', b.uke, uVol * 0.72, t, 0.014, true);
            if (sub === 5 && !isEdge) strumAt('ukulele', b.uke, uVol * 0.75, t, 0.014, true);
            if (sub === 6) strumAt('ukulele', b.uke, uVol * 0.90, t, 0.016, false);

            // Warm Beach Bass & Sand Shaker (exits cleanly at Bar 14)
            if (mov >= 1 && bar < 14) {
                if (sub === 0 || sub === 4) bassAt(b.r - 12, 0.78, bar === 13 ? 0.095 : 0.125, t);
                if (sub % 2 === 1) noiseAt('highpass', 5800, 4800, 0.9, 0.032, 0.016, t, null);
            }

            // 1. Morning Surf Guitar Hook
            const g1 = { 2: 76, 4: 79, 6: 81, 8: 79, 12: 74, 16: 76, 19: 79, 22: 84, 24: 81, 28: 79 };
            if (g1[s]) stringAt('guitar', g1[s], s === 2 ? 0.112 : 0.128, t);

            // 2. Sunny Sand Guitar + Marimba Echoes
            const g2 = {
                32: 76, 34: 79, 36: 81, 38: 84, 40: 83, 43: 79, 46: 74,
                48: 76, 51: 79, 54: 81, 56: 84, 58: 81, 60: 79, 62: 76
            };
            if (g2[s]) stringAt('guitar', g2[s], 0.138, t);
            if (s === 38 || s === 46 || s === 56) marimbaAt(g2[s], 0.11, t + 0.01);

            // 3. Tropical Sunset Rosewood Marimba Spotlight
            const m3 = {
                64: 77, 66: 81, 68: 84, 70: 81, 72: 79, 74: 83, 76: 86, 78: 83,
                80: 79, 82: 83, 84: 84, 86: 83, 88: 81, 90: 79, 92: 76, 94: 74
            };
            if (m3[s]) {
                marimbaAt(m3[s], 0.155, t);
                if (sub === 0 || sub === 4) stringAt('guitar', m3[s] - 12, 0.105, t + 0.015);
            }

            // 4. Sea Breeze Wind-Down -> Seamless Loop back to Bar 0
            const g4 = { 96: 81, 99: 79, 102: 76, 104: 79, 107: 76, 110: 74, 112: 76, 116: 72, 120: 74, 124: 72 };
            if (g4[s]) {
                stringAt('guitar', g4[s], bar >= 14 ? 0.108 : 0.128, t);
                if (s === 96 || s === 104) marimbaAt(g4[s], 0.10, t + 0.01);
            }
        }
    };
});
