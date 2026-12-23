// ========================================================
// VIEWMODEL: Reactive Theme State, Commands & Typing Logic
// ========================================================

const ThemeViewModel = (function () {
    const defaultLang = (typeof navigator !== 'undefined' && /^vi\b/i.test(navigator.language || '')) ? 'vi' : 'en';
    let config = {
        enabled: true,
        activeTheme: 'jade-dragon',
        autoSeason: false,
        bgDim: 69,
        bgMode: 'theme',          // 'theme' | 'custom'
        customWallpaper: null,
        lang: defaultLang,        // 'en' | 'vi'
        sfxEnabled: true,
        bgmEnabled: false,
        aiChimeEnabled: true,
        soundVolume: 55,
        sidebarOpacity: 42,       // 0..90% translucent glassmorphism
        particleDensity: 'medium', // 'off' | 'low' | 'medium' | 'high'
        customDecorOverlay: true,
        parallaxEnabled: true,
        ambientGlow: true,
        timeOfDayEnabled: true,
        zenMode: false,
        ambientMix: { rain: false, fire: false, ocean: false, noise: false },
        eyeRestEnabled: false
    };

    const typingState = {
        keys: [],
        lastParticle: 0,
        pauseTimer: null,
        clearTimer: null
    };

    const pomodoroState = {
        running: false,
        mode: 'focus',            // 'focus' | 'break'
        remainingSec: 25 * 60,
        totalSec: 25 * 60,
        timerId: null
    };

    const aiTracker = {
        status: 'idle',          // 'idle' | 'thinking' | 'done'
        seenWorkingSince: 0,
        seenStoppedSince: 0,
        thinkingStartedAt: 0,
        doneTimer: null
    };

    let lastLightMode = false;
    const listeners = [];

    function subscribe(fn) {
        if (typeof fn === 'function') listeners.push(fn);
    }

    function notify(reason) {
        for (let i = 0; i < listeners.length; i++) {
            try { listeners[i](reason); } catch (e) {}
        }
    }

    function getState() {
        return config;
    }

    function getThemes() {
        return THEMES;
    }

    function getThemeById(id) {
        return THEMES.find(item => item.id === id) || THEMES[0];
    }

    function getActiveTheme() {
        return getThemeById(config.activeTheme);
    }

    function syncLightMode() {
        const current = EnvironmentService.detectLightMode();
        const changed = current !== lastLightMode;
        lastLightMode = current;
        return { isLight: current, changed: changed };
    }

    function getLastLightMode() {
        return lastLightMode;
    }

    function applySeasonalIfActive() {
        if (config.autoSeason && typeof resolveSeasonalTheme === 'function') {
            config.activeTheme = resolveSeasonalTheme().themeId;
        }
    }

    function initPersistence() {
        const local = StorageService.loadLocal();
        if (local) {
            config = Object.assign(config, local);
            applySeasonalIfActive();
        }
        StorageService.loadDisk(
            (diskParsed) => {
                config = Object.assign(config, diskParsed);
                applySeasonalIfActive();
                StorageService.saveLocal(config);
                notify('disk-loaded');
            },
            () => {
                const existingLocal = StorageService.loadLocal();
                if (existingLocal) {
                    config = Object.assign(config, existingLocal);
                    applySeasonalIfActive();
                    StorageService.save(config);
                }
            }
        );
    }

    // ---- Commands invoked by Views ----
    function setEnabled(enabled) {
        config.enabled = !!enabled;
        notify('config-changed');
        StorageService.save(config);
    }

    function setBgDim(dim) {
        config.bgDim = parseInt(dim, 10) || 0;
        notify('config-changed');
        StorageService.save(config);
    }

    function setActiveTheme(themeId) {
        if (!config.enabled) return;
        config.autoSeason = false;
        config.activeTheme = themeId;
        notify('theme-changed');
        StorageService.save(config);
    }

    function setAutoSeason(enabled) {
        config.autoSeason = !!enabled;
        if (config.autoSeason && typeof resolveSeasonalTheme === 'function') {
            config.activeTheme = resolveSeasonalTheme().themeId;
        }
        notify('theme-changed');
        StorageService.save(config);
    }

    function setBgMode(mode) {
        config.bgMode = mode;
        notify('config-changed');
        StorageService.save(config);
    }

    function setCustomWallpaper(dataUrl) {
        config.customWallpaper = dataUrl;
        config.bgMode = 'custom';
        notify('config-changed');
        StorageService.save(config);
    }

    function setLang(lang) {
        config.lang = lang === 'en' ? 'en' : 'vi';
        notify('lang-changed');
        StorageService.save(config);
    }

    function setSfxEnabled(enabled) {
        config.sfxEnabled = !!enabled;
        notify('sound-changed');
        StorageService.save(config);
    }

    function setBgmEnabled(enabled) {
        config.bgmEnabled = !!enabled;
        notify('sound-changed');
        StorageService.save(config);
    }

    function setAiChimeEnabled(enabled) {
        config.aiChimeEnabled = !!enabled;
        notify('sound-changed');
        StorageService.save(config);
    }

    function setSoundVolume(vol) {
        const parsed = parseInt(vol, 10);
        config.soundVolume = isNaN(parsed) ? 55 : Math.max(0, Math.min(100, parsed));
        notify('sound-changed');
        StorageService.save(config);
    }

    function setSidebarOpacity(val) {
        const parsed = parseInt(val, 10);
        config.sidebarOpacity = isNaN(parsed) ? 42 : Math.max(0, Math.min(90, parsed));
        notify('config-changed');
        StorageService.save(config);
    }

    function setParticleDensity(density) {
        if (!['off', 'low', 'medium', 'high'].includes(density)) density = 'medium';
        config.particleDensity = density;
        notify('config-changed');
        StorageService.save(config);
    }

    function setCustomDecorOverlay(enabled) {
        config.customDecorOverlay = !!enabled;
        notify('config-changed');
        StorageService.save(config);
    }

    function setParallaxEnabled(enabled) {
        config.parallaxEnabled = !!enabled;
        notify('config-changed');
        StorageService.save(config);
    }

    function setAmbientGlow(enabled) {
        config.ambientGlow = !!enabled;
        notify('config-changed');
        StorageService.save(config);
    }

    function setTimeOfDayEnabled(enabled) {
        config.timeOfDayEnabled = !!enabled;
        notify('config-changed');
        StorageService.save(config);
    }

    function setZenMode(enabled) {
        config.zenMode = !!enabled;
        notify('config-changed');
        StorageService.save(config);
    }

    function toggleZenMode() {
        setZenMode(!config.zenMode);
        return config.zenMode;
    }

    function setAmbientChannel(channel, enabled) {
        if (!config.ambientMix || typeof config.ambientMix !== 'object') {
            config.ambientMix = { rain: false, fire: false, ocean: false, noise: false };
        }
        config.ambientMix = Object.assign({}, config.ambientMix, { [channel]: !!enabled });
        notify('sound-changed');
        StorageService.save(config);
    }

    function setEyeRestEnabled(enabled) {
        config.eyeRestEnabled = !!enabled;
        notify('config-changed');
        StorageService.save(config);
    }

    // ---- Pomodoro Timer State ----
    function getPomodoroState() {
        return {
            running: pomodoroState.running,
            mode: pomodoroState.mode,
            remainingSec: pomodoroState.remainingSec,
            totalSec: pomodoroState.totalSec
        };
    }

    function startPomodoro(mins) {
        if (typeof mins === 'number' && mins > 0) {
            pomodoroState.totalSec = mins * 60;
            pomodoroState.remainingSec = mins * 60;
            pomodoroState.mode = 'focus';
        } else if (pomodoroState.remainingSec <= 0) {
            pomodoroState.remainingSec = pomodoroState.totalSec;
        }
        if (pomodoroState.running) return;
        pomodoroState.running = true;
        clearInterval(pomodoroState.timerId);
        pomodoroState.timerId = setInterval(() => {
            if (!pomodoroState.running) return;
            pomodoroState.remainingSec = Math.max(0, pomodoroState.remainingSec - 1);
            if (pomodoroState.remainingSec === 0) {
                pomodoroState.running = false;
                clearInterval(pomodoroState.timerId);
                pomodoroState.timerId = null;
                notify('pomodoro-done');
            } else {
                notify('pomodoro-tick');
            }
        }, 1000);
        notify('pomodoro-tick');
    }

    function pausePomodoro() {
        pomodoroState.running = false;
        clearInterval(pomodoroState.timerId);
        pomodoroState.timerId = null;
        notify('pomodoro-tick');
    }

    function resetPomodoro(mins) {
        pausePomodoro();
        const m = (typeof mins === 'number' && mins > 0) ? mins : 25;
        pomodoroState.mode = 'focus';
        pomodoroState.totalSec = m * 60;
        pomodoroState.remainingSec = m * 60;
        notify('pomodoro-tick');
    }

    // ---- AI Working / Done Reaction State Machine ----
    function getAiState() {
        return aiTracker.status;
    }

    function syncAiStatus(isWorking) {
        const now = Date.now();
        if (isWorking) {
            aiTracker.seenStoppedSince = 0;
            if (!aiTracker.seenWorkingSince) aiTracker.seenWorkingSince = now;
            if (aiTracker.status !== 'thinking' && now - aiTracker.seenWorkingSince >= 300) {
                clearTimeout(aiTracker.doneTimer);
                aiTracker.status = 'thinking';
                aiTracker.thinkingStartedAt = now;
                notify('ai-state-changed');
                return { state: 'thinking', changed: true, justCompleted: false, durationMs: 0 };
            }
            return { state: aiTracker.status, changed: false, justCompleted: false, durationMs: 0 };
        }

        // Not working now
        aiTracker.seenWorkingSince = 0;
        if (aiTracker.status === 'thinking') {
            if (!aiTracker.seenStoppedSince) aiTracker.seenStoppedSince = now;
            if (now - aiTracker.seenStoppedSince >= 600) {
                const durationMs = now - (aiTracker.thinkingStartedAt || now);
                aiTracker.seenStoppedSince = 0;
                clearTimeout(aiTracker.doneTimer);
                if (durationMs >= 1200) {
                    aiTracker.status = 'done';
                    notify('ai-state-changed');
                    aiTracker.doneTimer = setTimeout(() => {
                        if (aiTracker.status === 'done') {
                            aiTracker.status = 'idle';
                            notify('ai-state-changed');
                        }
                    }, 5000);
                    return { state: 'done', changed: true, justCompleted: true, durationMs: durationMs };
                } else {
                    aiTracker.status = 'idle';
                    notify('ai-state-changed');
                    return { state: 'idle', changed: true, justCompleted: false, durationMs: durationMs };
                }
            }
        }
        return { state: aiTracker.status, changed: false, justCompleted: false, durationMs: 0 };
    }

    // ---- Typing Reaction State Logic ----
    function recordKeystroke() {
        const now = Date.now();
        typingState.keys.push(now);
        typingState.keys = typingState.keys.filter(k => now - k < 1000);
        const fast = typingState.keys.length > 6;
        let shouldSpawnParticle = false;
        if (now - typingState.lastParticle > 120) {
            typingState.lastParticle = now;
            shouldSpawnParticle = true;
        }
        const active = getActiveTheme();
        const fx = active.typingFx || getThemeById('code-cat').typingFx;
        return { fast, shouldSpawnParticle, fx };
    }

    function scheduleTypingTimers(onPause, onClear) {
        clearTimeout(typingState.pauseTimer);
        clearTimeout(typingState.clearTimer);
        typingState.pauseTimer = setTimeout(onPause, 1500);
        typingState.clearTimer = setTimeout(onClear, 6000);
    }

    function resetTypingTimers() {
        clearTimeout(typingState.pauseTimer);
        clearTimeout(typingState.clearTimer);
        typingState.keys = [];
    }

    // Load persisted state immediately on ViewModel creation
    initPersistence();

    return {
        subscribe,
        getState,
        getThemes,
        getThemeById,
        getActiveTheme,
        syncLightMode,
        getLastLightMode,
        initPersistence,
        setEnabled,
        setBgDim,
        setActiveTheme,
        setAutoSeason,
        setBgMode,
        setCustomWallpaper,
        setLang,
        setSfxEnabled,
        setBgmEnabled,
        setAiChimeEnabled,
        setSoundVolume,
        setSidebarOpacity,
        setParticleDensity,
        setCustomDecorOverlay,
        setParallaxEnabled,
        setAmbientGlow,
        setTimeOfDayEnabled,
        setZenMode,
        toggleZenMode,
        setAmbientChannel,
        setEyeRestEnabled,
        getPomodoroState,
        startPomodoro,
        pausePomodoro,
        resetPomodoro,
        getAiState,
        syncAiStatus,
        recordKeystroke,
        scheduleTypingTimers,
        resetTypingTimers
    };
})();
