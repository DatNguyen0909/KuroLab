// KuroLab Web Tab 1 — Tổng quan & Giới thiệu (Overview)
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  function render() {
    const compareHtml = KuroWeb.BeforeAfterSlider ? KuroWeb.BeforeAfterSlider.render() : '';
    return `
  <section id="page-overview" class="kl-page active">
    <div class="kl-container kl-stack-xl">
      <!-- Clean Hero -->
      <div class="kl-hero">
        <h1>
          <span data-i18n="heroLead">Biến góc code Antigravity thành </span><span class="kl-grad-text" data-i18n="heroAccent">Phòng Studio Chibi sống động</span>
        </h1>
        <p data-i18n="heroDesc">
          Thêm linh vật Chibi tương tác, giai điệu thư giãn và tiếng gõ phím theo tâm trạng mỗi ngày — tích hợp gọn gàng ngay trong Settings gốc của Antigravity.
        </p>
        <div class="kl-cta-row">
          <button type="button" class="kl-btn-primary" data-go-tab="install" data-i18n="ctaInstall">⬇️ Tải xuống &amp; Cài đặt 1-Click</button>
          <button type="button" class="kl-btn-ghost" data-go-tab="product" data-i18n="ctaStudio">🎮 Mở Live Studio thử ngay</button>
        </div>
      </div>

      <!-- Real Before / After Swipe Comparison Panel -->
      ${compareHtml}

      <!-- Zig-Zag Block 1: Native Settings Add-in -->
      <div class="kl-zigzag">
        <div class="kl-col-5">
          <div class="kl-eyebrow sky" data-i18n="zz1Tag">Tích hợp trực tiếp vào Settings</div>
          <h2 data-i18n="zz1Title">Mở Cài đặt gốc của Antigravity — chọn chủ đề chỉ trong 1 chạm</h2>
          <p data-i18n="zz1P1">
            KuroLab được gắn trực tiếp thành mục <b>Custom theme</b> ngay trong thanh <b>Settings</b> quen thuộc của Antigravity Desktop — không cần mở thêm phần mềm thứ ba, không chạy ngầm nặng máy.
          </p>
          <p data-i18n="zz1P2">
            Bạn có thể chuyển đổi nhanh giữa 24 linh vật, bật tự động theo mùa (Auto-Season), chỉnh độ mờ nền (Dim), kính mờ Sidebar hoặc âm lượng ngay tại một nơi duy nhất.
          </p>
        </div>
        <div class="kl-col-7">
          <div class="kl-media-card">
            <img src="./assets/showcase/settings-addin.jpg" alt="KuroLab Custom Theme inside Antigravity Settings" />
          </div>
        </div>
      </div>

      <!-- Zig-Zag Block 2: Mood Audio & Keystroke Engine -->
      <div class="kl-zigzag">
        <div class="kl-col-7">
          <div class="kl-audio-card">
            <div class="kl-audio-head">
              <div>
                <div class="kl-audio-sub">Mood Audio &amp; Keystroke Engine · 0 KB MP3</div>
                <div class="kl-audio-title" data-i18n="audioCardTitle">24 Nhạc Nền · 24 Nhịp Gõ · 4 Âm Thiên Nhiên</div>
              </div>
              <div class="kl-eq" aria-hidden="true">
                <span style="height:24px; background:#38bdf8; animation-delay:0s"></span>
                <span style="height:32px; background:#c084fc; animation-delay:0.18s"></span>
                <span style="height:20px; background:#fbbf24; animation-delay:0.35s"></span>
                <span style="height:28px; background:#34d399; animation-delay:0.5s"></span>
                <span style="height:16px; background:#f472b6; animation-delay:0.65s"></span>
              </div>
            </div>
            <div class="kl-mood-tags">
              <span class="kl-mood-tag" data-i18n="mood1">☕ Cà phê sáng · Đàn Tranh &amp; Sáo</span>
              <span class="kl-mood-tag" data-i18n="mood2">🐱 Đêm tập trung · Lo-Fi &amp; Phím PBT</span>
              <span class="kl-mood-tag" data-i18n="mood3">💘 Nhẹ nhàng · Accordion Pháp</span>
              <span class="kl-mood-tag" data-i18n="mood4">🦊 Cảm hứng · Shamisen Naruto</span>
              <span class="kl-mood-tag" data-i18n="mood5">⛄ Ấm cúng · Piano Lò Sưởi</span>
            </div>
            <div class="kl-ambient-grid">
              <div class="kl-amb-pill sky" data-i18n="amb1">🌧️ Mưa rơi</div>
              <div class="kl-amb-pill amber" data-i18n="amb2">🔥 Lửa trại</div>
              <div class="kl-amb-pill teal" data-i18n="amb3">🌊 Sóng biển</div>
              <div class="kl-amb-pill purple" data-i18n="amb4">☁️ Tiếng ồn êm</div>
            </div>
          </div>
        </div>
        <div class="kl-col-5">
          <div class="kl-eyebrow amber" data-i18n="zz2Tag">Âm Nhạc &amp; Nhịp Gõ Theo Tâm Trạng</div>
          <h2 data-i18n="zz2Title">Chọn đúng giai điệu &amp; tiếng phím cho tâm trạng làm việc mỗi ngày</h2>
          <p data-i18n="zz2P1">
            Buổi sáng tỉnh táo cùng tiếng đá lách cách ly cà phê phin và Đàn Tranh dịu dàng. Buổi tối tập trung sâu với tiếng phím cơ PBT trầm êm hòa cùng mưa rơi ngoài cửa sổ. Cuối tuần thư giãn bên sóng biển và điệu Ukulele vui tươi.
          </p>
          <p data-i18n="zz2P2">
            Tất cả được tổng hợp trực tiếp bằng Web Audio API (<b>0 KB MP3</b>), giúp mỗi giờ làm việc của bạn nhẹ nhàng, thoải mái và đầy cảm hứng hơn mỗi ngày.
          </p>
        </div>
      </div>

      <!-- Zig-Zag Block 3: 24 Handcrafted Mascot & Theme Presets -->
      <div class="kl-zigzag">
        <div class="kl-col-5">
          <div class="kl-eyebrow purple" data-i18n="zz3Tag">Bộ sưu tập 24 Chủ đề &amp; Linh vật</div>
          <h2 data-i18n="zz3Title">Tùy chọn 24 phong cách riêng biệt — mỗi ngày một cảm hứng mới</h2>
          <p data-i18n="zz3P1">
            Từ <b>Cà Phê Sài Gòn</b>, <b>Mèo Than Lo-Fi</b>, <b>Thanh Long Ngọc Bích</b> đến <b>Phi Hành Gia</b>, <b>Hồ Ly Chibi</b> hay <b>Capybara Onsen</b> — mỗi chủ đề đều đi kèm bảng màu, khung bong bóng chat, 6 trạng thái SVG sống động và bản nhạc nền riêng.
          </p>
          <p data-i18n="zz3P2">
            Hỗ trợ thêm chế độ <b>Tự động theo mùa (Auto-Season)</b> tự đổi giao diện theo 9 dịp lễ trong năm (Tết, Valentine, Hạ, Trung Thu, Halloween, Noel...).
          </p>
          <div style="padding-top:6px;">
            <button type="button" class="kl-btn-ghost" data-go-tab="product" data-i18n="zz3Cta">🎮 Dùng thử ngay cả 24 chủ đề →</button>
          </div>
        </div>
        <div class="kl-col-7">
          <div class="kl-media-card">
            <img src="./assets/showcase/themes-24-presets.jpg" alt="24 KuroLab Chat Bubbles and Mascot Theme Presets" />
          </div>
        </div>
      </div>
    </div>
  </section>`;
  }

  function mount() {
    if (KuroWeb.BeforeAfterSlider) KuroWeb.BeforeAfterSlider.mount();
  }

  KuroWeb.OverviewTab = { render, mount };
})(window);
