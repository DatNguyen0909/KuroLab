// KuroLab Web Panel — Interactive Real Before / After Swipe Comparison
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  function render() {
    return `
      <div>
        <div class="kl-compare-head">
          <span class="kl-chip-muted" data-i18n="cmpBefore">◀ Antigravity mặc định (Chưa cài)</span>
          <span class="kl-compare-hint" data-i18n="cmpHint">↔️ Kéo thanh trượt giữa ảnh để so sánh thực tế</span>
          <span class="kl-chip-gold" data-i18n="cmpAfter">✨ Sau khi cài KuroLab ▶</span>
        </div>
        <div class="kl-compare-wrap" id="compareWrap" style="--split: 42%;">
          <div class="kl-compare-layer">
            <img src="./assets/showcase/after-kurolab.jpg" alt="After installing KuroLab" />
          </div>
          <div class="kl-compare-layer kl-compare-before">
            <img src="./assets/showcase/before-antigravity.jpg" alt="Default Antigravity before KuroLab" />
          </div>
          <div class="kl-compare-divider">
            <div class="kl-compare-knob">↔</div>
          </div>
        </div>
      </div>`;
  }

  function mount() {
    const compareWrap = document.getElementById('compareWrap');
    if (!compareWrap) return;
    let dragging = false;
    const setSplit = (clientX) => {
      const r = compareWrap.getBoundingClientRect();
      const pct = Math.max(3, Math.min(97, ((clientX - r.left) / r.width) * 100));
      compareWrap.style.setProperty('--split', pct.toFixed(1) + '%');
    };
    compareWrap.addEventListener('pointerdown', (e) => {
      dragging = true;
      compareWrap.setPointerCapture(e.pointerId);
      setSplit(e.clientX);
    });
    compareWrap.addEventListener('pointermove', (e) => { if (dragging) setSplit(e.clientX); });
    compareWrap.addEventListener('pointerup', () => { dragging = false; });
    compareWrap.addEventListener('pointercancel', () => { dragging = false; });
  }

  KuroWeb.BeforeAfterSlider = { render, mount };
})(window);
