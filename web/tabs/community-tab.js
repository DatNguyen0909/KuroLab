// KuroLab Web Tab 3 — Cộng đồng (Community — Coming Soon)
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  function render() {
    return `
  <section id="page-community" class="kl-page">
    <div class="kl-container">
      <div class="kl-card kl-center-card" style="padding:56px 28px;">
        <span class="kl-soon-pill" style="font-size:12px; padding:4px 12px;">🌐 Coming Soon</span>
        <h2 data-i18n="commTitle">Cộng đồng KuroLab</h2>
        <p data-i18n="commDesc">Sắp ra mắt: Thư viện Theme cộng đồng, bình chọn linh vật mới và không gian chia sẻ góc setup Antigravity cùng anh em dev.</p>
        <div class="kl-cta-row">
          <button type="button" class="kl-btn-ghost" data-go-tab="product" data-i18n="ctaStudio">🎮 Mở Live Studio thử ngay</button>
          <a class="kl-btn-primary" href="https://github.com/DatNguyen0909/KuroLab" target="_blank" rel="noopener" data-i18n="commGh">⭐ Theo dõi trên GitHub</a>
        </div>
      </div>
    </div>
  </section>`;
  }

  function mount() {}

  KuroWeb.CommunityTab = { render, mount };
})(window);
