// ========================================================
// VIEW: Chat Bubbles, Input Composer, Stickers & Typing FX
// ========================================================

const ChatView = (function () {
    let speechTimer = null;
    let petTimer = null;
    let greetedSession = false;
    let lastLateNightNudge = 0;
    let eyeRestTimer = null;
    let bubbleVisObserver = null;

    function getBubbleVisObserver() {
        if (!bubbleVisObserver && typeof IntersectionObserver === 'function') {
            bubbleVisObserver = new IntersectionObserver((entries) => {
                for (let i = 0; i < entries.length; i++) {
                    const e = entries[i];
                    e.target.classList.toggle('ag-offscreen', !e.isIntersecting);
                }
            }, { rootMargin: '120px 0px' });
        }
        return bubbleVisObserver;
    }

    const PET_QUOTES = {
        'code-cat': {
            vi: ['Đừng đụng, đang fix bug! 🐛', 'Uống thêm cà phê rồi code tiếp ☕', 'Commit nhỏ thôi cho dễ revert nha 💻', 'Hôm nay 0 bug, tin mình đi ✨'],
            en: ['Hands off, debugging! 🐛', 'Refill coffee and keep shipping ☕', 'Small commits save lives 💻', 'Zero bugs today, trust me ✨']
        },
        'gangster-pawn': {
            vi: ['Bình tĩnh nào đại ca 😎', 'Nước cờ này chuẩn bài rồi ♟️', 'Đừng để bug qua mặt mình 💼', 'Lên hàng 8 là hóa Hậu ngay ♛'],
            en: ['Easy there, Boss 😎', 'Clean move, clean code ♟️', 'No bug gets past us 💼', 'One more push to promotion ♛']
        },
        'pixel-knight': {
            vi: ['+10 EXP cho cú click vừa rồi! 🪙', 'Trang bị khiên chống bug sẵn sàng 🛡️', 'Tiến lên, Boss cuối sắp gục rồi 🗡️', 'INSERT COIN để code tiếp! 🕹️'],
            en: ['+10 EXP for that pat! 🪙', 'Bug-shield equipped 🛡️', 'Onward! The final boss is near 🗡️', 'INSERT COIN to continue! 🕹️']
        },
        'noel-snowman': {
            vi: ['Lạnh quá nhưng code vẫn cháy! ⛄🔥', 'Tặng bạn 1 hộp quà không có bug 🎁', 'Ho Ho Ho! Nghỉ tay chút nha 🎄', 'Tuyết rơi đẹp quá, bật nhạc nghe đi ❄️'],
            en: ['Chilly outside, fire code inside! ⛄🔥', 'Gift-wrapped a bug-free build 🎁', 'Ho Ho Ho! Take a quick breather 🎄', 'Snowflakes + chill BGM = perfection ❄️']
        },
        'black-cat': {
            vi: ['Meow~ Cho xin cá khô đi 🐟', 'Gõ nhẹ tay thôi, đang ngủ... 🐾', 'Đêm yên tĩnh code mới vào 🌙', 'Xoa đầu thêm cái nữa đi 🖤'],
            en: ['Meow~ Got any snacks? 🐟', 'Type softer, I was napping... 🐾', 'Quiet nights make the best code 🌙', 'One more head pat please 🖤']
        },
        'jade-dragon': {
            vi: ['Linh khí hội tụ, code mượt như mây 🐉', 'Bình tâm tĩnh khí sẽ thấy bug ngay ❖', 'Chân long hộ mệnh bản build này! ✨'],
            en: ['Qi aligned, smooth commits ahead 🐉', 'Calm mind spots every bug ❖', 'Jade Dragon blesses this build! ✨']
        },
        'onsen-capybara': {
            vi: ['Ngâm suối nước nóng thả trôi ưu phiền nào 🍊', 'Đội quả quýt lên đầu cho mát lòng nào ♨️', 'Hít sâu thở đều, chill hết nấc nha 🎋'],
            en: ['Soak in the warm onsen and drift away 🍊', 'Balance a yuzu on your head & relax ♨️', 'Deep breath, warm onsen vibes only 🎋']
        },
        'matcha-panda': {
            vi: ['Làm ngụm trà sữa matcha béo ngậy nào 🍵', 'Gấu trúc mời bạn xiên bánh mochi nhé! 🐼', 'Nghỉ 5 phút nhai trân châu đi bạn ơi 🧋'],
            en: ['Sip some creamy matcha boba with me 🍵', 'Panda saved a fresh mochi for you! 🐼', 'Take a 5-min boba break! 🧋']
        },
        'saigon-coffee': {
            vi: ['Chíu~ Làm ly cà phê phin, rít bi thuốc lào nhé ☕💨', '★ Chim Lạc Phố Cổ: Phin nhỏ giọt chậm, cứ thong thả thôi!', 'Làm bi thuốc lào phê pha giữa chiều Hà Nội! 💨☕', 'Xoa đầu Chim Lạc thêm cái nữa rồi ra vỉa hè trà đá nha ☀️'],
            en: ['Chirp~ Sip Vietnamese phin coffee & chill puff with Lac Bird ☕💨', '★ Hanoi Old Quarter Lac Bird: Slow phin drip, pure chill!', 'Warm phin aroma & breezy Hanoi afternoon! 💨☕', 'One more head pat under the Nón Lá! ☀️']
        },
        _default: {
            vi: ['Hehe, cảm ơn bạn đã xoa đầu! ✨', 'Bạn đang làm rất tốt, cố lên nha! 💪', 'Nhớ uống ngụm nước giữ sức nhé 💧', 'Chuột phải vào mình để mở Menu nhanh đó! 🎛️', 'Gõ đều tay vào, mình đang cổ vũ bạn! 🌟'],
            en: ['Hehe, thanks for the pat! ✨', 'You are doing great, keep going! 💪', 'Remember to sip some water 💧', 'Right-click me for the Quick Dock! 🎛️', 'Keep typing, I am cheering for you! 🌟']
        }
    };

    function showMascotSpeech(text, durationMs) {
        const wrap = document.querySelector('.ag-custom-input-wrapper');
        if (!wrap || !text) return;
        let el = wrap.querySelector(':scope > .ag-mascot-speech');
        if (!el) {
            el = document.createElement('div');
            el.className = 'ag-mascot-speech';
            wrap.appendChild(el);
        }
        el.textContent = text;
        clearTimeout(speechTimer);
        speechTimer = setTimeout(() => {
            if (el && el.parentNode) el.remove();
        }, durationMs || 4200);
    }

    function getTimeGreeting(lang, theme) {
        const h = new Date().getHours();
        const isEn = lang === 'en';
        const name = isEn ? (theme.nameEn || theme.name) : theme.name;
        if (h >= 5 && h < 12) {
            return isEn ? `☀️ Good morning! ${name} is ready to code with you.` : `☀️ Chào buổi sáng! ${name} sẵn sàng đồng hành cùng bạn.`;
        }
        if (h >= 12 && h < 17) {
            return isEn ? `🌤️ Good afternoon! Stay sharp & hydrated 💧` : `🌤️ Chào buổi chiều! Code mượt và nhớ uống nước nha 💧`;
        }
        if (h >= 17 && h < 23) {
            return isEn ? `🌆 Chill evening session with ${name} ✨` : `🌆 Buổi tối chill cùng ${name} nào ✨`;
        }
        return isEn ? `🌙 It’s late! Remember to git push and get some rest 💤` : `🌙 Khuya rồi đó, nhớ git push rồi đi ngủ nha 💤`;
    }

    function closeQuickDock() {
        const existing = document.getElementById('ag-quick-dock');
        if (existing) existing.remove();
    }

    function formatClock(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function syncPomodoroPill(vm) {
        const wrap = document.querySelector('.ag-custom-input-wrapper');
        if (!wrap) return;
        const p = vm.getPomodoroState();
        let pill = wrap.querySelector(':scope > .ag-pomodoro-pill');
        if (!p.running && p.remainingSec === p.totalSec) {
            if (pill) pill.remove();
            return;
        }
        if (!pill) {
            pill = document.createElement('button');
            pill.type = 'button';
            pill.className = 'ag-pomodoro-pill';
            pill.title = vm.getState().lang === 'en' ? 'Click to pause/resume Pomodoro' : 'Bấm để tạm dừng / tiếp tục Pomodoro';
            pill.addEventListener('click', (e) => {
                e.stopPropagation();
                if (vm.getPomodoroState().running) vm.pausePomodoro();
                else vm.startPomodoro();
            });
            wrap.appendChild(pill);
        }
        pill.textContent = (p.running ? '🍅 ' : '⏸️ ') + formatClock(p.remainingSec);
    }

    function openQuickDock(anchorEl, vm) {
        closeQuickDock();
        const st = vm.getState();
        const isEn = st.lang === 'en';
        const mix = st.ambientMix || {};
        const pomo = vm.getPomodoroState();
        const themes = vm.getThemes();

        const dock = document.createElement('div');
        dock.id = 'ag-quick-dock';
        dock.innerHTML = `
            <div class="ag-qd-header">
                <span>🐾 KuroLab Quick Dock</span>
                <span style="opacity:0.65;font-weight:500;font-size:10.5px;">Ctrl+Shift+Z</span>
            </div>
            <div class="ag-qd-grid">
                <button type="button" class="ag-qd-btn ${st.bgmEnabled ? 'active' : ''}" data-act="bgm">🎶 ${isEn ? 'BGM' : 'Nhạc nền'}</button>
                <button type="button" class="ag-qd-btn ${st.sfxEnabled !== false ? 'active' : ''}" data-act="sfx">🎹 ${isEn ? 'Keys' : 'Tiếng phím'}</button>
                <button type="button" class="ag-qd-btn ${st.zenMode ? 'active' : ''}" data-act="zen">🧘 ${isEn ? 'Zen Mode' : 'Chế độ Zen'}</button>
                <button type="button" class="ag-qd-btn ${pomo.running ? 'active' : ''}" data-act="pomo">🍅 ${pomo.running ? formatClock(pomo.remainingSec) : 'Pomodoro 25m'}</button>
                <button type="button" class="ag-qd-btn ${st.eyeRestEnabled ? 'active' : ''}" data-act="eyerest">💧 ${isEn ? '20-20-20' : 'Nhắc nghỉ 20p'}</button>
                <button type="button" class="ag-qd-btn" data-act="pomo-reset">↺ ${isEn ? 'Reset Timer' : 'Đặt lại giờ'}</button>
            </div>
            <div style="font-size:10.5px;opacity:0.7;margin-bottom:5px;font-weight:600;">${isEn ? '🎧 Ambient Mixer (0 KB MP3)' : '🎧 Âm thanh thiên nhiên (0 KB MP3)'}</div>
            <div class="ag-qd-ambient">
                <button type="button" class="ag-qd-btn ${mix.rain ? 'active' : ''}" data-amb="rain" title="Rain">🌧️</button>
                <button type="button" class="ag-qd-btn ${mix.fire ? 'active' : ''}" data-amb="fire" title="Fireplace">🔥</button>
                <button type="button" class="ag-qd-btn ${mix.ocean ? 'active' : ''}" data-amb="ocean" title="Ocean">🌊</button>
                <button type="button" class="ag-qd-btn ${mix.noise ? 'active' : ''}" data-amb="noise" title="Soft Noise">☁️</button>
            </div>
            <div class="ag-qd-mascots">
                ${themes.map(t => `<button type="button" class="ag-qd-mbtn ${t.id === st.activeTheme ? 'selected' : ''}" data-tid="${t.id}" title="${isEn ? t.nameEn : t.name}"><img src="${t.sticker}" alt="" /></button>`).join('')}
            </div>
        `;
        document.body.appendChild(dock);

        const rect = anchorEl.getBoundingClientRect();
        const dockW = 268;
        const left = Math.max(12, Math.min(window.innerWidth - dockW - 12, rect.right - dockW));
        const top = Math.max(12, rect.top - dock.offsetHeight - 10);
        dock.style.left = left + 'px';
        dock.style.top = top + 'px';

        dock.addEventListener('click', (e) => {
            e.stopPropagation();
            const btn = e.target.closest('button');
            if (!btn) return;
            const act = btn.getAttribute('data-act');
            const amb = btn.getAttribute('data-amb');
            const tid = btn.getAttribute('data-tid');
            if (act === 'bgm') {
                vm.setBgmEnabled(!vm.getState().bgmEnabled);
            } else if (act === 'sfx') {
                vm.setSfxEnabled(vm.getState().sfxEnabled === false);
            } else if (act === 'zen') {
                const on = vm.toggleZenMode();
                showMascotSpeech(on ? (isEn ? '🧘 Zen Mode ON — Focus!' : '🧘 Đã bật Zen Mode — Tập trung thôi!') : (isEn ? '✨ Zen Mode OFF' : '✨ Đã tắt Zen Mode'), 2600);
            } else if (act === 'pomo') {
                if (vm.getPomodoroState().running) vm.pausePomodoro();
                else {
                    vm.startPomodoro();
                    showMascotSpeech(isEn ? '🍅 Pomodoro started! 25 mins of deep work.' : '🍅 Bắt đầu 25 phút tập trung nào!', 3200);
                }
            } else if (act === 'pomo-reset') {
                vm.resetPomodoro(25);
            } else if (act === 'eyerest') {
                const nextVal = !vm.getState().eyeRestEnabled;
                vm.setEyeRestEnabled(nextVal);
                showMascotSpeech(nextVal ? (isEn ? '💧 20-20-20 eye-rest reminder ON!' : '💧 Đã bật nhắc nghỉ mắt & uống nước mỗi 20 phút!') : (isEn ? '💧 Eye-rest reminder OFF' : '💧 Đã tắt nhắc nghỉ mắt'), 3000);
            } else if (amb) {
                const cur = !!(vm.getState().ambientMix && vm.getState().ambientMix[amb]);
                vm.setAmbientChannel(amb, !cur);
            } else if (tid) {
                vm.setActiveTheme(tid);
                if (vm.getState().sfxEnabled !== false) SoundService.playKeystroke(tid, true);
            }
            openQuickDock(anchorEl, vm);
        });
    }

    function wireMascotInteractions(img, wrap, vm) {
        if (img.dataset.agInteractive) return;
        img.dataset.agInteractive = '1';
        img.title = vm.getState().lang === 'en'
            ? 'Left-click: Pet mascot • Right-click: Quick Dock'
            : 'Click trái: Xoa đầu • Click phải: Menu nhanh';

        img.addEventListener('click', (e) => {
            e.stopPropagation();
            const st = vm.getState();
            const lang = st.lang === 'en' ? 'en' : 'vi';
            wrap.classList.add('ag-petting');
            clearTimeout(petTimer);
            petTimer = setTimeout(() => {
                wrap.classList.remove('ag-petting');
                syncInputSticker(wrap, vm);
            }, 3000);
            syncInputSticker(wrap, vm);
            img.classList.remove('ag-pet-hop');
            void img.offsetWidth;
            img.classList.add('ag-pet-hop');
            spawnHoverBurst(wrap, st.activeTheme);
            if (st.sfxEnabled !== false) SoundService.playKeystroke(st.activeTheme, true);

            const pool = (PET_QUOTES[st.activeTheme] && PET_QUOTES[st.activeTheme][lang]) || PET_QUOTES._default[lang];
            const fallback = PET_QUOTES._default[lang];
            const merged = pool === fallback ? pool : pool.concat(fallback);
            const quote = merged[Math.floor(Math.random() * merged.length)];
            showMascotSpeech(quote, 3800);
        });

        img.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openQuickDock(img, vm);
        });
    }

    function syncSleepyZzz(wrap, vm) {
        const st = vm.getState();
        const h = new Date().getHours();
        const isLate = st.timeOfDayEnabled !== false && !st.zenMode && (h >= 23 || h < 3);
        let zzz = wrap.querySelector(':scope > .ag-zzz-float');
        if (isLate) {
            if (!zzz) {
                zzz = document.createElement('span');
                zzz.className = 'ag-zzz-float';
                zzz.textContent = 'Zzz';
                wrap.appendChild(zzz);
            }
            const now = Date.now();
            if (now - lastLateNightNudge > 35 * 60 * 1000 && greetedSession) {
                lastLateNightNudge = now;
                showMascotSpeech(
                    st.lang === 'en'
                        ? '🌙 Late night alert! Remember to git push & get some sleep 💤'
                        : '🌙 Khuya rồi đó, nhớ git push rồi đi ngủ giữ sức nha 💤',
                    5500
                );
            }
        } else if (zzz) {
            zzz.remove();
        }
    }

    function syncEyeRestReminder(vm) {
        const on = vm.getState().enabled && !!vm.getState().eyeRestEnabled;
        if (on && !eyeRestTimer) {
            eyeRestTimer = setInterval(() => {
                const st = vm.getState();
                if (!st.enabled || !st.eyeRestEnabled) return;
                SoundService.playDoneChime(st.activeTheme);
                showMascotSpeech(
                    st.lang === 'en'
                        ? '💧 20-20-20 Break: Look 20ft away for 20s & sip water!'
                        : '💧 Nghỉ mắt 20 giây nhìn ra xa & uống một ngụm nước đi bạn ơi!',
                    6500
                );
            }, 20 * 60 * 1000);
        } else if (!on && eyeRestTimer) {
            clearInterval(eyeRestTimer);
            eyeRestTimer = null;
        }
    }

    function onPomodoroDone(vm) {
        const st = vm.getState();
        syncPomodoroPill(vm);
        SoundService.playDoneChime(st.activeTheme, true);
        const wrap = document.querySelector('.ag-custom-input-wrapper');
        if (wrap) spawnHoverBurst(wrap, st.activeTheme);
        showMascotSpeech(
            st.lang === 'en'
                ? '🍅 Pomodoro complete! Stand up, stretch & drink water 💧'
                : '🍅 Hết 25 phút tập trung rồi! Đứng dậy vươn vai & uống nước nha 💧',
            7000
        );
    }

    function spawnHoverBurst(containerEl, themeId) {
        const theme = ThemeViewModel.getThemeById(themeId);
        const list = theme.hoverBursts || ThemeViewModel.getThemeById('fox-chibi').hoverBursts;
        for (let i = 0; i < 6; i++) {
            const p = document.createElement('span');
            p.className = 'ag-burst-p';
            p.textContent = list[i % list.length];
            const angle = (-Math.PI * 0.92) + (i / 5) * (Math.PI * 0.84) + (Math.random() - 0.5) * 0.25;
            const dist = 28 + Math.random() * 26;
            const bx = Math.cos(angle) * dist;
            const by = Math.sin(angle) * dist - 10;
            const br = ((Math.random() - 0.5) * 90).toFixed(0) + 'deg';
            p.style.setProperty('--bx', bx.toFixed(1) + 'px');
            p.style.setProperty('--by', by.toFixed(1) + 'px');
            p.style.setProperty('--br', br);
            containerEl.appendChild(p);
            setTimeout(() => { if (p.parentNode) p.remove(); }, 860);
        }
    }

    function syncInputSticker(wrap, vm) {
        if (!wrap) return;
        const img = wrap.querySelector(':scope > .ag-input-sticker');
        if (!img) return;
        const theme = vm.getActiveTheme();
        const aiState = typeof vm.getAiState === 'function' ? vm.getAiState() : 'idle';
        const pettingNow = wrap.classList.contains('ag-petting') && !!theme.petSticker;
        const typingNow = !pettingNow && theme.typingSticker && wrap.classList.contains('ag-typing') && !wrap.classList.contains('ag-typing-pause');
        const aiThinkingNow = !pettingNow && !typingNow && aiState === 'thinking' && !!theme.thinkingSticker;
        const aiDoneNow = !pettingNow && !typingNow && aiState === 'done' && !!theme.doneSticker;

        wrap.classList.toggle('ag-has-typing-svg', !!theme.typingSticker);
        wrap.classList.toggle('ag-ai-thinking', aiState === 'thinking' && !typingNow && !pettingNow);
        wrap.classList.toggle('ag-ai-done', aiState === 'done' && !typingNow && !pettingNow);
        wrap.classList.toggle('ag-has-ai-svg', aiThinkingNow || aiDoneNow);

        let want = theme.sticker;
        if (pettingNow) want = theme.petSticker;
        else if (typingNow) want = theme.typingSticker;
        else if (aiThinkingNow) want = theme.thinkingSticker;
        else if (aiDoneNow) want = theme.doneSticker;

        if (img.getAttribute('src') !== want) img.src = want;
        syncAiBadge(wrap, vm, typingNow ? 'idle' : aiState);
    }

    function syncAiBadge(wrap, vm, aiState) {
        if (!wrap) return;
        const existing = wrap.querySelector(':scope > .ag-ai-badge');
        if (aiState !== 'thinking' && aiState !== 'done') {
            if (existing) existing.remove();
            return;
        }
        const st = vm.getState();
        const theme = vm.getActiveTheme();
        const isEn = st.lang === 'en';
        const label = aiState === 'thinking'
            ? (isEn ? (theme.aiThinkingEn || '🧠 Thinking...') : (theme.aiThinking || '🧠 Đang suy nghĩ...'))
            : (isEn ? (theme.aiDoneEn || '✨ Done!') : (theme.aiDone || '✨ Xong rồi!'));
        const badge = existing || document.createElement('span');
        badge.className = 'ag-ai-badge ' + (aiState === 'done' ? 'is-done' : 'is-thinking');
        if (badge.textContent !== label) badge.textContent = label;
        if (!existing) wrap.appendChild(badge);
    }

    function celebrateAiDone(vm) {
        const wrap = document.querySelector('.ag-custom-input-wrapper');
        if (!wrap) return;
        syncInputSticker(wrap, vm);
        spawnHoverBurst(wrap, vm.getState().activeTheme);
    }

    function clearTypingState(wrap, vm) {
        if (!wrap) return;
        wrap.classList.remove('ag-typing', 'ag-typing-fast', 'ag-typing-pause');
        wrap.style.removeProperty('--ag-type-speed');
        wrap.querySelectorAll(':scope > .ag-think-bubble, :scope > .ag-type-p').forEach(n => n.remove());
        vm.resetTypingTimers();
        syncInputSticker(wrap, vm);
    }

    function updateTypingSafetyNet(container, field, vm) {
        if (!container || !field || !container.classList.contains('ag-typing')) return;
        const val = (field.value !== undefined ? field.value : (field.innerText || '')).trim();
        const focused = document.activeElement === field || field.contains(document.activeElement);
        if (!focused || val.length === 0) clearTypingState(container, vm);
    }

    function spawnTypeParticle(wrap, fx) {
        if (wrap.querySelectorAll(':scope > .ag-type-p').length >= 6) return;
        const p = document.createElement('span');
        p.className = 'ag-type-p' + (fx.mono ? ' mono' : '');
        p.textContent = fx.particles[Math.floor(Math.random() * fx.particles.length)];
        p.style.setProperty('--tx', (-12 - Math.random() * 30).toFixed(0) + 'px');
        p.style.setProperty('--ty', (-26 - Math.random() * 18).toFixed(0) + 'px');
        p.style.setProperty('--tr', ((Math.random() - 0.5) * 60).toFixed(0) + 'deg');
        wrap.appendChild(p);
        setTimeout(() => { if (p.parentNode) p.remove(); }, 900);
    }

    function showThinkBubble(wrap, fx, lang) {
        if (wrap.querySelector(':scope > .ag-think-bubble')) return;
        const b = document.createElement('span');
        b.className = 'ag-think-bubble' + (fx.mono ? ' mono' : '');
        b.textContent = (lang === 'en' && fx.thinkEn) ? fx.thinkEn : fx.think;
        wrap.appendChild(b);
    }

    function wireTypingEvents(vm) {
        if (window.__agTypeWired) return;
        window.__agTypeWired = true;
        const IGNORED_KEYS = /^(Shift|Control|Alt|Meta|CapsLock|Tab|Escape|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|PageUp|PageDown|Home|End|Insert|F\d+)$/;

        document.addEventListener('click', (e) => {
            const dock = document.getElementById('ag-quick-dock');
            if (dock && !dock.contains(e.target)) closeQuickDock();
        });

        document.addEventListener('keydown', (e) => {
            const st = vm.getState();
            if (e.ctrlKey && e.shiftKey && (e.key === 'Z' || e.key === 'z')) {
                if (!st.enabled) return;
                e.preventDefault();
                const on = vm.toggleZenMode();
                const isEn = st.lang === 'en';
                showMascotSpeech(on ? (isEn ? '🧘 Zen Mode ON (Ctrl+Shift+Z)' : '🧘 Bật Zen Mode (Ctrl+Shift+Z)') : (isEn ? '✨ Zen Mode OFF' : '✨ Tắt Zen Mode'), 2500);
                return;
            }
            if (e.key === 'Escape') closeQuickDock();
            if (!st.enabled || st.sfxEnabled === false) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (IGNORED_KEYS.test(e.key || '')) return;
            const t = e.target;
            if (!t || !(t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
            if (!t.closest('.ag-custom-input-wrapper')) return;
            SoundService.playKeystroke(st.activeTheme, e.key === 'Enter' || e.key === ' ');
        }, true);

        document.addEventListener('input', (e) => {
            if (!vm.getState().enabled) return;
            const t = e.target;
            if (!t || !(t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
            const wrap = t.closest('.ag-custom-input-wrapper');
            if (!wrap) return;
            const val = (t.value !== undefined ? t.value : (t.innerText || '')).trim();
            if (val.length === 0) {
                clearTypingState(wrap, vm);
                return;
            }

            const result = vm.recordKeystroke();
            const zen = !!vm.getState().zenMode;

            wrap.classList.add('ag-typing');
            wrap.classList.toggle('ag-typing-fast', result.fast);
            wrap.classList.remove('ag-typing-pause');
            wrap.style.setProperty('--ag-type-speed', result.fast ? '0.45s' : '0.9s');
            wrap.querySelectorAll(':scope > .ag-think-bubble').forEach(n => n.remove());
            syncInputSticker(wrap, vm);

            if (result.shouldSpawnParticle && !zen) {
                spawnTypeParticle(wrap, result.fx);
            }

            vm.scheduleTypingTimers(
                () => {
                    wrap.classList.remove('ag-typing-fast');
                    wrap.classList.add('ag-typing-pause');
                    syncInputSticker(wrap, vm);
                    showThinkBubble(wrap, result.fx, vm.getState().lang);
                },
                () => clearTypingState(wrap, vm)
            );
        }, true);

        document.addEventListener('focusout', (e) => {
            const wrap = e.target && e.target.closest && e.target.closest('.ag-custom-input-wrapper');
            if (wrap) clearTypingState(wrap, vm);
        }, true);
    }

    let _lastTitlebarScan = 0;

    function makeContainersTransparent(vm, forceTitlebar) {
        if (!vm.getState().enabled) return;
        const textarea = document.querySelector('textarea, [contenteditable="true"]');
        if (textarea) {
            let curr = textarea.parentElement;
            while (curr && curr !== document.body && curr !== document.documentElement) {
                if (curr.classList.contains('ag-custom-input-wrapper')) {
                    curr = curr.parentElement;
                    continue;
                }
                if (curr.tagName === 'ASIDE' || curr.tagName === 'NAV' || curr.getAttribute('role') === 'dialog' || curr.classList.contains('monaco-editor')) {
                    break;
                }
                if (curr.dataset.agTrans !== '1') {
                    curr.dataset.agTrans = '1';
                    curr.style.setProperty('background-color', 'transparent', 'important');
                    curr.style.setProperty('--background', 'transparent', 'important');
                }
                curr = curr.parentElement;
            }
        }

        // Throttle top-right titlebar probe (only on init/resize/every 8s, zero per-tick layout cost!)
        const now = Date.now();
        if (!forceTitlebar && now - _lastTitlebarScan < 8000) return;
        _lastTitlebarScan = now;

        const vw = window.innerWidth || 1200;
        if (typeof document.elementsFromPoint === 'function') {
            const seen = new Set();
            const probeXs = [vw - 20, vw - 65, vw - 112, vw - 154, vw - 188, vw - 225];
            for (let p = 0; p < probeXs.length; p++) {
                const x = probeXs[p];
                if (x <= 0) continue;
                const stack = document.elementsFromPoint(x, 18);
                for (let j = 0; j < stack.length; j++) {
                    const el = stack[j];
                    if (!el || seen.has(el) || el === document.body || el === document.documentElement) continue;
                    seen.add(el);
                    if (el.id && el.id.startsWith('ag-')) continue;
                    if (el.classList.contains('ag-titlebar-clear')) continue;
                    if (el.closest('[role="dialog"], [role="menu"], [role="listbox"], [role="tooltip"], [data-radix-popper-content-wrapper], #ag-custom-theme-panel, #ag-quick-dock')) continue;
                    const r = el.getBoundingClientRect();
                    if (r.top > 18 || r.bottom > 54 || r.height > 52) continue;
                    const bg = window.getComputedStyle(el).backgroundColor;
                    if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
                        el.classList.add('ag-titlebar-clear');
                        el.style.setProperty('background-color', 'transparent', 'important');
                        el.style.setProperty('background', 'transparent', 'important');
                    }
                }
            }
        }
    }

    function cleanupAll() {
        closeQuickDock();
        if (eyeRestTimer) { clearInterval(eyeRestTimer); eyeRestTimer = null; }
        document.querySelectorAll('.ag-titlebar-clear').forEach(el => {
            el.classList.remove('ag-titlebar-clear');
            el.style.removeProperty('background-color');
            el.style.removeProperty('background');
        });
        document.querySelectorAll('.ag-custom-user-bubble').forEach(el => el.classList.remove('ag-custom-user-bubble'));
        document.querySelectorAll('.ag-custom-input-wrapper').forEach(el => {
            el.classList.remove('ag-custom-input-wrapper', 'ag-typing', 'ag-typing-fast', 'ag-typing-pause', 'ag-ai-thinking', 'ag-ai-done', 'ag-has-ai-svg');
        });
        document.querySelectorAll('.ag-bubble-sticker, .ag-bubble-sticker-action, .ag-bubble-fx, .ag-bubble-frame, .ag-input-sticker, .ag-input-sticker-action, .ag-sparkle, .ag-type-p, .ag-think-bubble, .ag-ai-badge, .ag-mascot-speech, .ag-zzz-float, .ag-pomodoro-pill').forEach(el => el.remove());
    }

    function updateElements(vm) {
        const config = vm.getState();
        if (!config.enabled) return;
        const theme = vm.getActiveTheme();
        const stickerData = theme.sticker;
        const actionStickerData = theme.actionSticker || theme.sticker;

        // Clean up any wrongly-matched tooltips or portals first
        document.querySelectorAll('.ag-custom-user-bubble').forEach(b => {
            const txt = (b.innerText || '').trim();
            if (!b.closest('#root') || EnvironmentService.isFloatingOrOverlay(b) || /^(Light|Dark|System|Default|Verbose)$/i.test(txt)) {
                b.classList.remove('ag-custom-user-bubble');
                b.querySelectorAll('.ag-bubble-sticker, .ag-bubble-sticker-action, .ag-sparkle, .ag-burst-p').forEach(s => s.remove());
            }
        });

        // 1. Style Chat Input Box & Sticker first (and get its geometry reference)
        const textarea = document.querySelector('textarea, [contenteditable="true"]');
        if (!textarea) return;

        const inputContainer = textarea.closest('[class*="prompt"], [class*="composer"], [class*="input"], form') || textarea.parentElement.parentElement;
        if (!inputContainer) return;

        if (!inputContainer.classList.contains('ag-custom-input-wrapper')) {
            inputContainer.classList.add('ag-custom-input-wrapper');
        }
        const existingInputStickers = inputContainer.querySelectorAll(':scope > .ag-input-sticker');
        let activeStickerImg = null;
        if (existingInputStickers.length === 0) {
            const img = document.createElement('img');
            img.className = 'ag-input-sticker';
            img.src = stickerData;
            inputContainer.appendChild(img);
            activeStickerImg = img;
        } else {
            existingInputStickers.forEach((img, idx) => {
                if (idx > 0) img.remove();
                else activeStickerImg = img;
            });
            syncInputSticker(inputContainer, vm);
        }
        if (activeStickerImg) {
            wireMascotInteractions(activeStickerImg, inputContainer, vm);
        }
        syncSleepyZzz(inputContainer, vm);
        syncPomodoroPill(vm);
        syncEyeRestReminder(vm);
        if (!greetedSession && config.timeOfDayEnabled !== false) {
            greetedSession = true;
            lastLateNightNudge = Date.now();
            setTimeout(() => showMascotSpeech(getTimeGreeting(config.lang, theme), 4800), 900);
        }
        inputContainer.querySelectorAll(':scope > .ag-input-sticker-action').forEach(img => img.remove());
        updateTypingSafetyNet(inputContainer, textarea, vm);

        const inputRect = inputContainer.getBoundingClientRect();
        if (inputRect.width < 100) return;

        // 2. Identify Native User Message Bubbles above the input box (scoped to chat pane, NOT whole document!)
        const chatScope = inputContainer.closest('main, [class*="conversation"], [class*="chat"]') || document.getElementById('root') || document.body;
        const allDivs = chatScope.getElementsByTagName('div');
        const candidateBubbles = [];

        for (let i = 0; i < allDivs.length; i++) {
            const el = allDivs[i];

            if (el === inputContainer ||
                (el.id && el.id.startsWith('ag-')) ||
                el.classList.contains('ag-bubble-frame') ||
                el.classList.contains('ag-mascot-speech') ||
                inputContainer.contains(el) ||
                el.contains(inputContainer)) {
                continue;
            }

            const rawText = el.textContent;
            if (!rawText || rawText.length > 4200) continue;

            if (el.closest('#ag-custom-theme-panel, [role="dialog"], [role="tooltip"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper], pre, code, table, button, [role="button"], aside, nav, header') ||
                EnvironmentService.isFloatingOrOverlay(el)) {
                continue;
            }

            if (el.querySelector('pre, table, textarea, input')) {
                continue;
            }

            const elRect = el.getBoundingClientRect();
            if (elRect.width < 40 || elRect.height < 26) continue;
            if (elRect.bottom > inputRect.top + 16 || elRect.bottom < 35) continue;

            const rightDiff = Math.abs(elRect.right - inputRect.right);
            const leftIndent = elRect.left - inputRect.left;
            if (rightDiff > 48 || leftIndent < 15) continue;

            const style = window.getComputedStyle(el);
            const radius = parseFloat(style.borderRadius) || 0;
            const bg = style.backgroundColor || '';
            const isAlreadyStyled = el.classList.contains('ag-custom-user-bubble');

            if (!isAlreadyStyled) {
                if (radius < 8) continue;
                if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') continue;
            }

            const text = (el.innerText || '').trim();
            if (!text || text.length > 4000) continue;
            if (/^(Light|Dark|System|Default|Verbose)$/i.test(text)) continue;
            if (/^Worked for|\d+\s+files?\s+changed/i.test(text)) continue;

            candidateBubbles.push(el);
        }

        const finalBubbles = candidateBubbles.filter(el => {
            return !candidateBubbles.some(other => other !== el && other.contains(el));
        });

        finalBubbles.forEach(bubble => {
            bubble.querySelectorAll('.ag-custom-user-bubble').forEach(inner => {
                inner.classList.remove('ag-custom-user-bubble');
                inner.querySelectorAll('.ag-bubble-sticker, .ag-bubble-sticker-action').forEach(s => s.remove());
            });

            if (!bubble.classList.contains('ag-custom-user-bubble')) {
                bubble.classList.add('ag-custom-user-bubble');
            }
            if (!bubble.dataset.agVisObs) {
                bubble.dataset.agVisObs = '1';
                const io = getBubbleVisObserver();
                if (io) io.observe(bubble);
            }
            if (bubble.parentElement) {
                bubble.parentElement.style.setProperty('overflow', 'visible', 'important');
            }

            const existingStickers = bubble.querySelectorAll(':scope > .ag-bubble-sticker');
            if (existingStickers.length === 0) {
                const img = document.createElement('img');
                img.className = 'ag-bubble-sticker';
                img.src = stickerData;
                bubble.appendChild(img);
            } else {
                existingStickers.forEach((img, idx) => {
                    if (idx > 0) img.remove();
                    else if (img.src !== stickerData) img.src = stickerData;
                });
            }

            const existingActionStickers = bubble.querySelectorAll(':scope > .ag-bubble-sticker-action');
            if (existingActionStickers.length === 0) {
                const actImg = document.createElement('img');
                actImg.className = 'ag-bubble-sticker-action';
                actImg.src = actionStickerData;
                actImg.dataset.agSrc = actionStickerData;
                bubble.appendChild(actImg);
            } else {
                existingActionStickers.forEach((img, idx) => {
                    if (idx > 0) img.remove();
                    else if ((img.dataset.agSrc || img.src) !== actionStickerData) {
                        img.src = actionStickerData;
                        img.dataset.agSrc = actionStickerData;
                    }
                });
            }

            // Clean up any legacy generic bubble FX / emoji sparkles
            bubble.querySelectorAll(':scope > .ag-bubble-fx, :scope > .ag-sparkle').forEach(n => n.remove());

            // Bespoke handcrafted per-theme bubble frame ornament + subtle ambient motes (skipped in Zen Mode for 0 DOM cost)
            const frameCfg = (!config.zenMode && typeof BUBBLE_FRAME !== 'undefined' && BUBBLE_FRAME[theme.id]) ? BUBBLE_FRAME[theme.id] : null;
            let frameEl = bubble.querySelector(':scope > .ag-bubble-frame');
            if (!frameCfg) {
                if (frameEl) frameEl.remove();
            } else if (!frameEl || frameEl.dataset.theme !== theme.id) {
                if (frameEl) frameEl.remove();
                frameEl = document.createElement('div');
                frameEl.className = 'ag-bubble-frame';
                frameEl.dataset.theme = theme.id;
                (frameCfg.ornaments || []).forEach(o => {
                    const orn = document.createElement('span');
                    orn.className = 'ag-frame-orn';
                    orn.style.cssText = o.css;
                    orn.style.backgroundImage = svgUri(o.svg);
                    frameEl.appendChild(orn);
                });
                (frameCfg.motes || []).forEach(m => {
                    const mt = document.createElement('span');
                    mt.className = 'ag-frame-mote';
                    mt.style.cssText = m.css;
                    frameEl.appendChild(mt);
                });
                bubble.appendChild(frameEl);
            }

            if (!bubble.dataset.agHoverWired) {
                bubble.dataset.agHoverWired = '1';
                bubble.addEventListener('mouseenter', () => {
                    const st = vm.getState();
                    if (!st.enabled) return;
                    EnvironmentService.restartActionSticker(bubble.querySelector(':scope > .ag-bubble-sticker-action'));
                });
            }
        });
    }

    return {
        spawnHoverBurst,
        syncInputSticker,
        celebrateAiDone,
        syncPomodoroPill,
        onPomodoroDone,
        showMascotSpeech,
        wireTypingEvents,
        makeContainersTransparent,
        cleanupAll,
        updateElements
    };
})();
