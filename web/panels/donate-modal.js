// KuroLab Web Panel — Donate Modal (VietQR + PayPal.Me) & Thank-You Celebration
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  let selectedDonAmt = '5';
  let donateOpenedAt = 0;
  let celebrationTimer = null;
  let appCtx = null;

  function render() {
    return `
  <div class="donate-backdrop" id="donate-modal" role="dialog" aria-modal="true">
    <div class="donate-card">
      <button type="button" class="donate-close" id="donate-close" aria-label="Close">✕</button>
      <div style="font-size:16.5px; font-weight:800; padding:0 20px;" id="don-title">☕ Support KuroLab</div>
      <div style="font-size:12.5px; opacity:0.8; margin-top:5px; line-height:1.45;" id="don-desc">
        Scan QR or open PayPal.Me to buy the creator a coffee!
      </div>
      <div class="donate-tabs">
        <button type="button" class="don-tab-btn" id="don-tab-vn">🇻🇳 Ngân hàng / MoMo</button>
        <button type="button" class="don-tab-btn active" id="don-tab-intl">🌎 PayPal / Visa</button>
      </div>

      <div id="don-pane-vn" style="display:none;">
        <div class="donate-qr-wrap">
          <img src="./assets/techcombank-qr.png" alt="Techcombank VietQR - NGUYEN TAN DAT" />
        </div>
        <div style="font-size:11.5px; opacity:0.82;" id="don-vn-note">Quét bằng mọi app Ngân hàng VN, MoMo, ZaloPay (0đ phí)</div>
        <div class="don-bank-meta">
          <div style="text-align:left; line-height:1.35;">
            <div style="font-weight:800;">Techcombank • NGUYEN TAN DAT</div>
            <div style="font-family:monospace; opacity:0.88;">STK: 1103 9801 9912</div>
          </div>
          <button type="button" class="don-copy-btn" id="don-copy-stk">📋 Copy STK</button>
        </div>
      </div>

      <div id="don-pane-intl">
        <div class="donate-qr-wrap">
          <img src="./assets/paypal-qr.svg" alt="PayPal.Me QR Code (paypal.me/TonDat2211)" />
        </div>
        <div style="font-size:11.5px; opacity:0.75; font-family:monospace;">paypal.me/TonDat2211</div>
        <div class="donate-amounts" id="don-amounts">
          <button type="button" class="amt-chip" data-amt="2">$2 ☕</button>
          <button type="button" class="amt-chip active" data-amt="5">$5 🍱</button>
          <button type="button" class="amt-chip" data-amt="10">$10 🚀</button>
          <button type="button" class="amt-chip" data-amt="">Custom 💖</button>
        </div>
        <a class="donate-primary-btn" id="don-paypal-link" href="https://paypal.me/TonDat2211/5" target="_blank" rel="noopener">
          💳 <span id="don-open-label">Open PayPal.Me ($5)</span>
        </a>
      </div>
    </div>
  </div>
  <div id="donate-celebration"></div>`;
  }

  function syncAmount(amt) {
    selectedDonAmt = amt || '';
    const link = document.getElementById('don-paypal-link');
    const lbl = document.getElementById('don-open-label');
    const ui = KuroWeb.UI_TEXT[appCtx ? appCtx.getLang() : 'en'];
    if (link) link.href = selectedDonAmt ? ('https://paypal.me/TonDat2211/' + selectedDonAmt) : 'https://paypal.me/TonDat2211';
    if (lbl) lbl.textContent = ui.donOpen(selectedDonAmt);
    document.querySelectorAll('#don-amounts .amt-chip').forEach(ch => {
      ch.classList.toggle('active', ch.getAttribute('data-amt') === selectedDonAmt);
    });
  }

  function closeCelebration() {
    clearTimeout(celebrationTimer);
    const layer = document.getElementById('donate-celebration');
    if (!layer) return;
    layer.classList.remove('active');
    layer.innerHTML = '';
  }

  function triggerCelebration() {
    const layer = document.getElementById('donate-celebration');
    if (!layer) return;
    clearTimeout(celebrationTimer);
    layer.innerHTML = '';
    layer.classList.add('active');

    const ui = KuroWeb.UI_TEXT[appCtx ? appCtx.getLang() : 'en'];
    const card = document.createElement('div');
    card.className = 'don-poster-card';
    card.innerHTML = `
      <div class="don-poster-frame">
        <img class="don-poster-img" src="./assets/thank-you-poster.jpg?v=3" alt="THANK YOU! High-Angle Anime Mascot Poster" />
        <div class="don-poster-shine"></div>
        <img class="don-poster-ty-svg" src="./assets/thank-you-banner.svg?v=2" alt="THANK YOU!" />
      </div>
      <div class="don-sub-msg">${ui.donToast}</div>
    `;
    card.addEventListener('click', closeCelebration);
    layer.appendChild(card);

    const glyphs = ['💖', '✨', '🎉', '⭐', '🪙', '🌸', '☕', '💘'];
    for (let i = 0; i < 34; i++) {
      const p = document.createElement('span');
      p.className = 'don-confetti';
      p.textContent = glyphs[i % glyphs.length];
      p.style.left = (4 + Math.random() * 92).toFixed(1) + 'vw';
      p.style.bottom = (6 + Math.random() * 20).toFixed(1) + 'vh';
      p.style.setProperty('--dx', ((Math.random() - 0.5) * 160).toFixed(0) + 'px');
      p.style.setProperty('--dy', (-220 - Math.random() * 360).toFixed(0) + 'px');
      p.style.setProperty('--rot', ((Math.random() - 0.5) * 320).toFixed(0) + 'deg');
      p.style.setProperty('--dur', (2.2 + Math.random() * 1.8).toFixed(2) + 's');
      p.style.animationDelay = (Math.random() * 0.65).toFixed(2) + 's';
      layer.appendChild(p);
    }

    if (KuroWeb.ProductTab && KuroWeb.ProductTab.setAiSimState) {
      KuroWeb.ProductTab.setAiSimState('done', 6000);
    }
    celebrationTimer = setTimeout(closeCelebration, 6800);
  }

  function switchTab(which, animate) {
    const isVn = which === 'vn';
    const donTabVn = document.getElementById('don-tab-vn');
    const donTabIntl = document.getElementById('don-tab-intl');
    const donPaneVn = document.getElementById('don-pane-vn');
    const donPaneIntl = document.getElementById('don-pane-intl');
    if (!donTabVn || !donTabIntl) return;
    donTabVn.classList.toggle('active', isVn);
    donTabIntl.classList.toggle('active', !isVn);
    donPaneVn.style.display = isVn ? 'block' : 'none';
    donPaneIntl.style.display = isVn ? 'none' : 'block';
    requestAnimationFrame(() => {
      if (KuroWeb.ProductTab && KuroWeb.ProductTab.syncElasticEl) {
        KuroWeb.ProductTab.syncElasticEl(document.querySelector('.donate-tabs'), Boolean(animate));
        if (!isVn) KuroWeb.ProductTab.syncElasticEl(document.getElementById('don-amounts'), false);
      }
    });
  }

  function open() {
    const donateModal = document.getElementById('donate-modal');
    if (!donateModal) return;
    donateOpenedAt = Date.now();
    donateModal.classList.add('open');
    const lang = appCtx ? appCtx.getLang() : 'en';
    switchTab(lang === 'vi' ? 'vn' : 'intl', false);
  }

  function close(checkScanTime) {
    const donateModal = document.getElementById('donate-modal');
    if (!donateModal || !donateModal.classList.contains('open')) return;
    donateModal.classList.remove('open');
    if (checkScanTime && donateOpenedAt && (Date.now() - donateOpenedAt >= 3500)) {
      triggerCelebration();
    }
    donateOpenedAt = 0;
  }

  function applyLang(lang) {
    const ui = KuroWeb.UI_TEXT[lang];
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    set('donate-btn', ui.donBtn);
    set('don-title', ui.donTitle);
    set('don-desc', ui.donDesc);
    set('don-tab-vn', ui.donTabVn);
    set('don-tab-intl', ui.donTabIntl);
    set('don-vn-note', ui.donVnNote);
    set('don-copy-stk', ui.donCopy);
    const customChip = document.querySelector('#don-amounts .amt-chip[data-amt=""]');
    if (customChip) customChip.textContent = ui.donCustom;
    syncAmount(selectedDonAmt);
  }

  function mount(ctx) {
    appCtx = ctx;
    const donateModal = document.getElementById('donate-modal');
    const donTabVn = document.getElementById('don-tab-vn');
    const donTabIntl = document.getElementById('don-tab-intl');

    if (donTabVn) donTabVn.addEventListener('click', () => switchTab('vn', true));
    if (donTabIntl) donTabIntl.addEventListener('click', () => switchTab('intl', true));

    const copyBtn = document.getElementById('don-copy-stk');
    if (copyBtn) {
      copyBtn.addEventListener('click', (e) => {
        const btn = e.currentTarget;
        const ui = KuroWeb.UI_TEXT[appCtx.getLang()];
        try { navigator.clipboard.writeText('110398019912'); } catch (err) {}
        btn.textContent = ui.donCopied;
        setTimeout(() => { btn.textContent = KuroWeb.UI_TEXT[appCtx.getLang()].donCopy; }, 1800);
      });
    }

    const closeBtn = document.getElementById('donate-close');
    if (closeBtn) closeBtn.addEventListener('click', () => close(true));
    if (donateModal) donateModal.addEventListener('click', (e) => { if (e.target === donateModal) close(true); });

    const cel = document.getElementById('donate-celebration');
    if (cel) cel.addEventListener('click', closeCelebration);

    document.querySelectorAll('#don-amounts .amt-chip').forEach(ch => {
      ch.addEventListener('click', () => {
        syncAmount(ch.getAttribute('data-amt'));
        if (KuroWeb.ProductTab && KuroWeb.ProductTab.syncElasticEl) {
          KuroWeb.ProductTab.syncElasticEl(document.getElementById('don-amounts'), true);
        }
      });
    });

    const ppLink = document.getElementById('don-paypal-link');
    if (ppLink) {
      ppLink.addEventListener('click', () => {
        close(false);
        setTimeout(triggerCelebration, 350);
      });
    }
  }

  KuroWeb.DonateModal = { render, mount, open, close, syncAmount, applyLang };
})(window);
