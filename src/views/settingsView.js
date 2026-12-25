// ========================================================
// VIEW: Settings Modal Nav Hook & Theme Picker Overlay
// ========================================================

const SettingsView = (function () {
    const SETTINGS_I18N = {
        vi: {
            releaseBadge: 'v1.0 · Bản phát hành đầu tiên',
            releaseTitle: 'KuroLab — Chibi Coding Companions',
            releaseDesc: '24 chủ đề Chibi (144 SVG động) · 24 bộ nhạc nền & tiếng gõ phím 0 KB MP3 · Đồng bộ 9 mùa lễ hội & tự giữ Theme khi cập nhật.',
            toggleTitle: 'Giao diện tùy chỉnh (Custom Theme)',
            toggleDesc: 'Gạt tắt (OFF) để quay về giao diện mặc định gốc (Default) ngay lập tức.',
            seasonTitle: '🗓️ Đồng bộ theo Mùa & Lễ hội',
            seasonDesc: 'Tự động chuyển đổi linh vật theo lịch 4 mùa và các kỳ lễ lớn trong năm. Bạn vẫn có thể chọn thủ công bất kỳ mẫu nào bên dưới.',
            seasonTodayLabel: 'Chủ đề hôm nay:',
            seasonActiveTag: 'ĐANG ÁP DỤNG',
            seasonReadyTag: 'GỢI Ý THEO LỊCH',
            soundTitle: '🎧 Âm thanh Tương tác & Nhạc nền (24 Bộ độc bản)',
            soundDesc: 'Tổng hợp trực tiếp bằng Web Audio (0 KB MP3) — mỗi linh vật sở hữu tiếng gõ phím và giai điệu nền riêng biệt.',
            soundProfileLabel: 'Âm sắc hiện tại:',
            soundTestBtn: '▶️ Nghe thử',
            sfxLabel: '🎹 Tiếng gõ phím riêng theo linh vật',
            bgmLabel: '🎶 Nhạc nền thư giãn theo chủ đề',
            chimeLabel: '🔔 Chuông báo khi AI hoàn thành tác vụ',
            volLabel: '🔊 Âm lượng',
            ambientTitle: '🌧️ Âm thanh thiên nhiên trộn thêm (0 KB MP3)',
            ambientRain: '🌧️ Mưa rơi',
            ambientFire: '🔥 Lửa trại',
            ambientOcean: '🌊 Sóng biển',
            ambientNoise: '☁️ Tiếng ồn êm',
            atmoTitle: '✨ Sidebar Kính mờ, Nền sống động & Trải nghiệm',
            atmoDesc: 'Tùy chỉnh độ trong suốt Sidebar, chiều sâu Parallax 3D, ánh sáng cực quang, khung giờ thực và chế độ tập trung.',
            sidebarOpacityLabel: '🪟 Độ mờ kính Sidebar (thấp = trong suốt liền nền)',
            densityLabel: '❄️ Mật độ hạt hiệu ứng',
            densityOff: 'Tắt',
            densityLow: 'Nhẹ',
            densityMed: 'Vừa',
            densityHigh: 'Nhiều',
            parallaxLabel: '🧭 Hiệu ứng Parallax 3D nhẹ khi rê chuột',
            glowLabel: '🌌 Ánh sáng thở (Ambient Glow) sau khung chat',
            todLabel: '🌗 Khung giờ thực & Nhắc đi ngủ đêm khuya (23h–2h)',
            customDecorLabel: '✨ Giữ hạt hiệu ứng đè lên Ảnh nền riêng',
            eyeRestLabel: '💧 Nhắc nghỉ mắt 20-20-20 & uống nước mỗi 20 phút',
            zenLabel: '🧘 Chế độ Zen / Focus (Phím tắt: Ctrl+Shift+Z)',
            mascotHint: '💡 Mẹo: Click trái vào Mascot để xoa đầu • Click phải để mở Quick Dock (Pomodoro, Mixer, đổi Mascot nhanh)!',
            dimTitle: 'Độ tối',
            dimDesc: 'Điều chỉnh độ rõ của nền để dễ đọc nội dung.',
            themesTitle: (n) => `Bong bóng chat & Chủ đề (${n} Mẫu)`,
            themesDesc: 'Mỗi mẫu có linh vật, màu nền và chuyển động riêng biệt (bay lượn, bơi lội, trôi nổi...).',
            bgTitle: 'Hình nền khung chat (Hỗ trợ ảnh tĩnh & ảnh động .GIF / .WebP)',
            bgDesc: '"Theo màu chủ đề" sẽ tự đổi nền cùng tông và hiệu ứng cảnh vật theo mẫu bạn chọn.',
            bgThemeBtn: '🎨 Theo màu chủ đề',
            bgCustomBtn: '📁 Ảnh / GIF của tôi...'
        },
        en: {
            releaseBadge: 'v1.0 · First Release',
            releaseTitle: 'KuroLab — Chibi Coding Companions',
            releaseDesc: '24 Chibi themes (144 animated SVGs) · 24 bespoke BGM & keystroke profiles (0 KB MP3) · 9-season Auto-Sync & Update Auto-Guard.',
            toggleTitle: 'Enable Custom Theme',
            toggleDesc: 'Switch OFF to instantly restore the native default Antigravity interface.',
            seasonTitle: '🗓️ Seasonal & Holiday Sync',
            seasonDesc: 'Automatically adapts your mascot to the four seasons and major holidays throughout the year. Click any preset below to switch manually.',
            seasonTodayLabel: 'Today’s Theme:',
            seasonActiveTag: 'ACTIVE',
            seasonReadyTag: 'SCHEDULED',
            soundTitle: '🎧 Interactive Sound FX & Ambient BGM (24 Bespoke Profiles)',
            soundDesc: 'Real-time Web Audio synthesizer (0 KB MP3) — every mascot has its own signature keystroke sound and ambient melody.',
            soundProfileLabel: 'Active Sound:',
            soundTestBtn: '▶️ Test Sound',
            sfxLabel: '🎹 Mascot Keystroke Sound FX',
            bgmLabel: '🎶 Theme Ambient Background Music',
            chimeLabel: '🔔 AI Task Completion Chime',
            volLabel: '🔊 Volume',
            ambientTitle: '🌧️ Ambient Sound Mixer (0 KB MP3)',
            ambientRain: '🌧️ Rain',
            ambientFire: '🔥 Fireplace',
            ambientOcean: '🌊 Ocean',
            ambientNoise: '☁️ Soft Noise',
            atmoTitle: '✨ Sidebar Glass, Living Background & Experience',
            atmoDesc: 'Customize translucent sidebar glass, 3D mouse parallax, ambient aurora glow, time-of-day reactions, and focus tools.',
            sidebarOpacityLabel: '🪟 Sidebar Glass Opacity (lower = seamless blend)',
            densityLabel: '❄️ Particle Density',
            densityOff: 'Off',
            densityLow: 'Low',
            densityMed: 'Medium',
            densityHigh: 'High',
            parallaxLabel: '🧭 Subtle 3D Mouse Parallax',
            glowLabel: '🌌 Breathing Ambient Aurora Glow',
            todLabel: '🌗 Time-of-Day Atmosphere & Late-Night Sleep Nudge',
            customDecorLabel: '✨ Keep Theme Particles over Custom Wallpaper',
            eyeRestLabel: '💧 20-20-20 Eye-Rest & Hydrate Reminder (every 20m)',
            zenLabel: '🧘 Zen / Focus Mode (Shortcut: Ctrl+Shift+Z)',
            mascotHint: '💡 Tip: Left-click Mascot to pet • Right-click for Quick Dock (Pomodoro, Mixer, instant Mascot switcher)!',
            dimTitle: 'Background Dimming',
            dimDesc: 'Adjust background contrast for comfortable text readability.',
            themesTitle: (n) => `Chat Bubbles & Mascot Themes (${n} Presets)`,
            themesDesc: 'Each preset features a unique Chibi mascot, color palette, typing pose, and hover stage.',
            bgTitle: 'Chat Wallpaper (Supports Static & Animated .GIF / .WebP)',
            bgDesc: '"Match Theme" automatically adapts background scenery and ambient particles to your chosen mascot.',
            bgThemeBtn: '🎨 Match Theme',
            bgCustomBtn: '📁 Custom Image / GIF...'
        }
    };

    function isLeafText(el, txt) {
        return el && el.children.length === 0 && (el.textContent || '').trim() === txt;
    }

    function isInsideFloatingLayer(el) {
        if (el.closest('[role="dialog"], [aria-modal="true"]')) return true;
        let curr = el.parentElement;
        while (curr && curr !== document.body) {
            const pos = window.getComputedStyle(curr).position;
            if (pos === 'fixed') return true;
            curr = curr.parentElement;
        }
        return false;
    }

    function findSettingsNav() {
        const leaves = document.querySelectorAll('span, div, button, a, p, li');
        for (let i = 0; i < leaves.length; i++) {
            const n = leaves[i];
            if (!isLeafText(n, 'Appearance')) continue;
            if (n.closest('pre, code, .ag-custom-user-bubble, #ag-custom-theme-panel, [class*="markdown"], [class*="prose"], textarea, [contenteditable="true"]')) continue;
            const nr = n.getBoundingClientRect();
            if (nr.width === 0 || nr.height === 0) continue;

            let tab = n;
            let list = n.parentElement;
            for (let depth = 0; depth < 5 && list; depth++) {
                const kids = list.querySelectorAll('*');
                let hasGeneral = false, hasShortcuts = false, hasNotif = false;
                for (let k = 0; k < kids.length; k++) {
                    if (isLeafText(kids[k], 'General')) hasGeneral = true;
                    else if (isLeafText(kids[k], 'Shortcuts') || isLeafText(kids[k], 'Keyboard Shortcuts')) hasShortcuts = true;
                    else if (isLeafText(kids[k], 'Notifications')) hasNotif = true;
                }
                if (hasGeneral && (hasShortcuts || hasNotif)) {
                    const shortNav = (list.textContent || '').length < 600;
                    if (isInsideFloatingLayer(list) || shortNav) return { tab: tab, list: list };
                    break;
                }
                tab = list;
                list = list.parentElement;
            }
        }
        return null;
    }

    function renderOverlay(modal, vm) {
        let panel = document.getElementById('ag-custom-theme-panel');
        if (panel && panel.parentElement !== modal) {
            panel.remove();
            panel = null;
        }
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'ag-custom-theme-panel';
            modal.appendChild(panel);
        }
        panel.style.display = 'block';

        const config = vm.getState();
        const lang = config.lang === 'en' ? 'en' : 'vi';
        const txt = SETTINGS_I18N[lang];
        const themes = vm.getThemes();
        const seasonInfo = resolveSeasonalTheme();
        const seasonTheme = vm.getThemeById(seasonInfo.themeId);
        const seasonThemeLoc = localizeTheme(seasonTheme, lang);
        const seasonLabel = lang === 'en' ? seasonInfo.labelEn : seasonInfo.labelVi;
        const activeTheme = vm.getActiveTheme();
        const activeSoundMeta = SoundService.getMeta(activeTheme.id, lang);
        const sfxOn = config.sfxEnabled !== false;
        const bgmOn = !!config.bgmEnabled;
        const chimeOn = config.aiChimeEnabled !== false;
        const vol = typeof config.soundVolume === 'number' ? config.soundVolume : 55;
        const mix = config.ambientMix || {};
        const sidebarOp = typeof config.sidebarOpacity === 'number' ? config.sidebarOpacity : 42;
        const density = config.particleDensity || 'medium';
        const opacityStyle = config.enabled ? '1' : '0.4';
        const pointerStyle = config.enabled ? 'auto' : 'none';

        panel.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;">
                <div style="font-size: 18px; font-weight: 600; color: #fff;">Custom Theme</div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <select id="ag-lang-select" title="Language / Ngôn ngữ" style="background: #1c1c22; border: 1px solid rgba(255,255,255,0.18); color: #eee; padding: 4px 10px; border-radius: 8px; cursor: pointer; font-size: 12px; font-weight: 600; outline: none;">
                        <option value="en" ${lang === 'en' ? 'selected' : ''}>🇺🇸 English</option>
                        <option value="vi" ${lang === 'vi' ? 'selected' : ''}>🇻🇳 Tiếng Việt</option>
                    </select>
                    <button id="ag-close-settings-btn" title="Close" style="background: rgba(255,255,255,0.08); border: none; color: #bbb; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center;">✕</button>
                </div>
            </div>

            <div class="ag-release-card">
                <div class="ag-release-head">
                    <span class="ag-release-title">${txt.releaseTitle}</span>
                    <span class="ag-release-badge">${txt.releaseBadge}</span>
                </div>
                <div class="ag-release-desc">${txt.releaseDesc}</div>
            </div>

            <div class="ag-toggle-card">
                <div>
                    <div class="ag-section-title" style="margin: 0; font-size: 14px;">${txt.toggleTitle}</div>
                    <div class="ag-section-desc" style="margin: 4px 0 0; font-size: 12px;">${txt.toggleDesc}</div>
                </div>
                <label class="ag-switch">
                    <input type="checkbox" id="ag-enable-toggle" ${config.enabled ? 'checked' : ''}>
                    <span class="ag-toggle-slider"></span>
                </label>
            </div>

            <div id="ag-theme-controls-body" style="opacity: ${opacityStyle}; pointer-events: ${pointerStyle}; transition: opacity 0.25s ease;">
                <div class="ag-toggle-card" style="margin-bottom: 24px; background: rgba(255,255,255,0.04) !important; align-items: flex-start !important;">
                    <div style="padding-right: 16px; flex: 1; min-width: 0;">
                        <div class="ag-section-title" style="margin: 0; font-size: 14px;">${txt.seasonTitle}</div>
                        <div class="ag-section-desc" style="margin: 5px 0 0; font-size: 12px; line-height: 1.5; color: #a1a1aa !important;">${txt.seasonDesc}</div>
                        <div class="ag-season-callout" title="${txt.seasonTodayLabel} ${seasonLabel} • ${seasonThemeLoc.name}" style="border-color: ${seasonTheme.bubbleBorder} !important; background: ${seasonTheme.bubbleBg} !important; box-shadow: 0 2px 10px rgba(0,0,0,0.28);">
                            <div class="ag-callout-main">
                                <img class="ag-season-callout-icon" src="${seasonTheme.sticker}" alt="" />
                                <span class="ag-callout-text" style="color: ${seasonTheme.bubbleText};">
                                    <span style="opacity: 0.8; font-size: 11.5px;">${txt.seasonTodayLabel}</span>
                                    <strong style="font-weight: 600;"> ${seasonLabel}</strong>
                                    <span style="opacity: 0.6;"> • </span>
                                    <strong style="color: ${seasonTheme.accent}; font-weight: 700;">${seasonThemeLoc.name}</strong>
                                </span>
                            </div>
                            <span class="ag-season-status-pill" style="background: ${config.autoSeason ? 'rgba(16, 185, 129, 0.22)' : 'rgba(255, 255, 255, 0.10)'}; color: ${config.autoSeason ? '#6ee7b7' : '#d4d4d8'}; border: 1px solid ${config.autoSeason ? 'rgba(16, 185, 129, 0.45)' : 'rgba(255, 255, 255, 0.16)'};">
                                ${config.autoSeason ? txt.seasonActiveTag : txt.seasonReadyTag}
                            </span>
                        </div>
                    </div>
                    <label class="ag-switch" style="margin-top: 2px;">
                        <input type="checkbox" id="ag-season-toggle" ${config.autoSeason ? 'checked' : ''}>
                        <span class="ag-toggle-slider"></span>
                    </label>
                </div>

                <div class="ag-sound-card">
                    <div class="ag-section-title" style="margin: 0; font-size: 14px;">${txt.soundTitle}</div>
                    <div class="ag-section-desc" style="margin: 5px 0 10px; font-size: 12px; line-height: 1.5; color: #a1a1aa !important;">${txt.soundDesc}</div>
                    <div class="ag-season-callout" title="${txt.soundProfileLabel} ${activeSoundMeta}" style="margin: 0 0 12px; border-color: ${activeTheme.bubbleBorder} !important; background: ${activeTheme.bubbleBg} !important;">
                        <div class="ag-callout-main">
                            <img class="ag-season-callout-icon" src="${activeTheme.sticker}" alt="" />
                            <span class="ag-callout-text" style="color: ${activeTheme.bubbleText};">
                                <span style="opacity: 0.8; font-size: 11.5px;">${txt.soundProfileLabel}</span>
                                <strong style="color: ${activeTheme.accent}; font-weight: 700;"> ${activeSoundMeta}</strong>
                            </span>
                        </div>
                        <button type="button" class="ag-sound-test-btn" id="ag-sound-test-btn">${txt.soundTestBtn}</button>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 13px; color: #e4e4e7; font-weight: 500;">${txt.sfxLabel}</span>
                        <label class="ag-switch">
                            <input type="checkbox" id="ag-sfx-toggle" ${sfxOn ? 'checked' : ''}>
                            <span class="ag-toggle-slider"></span>
                        </label>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 13px; color: #e4e4e7; font-weight: 500;">${txt.bgmLabel}</span>
                        <label class="ag-switch">
                            <input type="checkbox" id="ag-bgm-toggle" ${bgmOn ? 'checked' : ''}>
                            <span class="ag-toggle-slider"></span>
                        </label>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 13px; color: #e4e4e7; font-weight: 500;">${txt.chimeLabel}</span>
                        <label class="ag-switch">
                            <input type="checkbox" id="ag-chime-toggle" ${chimeOn ? 'checked' : ''}>
                            <span class="ag-toggle-slider"></span>
                        </label>
                    </div>
                    <div class="ag-sound-row" style="padding-bottom: 8px !important;">
                        <span style="font-size: 13px; color: #e4e4e7; font-weight: 500; min-width: 95px;">${txt.volLabel}</span>
                        <input type="range" class="ag-slider" id="ag-vol-slider" min="0" max="100" value="${vol}" />
                        <span class="ag-slider-val" id="ag-vol-val">${vol}%</span>
                    </div>
                    <div style="margin-top: 8px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.08);">
                        <div style="font-size: 12px; color: #a1a1aa; margin-bottom: 8px; font-weight: 600;">${txt.ambientTitle}</div>
                        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                            <button type="button" class="ag-bg-mode-btn ${mix.rain ? 'selected' : ''}" data-amb-ch="rain" style="flex:1; min-width:95px; padding:6px 10px; font-size:12px;">${txt.ambientRain}</button>
                            <button type="button" class="ag-bg-mode-btn ${mix.fire ? 'selected' : ''}" data-amb-ch="fire" style="flex:1; min-width:95px; padding:6px 10px; font-size:12px;">${txt.ambientFire}</button>
                            <button type="button" class="ag-bg-mode-btn ${mix.ocean ? 'selected' : ''}" data-amb-ch="ocean" style="flex:1; min-width:95px; padding:6px 10px; font-size:12px;">${txt.ambientOcean}</button>
                            <button type="button" class="ag-bg-mode-btn ${mix.noise ? 'selected' : ''}" data-amb-ch="noise" style="flex:1; min-width:95px; padding:6px 10px; font-size:12px;">${txt.ambientNoise}</button>
                        </div>
                    </div>
                </div>

                <div class="ag-sound-card" style="margin-bottom: 22px;">
                    <div class="ag-section-title" style="margin: 0; font-size: 14px;">${txt.atmoTitle}</div>
                    <div class="ag-section-desc" style="margin: 5px 0 12px; font-size: 12px; line-height: 1.5; color: #a1a1aa !important;">${txt.atmoDesc}</div>

                    <div class="ag-sound-row">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500; min-width: 195px;">${txt.sidebarOpacityLabel}</span>
                        <input type="range" class="ag-slider" id="ag-sidebar-op-slider" min="8" max="90" value="${sidebarOp}" />
                        <span class="ag-slider-val" id="ag-sidebar-op-val">${sidebarOp}%</span>
                    </div>

                    <div class="ag-sound-row" style="flex-wrap: wrap; gap: 8px;">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500;">${txt.densityLabel}</span>
                        <div style="display: flex; gap: 6px;">
                            <button type="button" class="ag-bg-mode-btn ${density === 'off' ? 'selected' : ''}" data-density="off" style="padding:4px 10px; font-size:11.5px;">${txt.densityOff}</button>
                            <button type="button" class="ag-bg-mode-btn ${density === 'low' ? 'selected' : ''}" data-density="low" style="padding:4px 10px; font-size:11.5px;">${txt.densityLow}</button>
                            <button type="button" class="ag-bg-mode-btn ${density === 'medium' ? 'selected' : ''}" data-density="medium" style="padding:4px 10px; font-size:11.5px;">${txt.densityMed}</button>
                            <button type="button" class="ag-bg-mode-btn ${density === 'high' ? 'selected' : ''}" data-density="high" style="padding:4px 10px; font-size:11.5px;">${txt.densityHigh}</button>
                        </div>
                    </div>

                    <div class="ag-sound-row">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500;">${txt.parallaxLabel}</span>
                        <label class="ag-switch"><input type="checkbox" id="ag-parallax-toggle" ${config.parallaxEnabled !== false ? 'checked' : ''}><span class="ag-toggle-slider"></span></label>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500;">${txt.glowLabel}</span>
                        <label class="ag-switch"><input type="checkbox" id="ag-glow-toggle" ${config.ambientGlow !== false ? 'checked' : ''}><span class="ag-toggle-slider"></span></label>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500;">${txt.todLabel}</span>
                        <label class="ag-switch"><input type="checkbox" id="ag-tod-toggle" ${config.timeOfDayEnabled !== false ? 'checked' : ''}><span class="ag-toggle-slider"></span></label>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500;">${txt.customDecorLabel}</span>
                        <label class="ag-switch"><input type="checkbox" id="ag-custom-decor-toggle" ${config.customDecorOverlay !== false ? 'checked' : ''}><span class="ag-toggle-slider"></span></label>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500;">${txt.eyeRestLabel}</span>
                        <label class="ag-switch"><input type="checkbox" id="ag-eyerest-toggle" ${config.eyeRestEnabled ? 'checked' : ''}><span class="ag-toggle-slider"></span></label>
                    </div>
                    <div class="ag-sound-row">
                        <span style="font-size: 12.5px; color: #e4e4e7; font-weight: 500;">${txt.zenLabel}</span>
                        <label class="ag-switch"><input type="checkbox" id="ag-zen-toggle" ${config.zenMode ? 'checked' : ''}><span class="ag-toggle-slider"></span></label>
                    </div>
                    <div style="margin-top: 8px; font-size: 11.5px; color: #94a3b8; line-height: 1.45;">${txt.mascotHint}</div>
                </div>

                <div class="ag-section-title">${txt.dimTitle}</div>
                <div class="ag-section-desc">${txt.dimDesc}</div>
                <div class="ag-slider-row">
                    <input type="range" class="ag-slider" id="ag-dim-slider" min="0" max="100" value="${config.bgDim}" />
                    <span class="ag-slider-val" id="ag-dim-val">${config.bgDim}%</span>
                </div>

                <div class="ag-section-title">${txt.themesTitle(themes.length)}</div>
                <div class="ag-section-desc">${txt.themesDesc}</div>
                <div class="ag-theme-grid" id="ag-theme-grid">
                    ${themes.map(t => {
                        const isSel = t.id === config.activeTheme;
                        const loc = localizeTheme(t, lang);
                        return `
                            <div class="ag-theme-card ${isSel ? 'selected' : ''}" data-theme-id="${t.id}">
                                <div class="ag-card-bg-swatch" style="background: ${THEME_BG[t.id]};"></div>
                                <div class="ag-card-bubble-preview" style="background: ${t.bubbleBg}; border: 1px solid ${t.bubbleBorder}; color: ${t.bubbleText};">
                                    <img class="ag-card-sticker" src="${t.sticker}" alt="" />
                                    <img class="ag-card-sticker-action" src="${t.actionSticker || t.sticker}" alt="" />
                                    <span>${loc.previewText}</span>
                                </div>
                                <div class="ag-card-title" style="position: relative;">${loc.name}</div>
                                <div class="ag-card-motion-tag">🎧 ${SoundService.getMeta(t.id, lang)}</div>
                                ${isSel ? '<span class="ag-card-check">✓</span>' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>

                <div class="ag-section-title">${txt.bgTitle}</div>
                <div class="ag-section-desc">${txt.bgDesc}</div>
                <div class="ag-bg-mode-row">
                    <button class="ag-bg-mode-btn ${config.bgMode !== 'custom' ? 'selected' : ''}" data-bg-mode="theme">${txt.bgThemeBtn}</button>
                    <button class="ag-bg-mode-btn ${config.bgMode === 'custom' ? 'selected' : ''}" data-bg-mode="custom">${txt.bgCustomBtn}</button>
                    <input type="file" id="ag-wallpaper-input" accept="image/*,.gif,.webp" style="display: none;" />
                </div>
            </div>
        `;

        const langSelect = panel.querySelector('#ag-lang-select');
        if (langSelect) {
            langSelect.addEventListener('change', (e) => {
                vm.setLang(e.target.value);
                renderOverlay(modal, vm);
            });
        }

        const closeBtn = panel.querySelector('#ag-close-settings-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                panel.style.display = 'none';
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
            });
        }

        const toggle = panel.querySelector('#ag-enable-toggle');
        toggle.addEventListener('change', (e) => {
            vm.setEnabled(e.target.checked);
            const enabledNow = vm.getState().enabled;
            const controls = panel.querySelector('#ag-theme-controls-body');
            if (controls) {
                controls.style.opacity = enabledNow ? '1' : '0.4';
                controls.style.pointerEvents = enabledNow ? 'auto' : 'none';
            }
        });

        const seasonToggle = panel.querySelector('#ag-season-toggle');
        if (seasonToggle) {
            seasonToggle.addEventListener('change', (e) => {
                vm.setAutoSeason(e.target.checked);
                renderOverlay(modal, vm);
            });
        }

        const testBtn = panel.querySelector('#ag-sound-test-btn');
        if (testBtn) {
            testBtn.addEventListener('click', () => {
                SoundService.playSample(vm.getState().activeTheme);
            });
        }

        const sfxToggle = panel.querySelector('#ag-sfx-toggle');
        if (sfxToggle) {
            sfxToggle.addEventListener('change', (e) => {
                vm.setSfxEnabled(e.target.checked);
                if (e.target.checked) SoundService.playSample(vm.getState().activeTheme);
            });
        }

        const bgmToggle = panel.querySelector('#ag-bgm-toggle');
        if (bgmToggle) {
            bgmToggle.addEventListener('change', (e) => {
                vm.setBgmEnabled(e.target.checked);
            });
        }

        const chimeToggle = panel.querySelector('#ag-chime-toggle');
        if (chimeToggle) {
            chimeToggle.addEventListener('change', (e) => {
                vm.setAiChimeEnabled(e.target.checked);
                if (e.target.checked) SoundService.playDoneChime(vm.getState().activeTheme, true);
            });
        }

        const volSlider = panel.querySelector('#ag-vol-slider');
        const volVal = panel.querySelector('#ag-vol-val');
        if (volSlider && volVal) {
            volSlider.addEventListener('input', (e) => {
                vm.setSoundVolume(e.target.value);
                volVal.innerText = vm.getState().soundVolume + '%';
            });
        }

        panel.querySelectorAll('[data-amb-ch]').forEach(btn => {
            btn.addEventListener('click', () => {
                const ch = btn.getAttribute('data-amb-ch');
                const cur = !!(vm.getState().ambientMix && vm.getState().ambientMix[ch]);
                vm.setAmbientChannel(ch, !cur);
                renderOverlay(modal, vm);
            });
        });

        const sidebarOpSlider = panel.querySelector('#ag-sidebar-op-slider');
        const sidebarOpVal = panel.querySelector('#ag-sidebar-op-val');
        if (sidebarOpSlider && sidebarOpVal) {
            sidebarOpSlider.addEventListener('input', (e) => {
                vm.setSidebarOpacity(e.target.value);
                sidebarOpVal.innerText = vm.getState().sidebarOpacity + '%';
            });
        }

        panel.querySelectorAll('[data-density]').forEach(btn => {
            btn.addEventListener('click', () => {
                vm.setParticleDensity(btn.getAttribute('data-density'));
                renderOverlay(modal, vm);
            });
        });

        const parallaxToggle = panel.querySelector('#ag-parallax-toggle');
        if (parallaxToggle) parallaxToggle.addEventListener('change', (e) => vm.setParallaxEnabled(e.target.checked));
        const glowToggle = panel.querySelector('#ag-glow-toggle');
        if (glowToggle) glowToggle.addEventListener('change', (e) => vm.setAmbientGlow(e.target.checked));
        const todToggle = panel.querySelector('#ag-tod-toggle');
        if (todToggle) todToggle.addEventListener('change', (e) => vm.setTimeOfDayEnabled(e.target.checked));
        const customDecorToggle = panel.querySelector('#ag-custom-decor-toggle');
        if (customDecorToggle) customDecorToggle.addEventListener('change', (e) => vm.setCustomDecorOverlay(e.target.checked));
        const eyeRestToggle = panel.querySelector('#ag-eyerest-toggle');
        if (eyeRestToggle) eyeRestToggle.addEventListener('change', (e) => vm.setEyeRestEnabled(e.target.checked));
        const zenToggle = panel.querySelector('#ag-zen-toggle');
        if (zenToggle) zenToggle.addEventListener('change', (e) => vm.setZenMode(e.target.checked));

        const slider = panel.querySelector('#ag-dim-slider');
        const valSpan = panel.querySelector('#ag-dim-val');
        slider.addEventListener('input', (e) => {
            vm.setBgDim(e.target.value);
            valSpan.innerText = vm.getState().bgDim + '%';
        });

        panel.querySelectorAll('.ag-theme-card').forEach(card => {
            const tid = card.getAttribute('data-theme-id');
            card.addEventListener('mouseenter', () => {
                const previewBubble = card.querySelector('.ag-card-bubble-preview');
                if (previewBubble) ChatView.spawnHoverBurst(previewBubble, tid);
                EnvironmentService.restartActionSticker(card.querySelector('.ag-card-sticker-action'));
            });
            card.addEventListener('click', () => {
                if (!vm.getState().enabled) return;
                vm.setActiveTheme(tid);
                if (vm.getState().sfxEnabled !== false) SoundService.playKeystroke(tid, true);
                renderOverlay(modal, vm);
            });
        });

        const wpInput = panel.querySelector('#ag-wallpaper-input');
        panel.querySelectorAll('.ag-bg-mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-bg-mode');
                if (mode === 'custom') {
                    wpInput.click();
                    return;
                }
                vm.setBgMode(mode);
                renderOverlay(modal, vm);
            });
        });

        wpInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                const reader = new FileReader();
                reader.onload = (re) => {
                    vm.setCustomWallpaper(re.target.result);
                    renderOverlay(modal, vm);
                };
                reader.readAsDataURL(e.target.files[0]);
            }
        });
    }

    function refreshIfOpen(vm) {
        const openPanel = document.getElementById('ag-custom-theme-panel');
        if (openPanel && openPanel.style.display !== 'none' && openPanel.parentElement) {
            renderOverlay(openPanel.parentElement, vm);
        }
    }

    function hookModal(vm) {
        document.querySelectorAll('#ag-custom-theme-tab-btn').forEach(el => {
            if (el.closest('.ag-custom-user-bubble, [class*="markdown"], [class*="prose"], p, pre, code')) el.remove();
        });

        const found = findSettingsNav();
        if (!found) {
            const p = document.getElementById('ag-custom-theme-panel');
            if (p && !document.body.contains(p.parentElement)) p.remove();
            return;
        }
        const appearanceTab = found.tab;
        const parentList = found.list;

        if (parentList.querySelector('#ag-custom-theme-tab-btn')) {
            return;
        }

        document.querySelectorAll('#ag-custom-theme-tab-btn').forEach(el => el.remove());
        const stalePanel = document.getElementById('ag-custom-theme-panel');
        if (stalePanel) stalePanel.style.display = 'none';

        let modal = parentList.closest('[role="dialog"]');
        if (!modal) {
            let curr = parentList.parentElement;
            while (curr && curr !== document.body && curr !== document.documentElement) {
                const r = curr.getBoundingClientRect();
                if (r.width >= 480 && r.width <= window.innerWidth - 20 && r.height >= 350) {
                    modal = curr;
                    break;
                }
                curr = curr.parentElement;
            }
        }
        if (!modal) {
            modal = document.querySelector('[role="dialog"]') || parentList.parentElement.parentElement;
        }
        if (!modal) return;
        modal.style.position = 'relative';

        let templateTab = appearanceTab;
        const allSiblings = Array.from(parentList.children);
        const shortcutsTab = allSiblings.find(c => {
            const t = (c.textContent || '').trim();
            return t === 'Shortcuts' || t === 'Keyboard Shortcuts';
        });
        const notifTab = allSiblings.find(c => (c.textContent || '').trim() === 'Notifications');
        if (shortcutsTab && !shortcutsTab.className.includes('active')) {
            templateTab = shortcutsTab;
        } else if (notifTab) {
            templateTab = notifTab;
        }

        const newTab = templateTab.cloneNode(true);
        newTab.id = 'ag-custom-theme-tab-btn';
        newTab.style.cursor = 'pointer';
        newTab.style.outline = 'none';

        let replacedText = false;
        const innerNodes = newTab.querySelectorAll('*');
        for (let i = 0; i < innerNodes.length; i++) {
            if (innerNodes[i].children.length === 0 && (innerNodes[i].textContent || '').trim().length > 0) {
                innerNodes[i].textContent = 'Custom theme';
                replacedText = true;
                break;
            }
        }
        if (!replacedText) {
            newTab.textContent = 'Custom theme';
        }
        const refLeaf = (templateTab.querySelector('*') && Array.from(templateTab.querySelectorAll('*')).find(el => el.children.length === 0 && (el.textContent || '').trim().length > 0)) || templateTab;
        const refStyle = window.getComputedStyle(refLeaf);
        const targetLeaf = (newTab.querySelector('*') && Array.from(newTab.querySelectorAll('*')).find(el => el.children.length === 0 && (el.textContent || '').trim().length > 0)) || newTab;
        targetLeaf.style.fontSize = refStyle.fontSize;
        targetLeaf.style.fontWeight = refStyle.fontWeight;
        targetLeaf.style.lineHeight = refStyle.lineHeight;
        targetLeaf.style.letterSpacing = refStyle.letterSpacing;
        targetLeaf.style.color = refStyle.color;

        if (appearanceTab.nextSibling) {
            parentList.insertBefore(newTab, appearanceTab.nextSibling);
        } else {
            parentList.appendChild(newTab);
        }

        newTab.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            Array.from(parentList.children).forEach(c => {
                c.classList.remove('active', 'selected');
                c.style.outline = 'none';
                c.style.background = '';
            });
            newTab.classList.add('active');
            newTab.style.outline = 'none';
            newTab.style.background = 'rgba(255, 255, 255, 0.09)';
            newTab.style.borderRadius = '8px';

            renderOverlay(modal, vm);
        });

        parentList.addEventListener('click', (e) => {
            if (e.target && !e.target.closest('#ag-custom-theme-tab-btn')) {
                newTab.classList.remove('active');
                newTab.style.outline = 'none';
                newTab.style.background = '';
                const panel = document.getElementById('ag-custom-theme-panel');
                if (panel) panel.style.display = 'none';
            }
        });
    }

    return {
        hookModal,
        renderOverlay,
        refreshIfOpen
    };
})();
