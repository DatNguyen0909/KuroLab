# Lộ trình Phát triển (Roadmap) — KuroLab

Tài liệu theo dõi các giai đoạn đã hoàn thành, đợt nâng cấp mỹ thuật SVG v2 hiện tại và kế hoạch mở rộng của **KuroLab**.

---

## Phase 1: Nền tảng Custom Theme Engine & Kiến trúc MVVM ✅ *(Hoàn thành)*
- [x] Xây dựng kiến trúc MVVM tách biệt (`models/`, `services/`, `viewmodels/`, `views/`).
- [x] Trình đóng gói tự động `build_bundle.js` → `clean_bundle.js` và bộ cài 1-Click `install.bat` / `uninstall.bat` qua `repack_asar.js`.
- [x] Hỗ trợ đầy đủ Dark & Light Mode, độ tối nền, ảnh nền tùy chỉnh, lưu trữ bền vững và song ngữ Anh – Việt.

## Phase 2: Bộ sưu tập 24 Linh vật, 6 Trạng thái SVG & Studio Audio `0 KB MP3` ✅ *(Hoàn thành)*
- [x] Phát triển 24 chủ đề linh vật với 6 trạng thái SVG (`idle`, `action`, `typing`, `thinking`, `done`, `pet` — tổng 144 file SVG).
- [x] Tích hợp lịch đồng bộ tự động 9 Mùa & Lễ hội (`Auto-Season`).
- [x] Xây dựng `soundService.js` tổng hợp 24 bộ tiếng gõ phím, nhạc nền Studio BGM và chuông báo AI hoàn thành bằng Web Audio API.
- [x] Trang xem trước tương tác trực tiếp `index.html` trên GitHub Pages.

## Phase 3: Chuẩn hóa Tài liệu (`AGENTS.md` + `docs/`) & Nâng cấp Mỹ thuật SVG v2 🚧 *(Đang triển khai)*
- [x] **3.1 — Chuẩn hóa hệ thống tài liệu & quy tắc Agent:** Hoàn thiện `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/UI_DESIGN_SYSTEM.md`, `docs/ROADMAP.md`, `docs/MASCOTS_AUDIT.md` theo chuẩn dự án `KuroStudio`.
- [x] **3.2 — Pilot #1 (`saigon-coffee` → Chim Lạc Cà Phê ★):** Đã chuyển đổi sang **Chim Lạc Việt Nam** (tông vàng & đỏ nhạt, uống cà phê phin + hút thuốc lào) trọn bộ 6 SVG theo chuẩn **SVG v2**, cập nhật theme/background/decor/sound *(chờ người dùng duyệt style trước khi nhân rộng 23 con còn lại)*.
- [x] **3.3 — Nâng cấp nhóm ưu tiên cao (SVG mỏng & chuyển động ngang đơn giản):** `onsen-capybara`, `matcha-panda` (đã nâng cấp trọn bộ 12 SVG theo chuẩn Style Mẫu 1).
- [ ] **3.4 — Nâng cấp đồng bộ 21 linh vật còn lại sang chuẩn SVG v2 & kịch bản 3 nhịp `action.svg`:** Đã xong đợt 1 (`jade-dragon`, `black-cat`, `code-cat`), đợt 2 (`tet-lion`, `noel-snowman`, `fire-phoenix`, `fox-chibi`), đợt 3 (`space-astronaut`, `moon-witch`, `ocean-shark`, `sakura-bunny`) & đợt 4 (`wise-owl`, `ice-penguin`, `ai-robot`, `cloud-whale`, `halloween-pumpkin`) — **16/21**.
- [x] **3.5 — Cập nhật đồng bộ `README.md` (24 chủ đề / 144 SVG) và trang preview `index.html` (giao diện PRO + Flash Intro trượt ngang).**

## Backlog 📋 *(Dự kiến)*
- [ ] Chế độ xem trước từng trạng thái (`idle / action / typing / thinking / done / pet`) nhanh ngay trên `index.html` để tiện QA.
- [ ] Tối ưu hóa bộ lọc chủ đề theo nhóm (Việt Nam, Lễ hội, Chill, Công nghệ, Huyền ảo) trong Settings.
