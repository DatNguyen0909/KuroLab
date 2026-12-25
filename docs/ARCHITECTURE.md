# Kiến trúc & Quy chuẩn Kỹ thuật KuroLab

Tài liệu này mô tả kiến trúc phần mềm MVVM, hệ thống tài nguyên linh vật 6 trạng thái SVG, bộ tổng hợp âm thanh Web Audio không dùng MP3 và luồng đóng gói vào Antigravity của dự án **KuroLab**.

---

## 1. Mô hình Kiến trúc MVVM (`src/`)

Mã nguồn giao diện và logic được tách thành 4 tầng rõ ràng và gộp tự động bằng `build_bundle.js` thành 1 IIFE duy nhất (`clean_bundle.js`):

1. **`src/models/` (Model — Single Source of Truth):**
   - `themes.js`: Khai báo toàn bộ 24 chủ đề (`THEME_DEFINITIONS`), bản đồ tương thích ngược (`LEGACY_THEME_MAP`), lịch tự động theo mùa (`resolveSeasonalTheme`), nhãn trạng thái AI (`AI_STATUS_LABELS`) và hợp nhất với `STICKERS` thành `THEMES`.
   - `backgrounds.js`: Bảng màu nền gradient & lớp kính mờ sidebar (`THEME_BG`, `THEME_PANEL`, `THEME_BG_LIGHT`, `THEME_PANEL_LIGHT`) cho cả Dark Mode và Light Mode.
   - `decor.js`: Họa tiết SVG nền tĩnh/động theo chủ đề và cấu hình hạt bay môi trường (`bokeh`, `char`, `dot`).
2. **`src/services/` (Services):**
   - `storageService.js`: Đồng bộ cấu hình người dùng giữa `localStorage` và tệp `storage.json` của Electron trên ổ đĩa.
   - `environmentService.js`: Nhận diện Dark/Light mode của Antigravity, lọc bỏ portal/tooltip để tránh gắn nhầm sticker, và reset vòng lặp SVG khi cần.
   - `soundService.js`: Bộ tổng hợp Web Audio API (`0 KB MP3`) tái tạo nhạc cụ thực tế (Piano, Guitar, Đàn Tranh, Đàn Hạc, Sáo, Chiptune...) cho 24 bộ tiếng gõ phím, nhạc nền Studio BGM (đang nâng cấp lên chuẩn **Audio v2** theo `docs/AUDIO_AUDIT.md` — đa phong cách, vòng lặp vô tận không giật) và chuông báo AI hoàn thành.
3. **`src/viewmodels/` (ViewModel):**
   - `themeViewModel.js`: Quản lý trạng thái chủ đề đang chọn, ngôn ngữ EN/VI, chế độ Auto-Season, độ tối nền, trạng thái gõ phím (`typing` / `typing-fast` / `pause`), trạng thái AI (`thinking` / `done`) và tương tác xoa đầu (`pet`).
4. **`src/views/` (View & Styles):**
   - `backgroundView.js`: Render `#ag-custom-bg`, `#ag-ambient-glow`, `#ag-time-tint`, `#ag-custom-overlay`, `#ag-custom-decor`.
   - `chatView.js`: Gắn sticker lên bong bóng chat và khung nhập liệu, điều phối 6 trạng thái SVG, phát hạt gõ phím, bong bóng suy nghĩ và hiệu ứng hover.
   - `settingsView.js`: Hook mục **Custom theme** trong Settings của Antigravity, hiển thị lưới thẻ chủ đề song ngữ EN/VI.
   - `styles/base.css`, `mascots.css`, `settings.css`: Hệ thống CSS tách biệt theo nhiệm vụ.
5. **`src/app.js`:** Khởi chạy MVVM, đăng ký `MutationObserver` và vòng lặp đồng bộ DOM an toàn.

---

## 2. Hệ thống 6 Trạng thái Linh vật SVG (`stickers/<theme-id>/`)

Mỗi chủ đề gồm đúng **6 tệp SVG hoạt ảnh tự chạy bằng CSS `@keyframes` bên trong**:

| Tệp SVG | Kích thước `viewBox` | Vai trò hiển thị |
|---|---|---|
| `idle.svg` | `0 0 120 120` | Trạng thái nghỉ + tiểu phẩm tự diễn mỗi ~15 giây |
| `action.svg` | `0 0 260 95` | Sân khấu ngang toàn cảnh khi rê chuột vào bong bóng chat / khung nhập / thẻ chủ đề |
| `typing.svg` | `0 0 120 120` | Phản ứng sinh động khi người dùng đang gõ phím |
| `thinking.svg` | `0 0 120 120` | Trạng thái đồng hành khi AI đang suy nghĩ / xử lý |
| `done.svg` | `0 0 120 120` | Hoạt ảnh ăn mừng khi AI hoàn thành câu trả lời |
| `pet.svg` | `0 0 120 120` | Phản ứng thích thú khi người dùng bấm xoa đầu linh vật |

---

## 3. Luồng Đóng gói & Cài đặt (Build & Deploy Pipeline)

1. **`node build_bundle.js`:**
   - Tự động quét toàn bộ thư mục con trong `stickers/`, mã hóa từng tệp `.svg` sang `data:image/svg+xml;base64,...` (tự động xử lý ký tự `&` trần nếu có).
   - Gộp 3 tệp CSS (`base.css`, `mascots.css`, `settings.css`) và 11 module JS theo đúng thứ tự phụ thuộc.
   - Xuất ra tệp tự chứa **`clean_bundle.js`**.
2. **`repack_asar.js` / `install.bat`:**
   - Sao lưu an toàn `app.asar` gốc sang `app.asar.bak`.
   - Tiêm `clean_bundle.js` vào preload của Antigravity, tính lại SHA-256 integrity và đóng gói `app.asar` chuẩn căn lề 4-byte.
3. **`index.html`:**
   - Trang Web Xem trước Tương tác trực tiếp (GitHub Pages & local preview) cho phép kiểm duyệt trực quan toàn bộ 24 chủ đề, 6 trạng thái SVG, Dark/Light mode và nhạc nền trước khi cài đặt.
