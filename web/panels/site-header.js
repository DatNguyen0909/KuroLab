// KuroLab Web Panel — Sculpted Curved-Notch Top Header
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  function render() {
    return `
  <header class="kl-site-header">
    <div class="kl-notch-wrap">
      <nav class="kl-notch-bar" id="notchBar">
        <svg class="kl-notch-svg" viewBox="0 0 1140 110" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="klRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.38"/>
              <stop offset="35%" stop-color="#a855f7" stop-opacity="0.62"/>
              <stop offset="50%" stop-color="#fbbf24" stop-opacity="0.95"/>
              <stop offset="65%" stop-color="#a855f7" stop-opacity="0.62"/>
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.38"/>
            </linearGradient>
          </defs>
          <path class="kl-notch-fill"
            d="M 0,0 L 1140,0 L 1108,50 Q 1098,62 1080,62 L 656,62 Q 638,62 628,80 Q 612,107 570,107 Q 528,107 512,80 Q 502,62 484,62 L 60,62 Q 42,62 32,50 Z" />
          <path fill="none" stroke="url(#klRimGrad)" stroke-width="1.8"
            d="M 1,0 L 32,50 Q 42,62 60,62 L 484,62 Q 502,62 512,80 Q 528,107 570,107 Q 612,107 628,80 Q 638,62 656,62 L 1080,62 Q 1098,62 1108,50 L 1139,0" />
          <path id="rimPulse" class="kl-rim-pulse" fill="none" stroke="#fef08a" stroke-width="3" stroke-linecap="round"
            d="M 1,0 L 32,50 Q 42,62 60,62 L 484,62 Q 502,62 512,80 Q 528,107 570,107 Q 612,107 628,80 Q 638,62 656,62 L 1080,62 Q 1098,62 1108,50 L 1139,0" />
        </svg>

        <div class="kl-pill-slider" id="pillSlider"></div>

        <div class="kl-nav-side">
          <button type="button" class="kl-nav-tab active" data-site-tab="overview"><span>✨</span><span data-i18n="navOverview">Tổng quan</span></button>
          <button type="button" class="kl-nav-tab" data-site-tab="product"><span>🎮</span><span data-i18n="navProduct">Sản phẩm</span></button>
        </div>

        <div></div>

        <div class="kl-nav-side">
          <button type="button" class="kl-nav-tab" data-site-tab="community"><span>🌐</span><span data-i18n="navCommunity">Cộng đồng</span><span class="kl-soon-pill">Soon</span></button>
          <button type="button" class="kl-nav-tab" data-site-tab="install"><span>⬇️</span><span data-i18n="navInstall">Cài đặt</span></button>
        </div>

        <div class="kl-notch-center" id="brandHome" title="KuroLab">
          <div class="kl-icon-medallion">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
              <defs>
                <linearGradient id="klHdrBg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="52%" stop-color="#0f172a"/><stop offset="100%" stop-color="#090d16"/></linearGradient>
                <linearGradient id="klHdrCat" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#18181b"/><stop offset="100%" stop-color="#050507"/></linearGradient>
                <linearGradient id="klHdrSpark" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
              </defs>
              <rect x="0" y="0" width="512" height="512" rx="112" fill="url(#klHdrBg)"/>
              <g class="kl-hdr-spark"><path d="M396,76 L406,106 L436,116 L406,126 L396,156 L386,126 L356,116 L386,106 Z" fill="url(#klHdrSpark)"/></g>
              <path d="M188,340 C172,388 182,428 248,428 C314,428 326,388 308,340 Z" fill="url(#klHdrCat)"/>
              <g stroke="#e2e8f0" stroke-width="7" stroke-linecap="round" opacity="0.9">
                <line x1="128" y1="278" x2="72" y2="270"/><line x1="132" y1="302" x2="80" y2="320"/>
                <line x1="384" y1="278" x2="440" y2="270"/><line x1="380" y1="302" x2="432" y2="320"/>
              </g>
              <path d="M150,186 C140,126 154,94 180,104 C202,112 218,134 228,150 C246,146 266,146 284,150 C294,134 310,112 332,104 C358,94 372,126 362,186 C392,216 400,256 388,298 C374,344 324,366 256,366 C188,366 138,344 124,298 C112,256 120,216 150,186 Z" fill="url(#klHdrCat)" stroke="#ffffff" stroke-opacity="0.18" stroke-width="5"/>
              <ellipse cx="196" cy="252" rx="50" ry="58" fill="#ffffff"/><ellipse cx="316" cy="252" rx="50" ry="58" fill="#ffffff"/>
              <g class="kl-hdr-pupils">
                <ellipse cx="218" cy="258" rx="25" ry="33" fill="#09090b"/><circle cx="209" cy="244" r="10" fill="#ffffff"/><circle cx="226" cy="272" r="4.5" fill="#fbbf24"/>
                <ellipse cx="338" cy="258" rx="25" ry="33" fill="#09090b"/><circle cx="329" cy="244" r="10" fill="#ffffff"/><circle cx="346" cy="272" r="4.5" fill="#fbbf24"/>
              </g>
              <circle cx="256" cy="370" r="13" fill="url(#klHdrSpark)" stroke="#09090b" stroke-width="4"/>
            </svg>
          </div>
          <span class="kl-icon-label">KuroLab</span>
        </div>
      </nav>
    </div>

    <!-- Floating Language Switcher cleanly outside the curved-notch silhouette -->
    <div class="kl-header-lang">
      <div class="kl-combo" id="lang-combo">
        <button type="button" class="kl-combo-trigger" id="lang-combo-trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="Language">
          <img class="kl-combo-flag" id="lang-combo-flag" src="./assets/icons/FlagEN.png" alt="EN" />
          <span id="lang-combo-code">EN</span>
          <svg class="kl-combo-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 6 8 10 12 6"/></svg>
        </button>
        <div class="kl-combo-menu hidden" id="lang-combo-menu" role="listbox">
          <button type="button" class="kl-combo-opt active" data-lang="en" role="option">
            <img class="kl-combo-flag" src="./assets/icons/FlagEN.png" alt="EN" />
            <span>English (EN)</span>
            <span class="kl-combo-check">✓</span>
          </button>
          <button type="button" class="kl-combo-opt" data-lang="vi" role="option">
            <img class="kl-combo-flag" src="./assets/icons/FlagVI.png" alt="VI" />
            <span>Tiếng Việt (VI)</span>
            <span class="kl-combo-check">✓</span>
          </button>
        </div>
      </div>
    </div>
  </header>`;
  }

  function moveSlider(el, firePulse) {
    const notchBar = document.getElementById('notchBar');
    const pillSlider = document.getElementById('pillSlider');
    const rimPulse = document.getElementById('rimPulse');
    if (!el || !notchBar || !pillSlider) return;
    const barRect = notchBar.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    pillSlider.style.left = Math.round(elRect.left - barRect.left) + 'px';
    pillSlider.style.top = Math.round(elRect.top - barRect.top) + 'px';
    pillSlider.style.width = Math.round(elRect.width) + 'px';
    pillSlider.style.height = Math.round(elRect.height) + 'px';
    pillSlider.style.opacity = '1';
    if (firePulse && rimPulse) {
      rimPulse.classList.remove('fire');
      void rimPulse.getBoundingClientRect();
      rimPulse.classList.add('fire');
    }
  }

  function setActiveTab(tabId, firePulse) {
    let activeEl = null;
    document.querySelectorAll('.kl-nav-tab[data-site-tab]').forEach(btn => {
      const isAct = btn.getAttribute('data-site-tab') === tabId;
      btn.classList.toggle('active', isAct);
      if (isAct) activeEl = btn;
    });
    moveSlider(activeEl, firePulse);
  }

  function syncLangUI(lang) {
    const langFlag = document.getElementById('lang-combo-flag');
    const langCode = document.getElementById('lang-combo-code');
    if (langFlag) langFlag.src = lang === 'vi' ? './assets/icons/FlagVI.png' : './assets/icons/FlagEN.png';
    if (langCode) langCode.textContent = lang === 'vi' ? 'VI' : 'EN';
    document.querySelectorAll('#lang-combo-menu .kl-combo-opt').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });
    requestAnimationFrame(() => moveSlider(document.querySelector('.kl-nav-tab.active'), false));
  }

  function mount(ctx) {
    document.querySelectorAll('.kl-nav-tab[data-site-tab]').forEach(btn => {
      btn.addEventListener('click', () => ctx.switchSiteTab(btn.getAttribute('data-site-tab'), true));
    });
    const brandHome = document.getElementById('brandHome');
    if (brandHome) brandHome.addEventListener('click', () => ctx.switchSiteTab('overview', true));

    // Language Combo Dropdown
    const root = document.getElementById('lang-combo');
    const trigger = document.getElementById('lang-combo-trigger');
    const menu = document.getElementById('lang-combo-menu');
    if (root && trigger && menu) {
      const close = () => {
        menu.classList.add('hidden');
        root.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      };
      const open = () => {
        menu.classList.remove('hidden');
        root.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      };
      trigger.addEventListener('click', e => {
        e.stopPropagation();
        if (root.classList.contains('open')) close(); else open();
      });
      menu.addEventListener('click', e => {
        const opt = e.target.closest('.kl-combo-opt');
        if (!opt) return;
        close();
        ctx.setLang(opt.dataset.lang === 'vi' ? 'vi' : 'en');
      });
      document.addEventListener('click', e => { if (!root.contains(e.target)) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    }

    const realign = () => moveSlider(document.querySelector('.kl-nav-tab.active'), false);
    window.addEventListener('resize', realign);
    window.addEventListener('load', realign);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(realign);
  }

  KuroWeb.SiteHeader = { render, mount, moveSlider, setActiveTab, syncLangUI };
})(window);
