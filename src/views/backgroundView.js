// ========================================================
// VIEW: Global Background, Dimming Overlay & Living Decor
// ========================================================

const BackgroundView = (function () {
    function rnd(a, b) {
        return a + Math.random() * (b - a);
    }

    function injectStyles() {
        let style = document.getElementById('ag-custom-theme-style');
        if (!style) {
            style = document.createElement('style');
            style.id = 'ag-custom-theme-style';
            style.textContent = THEME_CSS;
            (document.head || document.documentElement).appendChild(style);
        }
    }

    let parallaxWired = false;
    let parallaxRaf = null;
    let targetPx = 0;
    let targetPy = 0;
    let lastMouseX = -9999;
    let lastMouseY = -9999;

    function wireParallax() {
        if (parallaxWired) return;
        parallaxWired = true;
        document.addEventListener('mousemove', (e) => {
            if (document.hidden || !document.body.classList.contains('ag-parallax-on') || document.body.classList.contains('ag-zen-mode')) return;
            if (Math.abs(e.clientX - lastMouseX) < 3 && Math.abs(e.clientY - lastMouseY) < 3) return;
            lastMouseX = e.clientX;
            lastMouseY = e.clientY;
            const nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
            const ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
            targetPx = -(nx * 30);
            targetPy = -(ny * 20);
            if (!parallaxRaf) {
                parallaxRaf = requestAnimationFrame(() => {
                    parallaxRaf = null;
                    const bgEl = document.getElementById('ag-custom-bg');
                    if (bgEl) {
                        bgEl.style.transform = 'translate3d(' + (targetPx * 0.35).toFixed(1) + 'px,' + (targetPy * 0.35).toFixed(1) + 'px,0) scale(1.04)';
                    }
                    const glowEl = document.getElementById('ag-ambient-glow');
                    if (glowEl && glowEl.style.display !== 'none') {
                        glowEl.style.transform = 'translate3d(' + (targetPx * 0.6).toFixed(1) + 'px,' + (targetPy * 0.6).toFixed(1) + 'px,0) scale(1.05)';
                    }
                    const decor = document.getElementById('ag-custom-decor');
                    if (decor) {
                        const layers = decor.getElementsByClassName('ag-art-layer');
                        for (let i = 0; i < layers.length; i++) {
                            const d = layers[i].dataset.depth;
                            const mult = d === 'near' ? 1.55 : (d === 'far' ? 0.5 : 1.05);
                            layers[i].style.transform = 'translate3d(' + (targetPx * mult).toFixed(1) + 'px,' + (targetPy * mult).toFixed(1) + 'px,0)';
                        }
                    }
                });
            }
        }, { passive: true });
    }

    function applyOpacityToRgba(rgbaStr, opacity) {
        const m = String(rgbaStr || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
        if (!m) return 'rgba(18, 14, 16, ' + opacity.toFixed(2) + ')';
        return 'rgba(' + m[1] + ', ' + m[2] + ', ' + m[3] + ', ' + opacity.toFixed(2) + ')';
    }

    function getTimeOfDayPeriod() {
        const h = new Date().getHours();
        if (h >= 5 && h < 12) return 'morning';
        if (h >= 12 && h < 17) return 'afternoon';
        if (h >= 17 && h < 21) return 'evening';
        if (h >= 21 && h < 23) return 'night';
        return 'late-night'; // 23:00 - 04:59
    }

    function buildDecor(themeId, density, includeArt) {
        const cfg = DECOR[themeId];
        const frag = document.createDocumentFragment();
        if (!cfg) return frag;

        if (includeArt) {
            (cfg.art || []).forEach((a, idx) => {
                const layer = document.createElement('div');
                layer.className = 'ag-art-layer';
                layer.dataset.depth = a.depth || (idx === 0 ? 'mid' : (idx === 1 ? 'far' : 'near'));
                const el = document.createElement('div');
                el.className = 'ag-art';
                el.style.cssText = a.css;
                el.style.backgroundImage = svgUri(a.svg);
                layer.appendChild(el);
                frag.appendChild(layer);
            });
        }

        const multMap = { off: 0, low: 0.35, medium: 0.62, high: 1.05 };
        const mult = multMap[density] != null ? multMap[density] : 0.62;
        if (mult <= 0) return frag;

        const maxPerGroup = density === 'high' ? 30 : (density === 'low' ? 10 : 18);
        (cfg.particles || []).forEach(p => {
            const count = Math.min(maxPerGroup, Math.max(1, Math.round(p.count * mult)));
            for (let i = 0; i < count; i++) {
                const el = document.createElement('span');
                el.className = 'ag-p ' + p.type;
                const size = rnd(p.size[0], p.size[1]);
                const dur = rnd(p.dur[0], p.dur[1]);
                const delay = -rnd(0, dur);
                const s = el.style;
                s.setProperty('--o', String(p.o == null ? 0.8 : p.o));
                s.setProperty('--sx', rnd(-60, 60).toFixed(0) + 'px');
                s.setProperty('--sy', rnd(-12, 8).toFixed(0) + 'vh');
                s.left = rnd(0, 100).toFixed(2) + 'vw';

                if (p.type === 'dot' || p.type === 'flame' || p.type === 'bokeh' || p.type === 'bubble') {
                    s.width = size + 'px';
                    s.height = size + 'px';
                    if (p.type !== 'bubble') {
                        s.background = p.type === 'flame'
                            ? 'radial-gradient(circle at 60% 40%, #fff3c0, ' + p.color + ' 55%, transparent 75%)'
                            : p.color;
                    }
                    if (p.glow && size > 4.2 && p.type !== 'bokeh') {
                        s.boxShadow = '0 0 ' + Math.min(8, Math.round(size * 1.4)) + 'px ' + p.glow;
                    }
                } else if (p.type === 'char') {
                    el.textContent = p.chars[Math.floor(Math.random() * p.chars.length)];
                    s.fontSize = size + 'px';
                    if (p.color) s.color = p.color;
                    if (p.font) s.fontFamily = p.font;
                } else if (p.type === 'shoot') {
                    s.width = size + 'px';
                }
                if (p.filter) s.filter = p.filter;

                if (p.anim === 'rise') {
                    s.bottom = '-30px';
                    s.animation = 'agRise ' + dur + 's linear ' + delay + 's infinite';
                } else if (p.anim === 'fall') {
                    s.top = '-30px';
                    s.animation = 'agFall ' + dur + 's linear ' + delay + 's infinite';
                } else if (p.anim === 'twinkle') {
                    s.top = rnd(0, 100).toFixed(2) + 'vh';
                    s.animation = 'agTwinkle ' + dur + 's ease-in-out ' + delay + 's infinite';
                } else if (p.anim === 'drift') {
                    s.left = '0';
                    s.top = rnd(5, 45).toFixed(2) + 'vh';
                    s.animation = 'agDrift ' + dur + 's linear ' + delay + 's infinite';
                } else if (p.anim === 'bob') {
                    s.top = rnd(15, 85).toFixed(2) + 'vh';
                    s.animation = 'agFloatBob ' + dur + 's ease-in-out ' + delay + 's infinite';
                } else if (p.anim === 'shoot') {
                    s.left = rnd(45, 100).toFixed(2) + 'vw';
                    s.top = rnd(0, 35).toFixed(2) + 'vh';
                    s.animation = 'agShoot ' + dur + 's linear ' + delay + 's infinite';
                } else if (p.anim === 'bokeh') {
                    s.top = rnd(0, 90).toFixed(2) + 'vh';
                    s.animation = 'agBokeh ' + dur + 's ease-in-out ' + delay + 's infinite';
                }
                frag.appendChild(el);
            }
        });
        return frag;
    }

    function updateDecor(theme, mode, config, bgEl) {
        let decor = document.getElementById('ag-custom-decor');
        const showInCustom = mode === 'custom' && config.customDecorOverlay !== false;
        if ((mode !== 'theme' && !showInCustom) || config.zenMode) {
            if (decor) decor.remove();
            return;
        }
        const density = config.particleDensity || 'medium';
        const includeArt = mode === 'theme';
        if (density === 'off' && !includeArt) {
            if (decor) decor.remove();
            return;
        }
        if (!decor) {
            decor = document.createElement('div');
            decor.id = 'ag-custom-decor';
            bgEl.after(decor);
        }
        const key = theme.id + '|' + density + '|' + (includeArt ? 'art' : 'noart');
        if (decor.dataset.theme !== key) {
            decor.innerHTML = '';
            decor.appendChild(buildDecor(theme.id, density, includeArt));
            decor.dataset.theme = key;
        }
    }

    function updateAtmosphereLayers(config, isLight, bgEl) {
        // 1. Ambient Breathing Glow
        let glowEl = document.getElementById('ag-ambient-glow');
        if (config.ambientGlow !== false && !config.zenMode) {
            if (!glowEl) {
                glowEl = document.createElement('div');
                glowEl.id = 'ag-ambient-glow';
                bgEl.after(glowEl);
            }
            glowEl.style.display = 'block';
        } else if (glowEl) {
            glowEl.style.display = 'none';
        }

        // 2. Time-of-Day Atmosphere Tint
        let tintEl = document.getElementById('ag-time-tint');
        if (config.timeOfDayEnabled !== false && !config.zenMode) {
            const period = getTimeOfDayPeriod();
            if (!tintEl) {
                tintEl = document.createElement('div');
                tintEl.id = 'ag-time-tint';
                bgEl.after(tintEl);
            }
            tintEl.style.display = 'block';
            if (tintEl.dataset.period !== period || tintEl.dataset.light !== String(isLight)) {
                tintEl.dataset.period = period;
                tintEl.dataset.light = String(isLight);
                tintEl.className = 'ag-tod-' + period + (isLight ? ' is-light' : '');
            }
        } else if (tintEl) {
            tintEl.style.display = 'none';
        }
    }

    function render(vm) {
        const config = vm.getState();
        let bgEl = document.getElementById('ag-custom-bg');
        let ovEl = document.getElementById('ag-custom-overlay');

        if (!config.enabled) {
            document.body.classList.remove('ag-theme-active', 'ag-light-mode', 'ag-zen-mode', 'ag-parallax-on');
            document.body.removeAttribute('data-ag-theme');
            if (bgEl) bgEl.style.display = 'none';
            if (ovEl) ovEl.style.display = 'none';
            ['ag-custom-decor', 'ag-ambient-glow', 'ag-time-tint'].forEach(id => {
                const n = document.getElementById(id);
                if (n) n.remove();
            });
            return false;
        }

        wireParallax();
        const theme = vm.getActiveTheme();
        const isLight = vm.syncLightMode().isLight;

        document.body.classList.add('ag-theme-active');
        document.body.classList.toggle('ag-light-mode', isLight);
        document.body.classList.toggle('ag-zen-mode', !!config.zenMode);
        document.body.classList.toggle('ag-parallax-on', config.parallaxEnabled !== false && !config.zenMode);
        document.body.setAttribute('data-ag-theme', theme.id);

        const root = document.documentElement;
        root.style.setProperty('--ag-bg-dim', (config.bgDim / 100).toFixed(2));
        root.style.setProperty('--ag-theme-accent', theme.accent);
        root.style.setProperty('--ag-theme-bubble-bg', theme.bubbleBg);
        root.style.setProperty('--ag-theme-bubble-border', theme.bubbleBorder);
        root.style.setProperty('--ag-theme-bubble-text', theme.bubbleText);
        root.style.setProperty('--ag-theme-input-border', theme.inputBorder);

        if (!bgEl) {
            bgEl = document.createElement('div');
            bgEl.id = 'ag-custom-bg';
            document.body.prepend(bgEl);
        }
        bgEl.style.display = 'block';
        const panelMap = isLight ? THEME_PANEL_LIGHT : THEME_PANEL;
        const basePanel = panelMap[theme.id] || (isLight ? 'rgba(248, 250, 252, 0.85)' : 'rgba(18, 14, 16, 0.78)');
        const rawOpacity = typeof config.sidebarOpacity === 'number' ? config.sidebarOpacity : 42;
        const effectiveOpacity = isLight
            ? Math.min(0.92, Math.max(0.45, (rawOpacity / 100) + 0.25))
            : Math.min(0.92, Math.max(0.08, rawOpacity / 100));
        root.style.setProperty('--ag-theme-panel', applyOpacityToRgba(basePanel, effectiveOpacity));

        const mode = (config.bgMode === 'custom' && config.customWallpaper) ? 'custom' : 'theme';
        let bgKey;
        if (mode === 'custom') {
            const img = config.customWallpaper;
            bgKey = 'custom:' + img.length;
            if (bgEl.dataset.bgKey !== bgKey) {
                bgEl.style.background = 'url("' + img + '") center / cover no-repeat';
            }
        } else {
            bgKey = 'theme:' + theme.id + (isLight ? ':light' : ':dark');
            if (bgEl.dataset.bgKey !== bgKey) {
                const bgMap = isLight ? THEME_BG_LIGHT : THEME_BG;
                bgEl.style.background = bgMap[theme.id] || bgMap['jade-dragon'];
            }
        }
        bgEl.dataset.bgKey = bgKey;
        if (config.zenMode || config.parallaxEnabled === false) {
            bgEl.style.transform = 'none';
        }
        updateAtmosphereLayers(config, isLight, bgEl);
        updateDecor(theme, mode, config, bgEl);

        if (!ovEl) {
            ovEl = document.createElement('div');
            ovEl.id = 'ag-custom-overlay';
            document.body.prepend(ovEl);
        }
        ovEl.style.display = 'block';
        if (isLight && mode === 'theme') {
            const lightVeil = (((100 - config.bgDim) / 100) * 0.45).toFixed(2);
            root.style.setProperty('--ag-overlay-color', 'rgba(255, 255, 255, ' + lightVeil + ')');
        } else {
            const dimFactor = mode === 'theme' ? 0.5 : 1;
            root.style.setProperty('--ag-overlay-color', 'rgba(0, 0, 0, ' + ((config.bgDim / 100) * dimFactor).toFixed(2) + ')');
        }
        return true;
    }

    return {
        injectStyles,
        render
    };
})();
