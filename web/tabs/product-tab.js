// KuroLab Web Tab 2 — Sản phẩm (Live Studio: 24 Themes, Chat Simulator & 144-SVG Showcase)
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  function render() {
    return `
  <section id="page-product" class="kl-page">
  <button type="button" class="sidebar-reopen-btn" id="sidebar-reopen-btn" title="Mở danh sách chủ đề">☰</button>
  <div class="shell" id="app-shell">
    <div class="mobile-sidebar-backdrop" id="mobile-sidebar-backdrop"></div>
    <header class="topbar">
      <div class="topbar-left">
        <button type="button" class="seg-btn mobile-drawer-btn" id="mobile-drawer-btn" title="Chọn chủ đề">☰ <span id="mobile-drawer-lbl">Themes</span></button>
        <div class="nav-pills">
          <button class="seg-btn active" id="tab-sim">💬 Chat Simulator</button>
          <button class="seg-btn" id="tab-gal">🎨 144-SVG Showcase</button>
        </div>
      </div>
      <!-- Open center cradle reserved for the curved-notch KuroLab medallion -->
      <div class="topbar-spacer"></div>
      <div class="controls">
        <div class="studio-settings-wrap" id="studio-settings-wrap">
          <button type="button" class="seg-btn studio-settings-trigger" id="studio-settings-btn" aria-haspopup="true" aria-expanded="false">
            <span>⚙️</span>
            <span id="studio-settings-label">Studio Settings</span>
            <span class="studio-settings-dot" id="studio-settings-dot"></span>
          </button>
          <div class="studio-settings-popover hidden" id="studio-settings-menu">
            <div class="ss-title" id="studio-settings-title">🎛️ Studio Audio &amp; Display</div>
            <div class="ss-toggles">
              <button type="button" class="seg-btn" id="season-btn" title="Auto-switch mascot by current season / holiday">🗓️ Auto-Season</button>
              <button type="button" class="seg-btn active" id="sfx-btn" title="Toggle mascot keystroke sound FX">🎹 SFX: ON</button>
              <button type="button" class="seg-btn" id="bgm-btn" title="Toggle theme studio background music">🎶 BGM: OFF</button>
            </div>
            <div class="ss-divider"></div>
            <label class="ss-slider-row" title="Audio Volume">
              <span class="ss-lbl" id="vol-title">🔊 Volume</span>
              <input type="range" id="vol-range" min="0" max="100" value="65" />
              <span class="ss-val" id="vol-label">65%</span>
            </label>
            <label class="ss-slider-row">
              <span class="ss-lbl" id="dim-title">🌓 Dim</span>
              <input type="range" id="dim-range" min="0" max="100" value="65" />
              <span class="ss-val" id="dim-label">65%</span>
            </label>
          </div>
        </div>
      </div>
    </header>

    <aside class="sidebar">
      <div class="sidebar-head">
        <button type="button" class="sidebar-toggle-btn" id="sidebar-toggle-btn" title="Thu gọn / Mở rộng danh sách chủ đề">◀</button>
        <span class="badge" id="active-badge">Jade Dragon</span>
      </div>
      <div class="sidebar-body">
      <div class="season-sync-card" id="season-sync-card">
        <div class="season-head">
          <div class="season-title" id="season-card-title">🗓️ Seasonal &amp; Holiday Sync</div>
          <label class="ag-switch" title="Seasonal &amp; Holiday Sync">
            <input type="checkbox" id="season-switch" />
            <span class="ag-toggle-slider"></span>
          </label>
        </div>
        <div class="season-desc" id="season-card-desc"></div>
        <div class="ag-season-callout" id="season-callout"></div>
      </div>
      <div class="side-search-wrap">
        <span class="side-search-icon">🔍</span>
        <input type="text" class="side-search" id="side-search" placeholder="Search 24 mascots..." autocomplete="off" />
        <button type="button" class="side-search-clear" id="side-search-clear" aria-label="Clear">✕</button>
      </div>
      <div class="cat-pills" id="cat-pills">
        <button type="button" class="cat-pill active" data-cat="all">All</button>
        <button type="button" class="cat-pill" data-cat="new">✨ New</button>
        <button type="button" class="cat-pill" data-cat="chill">🌸 Chill</button>
        <button type="button" class="cat-pill" data-cat="epic">🔥 Epic</button>
        <button type="button" class="cat-pill" data-cat="festive">🎉 Festive</button>
      </div>
      <div class="side-title" id="side-title">Choose Theme (24 presets)</div>
      <div class="theme-list" id="theme-list"></div>
      </div>
    </aside>

    <main class="stage">
      <!-- Interactive Live Chat Simulator -->
      <section class="chat-sim" id="view-sim">
        <div class="hint-banner">
          <span id="hint-text"></span>
          <div class="ai-demo-bar">
            <button type="button" class="seg-btn" id="ai-think-btn" style="padding:4px 9px; font-size:11.5px;">🧠 AI Thinking</button>
            <button type="button" class="seg-btn" id="ai-done-btn" style="padding:4px 9px; font-size:11.5px;">🎉 AI Done + Chime</button>
            <button type="button" class="seg-btn" id="zen-btn" style="padding:4px 9px; font-size:11.5px;">🧘 Zen</button>
          </div>
        </div>

        <div class="messages" id="msg-list">
          <div class="ag-custom-user-bubble">
            <img class="ag-bubble-sticker" alt="" />
            <img class="ag-bubble-sticker-action" alt="" />
            <div id="sample-bubble-1"></div>
          </div>

          <div class="ai-msg" id="sample-ai-msg"></div>

          <div class="ag-custom-user-bubble">
            <img class="ag-bubble-sticker" alt="" />
            <img class="ag-bubble-sticker-action" alt="" />
            <div id="sample-greeting">Trick or Treat! BOO! 🎃🍬</div>
          </div>
        </div>

        <form class="ag-custom-input-wrapper ag-has-typing-svg" id="composer-form">
          <img class="ag-input-sticker" id="input-sticker" alt="" />
          <input id="demo-input" type="text" placeholder="" autocomplete="off" />
          <button type="submit" class="send-btn" id="send-btn">Send ↵</button>
        </form>
      </section>

      <!-- Full 63-SVG Showcase Gallery -->
      <section class="gallery-view" id="view-gal">
        <div class="gallery-grid" id="gallery-grid"></div>
      </section>
    </main>
  </div>
  </section>`;
  }

  let api = {};

  function mount(ctx) {
    const UI_TEXT = KuroWeb.UI_TEXT;
    const WEB_PET_QUOTES = KuroWeb.WEB_PET_QUOTES;

      let activeId = 'none';
      let autoSeason = false;
      let zenMode = false;
      let activeCat = 'all';
      let searchQuery = '';
      let petActive = false;
      let petTimer = null;
      let speechTimer = null;
      const NEW_IDS = new Set(['onsen-capybara', 'matcha-panda', 'saigon-coffee']);
      const THEME_CATS = {
        new: ['onsen-capybara', 'matcha-panda', 'saigon-coffee'],
        chill: ['onsen-capybara', 'matcha-panda', 'saigon-coffee', 'sakura-bunny', 'cloud-whale', 'black-cat', 'wise-owl', 'summer-corgi'],
        epic: ['jade-dragon', 'fire-phoenix', 'space-astronaut', 'moon-witch', 'fox-chibi', 'ocean-shark', 'gangster-pawn', 'ai-robot', 'code-cat', 'pixel-knight'],
        festive: ['noel-snowman', 'tet-lion', 'halloween-pumpkin', 'midautumn-carp', 'valentine-cupid', 'ice-penguin']
      };
      let sfxEnabled = true;
      let bgmEnabled = false;
      let soundVol = 65;
      let isLight = false;
      let bgDim = 65;
      let lang = 'en';
      let aiSimState = 'idle'; // 'idle' | 'thinking' | 'done'
      let aiSimTimer = null;
            const typeState = { keys: [], lastParticle: 0, pauseTimer: null, clearTimer: null };

    lang = ctx.getLang();

      const bgEl = document.getElementById('ag-custom-bg');
      const decorEl = document.getElementById('ag-custom-decor');
      const composer = document.getElementById('composer-form');
      const inputEl = document.getElementById('demo-input');
      const inputSticker = document.getElementById('input-sticker');
      const msgList = document.getElementById('msg-list');
      const listEl = document.getElementById('theme-list');
      const galGrid = document.getElementById('gallery-grid');

      const EMPTY_SVG_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciLz4=';
      let actionHoverTick = 0;

      function startActionSvg(img) {
        if (!img) return;
        if (img._agStopTimer) {
          clearTimeout(img._agStopTimer);
          img._agStopTimer = null;
        }
        const base = img.dataset.agSrc || '';
        if (!base || base === EMPTY_SVG_URI) return;
        actionHoverTick += 1;
        img.src = base.split('?')[0] + '?t=' + actionHoverTick;
      }

      function stopActionSvg(img) {
        if (!img) return;
        if (img._agStopTimer) clearTimeout(img._agStopTimer);
        img._agStopTimer = setTimeout(() => {
          img._agStopTimer = null;
          if (img.src !== EMPTY_SVG_URI) img.src = EMPTY_SVG_URI;
        }, 210);
      }

      function wireBubbleActionHover(bubble) {
        if (!bubble || bubble.dataset.agHoverWired) return;
        bubble.dataset.agHoverWired = '1';
        bubble.addEventListener('mouseenter', () => {
          startActionSvg(bubble.querySelector(':scope > .ag-bubble-sticker-action'));
        });
        bubble.addEventListener('mouseleave', () => {
          stopActionSvg(bubble.querySelector(':scope > .ag-bubble-sticker-action'));
        });
      }

      function getTheme(id) {
        return THEMES.find(t => t.id === (id || activeId)) || THEMES[0];
      }

      function rnd(a, b) { return a + Math.random() * (b - a); }

      function renderDecor(themeId) {
        decorEl.innerHTML = '';
        const cfg = DECOR[themeId];
        if (!cfg) return;
        (cfg.art || []).forEach((a, idx) => {
          const layer = document.createElement('div');
          layer.className = 'ag-art-layer';
          layer.dataset.depth = a.depth || (idx === 0 ? 'mid' : (idx === 1 ? 'far' : 'near'));
          const el = document.createElement('div');
          el.className = 'ag-art';
          el.style.cssText = a.css;
          el.style.backgroundImage = svgUri(a.svg);
          layer.appendChild(el);
          decorEl.appendChild(layer);
        });
        (cfg.particles || []).forEach(p => {
          const count = Math.min(20, Math.max(1, Math.round(p.count * 0.7)));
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
              s.width = size + 'px'; s.height = size + 'px';
              if (p.type !== 'bubble') {
                s.background = p.type === 'flame'
                  ? 'radial-gradient(circle at 60% 40%, #fff3c0, ' + p.color + ' 55%, transparent 75%)'
                  : p.color;
              }
              if (p.glow) s.boxShadow = '0 0 ' + (size * 2).toFixed(0) + 'px ' + p.glow;
            } else if (p.type === 'char') {
              el.textContent = p.chars[Math.floor(Math.random() * p.chars.length)];
              s.fontSize = size + 'px';
              if (p.color) s.color = p.color;
              if (p.glow) s.textShadow = '0 0 8px ' + p.glow;
              if (p.font) s.fontFamily = p.font;
            } else if (p.type === 'shoot') {
              s.width = size + 'px';
            }
            if (p.anim === 'rise') { s.bottom = '-30px'; s.animation = 'agRise ' + dur + 's linear ' + delay + 's infinite'; }
            else if (p.anim === 'fall') { s.top = '-30px'; s.animation = 'agFall ' + dur + 's linear ' + delay + 's infinite'; }
            else if (p.anim === 'twinkle') { s.top = rnd(0, 100).toFixed(2) + 'vh'; s.animation = 'agTwinkle ' + dur + 's ease-in-out ' + delay + 's infinite'; }
            else if (p.anim === 'drift') { s.left = '0'; s.top = rnd(5, 45).toFixed(2) + 'vh'; s.animation = 'agDrift ' + dur + 's linear ' + delay + 's infinite'; }
            else if (p.anim === 'bob') { s.top = rnd(15, 85).toFixed(2) + 'vh'; s.animation = 'agFloatBob ' + dur + 's ease-in-out ' + delay + 's infinite'; }
            else if (p.anim === 'shoot') { s.left = rnd(45, 100).toFixed(2) + 'vw'; s.top = rnd(0, 35).toFixed(2) + 'vh'; s.animation = 'agShoot ' + dur + 's linear ' + delay + 's infinite'; }
            else if (p.anim === 'bokeh') { s.top = rnd(0, 90).toFixed(2) + 'vh'; s.animation = 'agBokeh ' + dur + 's ease-in-out ' + delay + 's infinite'; }
            decorEl.appendChild(el);
          }
        });
      }

      function spawnHoverBurst(container, themeId) {
        const list = getTheme(themeId).hoverBursts || ['✨'];
        for (let i = 0; i < 6; i++) {
          const p = document.createElement('span');
          p.className = 'ag-burst-p';
          p.textContent = list[i % list.length];
          const angle = (-Math.PI * 0.92) + (i / 5) * (Math.PI * 0.84) + (Math.random() - 0.5) * 0.25;
          const dist = 28 + Math.random() * 26;
          p.style.setProperty('--bx', (Math.cos(angle) * dist).toFixed(1) + 'px');
          p.style.setProperty('--by', (Math.sin(angle) * dist - 10).toFixed(1) + 'px');
          p.style.setProperty('--br', ((Math.random() - 0.5) * 90).toFixed(0) + 'deg');
          container.appendChild(p);
          setTimeout(() => p.remove(), 860);
        }
      }

      function syncInputSticker() {
        if (activeId === 'none') {
          composer.classList.remove('ag-ai-thinking', 'ag-ai-done', 'ag-has-ai-svg');
          const eb = composer.querySelector(':scope > .ag-ai-badge');
          if (eb) eb.remove();
          return;
        }
        const t = getTheme();
        const typingNow = composer.classList.contains('ag-typing') && !composer.classList.contains('ag-typing-pause');
        const aiThinkNow = !typingNow && aiSimState === 'thinking' && !!t.thinkingSticker;
        const aiDoneNow = !typingNow && aiSimState === 'done' && !!t.doneSticker;

        composer.classList.toggle('ag-ai-thinking', aiSimState === 'thinking' && !typingNow);
        composer.classList.toggle('ag-ai-done', aiSimState === 'done' && !typingNow);
        composer.classList.toggle('ag-has-ai-svg', aiThinkNow || aiDoneNow);

        let want = t.sticker;
        if (typingNow) want = t.typingSticker;
        else if (aiThinkNow) want = t.thinkingSticker;
        else if (aiDoneNow) want = t.doneSticker;
        inputSticker.src = want;

        const existingBadge = composer.querySelector(':scope > .ag-ai-badge');
        const effState = typingNow ? 'idle' : aiSimState;
        if (effState === 'thinking' || effState === 'done') {
          const badge = existingBadge || document.createElement('span');
          badge.className = 'ag-ai-badge ' + (effState === 'done' ? 'is-done' : 'is-thinking');
          badge.textContent = effState === 'thinking'
            ? (lang === 'en' ? t.aiThinkingEn : t.aiThinking)
            : (lang === 'en' ? t.aiDoneEn : t.aiDone);
          if (!existingBadge) composer.appendChild(badge);
        } else if (existingBadge) {
          existingBadge.remove();
        }

        const tb = document.getElementById('ai-think-btn');
        const db = document.getElementById('ai-done-btn');
        if (tb) tb.classList.toggle('active', aiSimState === 'thinking');
        if (db) db.classList.toggle('active', aiSimState === 'done');
      }

      function setAiSimState(nextState, autoResetMs) {
        clearTimeout(aiSimTimer);
        aiSimState = nextState;
        syncInputSticker();
        if (nextState === 'done') {
          spawnHoverBurst(composer, activeId);
          SoundService.playDoneChime(activeId, true);
        }
        if (autoResetMs > 0) {
          aiSimTimer = setTimeout(() => {
            aiSimState = 'idle';
            syncInputSticker();
          }, autoResetMs);
        }
      }

      function buildCards() {
        const ui = UI_TEXT[lang];
        listEl.innerHTML = '';
        galGrid.innerHTML = '';

        const q = (searchQuery || '').trim().toLowerCase();
        const catIds = activeCat !== 'all' ? (THEME_CATS[activeCat] || []) : null;

        // Default (No Theme) card at top of sidebar for instant Before/After comparison
        if (!q && activeCat === 'all') {
          const defCard = document.createElement('div');
          defCard.className = 'ag-theme-card' + (activeId === 'none' ? ' selected' : '');
          defCard.dataset.themeId = 'none';
          defCard.innerHTML = `
            <div class="card-row">
              <div style="min-width: 0;">
                <div class="card-name">${ui.defaultCardName}</div>
                <div class="card-desc">${ui.defaultCardDesc}</div>
              </div>
              <span style="font-size:24px; opacity:0.75; flex-shrink:0;">🖥️</span>
            </div>
          `;
          defCard.addEventListener('click', () => {
            autoSeason = false;
            activeId = 'none';
            syncSeasonBtn();
            applyAll();
            closeMobileDrawer();
          });
          listEl.appendChild(defCard);
        }

        THEMES.forEach(t => {
          const loc = localizeTheme(t, lang);
          const matchesCat = !catIds || catIds.includes(t.id);
          const matchesSearch = !q || loc.name.toLowerCase().includes(q) || t.name.toLowerCase().includes(q) || (t.nameEn || '').toLowerCase().includes(q) || t.id.includes(q);
          if (matchesCat && matchesSearch) {
            const card = document.createElement('div');
            card.className = 'ag-theme-card' + (t.id === activeId ? ' selected' : '');
            card.dataset.themeId = t.id;
            const newBadge = NEW_IDS.has(t.id) ? '<span class="new-tag">NEW</span>' : '';
            card.innerHTML = `
              <div class="card-swatch" style="background: ${THEME_BG[t.id]};"></div>
              <img class="ag-card-sticker-action" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciLz4=" data-ag-src="${t.actionSticker}" alt="" />
              <div class="card-row">
                <div style="flex: 1; min-width: 0;">
                  <div class="card-quote" style="background: ${t.bubbleBg}; border: 1px solid ${t.bubbleBorder}; color: ${t.bubbleText};">${loc.previewText}</div>
                  <div class="card-name">${loc.name}${newBadge}</div>
                  <div class="card-desc" style="opacity:0.9; color:${t.accent}; font-weight:600;">🎧 ${SoundService.getMeta(t.id, lang)}</div>
                </div>
                <img class="ag-card-sticker" src="${t.sticker}" alt="" />
              </div>
            `;
            card.addEventListener('mouseenter', () => {
              startActionSvg(card.querySelector('.ag-card-sticker-action'));
            });
            card.addEventListener('mouseleave', () => {
              stopActionSvg(card.querySelector('.ag-card-sticker-action'));
            });
            card.addEventListener('click', () => {
              autoSeason = false;
              activeId = t.id;
              syncSeasonBtn();
              applyAll();
              if (sfxEnabled) SoundService.playKeystroke(t.id, true);
              closeMobileDrawer();
            });
            listEl.appendChild(card);
          }

          const gCard = document.createElement('div');
          gCard.className = 'gal-card';
          gCard.innerHTML = `
            <div class="gal-head" style="gap:10px;">
              <div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${loc.name}</div>
              <div style="display:flex; align-items:center; gap:7px; flex-shrink:0;">
                <span style="font-size:11.5px; color:${t.accent}; max-width:170px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${loc.previewText}</span>
                <button type="button" class="seg-btn gal-play-btn" data-play-id="${t.id}" title="🎵 ${SoundService.getMeta(t.id, lang)}" style="padding:3px 8px; font-size:11px;">▶️</button>
              </div>
            </div>
            <div class="gal-stages">
              <div class="gal-box">
                <img class="sq" src="${t.sticker}" alt="${loc.name} idle" />
                <div class="gal-lbl">${ui.galIdle}</div>
              </div>
              <div class="gal-box">
                <img class="sq" src="${t.typingSticker}" alt="${loc.name} typing" />
                <div class="gal-lbl">${ui.galTyping}</div>
              </div>
              <div class="gal-box">
                <img class="sq" src="${t.thinkingSticker}" alt="${loc.name} thinking" />
                <div class="gal-lbl">${ui.galThinking}</div>
              </div>
              <div class="gal-box">
                <img class="sq" src="${t.doneSticker}" alt="${loc.name} done" />
                <div class="gal-lbl">${ui.galDone}</div>
              </div>
              <div class="gal-box">
                <img class="sq" src="${t.petSticker || ('./stickers/' + t.id + '/pet.svg')}" alt="${loc.name} pet" />
                <div class="gal-lbl">${ui.galPet}</div>
              </div>
              <div class="gal-box is-wide">
                <img class="wide" src="${t.actionSticker}" data-ag-src="${t.actionSticker}" alt="${loc.name} hover" />
                <div class="gal-lbl">${ui.galHover}</div>
              </div>
            </div>
          `;
          galGrid.appendChild(gCard);
        });

        galGrid.querySelectorAll('.gal-box.is-wide').forEach(box => {
          box.addEventListener('mouseenter', () => {
            startActionSvg(box.querySelector('img.wide'));
          });
        });

        galGrid.querySelectorAll('.gal-play-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const tid = btn.getAttribute('data-play-id');
            autoSeason = false;
            activeId = tid;
            bgmEnabled = true;
            syncSeasonBtn();
            applyAll();
            SoundService.playSample(tid);
          });
        });
      }

      function syncSeasonBtn() {
        const btn = document.getElementById('season-btn');
        const sw = document.getElementById('season-switch');
        const callout = document.getElementById('season-callout');
        const ui = UI_TEXT[lang];
        const info = resolveSeasonalTheme();
        const seasonTheme = getTheme(info.themeId);
        const seasonLoc = localizeTheme(seasonTheme, lang);
        const seasonLbl = lang === 'en' ? info.labelEn : info.labelVi;

        btn.classList.toggle('active', autoSeason);
        btn.textContent = autoSeason ? ui.seasonOn(seasonLbl) : ui.seasonOff;
        if (sw) sw.checked = autoSeason;

        document.getElementById('season-card-title').textContent = ui.seasonCardTitle;
        document.getElementById('season-card-desc').textContent = ui.seasonCardDesc;

        callout.style.background = seasonTheme.bubbleBg;
        callout.style.border = '1px solid ' + seasonTheme.bubbleBorder;
        callout.style.boxShadow = '0 2px 10px rgba(0,0,0,0.25)';
        callout.innerHTML = `
          <div class="ag-season-callout-top">
            <span class="ag-season-callout-label" style="color:${seasonTheme.bubbleText};">${ui.seasonTodayLabel}</span>
            <span class="ag-season-status-pill" style="background:${autoSeason ? 'rgba(16,185,129,0.22)' : 'rgba(255,255,255,0.12)'}; color:${autoSeason ? '#6ee7b7' : '#e4e4e7'}; border:1px solid ${autoSeason ? 'rgba(16,185,129,0.45)' : 'rgba(255,255,255,0.18)'};">
              ${autoSeason ? ui.seasonActiveTag : ui.seasonReadyTag}
            </span>
          </div>
          <div class="ag-season-callout-main">
            <img class="ag-season-callout-icon" src="${seasonTheme.sticker}" alt="" />
            <div class="ag-season-callout-text">
              <div class="ag-season-callout-name" style="color:${seasonTheme.accent};">${seasonLoc.name}</div>
              <div class="ag-season-callout-season" style="color:${seasonTheme.bubbleText};">${seasonLbl}</div>
            </div>
          </div>
        `;
      }

      function syncAudioControls() {
        const ui = UI_TEXT[lang];
        const sfxBtn = document.getElementById('sfx-btn');
        const bgmBtn = document.getElementById('bgm-btn');
        sfxBtn.classList.toggle('active', sfxEnabled);
        bgmBtn.classList.toggle('active', bgmEnabled);
        sfxBtn.textContent = sfxEnabled ? ui.sfxOn : ui.sfxOff;
        bgmBtn.textContent = bgmEnabled ? ui.bgmOn : ui.bgmOff;
        SoundService.configure({
          enabled: activeId !== 'none',
          sfxEnabled: sfxEnabled && activeId !== 'none',
          bgmEnabled: bgmEnabled && activeId !== 'none',
          volume: soundVol,
          themeId: activeId === 'none' ? 'saigon-coffee' : activeId
        });
      }


      function applyLanguageText(nextLang) {
        if (nextLang) lang = nextLang;
        const ui = UI_TEXT[lang];
        const tabSimEl = document.getElementById('tab-sim');
        const tabGalEl = document.getElementById('tab-gal');
        if (tabSimEl) tabSimEl.textContent = ui.tabSim;
        if (tabGalEl) tabGalEl.textContent = ui.tabGal;
        const thinkEl = document.getElementById('ai-think-btn');
        const doneEl = document.getElementById('ai-done-btn');
        if (thinkEl) thinkEl.textContent = ui.aiThinkBtn;
        if (doneEl) doneEl.textContent = ui.aiDoneBtn;
        const dimTitle = document.getElementById('dim-title');
        if (dimTitle) dimTitle.textContent = lang === 'vi' ? '🌓 Độ tối' : '🌓 Dim';
        const volTitle = document.getElementById('vol-title');
        if (volTitle) volTitle.textContent = lang === 'vi' ? '🔊 Âm lượng' : '🔊 Volume';
        const ssLbl = document.getElementById('studio-settings-label');
        if (ssLbl) ssLbl.textContent = lang === 'vi' ? 'Cài đặt' : 'Settings';
        const mdLbl = document.getElementById('mobile-drawer-lbl');
        if (mdLbl) mdLbl.textContent = lang === 'vi' ? 'Chủ đề' : 'Themes';
        const ssTitle = document.getElementById('studio-settings-title');
        if (ssTitle) ssTitle.textContent = lang === 'vi' ? '🎛️ Cài đặt Studio & Âm thanh' : '🎛️ Studio Audio & Display';
        const sideTitle = document.getElementById('side-title');
        if (sideTitle) sideTitle.textContent = ui.sideTitle(THEMES.length);
        const searchEl = document.getElementById('side-search');
        if (searchEl) searchEl.placeholder = ui.searchPh;
        document.querySelectorAll('#cat-pills .cat-pill').forEach(p => {
          const k = p.getAttribute('data-cat');
          if (ui.cats && ui.cats[k]) p.textContent = ui.cats[k];
        });
        const zenBtnEl = document.getElementById('zen-btn');
        if (zenBtnEl) zenBtnEl.textContent = zenMode ? ui.zenOn : ui.zenOff;
        if (inputSticker) inputSticker.title = ui.petTip;
        const hintEl = document.getElementById('hint-text');
        if (hintEl) hintEl.innerHTML = ui.hint;
        const b1 = document.getElementById('sample-bubble-1');
        if (b1) b1.textContent = ui.bubble1;
        const aiMsg = document.getElementById('sample-ai-msg');
        if (aiMsg) aiMsg.innerHTML = ui.aiMsg;
        if (inputEl) inputEl.placeholder = ui.placeholder;
        const sendBtn = document.getElementById('send-btn');
        if (sendBtn) sendBtn.textContent = ui.send;
        syncSeasonBtn();
        syncAudioControls();
        buildCards();
      }

      function syncBubbleFrame(b, themeId) {
        const frameCfg = (typeof BUBBLE_FRAME !== 'undefined' && BUBBLE_FRAME[themeId]) ? BUBBLE_FRAME[themeId] : null;
        let frameEl = b.querySelector(':scope > .ag-bubble-frame');
        if (!frameCfg) {
          if (frameEl) frameEl.remove();
          return;
        }
        if (frameEl && frameEl.dataset.theme === themeId) return;
        if (frameEl) frameEl.remove();
        frameEl = document.createElement('div');
        frameEl.className = 'ag-bubble-frame';
        frameEl.dataset.theme = themeId;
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
        b.appendChild(frameEl);
      }

      function applyAll() {
        syncAudioControls();
        const ui = UI_TEXT[lang];
        const root = document.documentElement;
        const isDefault = activeId === 'none';

        document.body.classList.toggle('ag-default-mode', isDefault);
        document.body.classList.toggle('ag-light-mode', isLight);

        if (isDefault) {
          document.body.removeAttribute('data-ag-theme');
          document.getElementById('active-badge').textContent = ui.defaultBadge;
          document.getElementById('sample-greeting').textContent = ui.defaultGreeting;
          document.getElementById('hint-text').innerHTML = ui.defaultHint;
          root.style.setProperty('--ag-theme-accent', '#6366f1');
          root.style.setProperty('--ag-theme-bubble-bg', isLight ? '#e4e4e7' : '#27272a');
          root.style.setProperty('--ag-theme-bubble-border', isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.12)');
          root.style.setProperty('--ag-theme-bubble-text', isLight ? '#18181b' : '#f4f4f5');
          root.style.setProperty('--ag-theme-input-border', isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.14)');
          root.style.setProperty('--ag-theme-panel', isLight ? 'rgba(244, 244, 245, 0.96)' : 'rgba(18, 18, 22, 0.96)');
          bgEl.style.background = isLight ? '#f8fafc' : '#0f1117';
          root.style.setProperty('--ag-overlay-color', 'transparent');
          decorEl.innerHTML = '';
          decorEl.dataset.theme = 'none';
          document.querySelectorAll('.ag-custom-user-bubble').forEach(b => {
            b.querySelectorAll('.ag-bubble-frame, .ag-sparkle').forEach(el => el.remove());
          });
          syncInputSticker();
          document.querySelectorAll('.ag-theme-card').forEach(c => {
            c.classList.toggle('selected', c.dataset.themeId === 'none');
          });
          return;
        }

        const t = getTheme();
        const loc = localizeTheme(t, lang);
        document.body.setAttribute('data-ag-theme', t.id);
        document.getElementById('active-badge').textContent = loc.name;
        document.getElementById('sample-greeting').textContent = loc.previewText;
        document.getElementById('hint-text').innerHTML = ui.hint;
        root.style.setProperty('--ag-theme-accent', t.accent);
        root.style.setProperty('--ag-theme-bubble-bg', t.bubbleBg);
        root.style.setProperty('--ag-theme-bubble-border', t.bubbleBorder);
        root.style.setProperty('--ag-theme-bubble-text', t.bubbleText);
        root.style.setProperty('--ag-theme-input-border', t.inputBorder);
        root.style.setProperty('--ag-theme-panel', (isLight ? THEME_PANEL_LIGHT : THEME_PANEL)[t.id]);

        const bgMap = isLight ? THEME_BG_LIGHT : THEME_BG;
        bgEl.style.background = bgMap[t.id];

        if (isLight) {
          root.style.setProperty('--ag-overlay-color', 'rgba(255,255,255,' + (((100 - bgDim) / 100) * 0.45).toFixed(2) + ')');
        } else {
          root.style.setProperty('--ag-overlay-color', 'rgba(0,0,0,' + ((bgDim / 100) * 0.5).toFixed(2) + ')');
        }

        if (decorEl.dataset.theme !== t.id) {
          renderDecor(t.id);
          decorEl.dataset.theme = t.id;
        }

        document.querySelectorAll('.ag-custom-user-bubble').forEach(b => {
          const s = b.querySelector('.ag-bubble-sticker');
          const a = b.querySelector('.ag-bubble-sticker-action');
          if (s) s.src = t.sticker;
          if (a) {
            a.dataset.agSrc = t.actionSticker;
            if (b.matches(':hover')) startActionSvg(a);
            else a.src = EMPTY_SVG_URI;
          }
          wireBubbleActionHover(b);
          b.querySelectorAll('.ag-sparkle').forEach(sp => sp.remove());
          syncBubbleFrame(b, t.id);
        });

        syncInputSticker();
        document.querySelectorAll('.ag-theme-card').forEach(c => {
          c.classList.toggle('selected', c.dataset.themeId === t.id);
        });
      }

      // Lightweight multi-layer 3D parallax matching Antigravity
      let pxRaf = null, lastMx = -9999, lastMy = -9999, tPx = 0, tPy = 0;
      document.addEventListener('mousemove', (e) => {
        if (document.hidden) return;
        if (Math.abs(e.clientX - lastMx) < 3 && Math.abs(e.clientY - lastMy) < 3) return;
        lastMx = e.clientX; lastMy = e.clientY;
        tPx = -(((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 30);
        tPy = -(((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 20);
        if (!pxRaf) {
          pxRaf = requestAnimationFrame(() => {
            pxRaf = null;
            bgEl.style.transform = 'translate3d(' + (tPx * 0.35).toFixed(1) + 'px,' + (tPy * 0.35).toFixed(1) + 'px,0) scale(1.04)';
            const glowEl = document.getElementById('ag-ambient-glow');
            if (glowEl) glowEl.style.transform = 'translate3d(' + (tPx * 0.6).toFixed(1) + 'px,' + (tPy * 0.6).toFixed(1) + 'px,0) scale(1.05)';
            const layers = decorEl.getElementsByClassName('ag-art-layer');
            for (let i = 0; i < layers.length; i++) {
              const d = layers[i].dataset.depth;
              const mult = d === 'near' ? 1.55 : (d === 'far' ? 0.5 : 1.05);
              layers[i].style.transform = 'translate3d(' + (tPx * mult).toFixed(1) + 'px,' + (tPy * mult).toFixed(1) + 'px,0)';
            }
          });
        }
      }, { passive: true });

      // Wire Typing Reaction in Simulator
      function clearTyping() {
        composer.classList.remove('ag-typing', 'ag-typing-fast', 'ag-typing-pause');
        composer.querySelectorAll('.ag-think-bubble, .ag-type-p').forEach(n => n.remove());
        clearTimeout(typeState.pauseTimer);
        clearTimeout(typeState.clearTimer);
        typeState.keys = [];
        syncInputSticker();
      }

      const IGNORED_PREVIEW_KEYS = /^(Shift|Control|Alt|Meta|CapsLock|Tab|Escape|ArrowUp|ArrowDown|ArrowLeft|ArrowRight)$/;
      let lastKeydownFx = 0;
      inputEl.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || IGNORED_PREVIEW_KEYS.test(e.key || '')) return;
        lastKeydownFx = Date.now();
        SoundService.playKeystroke(activeId, e.key === 'Enter' || e.key === ' ');
      });

      inputEl.addEventListener('input', () => {
        // Mobile virtual keyboards often skip standard keydown -> trigger keystroke SFX safely on input
        if (Date.now() - lastKeydownFx > 60) {
          SoundService.playKeystroke(activeId, false);
        }
        const val = inputEl.value.trim();
        if (!val) { clearTyping(); return; }
        const now = Date.now();
        typeState.keys.push(now);
        typeState.keys = typeState.keys.filter(k => now - k < 1000);
        const fast = typeState.keys.length > 6;

        composer.classList.add('ag-typing');
        composer.classList.toggle('ag-typing-fast', fast);
        composer.classList.remove('ag-typing-pause');
        composer.querySelectorAll('.ag-think-bubble').forEach(n => n.remove());
        syncInputSticker();

        const fx = getTheme().typingFx;
        if (now - typeState.lastParticle > 120 && composer.querySelectorAll('.ag-type-p').length < 6) {
          typeState.lastParticle = now;
          const p = document.createElement('span');
          p.className = 'ag-type-p' + (fx.mono ? ' mono' : '');
          p.textContent = fx.particles[Math.floor(Math.random() * fx.particles.length)];
          p.style.setProperty('--tx', (-12 - Math.random() * 30).toFixed(0) + 'px');
          p.style.setProperty('--ty', (-26 - Math.random() * 18).toFixed(0) + 'px');
          p.style.setProperty('--tr', ((Math.random() - 0.5) * 60).toFixed(0) + 'deg');
          composer.appendChild(p);
          setTimeout(() => p.remove(), 900);
        }

        clearTimeout(typeState.pauseTimer);
        clearTimeout(typeState.clearTimer);
        typeState.pauseTimer = setTimeout(() => {
          composer.classList.remove('ag-typing-fast');
          composer.classList.add('ag-typing-pause');
          syncInputSticker();
          if (!composer.querySelector('.ag-think-bubble')) {
            const b = document.createElement('span');
            b.className = 'ag-think-bubble' + (fx.mono ? ' mono' : '');
            b.textContent = (lang === 'en' && fx.thinkEn) ? fx.thinkEn : fx.think;
            composer.appendChild(b);
          }
        }, 1500);
        typeState.clearTimer = setTimeout(clearTyping, 6000);
      });

      composer.addEventListener('submit', (e) => {
        e.preventDefault();
        const txt = inputEl.value.trim();
        if (!txt) return;
        const t = getTheme();
        const b = document.createElement('div');
        b.className = 'ag-custom-user-bubble';
        b.innerHTML = `
          <img class="ag-bubble-sticker" src="${t.sticker}" alt="" />
          <img class="ag-bubble-sticker-action" src="${EMPTY_SVG_URI}" data-ag-src="${t.actionSticker}" alt="" />
          <div></div>
        `;
        b.lastElementChild.textContent = txt;
        wireBubbleActionHover(b);
        syncBubbleFrame(b, t.id);
        msgList.appendChild(b);
        msgList.scrollTop = msgList.scrollHeight;
        inputEl.value = '';
        clearTyping();
        // Simulate AI Thinking -> AI Done + Chime cycle
        setAiSimState('thinking', 0);
        aiSimTimer = setTimeout(() => setAiSimState('done', 5000), 2200);
      });

      document.getElementById('ai-think-btn').addEventListener('click', () => {
        setAiSimState(aiSimState === 'thinking' ? 'idle' : 'thinking', 0);
      });
      document.getElementById('ai-done-btn').addEventListener('click', () => {
        setAiSimState('done', 5000);
      });
      const zenBtn = document.getElementById('zen-btn');
      if (zenBtn) {
        zenBtn.addEventListener('click', () => {
          zenMode = !zenMode;
          document.body.classList.toggle('ag-zen-mode', zenMode);
          zenBtn.classList.toggle('active', zenMode);
          zenBtn.textContent = zenMode ? UI_TEXT[lang].zenOn : UI_TEXT[lang].zenOff;
        });
      }

      // Sidebar Search & Category Filter Pills (with KuroDev clear button & elastic pill)
      const sideSearch = document.getElementById('side-search');
      const sideSearchClear = document.getElementById('side-search-clear');
      function syncSearchClear() {
        if (sideSearchClear) sideSearchClear.classList.toggle('visible', !!(sideSearch && sideSearch.value));
      }
      if (sideSearch) {
        sideSearch.addEventListener('input', (e) => {
          searchQuery = e.target.value || '';
          syncSearchClear();
          buildCards();
        });
      }
      if (sideSearchClear) {
        sideSearchClear.addEventListener('click', () => {
          if (sideSearch) { sideSearch.value = ''; sideSearch.focus(); }
          searchQuery = '';
          syncSearchClear();
          buildCards();
        });
      }
      document.querySelectorAll('#cat-pills .cat-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          activeCat = pill.getAttribute('data-cat') || 'all';
          document.querySelectorAll('#cat-pills .cat-pill').forEach(p => p.classList.toggle('active', p === pill));
          syncElasticEl(document.getElementById('cat-pills'), true);
          buildCards();
        });
      });

      // KuroDev 1:1 Elastic Sliding Pill Engine (leading edge surges at 165ms, trailing catches up at 360ms)
      const elasticRegistry = [];
      function computeElasticSeg(fromPos, fromSize, toPos, toSize) {
        const fromEnd = fromPos + fromSize, toEnd = toPos + toSize;
        if (toPos >= fromPos) {
          const midPos = fromPos + (toPos - fromPos) * 0.28;
          return { midPos, stretchedSize: Math.max(toSize, toEnd - midPos) };
        }
        const midEnd = fromEnd - (fromEnd - toEnd) * 0.28;
        return { midPos: toPos, stretchedSize: Math.max(toSize, midEnd - toPos) };
      }
      function attachElasticGroup(container, itemSel) {
        if (!container) return null;
        container.classList.add('has-elastic-pill');
        let pill = container.querySelector(':scope > .elastic-pill');
        if (!pill) {
          pill = document.createElement('div');
          pill.className = 'elastic-pill';
          container.insertBefore(pill, container.firstChild);
        }
        const st = { initialized: false, pos: 0, size: 0, anim: null };
        function move(animate) {
          const active = container.querySelector(itemSel + '.active');
          if (!active) { pill.style.opacity = '0'; return; }
          const toL = active.offsetLeft, toW = active.offsetWidth, toH = active.offsetHeight, toT = active.offsetTop;
          if (toW < 1) return;
          pill.style.top = toT + 'px';
          pill.style.height = toH + 'px';
          pill.style.opacity = '1';
          if (!animate || !st.initialized || (Math.abs(toL - st.pos) < 0.5 && Math.abs(toW - st.size) < 0.5)) {
            if (st.anim) { st.anim.cancel(); st.anim = null; }
            pill.style.transform = `translateX(${toL}px)`;
            pill.style.width = `${toW}px`;
            st.pos = toL; st.size = toW; st.initialized = true;
            return;
          }
          const { midPos, stretchedSize } = computeElasticSeg(st.pos, st.size, toL, toW);
          if (st.anim) st.anim.cancel();
          st.anim = pill.animate(
            [
              { transform: `translateX(${st.pos}px)`, width: `${st.size}px`, offset: 0 },
              { transform: `translateX(${midPos}px)`, width: `${stretchedSize}px`, offset: 165 / 360 },
              { transform: `translateX(${toL}px)`, width: `${toW}px`, offset: 1 }
            ],
            { duration: 360, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }
          );
          st.anim.onfinish = () => {
            pill.style.transform = `translateX(${toL}px)`;
            pill.style.width = `${toW}px`;
            if (st.anim) { st.anim.cancel(); st.anim = null; }
          };
          st.pos = toL; st.size = toW;
        }
        const entry = { container, move };
        elasticRegistry.push(entry);
        return entry;
      }
      function syncElasticEl(container, animate) {
        const e = elasticRegistry.find(x => x.container === container);
        if (e) e.move(Boolean(animate));
      }
      function syncAllElastic(animate) {
        elasticRegistry.forEach(e => e.move(Boolean(animate)));
      }
      attachElasticGroup(document.querySelector('.nav-pills'), '.seg-btn');
      attachElasticGroup(document.getElementById('cat-pills'), '.cat-pill');
      attachElasticGroup(document.querySelector('.donate-tabs'), '.don-tab-btn');
      attachElasticGroup(document.getElementById('don-amounts'), '.amt-chip');
      window.addEventListener('resize', () => syncAllElastic(false));

      // Tactile Click Ripple on Interactive Buttons
      const RIPPLE_SEL = '.send-btn, .donate-btn, .donate-primary-btn, .don-copy-btn, .gh-link, .controls .seg-btn, .ai-demo-bar .seg-btn, .gal-play-btn, .sidebar-toggle-btn';
      document.addEventListener('pointerdown', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest(RIPPLE_SEL) : null;
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 0.9;
        const r = document.createElement('span');
        r.className = 'kuro-ripple';
        r.style.width = size + 'px';
        r.style.height = size + 'px';
        r.style.left = (e.clientX - rect.left) + 'px';
        r.style.top = (e.clientY - rect.top) + 'px';
        btn.appendChild(r);
        setTimeout(() => r.remove(), 560);
      });

      // Interactive Head-Pat on Input Mascot (pet.svg + hop + trendy speech bubble!)
      inputSticker.title = 'Click to pet me!';
      inputSticker.addEventListener('click', () => {
        const t = getTheme();
        petActive = true;
        inputSticker.src = t.petSticker || ('./stickers/' + t.id + '/pet.svg');
        inputSticker.classList.remove('ag-pet-hop');
        void inputSticker.offsetWidth;
        inputSticker.classList.add('ag-pet-hop');
        if (sfxEnabled) SoundService.playKeystroke(t.id, true);
        const bank = WEB_PET_QUOTES[t.id] || WEB_PET_QUOTES._default;
        const lines = bank[lang] || bank.en;
        const msg = lines[Math.floor(Math.random() * lines.length)];
        let sp = composer.querySelector(':scope > .ag-mascot-speech');
        if (!sp) {
          sp = document.createElement('div');
          sp.className = 'ag-mascot-speech';
          composer.appendChild(sp);
        }
        sp.textContent = msg;
        clearTimeout(speechTimer);
        speechTimer = setTimeout(() => { if (sp && sp.parentNode) sp.remove(); }, 3400);
        clearTimeout(petTimer);
        petTimer = setTimeout(() => {
          petActive = false;
          inputSticker.classList.remove('ag-pet-hop');
          syncInputSticker();
        }, 1600);
      });

      // Top & Sidebar Seasonal Sync Controls
      function toggleAutoSeason(forceState) {
        autoSeason = typeof forceState === 'boolean' ? forceState : !autoSeason;
        if (autoSeason) {
          activeId = resolveSeasonalTheme().themeId;
        }
        syncSeasonBtn();
        applyAll();
      }

      document.getElementById('season-btn').addEventListener('click', () => toggleAutoSeason());
      document.getElementById('season-switch').addEventListener('change', (e) => toggleAutoSeason(e.target.checked));
      document.getElementById('season-callout').addEventListener('click', () => toggleAutoSeason());

      // Collapsible Full-Height Left Theme Sidebar (PC & Mobile Drawer)
      const appShell = document.getElementById('app-shell');
      const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
      const sidebarReopenBtn = document.getElementById('sidebar-reopen-btn');
      const mobileDrawerBtn = document.getElementById('mobile-drawer-btn');
      const mobileBackdrop = document.getElementById('mobile-sidebar-backdrop');
      const isMobileStudio = () => window.matchMedia('(max-width: 900px), (max-height: 520px)').matches;
      const setMobileDrawer = (open) => {
        if (!appShell) return;
        appShell.classList.toggle('mobile-drawer-open', open);
        if (mobileBackdrop) mobileBackdrop.classList.toggle('open', open);
      };
      function closeMobileDrawer() {
        if (isMobileStudio()) setMobileDrawer(false);
      }
      const syncSidebarCollapse = (collapsed) => {
        if (!appShell) return;
        if (isMobileStudio()) {
          setMobileDrawer(!collapsed);
          return;
        }
        appShell.classList.toggle('sidebar-collapsed', collapsed);
        document.body.classList.toggle('studio-sidebar-collapsed', collapsed);
        if (sidebarToggleBtn) sidebarToggleBtn.textContent = collapsed ? '☰' : '◀';
        requestAnimationFrame(() => {
          if (KuroWeb.SiteHeader) KuroWeb.SiteHeader.moveSlider(document.querySelector('.kl-nav-tab.active'));
        });
      };
      if (sidebarToggleBtn) {
        sidebarToggleBtn.addEventListener('click', () => {
          if (isMobileStudio()) { setMobileDrawer(false); return; }
          syncSidebarCollapse(!appShell.classList.contains('sidebar-collapsed'));
        });
        sidebarToggleBtn.textContent = '◀';
      }
      if (sidebarReopenBtn) {
        sidebarReopenBtn.addEventListener('click', () => syncSidebarCollapse(false));
      }
      if (mobileDrawerBtn) {
        mobileDrawerBtn.addEventListener('click', () => setMobileDrawer(!appShell.classList.contains('mobile-drawer-open')));
      }
      if (mobileBackdrop) {
        mobileBackdrop.addEventListener('click', () => setMobileDrawer(false));
      }

      // Studio Settings Popover (grouped Season + SFX + BGM + Volume + Dim)
      const ssWrap = document.getElementById('studio-settings-wrap');
      const ssBtn = document.getElementById('studio-settings-btn');
      const ssMenu = document.getElementById('studio-settings-menu');
      const ssDot = document.getElementById('studio-settings-dot');
      const syncSettingsDot = () => {
        if (ssDot) ssDot.classList.toggle('on', bgmEnabled || autoSeason);
      };
      if (ssWrap && ssBtn && ssMenu) {
        const closeSS = () => {
          ssMenu.classList.add('hidden');
          ssBtn.classList.remove('active');
          ssBtn.setAttribute('aria-expanded', 'false');
        };
        ssBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = ssMenu.classList.contains('hidden');
          ssMenu.classList.toggle('hidden', !willOpen);
          ssBtn.classList.toggle('active', willOpen);
          ssBtn.setAttribute('aria-expanded', String(willOpen));
        });
        document.addEventListener('click', (e) => { if (!ssWrap.contains(e.target)) closeSS(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSS(); });
      }

      document.getElementById('sfx-btn').addEventListener('click', () => {
        sfxEnabled = !sfxEnabled;
        syncAudioControls();
        syncSettingsDot();
        if (sfxEnabled) SoundService.playSample(activeId);
      });

      document.getElementById('bgm-btn').addEventListener('click', () => {
        bgmEnabled = !bgmEnabled;
        syncAudioControls();
        syncSettingsDot();
      });

      document.getElementById('vol-range').addEventListener('input', (e) => {
        soundVol = parseInt(e.target.value, 10) || 0;
        const vl = document.getElementById('vol-label');
        if (vl) vl.textContent = soundVol + '%';
        syncAudioControls();
      });

      document.getElementById('dim-range').addEventListener('input', (e) => {
        bgDim = parseInt(e.target.value, 10);
        document.getElementById('dim-label').textContent = bgDim + '%';
        applyAll();
      });

      const tabSim = document.getElementById('tab-sim');
      const tabGal = document.getElementById('tab-gal');
      const viewSim = document.getElementById('view-sim');
      const viewGal = document.getElementById('view-gal');
      function switchStageView(target) {
        const isSim = target === 'sim';
        tabSim.classList.toggle('active', isSim);
        tabGal.classList.toggle('active', !isSim);
        viewSim.style.display = isSim ? 'flex' : 'none';
        viewGal.style.display = isSim ? 'none' : 'block';
        const shown = isSim ? viewSim : viewGal;
        shown.classList.remove('kuro-stage-enter');
        void shown.offsetWidth;
        shown.classList.add('kuro-stage-enter');
        syncElasticEl(document.querySelector('.nav-pills'), true);
      }
      tabSim.addEventListener('click', () => switchStageView('sim'));
      tabGal.addEventListener('click', () => switchStageView('gal'));


    api.applyLanguageText = applyLanguageText;
    api.applyAll = applyAll;
    api.syncAllElastic = syncAllElastic;
    api.syncElasticEl = syncElasticEl;
    api.setAiSimState = setAiSimState;
  }

  KuroWeb.ProductTab = {
    render,
    mount,
    applyLanguageText: (l) => api.applyLanguageText && api.applyLanguageText(l),
    applyAll: () => api.applyAll && api.applyAll(),
    syncAllElastic: (a) => api.syncAllElastic && api.syncAllElastic(a),
    syncElasticEl: (el, a) => api.syncElasticEl && api.syncElasticEl(el, a),
    setAiSimState: (s, ms) => api.setAiSimState && api.setAiSimState(s, ms)
  };
})(window);
