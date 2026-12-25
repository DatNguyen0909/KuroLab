// ========================================================
// SERVICE: Velvet Studio Acoustic & Lookahead Audio Engine
// - Hardware-clock lookahead scheduler (0.000ms jitter, zero stutter!)
// - Velvet Felt Grand Piano, Warm Mellow Nylon/Harp/Zither,
//   Deep Acoustic Bass & Lush Pad in Stereo Concert Hall Reverb
// - Zero harsh high-harmonic buzz anywhere!
// ========================================================

const SoundService = (function () {
    let ctx = null;
    let masterGain = null;
    let fxGain = null;
    let bgmGain = null;
    let reverbNode = null;
    let reverbSend = null;
    let noiseBuf = null;


    let state = {
        enabled: true,
        sfxEnabled: true,
        bgmEnabled: false,
        volume: 65,
        themeId: 'jade-dragon',
        ambientMix: { rain: false, fire: false, ocean: false, noise: false }
    };


    let lastKeyTime = 0;
    let keyToggle = 0;
    let lookaheadTimer = null;
    let nextStepTime = 0;
    let bgmStep = 0;
    let unlockWired = false;

    const SOUND_META = {
        'jade-dragon':       { vi: 'Ngọc Long Du Vân',        en: 'Jade Cloud Waltz' },
        'fire-phoenix':      { vi: 'Phượng Hoàng Niết Bàn',   en: 'Ashes of Gold' },
        'space-astronaut':   { vi: 'Tinh Vân Mơ Màng',        en: 'Nebula Drift' },
        'wise-owl':          { vi: 'Đêm Thư Viện Cổ',         en: 'Midnight Library' },
        'moon-witch':        { vi: 'Vũ Điệu Ánh Trăng',       en: 'Moonlight Spell' },
        'fox-chibi':         { vi: 'Hoàng Hôn Đền Inari',     en: 'Inari Twilight' },
        'sakura-bunny':      { vi: 'Gió Hoa Anh Đào',         en: 'Sakura Breeze' },
        'ocean-shark':       { vi: 'Sóng Biển Sâu',           en: 'Abyssal Tide' },
        'gangster-pawn':     { vi: 'Jazz Đêm Noir',           en: 'Velvet Noir Jazz' },
        'ice-penguin':       { vi: 'Tuyết Rơi Bắc Cực',       en: 'Arctic Lullaby' },
        'ai-robot':          { vi: 'Nhịp Đập Neon',           en: 'Neon Pulse' },
        'black-cat':         { vi: 'Dạ Khúc Đêm Mưa',         en: 'Rainy Midnight Nocturne' },
        'noel-snowman':      { vi: 'Đêm Noel Ấm Áp',          en: 'Fireside Noel' },
        'tet-lion':          { vi: 'Khúc Xuân Rộn Ràng',      en: 'Spring Festival' },
        'code-cat':          { vi: 'Lo-Fi Đêm Khuya',         en: 'Midnight Lo-Fi' },
        'pixel-knight':      { vi: 'Hành Trình 8-Bit',        en: '8-Bit Quest' },
        'cloud-whale':       { vi: 'Biển Mây Hoàng Hôn',      en: 'Sunset Sky Whale' },
        'halloween-pumpkin': { vi: 'Đêm Trăng Máu',           en: 'Blood Moon Waltz' },
        'midautumn-carp':    { vi: 'Đêm Hội Trăng Rằm',       en: 'Harvest Moon' },
        'valentine-cupid':   { vi: 'Bản Tình Ca Ngọt',        en: 'Sweet Serenade' },
        'summer-corgi':      { vi: 'Nắng Gió Biển Hè',        en: 'Sunny Surf' },
        'onsen-capybara':    { vi: 'Suối Nóng Yuzu',          en: 'Yuzu Onsen' },
        'matcha-panda':      { vi: 'Trà Chiều Rừng Trúc',     en: 'Matcha Tea House' },
        'saigon-coffee':     { vi: 'Bèo Dạt Mây Trôi ★',      en: 'Bèo Dạt Mây Trôi ★' }
    };

    function getMeta(themeId, lang) {
        const item = SOUND_META[themeId] || SOUND_META['jade-dragon'];
        return lang === 'en' ? item.en : item.vi;
    }

    function m2f(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    // True 2.4-second Velvety Stereo Concert Hall Impulse Response
    function buildConcertHallReverb(c) {
        const sr = c.sampleRate;
        const dur = 2.4;
        const len = Math.floor(sr * dur);
        const ir = c.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
            const data = ir.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
                const t = i / sr;
                const env = Math.min(1, t / 0.028) * Math.exp(-t * 2.15);
                const white = Math.random() * 2 - 1;
                // Dark, warm wooden concert hall air absorption (zero metallic ring!)
                const alpha = Math.max(0.05, 0.28 - t * 0.10);
                lp = lp + alpha * (white - lp);
                data[i] = lp * env * 0.58;
            }
        }
        const conv = c.createConvolver();
        conv.buffer = ir;
        return conv;
    }

    let iosAudioUnlocked = false;
    function unlockMobileAudio(c) {
        try {
            // iOS 17+ Safari: switch audioSession from 'ambient' to 'playback' so sound plays even on Silent Switch!
            if (typeof navigator !== 'undefined' && navigator.audioSession) {
                navigator.audioSession.type = 'playback';
            }
        } catch (e) {}
        if (!c) return;
        if (c.state === 'suspended' || c.state === 'interrupted') {
            c.resume().catch(() => {});
        }
        if (!iosAudioUnlocked) {
            iosAudioUnlocked = true;
            try {
                // Play a 1-sample silent Web Audio buffer to unlock iOS WebKit hardware output
                const silent = c.createBuffer(1, 1, 22050);
                const src = c.createBufferSource();
                src.buffer = silent;
                src.connect(c.destination);
                src.start(0);
            } catch (e) {}
            try {
                // Tiny silent HTML5 <audio> pulse forces iOS Safari into Media Playback channel (bypasses Ringer Mute switch)
                if (typeof Audio !== 'undefined') {
                    const a = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
                    a.setAttribute('playsinline', '');
                    a.volume = 0.01;
                    const p = a.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                }
            } catch (e) {}
        }
    }

    function ensureContext() {
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();

            masterGain = ctx.createGain();
            fxGain = ctx.createGain();
            bgmGain = ctx.createGain();
            reverbSend = ctx.createGain();
            reverbSend.gain.value = 0.52;

            reverbNode = buildConcertHallReverb(ctx);

            reverbSend.connect(reverbNode);
            reverbNode.connect(bgmGain);

            fxGain.connect(masterGain);
            bgmGain.connect(masterGain);
            masterGain.connect(ctx.destination);

            // Soft organic pink noise buffer (rain, surf, vinyl, brush, felt)
            const len = Math.floor(ctx.sampleRate * 2.5);
            noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
            const data = noiseBuf.getChannelData(0);
            let b0 = 0, b1 = 0, b2 = 0;
            for (let i = 0; i < len; i++) {
                const w = Math.random() * 2 - 1;
                b0 = 0.997 * b0 + w * 0.029;
                b1 = 0.985 * b1 + w * 0.032;
                b2 = 0.950 * b2 + w * 0.048;
                data[i] = (b0 + b1 + b2 + w * 0.20) * 0.46;
            }

            syncGainValues();
        }
        unlockMobileAudio(ctx);
        return ctx;
    }

    function syncGainValues() {
        if (!masterGain || !ctx) return;
        const v = Math.max(0, Math.min(100, state.volume)) / 100;
        const now = ctx.currentTime;
        masterGain.gain.setTargetAtTime(state.enabled ? v : 0, now, 0.04);
        fxGain.gain.setTargetAtTime(state.sfxEnabled ? 0.90 : 0, now, 0.02);
        bgmGain.gain.setTargetAtTime(state.bgmEnabled ? 0.76 : 0, now, 0.08);
    }


    // ========================================================
    // MODULAR AUDIO SUBSYSTEMS (Instruments, Keystrokes, Ambient, BGM)
    // ========================================================
    const engine = {
        get ctx() { return ctx; },
        get masterGain() { return masterGain; },
        get fxGain() { return fxGain; },
        get bgmGain() { return bgmGain; },
        get reverbSend() { return reverbSend; },
        get noiseBuf() { return noiseBuf; },
        m2f,
        ensureContext,
        getState: () => state,
        getKeyToggle: () => keyToggle
    };

    const coreInst = createCoreInstruments(engine);
    const acousticInst = createAcousticInstruments(engine);
    const AUDIO_API = Object.assign({ m2f }, coreInst, acousticInst);
    const { stringAt, toneAt } = coreInst;
    const KEY_SYNTHS = createKeystrokeSynths(engine, AUDIO_API);
    const { syncAmbientMixer } = createAmbientMixer(engine);

    // Modular BGM Registry — individual theme files register from src/services/audio/bgm/<theme-id>.js
    const BGM_ENGINES = {};
    function registerBgm(themeId, factory) {
        if (!themeId || typeof factory !== 'function') return;
        const eng = factory(AUDIO_API);
        if (eng && typeof eng.tick === 'function') {
            BGM_ENGINES[themeId] = eng;
        }
    }

    // ========================================================
    // HARDWARE-CLOCK LOOKAHEAD SCHEDULER (0.000ms Jitter!)
    // ========================================================
    function stopBgm() {
        if (lookaheadTimer) {
            clearInterval(lookaheadTimer);
            lookaheadTimer = null;
        }
    }

    function schedulerLoop() {
        if (!ctx || !state.enabled || !state.bgmEnabled) return;
        if (ctx.state !== 'running') return;

        const eng = BGM_ENGINES[state.themeId] || BGM_ENGINES['jade-dragon'];
        // If tab was backgrounded and fell behind >0.5s, resync smoothly without burst
        if (nextStepTime < ctx.currentTime - 0.35) {
            nextStepTime = ctx.currentTime + 0.04;
        }

        // Schedule all notes falling within the next 220ms onto the hardware audio clock!
        while (nextStepTime < ctx.currentTime + 0.22) {
            try {
                eng.tick(bgmStep % eng.len, nextStepTime);
            } catch (e) {}
            nextStepTime += eng.sec;
            bgmStep++;
        }
    }

    function restartBgmIfNeeded() {
        stopBgm();
        if (!state.enabled || !state.bgmEnabled) return;
        const c = ensureContext();
        if (!c) return;
        bgmStep = 0;
        nextStepTime = c.currentTime + 0.05;
        schedulerLoop();
        lookaheadTimer = setInterval(schedulerLoop, 55);
    }


    function wireUserGestureUnlock() {
        if (unlockWired || typeof document === 'undefined') return;
        unlockWired = true;
        const unlock = () => {
            if (!state.enabled) return;
            const hasAmbient = state.ambientMix && Object.values(state.ambientMix).some(Boolean);
            if (ctx) {
                unlockMobileAudio(ctx);
                if (ctx.state !== 'running') {
                    ctx.resume().then(() => {
                        if (state.bgmEnabled && !lookaheadTimer) restartBgmIfNeeded();
                        if (hasAmbient) syncAmbientMixer();
                    }).catch(() => {});
                } else {
                    if (state.bgmEnabled && !lookaheadTimer) restartBgmIfNeeded();
                    if (hasAmbient) syncAmbientMixer();
                }
            } else {
                if (state.bgmEnabled) restartBgmIfNeeded();
                if (hasAmbient) syncAmbientMixer();
            }
        };
        document.addEventListener('touchstart', unlock, { passive: true });
        document.addEventListener('touchend', unlock, { passive: true });
        document.addEventListener('click', unlock, { passive: true });
        document.addEventListener('pointerdown', unlock, { passive: true });
        document.addEventListener('keydown', unlock, { passive: true });
    }

    // ---- Public API ----
    function configure(next) {
        const prevTheme = state.themeId;
        const prevBgm = state.bgmEnabled;
        const prevEnabled = state.enabled;

        if (typeof next.enabled === 'boolean') state.enabled = next.enabled;
        if (typeof next.sfxEnabled === 'boolean') state.sfxEnabled = next.sfxEnabled;
        if (typeof next.bgmEnabled === 'boolean') state.bgmEnabled = next.bgmEnabled;
        if (typeof next.aiChimeEnabled === 'boolean') state.aiChimeEnabled = next.aiChimeEnabled;
        if (typeof next.volume === 'number') state.volume = next.volume;
        if (typeof next.themeId === 'string') state.themeId = next.themeId;
        if (next.ambientMix && typeof next.ambientMix === 'object') {
            state.ambientMix = Object.assign({ rain: false, fire: false, ocean: false, noise: false }, next.ambientMix);
        }

        wireUserGestureUnlock();
        if (ctx) syncGainValues();

        if (!state.enabled || !state.bgmEnabled) {
            stopBgm();
        } else if (prevTheme !== state.themeId || !prevBgm || !prevEnabled || !lookaheadTimer) {
            restartBgmIfNeeded();
        }
        syncAmbientMixer();
    }

    function playDoneChime(themeId, force) {
        if (!force && (!state.enabled || state.aiChimeEnabled === false)) return;
        const c = ensureContext();
        if (!c) return;
        const id = themeId || state.themeId || 'jade-dragon';
        const now = c.currentTime + 0.015;
        const dest = fxGain || masterGain;
        try {
            if (id === 'pixel-knight') {
                // Retro 8-bit Stage Clear mini fanfare
                [72, 76, 79, 84].forEach((m, i) => {
                    toneAt('square', m2f(m), m2f(m), i === 3 ? 0.28 : 0.09, 0.085, now + i * 0.085, dest, 3400);
                });
            } else if (id === 'ai-robot' || id === 'space-astronaut') {
                // Clean futuristic crystalline triad
                [76, 81, 88].forEach((m, i) => {
                    toneAt('sine', m2f(m), m2f(m), 0.34, 0.11, now + i * 0.095, dest);
                    toneAt('triangle', m2f(m + 12), m2f(m + 12), 0.18, 0.04, now + i * 0.095, dest);
                });
            } else if (id === 'jade-dragon' || id === 'wise-owl' || id === 'tet-lion' || id === 'midautumn-carp' || id === 'fox-chibi') {
                // East-Asian pentatonic jade chime
                [74, 79, 81, 86].forEach((m, i) => {
                    stringAt('zither', m, 0.16, now + i * 0.09, dest);
                });
            } else if (id === 'code-cat' || id === 'gangster-pawn' || id === 'black-cat') {
                // Warm Lo-fi Rhodes major-7th chime
                [69, 73, 76, 80].forEach((m, i) => {
                    toneAt('sine', m2f(m), m2f(m), 0.42, 0.095, now + i * 0.08, dest, 2200);
                    toneAt('triangle', m2f(m), m2f(m), 0.22, 0.035, now + i * 0.08, dest, 1800);
                });
            } else {
                // Gentle celesta / music-box completion chime
                [76, 80, 83, 88].forEach((m, i) => {
                    stringAt('harp', m, 0.15, now + i * 0.085, dest);
                    toneAt('sine', m2f(m + 12), m2f(m + 12), 0.22, 0.035, now + i * 0.085, dest);
                });
            }
        } catch (e) {}
    }

    function playKeystroke(themeId, isSpecial) {
        if (!state.enabled || !state.sfxEnabled) return;
        const nowMs = Date.now();
        if (nowMs - lastKeyTime < 28) return;
        lastKeyTime = nowMs;
        keyToggle++;

        const c = ensureContext();
        if (!c) return;
        const fn = KEY_SYNTHS[themeId || state.themeId] || KEY_SYNTHS['jade-dragon'];
        try { fn(!!isSpecial); } catch (e) {}
    }

    function playSample(themeId) {
        const c = ensureContext();
        if (!c) return;
        const id = themeId || state.themeId;
        const fn = KEY_SYNTHS[id] || KEY_SYNTHS['jade-dragon'];
        const prevFx = state.sfxEnabled;
        if (!prevFx && fxGain) fxGain.gain.setValueAtTime(0.90, c.currentTime);
        if (masterGain && !state.enabled) masterGain.gain.setValueAtTime(0.65, c.currentTime);
        try {
            keyToggle++;
            fn(false);
            setTimeout(() => { keyToggle++; try { fn(false); } catch (e) {} }, 140);
            setTimeout(() => {
                keyToggle++;
                try { fn(true); } catch (e) {}
                setTimeout(() => syncGainValues(), 480);
            }, 300);
        } catch (e) {}
    }

    return {
        configure,
        playKeystroke,
        playDoneChime,
        playSample,
        getMeta,
        stopBgm,
        registerBgm
    };
})();

