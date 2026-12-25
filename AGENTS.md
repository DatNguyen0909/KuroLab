# Quy tắc Làm việc & Bảo trì Dự án KuroLab

Tệp này quy định các nguyên tắc bắt buộc cho mọi phiên làm việc trên dự án **KuroLab** (Chibi Coding Companions & Custom Theme Engine cho Antigravity).

---

## 1. Quy tắc Bắt buộc về Tài liệu Dự án (`README.md` & `docs/`)

Bộ tài liệu là nền tảng kiến trúc và chuẩn mỹ thuật của dự án. **Không bao giờ bỏ quên cập nhật tài liệu:**

1. **Tra cứu trước khi làm:** Khi bắt đầu nâng cấp linh vật, thêm chủ đề mới hoặc sửa lỗi hiển thị/âm thanh, ưu tiên đọc `docs/ARCHITECTURE.md`, `docs/UI_DESIGN_SYSTEM.md`, `docs/MASCOTS_AUDIT.md` và `docs/AUDIO_AUDIT.md` để bám đúng chuẩn chung.
2. **Cập nhật liên tục `docs/ROADMAP.md`, `docs/MASCOTS_AUDIT.md` & `docs/AUDIO_AUDIT.md`:** Đánh dấu `[x]` ngay sau khi hoàn thành từng linh vật, bản nhạc hoặc tính năng.
3. **Cập nhật `docs/ARCHITECTURE.md` & `README.md` sau mỗi thay đổi lớn:**
   - Khi thêm/đổi chủ đề, trạng thái SVG, âm thanh hoặc luồng đóng gói → cập nhật đồng bộ vào `docs/ARCHITECTURE.md` và bảng showcase song ngữ Anh–Việt trong `README.md`.

---

## 2. Quy chuẩn Kỹ thuật & Kiến trúc Cốt lõi

- **Kiến trúc MVVM (`src/`):**
  - `src/models/`: Dữ liệu thuần (Single Source of Truth — `themes.js`, `backgrounds.js`, `decor.js`). Không chứa logic DOM.
  - `src/services/`: Lưu trữ (`storageService.js`), nhận diện môi trường (`environmentService.js`), điều phối lõi Web Audio (`soundService.js` ~396 dòng) và thư mục phân hệ `src/services/audio/` (`instruments/core.js`, `instruments/acoustic.js`, `keystrokes.js`, `ambientMixer.js`, và 24 tệp `bgm/<theme-id>.js`).
  - `src/viewmodels/`: Quản lý trạng thái & phản ứng (`themeViewModel.js`).
  - `src/views/`: Render DOM & CSS tách biệt (`backgroundView.js`, `chatView.js`, `settingsView.js`, `styles/*.css`).
  - `src/app.js`: Điểm khởi chạy và điều phối vòng lặp.
- **Quy chuẩn đặt tên File & Thư mục:**
  - Thư mục linh vật trong `stickers/` và mã `themeId`: dùng **`kebab-case`** (ví dụ: `saigon-coffee`, `jade-dragon`, `onsen-capybara`).
  - Mỗi thư mục linh vật có đúng **6 tệp SVG chuẩn**: `idle.svg`, `action.svg`, `typing.svg`, `thinking.svg`, `done.svg`, `pet.svg`.
  - Tệp JS trong `src/` dùng `camelCase` theo quy ước hiện hành (`chatView.js`, `themeViewModel.js`); tệp CSS dùng `kebab-case` (`base.css`, `mascots.css`, `settings.css`).
- **Tương thích ngược ID chủ đề:** Không xóa hoặc đổi `themeId` đã phát hành nếu chưa map vào `LEGACY_THEME_MAP` trong `src/models/themes.js` (ưu tiên giữ nguyên `id` và chỉ cập nhật tên hiển thị/đồ họa).
- **Đa ngôn ngữ EN / VI:** Mọi tên chủ đề, mô tả chuyển động, câu chào, trạng thái AI và nhãn UI trong `themes.js`, `soundService.js`, `settingsView.js` phải có đủ cả **Tiếng Việt** và **English**.
- **Luôn build lại `clean_bundle.js`:** Sau bất kỳ thay đổi nào trong `stickers/` hoặc `src/`, bắt buộc chạy `node build_bundle.js` để kiểm tra đóng gói sạch không lỗi cú pháp (đặc biệt lưu ý ký tự `&` trong SVG phải là `&amp;` hoặc tránh dùng trần để không vỡ XML).

---

## 3. Quy chuẩn Mỹ thuật SVG v2 & Cổng Kiểm duyệt (Làm đúng ngay từ đầu)

- **Audit & Pilot trước khi nhân rộng:** Trước khi nâng cấp hàng loạt nhiều linh vật hoặc thay đổi lớn về Art Style / UI → **bắt buộc gửi bản Audit ngắn gọn và làm mẫu 1 linh vật hoàn chỉnh (Pilot)** để người dùng duyệt trực tiếp trước khi triển khai 23 linh vật còn lại.
- **Chuẩn Chibi Vector cao cấp (SVG v2 — chi tiết tại `docs/UI_DESIGN_SYSTEM.md`):**
  - **Colored Lineart:** Không dùng nét viền đen/xám cứng lạc tông; dùng màu viền đậm cùng tông với khối màu bên trong, độ dày tinh tế (`1.2–1.8px`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
  - **Chiều sâu đa lớp:** Kết hợp `linearGradient` / `radialGradient` đa điểm dừng, lớp đổ bóng mềm (ambient shadow), mảng highlight/rim-light và bóng tiếp đất dưới chân linh vật.
  - **Biểu cảm & Mắt Chibi có hồn:** Mắt có gradient mống mắt, đồng tử rõ và ít nhất 2 đốm sáng (catchlight); má hồng chuyển sắc mềm.
  - **Chống chuyển động ngang kì cục (`action.svg` — `260×95`):**
    - Không trượt tuyến tính (`linear translateX`) cứng như hình cắt giấy từ mép trái sang mép phải.
    - Bắt buộc thiết kế **kịch bản 3 nhịp** có đường cong quỹ đạo, độ nảy/vỗ cánh, điểm dừng tương tác đặc trưng của nhân vật và nhịp thở môi trường (mây, đèn lồng, khói, ánh sáng).
    - Không để nhân vật bị cắt cụt đột ngột ở biên `clipPath` (`y=0..72` hoặc `0..95`); mọi điểm xuất hiện/biến mất phải có fade mượt.
- **Cổng kiểm duyệt trực quan trước khi bàn giao:** Mọi thay đổi SVG phải được kiểm tra XML hợp lệ, không bị vỡ `viewBox` (`120×120` cho 5 trạng thái chính, `260×95` cho `action.svg`), không lỗi `transform-origin` gây lệch tâm xoay, và kiểm tra hiển thị trực tiếp qua trình duyệt / `index.html`.
- **Chuẩn Âm thanh BGM v2 (chi tiết tại `docs/AUDIO_AUDIT.md`):**
  - Bản `black-cat` (144 bước, *Ebb & Flow*, 2 ô lắng đọng khép vòng không giật) là **Pilot #1** cho chất lượng chuyển đoạn & vòng lặp, nhưng **KHÔNG sao chép logic hòa âm/cấu trúc của Mèo Than sang các thể loại khác** — mỗi chủ đề phải giữ đúng bản sắc style riêng (Lo-Fi, Jazz, 8-Bit, Dân ca, Waltz, Sci-Fi, v.v.).
  - Triển khai theo **từng đợt nhỏ 2–3 chủ đề/lượt**, dựng bản nghe thử tương tác duyệt trực tiếp trước khi cập nhật vào từng tệp `src/services/audio/bgm/<theme-id>.js` (và bổ sung nhạc cụ mới vào `src/services/audio/instruments/acoustic.js` nếu cần).
- **Git Commit:** Viết commit message bằng **tiếng Việt**, phân loại rõ ràng (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`).

---

## 4. Antigravity Plugins & Skills cần cài đặt (Đồng bộ máy cá nhân)

Dự án **KuroLab** chỉ sử dụng các **skill built-in mặc định** của Antigravity, **không yêu cầu cài thêm plugin ngoài**. Khi mở dự án trên máy cá nhân và `git pull` về, AI sẽ tự động đọc tệp `AGENTS.md` này.
