// KuroLab Web Tab 4 — Cài đặt, Cấu hình & Ủng hộ (Install & Config)
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  function render() {
    return `
  <section id="page-install" class="kl-page">
    <div class="kl-container kl-stack-lg" style="max-width:940px;">
      <!-- Centered Download Hero -->
      <div class="kl-card kl-center-card" style="padding:38px 28px;">
        <h2 data-i18n="instTitle">Tải xuống &amp; Cài đặt KuroLab</h2>
        <p data-i18n="instDesc">Cài đặt 1-Click trực tiếp vào Antigravity Desktop — miễn phí, mã nguồn mở, có sẵn sao lưu khôi phục nguyên bản.</p>
        <div class="kl-cta-row">
          <a class="kl-btn-primary" href="https://github.com/DatNguyen0909/KuroLab/archive/refs/heads/main.zip" target="_blank" rel="noopener" data-i18n="instZip">⬇️ Tải gói cài đặt KuroLab (.ZIP)</a>
          <a class="kl-btn-ghost" href="https://github.com/DatNguyen0909/KuroLab" target="_blank" rel="noopener" data-i18n="instGh">⭐ Xem trên GitHub</a>
        </div>
      </div>

      <!-- 3-Step Install Guide -->
      <div class="kl-steps-grid">
        <div class="kl-step-card">
          <div class="kl-step-num" style="color:#38bdf8;" data-i18n="step1Num">BƯỚC 01</div>
          <div class="kl-step-title" data-i18n="step1Title">Giải nén gói tải về</div>
          <div class="kl-step-desc" data-i18n="step1Desc">Giải nén tệp <b>KuroLab-main.zip</b> vào một thư mục bất kỳ trên máy tính Windows của bạn.</div>
        </div>
        <div class="kl-step-card">
          <div class="kl-step-num" style="color:#c084fc;" data-i18n="step2Num">BƯỚC 02</div>
          <div class="kl-step-title" data-i18n="step2Title">Chạy install.bat</div>
          <div class="kl-step-desc" data-i18n="step2Desc">Chuột phải vào <b>install.bat</b> chọn <i>Run as Administrator</i> (gỡ sạch bất cứ lúc nào bằng <b>uninstall.bat</b>).</div>
        </div>
        <div class="kl-step-card">
          <div class="kl-step-num" style="color:#fbbf24;" data-i18n="step3Num">BƯỚC 03</div>
          <div class="kl-step-title" data-i18n="step3Title">Tùy chỉnh trong Settings</div>
          <div class="kl-step-desc" data-i18n="step3Desc">Mở lại Antigravity → <b>Settings → Custom theme</b> để chọn linh vật, nhạc nền, tiếng gõ &amp; độ tối nền.</div>
        </div>
      </div>

      <!-- System Requirements & Configuration -->
      <div class="kl-card">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <h3 style="font-size:16.5px; font-weight:800; color:#f8fafc;" data-i18n="cfgTitle">⚙️ Cấu hình &amp; Yêu cầu hệ thống</h3>
          <span class="kl-chip-muted" style="color:#38bdf8; font-family:monospace;" data-i18n="cfgBadge">Siêu nhẹ · 0 KB MP3</span>
        </div>
        <div class="kl-spec-grid">
          <div class="kl-spec-item">
            <div class="kl-spec-head" style="color:#fbbf24;" data-i18n="spec1H">💻 Hệ điều hành &amp; Ứng dụng</div>
            <div class="kl-spec-body" data-i18n="spec1B">Windows 10 / 11 (64-bit) · Đã cài đặt <b>Google Antigravity Desktop</b>.</div>
          </div>
          <div class="kl-spec-item">
            <div class="kl-spec-head" style="color:#38bdf8;" data-i18n="spec2H">⚡ Hiệu năng &amp; Dung lượng</div>
            <div class="kl-spec-body" data-i18n="spec2B">Tổng gói ~2.2 MB · Âm thanh Web Audio API thuần thuật toán (<b>0 KB MP3</b>, &lt;1% CPU, không ngốn RAM).</div>
          </div>
          <div class="kl-spec-item">
            <div class="kl-spec-head" style="color:#34d399;" data-i18n="spec3H">🛡️ An toàn &amp; Sao lưu tự động</div>
            <div class="kl-spec-body" data-i18n="spec3B">Tự động tạo bản sao lưu <code>app.asar.bak</code> trước khi đóng gói. Chạy <code>uninstall.bat</code> để về nguyên bản 100%.</div>
          </div>
          <div class="kl-spec-item">
            <div class="kl-spec-head" style="color:#c084fc;" data-i18n="spec4H">🎛️ Tùy biến trong Settings</div>
            <div class="kl-spec-body" data-i18n="spec4B">24 chủ đề · 144 SVG · Auto-Season 9 mùa · Dark/Light · Độ mờ nền (Dim) · Sidebar kính mờ · Trộn 4 âm thiên nhiên.</div>
          </div>
        </div>
      </div>

      <!-- Donate & Support Card -->
      <div class="kl-donate-banner">
        <div style="display:flex; flex-direction:column; gap:6px; max-width:560px;">
          <div style="font-size:18px; font-weight:800; color:#f8fafc;" data-i18n="donCardTitle">💙 Mời tác giả một ly cà phê phin!</div>
          <div style="font-size:13.5px; line-height:1.6; color:#94a3b8;" data-i18n="donCardDesc">
            KuroLab là dự án tâm huyết hoàn toàn miễn phí. Nếu những chú linh vật và giai điệu này giúp bạn làm việc vui hơn mỗi ngày, bạn có thể ủng hộ để mình tiếp tục ra thêm nhiều chủ đề mới!
          </div>
        </div>
        <button type="button" class="kl-btn-donate" id="donate-btn">☕ Donate</button>
      </div>
    </div>
  </section>`;
  }

  function mount() {
    const donateBtn = document.getElementById('donate-btn');
    if (donateBtn && KuroWeb.DonateModal) {
      donateBtn.addEventListener('click', () => KuroWeb.DonateModal.open());
    }
  }

  KuroWeb.InstallTab = { render, mount };
})(window);
