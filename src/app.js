// ========================================================
// APP BOOTSTRAP: Wire MVVM Bindings & Lifecycle Observers
// ========================================================

function syncSound() {
    const s = ThemeViewModel.getState();
    SoundService.configure({
        enabled: !!s.enabled,
        sfxEnabled: s.sfxEnabled !== false,
        bgmEnabled: !!s.bgmEnabled,
        aiChimeEnabled: s.aiChimeEnabled !== false,
        volume: typeof s.soundVolume === 'number' ? s.soundVolume : 55,
        themeId: s.activeTheme,
        ambientMix: s.ambientMix || { rain: false, fire: false, ocean: false, noise: false }
    });
}

function applyTheme() {
    syncSound();
    const active = BackgroundView.render(ThemeViewModel);
    if (!active) {
        ChatView.cleanupAll();
        return;
    }
    ChatView.updateElements(ThemeViewModel);
    ChatView.makeContainersTransparent(ThemeViewModel);
}

// Reactive MVVM subscription: whenever ViewModel state changes, update Views
ThemeViewModel.subscribe((reason) => {
    if (reason === 'sound-changed') {
        syncSound();
        return;
    }
    if (reason === 'pomodoro-tick') {
        ChatView.syncPomodoroPill(ThemeViewModel);
        return;
    }
    if (reason === 'pomodoro-done') {
        ChatView.onPomodoroDone(ThemeViewModel);
        return;
    }
    if (reason === 'ai-state-changed') {
        if (ThemeViewModel.getState().enabled) {
            const wrap = document.querySelector('.ag-custom-input-wrapper');
            if (wrap) ChatView.syncInputSticker(wrap, ThemeViewModel);
        }
        return;
    }
    applyTheme();
    if (reason === 'disk-loaded') {
        SettingsView.refreshIfOpen(ThemeViewModel);
    }
});

ChatView.wireTypingEvents(ThemeViewModel);

function tick() {
    if (document.hidden) return;
    BackgroundView.injectStyles();
    if (ThemeViewModel.getState().enabled) {
        const aiRes = ThemeViewModel.syncAiStatus(EnvironmentService.detectAiWorking());
        if (aiRes.justCompleted) {
            ChatView.celebrateAiDone(ThemeViewModel);
            if (aiRes.durationMs >= 2000) {
                SoundService.playDoneChime(ThemeViewModel.getState().activeTheme);
            }
        }
        if (EnvironmentService.detectLightMode() !== ThemeViewModel.getLastLightMode()) {
            applyTheme();
        } else {
            ChatView.updateElements(ThemeViewModel);
            ChatView.makeContainersTransparent(ThemeViewModel);
        }
    }
    SettingsView.hookModal(ThemeViewModel);
}

let _tickTimer = null;
let _lastTickAt = 0;

function scheduleTick() {
    if (document.hidden) return;
    const now = Date.now();
    const elapsed = now - _lastTickAt;
    if (elapsed >= 450) {
        _lastTickAt = now;
        if (_tickTimer) { clearTimeout(_tickTimer); _tickTimer = null; }
        requestAnimationFrame(tick);
    } else if (!_tickTimer) {
        _tickTimer = setTimeout(() => {
            _tickTimer = null;
            _lastTickAt = Date.now();
            requestAnimationFrame(tick);
        }, 450 - elapsed);
    }
}

function start() {
    ThemeViewModel.initPersistence();
    BackgroundView.injectStyles();
    applyTheme();

    const observer = new MutationObserver((mutations) => {
        for (let i = 0; i < mutations.length; i++) {
            const t = mutations[i].target;
            if (t && (t.id === 'ag-custom-decor' || (t.closest && t.closest('#ag-custom-decor, .ag-bubble-frame')))) continue;
            scheduleTick();
            return;
        }
    });
    observer.observe(document.body || document.documentElement, {
        childList: true,
        subtree: true
    });

    window.addEventListener('resize', () => {
        if (ThemeViewModel.getState().enabled) ChatView.makeContainersTransparent(ThemeViewModel, true);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
        document.body.classList.toggle('ag-bg-paused', !!document.hidden);
    });

    setInterval(scheduleTick, 3500);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
} else {
    start();
}
