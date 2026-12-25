// KuroLab Web Coordinator — Mounts Header, 4 Tab Views, Panels & Syncs Bilingual i18n
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  let lang = KuroWeb.detectInitialLang();
  let activeTab = 'overview';

  function applySiteI18n() {
    document.documentElement.lang = lang;
    const dict = KuroWeb.SITE_I18N[lang] || KuroWeb.SITE_I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    if (KuroWeb.SiteHeader) KuroWeb.SiteHeader.syncLangUI(lang);
    if (KuroWeb.DonateModal) KuroWeb.DonateModal.applyLang(lang);
    if (KuroWeb.ProductTab) {
      KuroWeb.ProductTab.applyLanguageText(lang);
      KuroWeb.ProductTab.applyAll();
    }
    requestAnimationFrame(() => {
      if (KuroWeb.ProductTab) KuroWeb.ProductTab.syncAllElastic(false);
    });
  }

  function switchSiteTab(tabId, firePulse) {
    activeTab = tabId;
    document.body.classList.toggle('site-mode-product', tabId === 'product');
    document.querySelectorAll('.kl-page').forEach(p => {
      p.classList.toggle('active', p.id === 'page-' + tabId);
    });
    if (KuroWeb.SiteHeader) KuroWeb.SiteHeader.setActiveTab(tabId, firePulse !== false);
    if (tabId === 'product') {
      requestAnimationFrame(() => {
        if (KuroWeb.SiteHeader) KuroWeb.SiteHeader.moveSlider(document.querySelector('.kl-nav-tab.active'), false);
        if (KuroWeb.ProductTab) KuroWeb.ProductTab.syncAllElastic(false);
      });
      setTimeout(() => {
        if (KuroWeb.SiteHeader) KuroWeb.SiteHeader.moveSlider(document.querySelector('.kl-nav-tab.active'), false);
      }, 310);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        if (KuroWeb.SiteHeader) KuroWeb.SiteHeader.moveSlider(document.querySelector('.kl-nav-tab.active'), false);
      }, 310);
    }
  }

  function setLang(nextLang) {
    const normalized = nextLang === 'vi' ? 'vi' : 'en';
    if (normalized === lang) return;
    lang = normalized;
    try { localStorage.setItem('ag_preview_lang', lang); } catch (err) {}
    applySiteI18n();
  }

  const ctx = {
    getLang: () => lang,
    setLang,
    getActiveTab: () => activeTab,
    switchSiteTab
  };

  function bootstrap() {
    const root = document.getElementById('kl-root');
    if (!root) return;

    // 1. Render modular UI shell: Splash + Curved-Notch Header + 4 Tabs + Donate Modal
    root.innerHTML = [
      KuroWeb.SplashScreen.render(),
      KuroWeb.SiteHeader.render(),
      KuroWeb.OverviewTab.render(),
      KuroWeb.ProductTab.render(),
      KuroWeb.CommunityTab.render(),
      KuroWeb.InstallTab.render(),
      KuroWeb.DonateModal.render()
    ].join('\n');

    // 2. Mount each panel & tab module cleanly
    KuroWeb.SplashScreen.mount(ctx);
    KuroWeb.SiteHeader.mount(ctx);
    KuroWeb.OverviewTab.mount(ctx);
    KuroWeb.ProductTab.mount(ctx);
    KuroWeb.CommunityTab.mount(ctx);
    KuroWeb.InstallTab.mount(ctx);
    KuroWeb.DonateModal.mount(ctx);

    // 3. Wire cross-tab CTA buttons ([data-go-tab])
    document.querySelectorAll('[data-go-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchSiteTab(btn.getAttribute('data-go-tab'), true));
    });

    // 4. Initial i18n, theme & header pill alignment
    applySiteI18n();
    requestAnimationFrame(() => {
      KuroWeb.SiteHeader.setActiveTab('overview', false);
      KuroWeb.ProductTab.syncAllElastic(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
