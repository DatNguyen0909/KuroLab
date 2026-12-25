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

## Phase 3: Chuẩn hóa Tài liệu (`AGENTS.md` + `docs/`) & Nâng cấp Mỹ thuật SVG v2 ✅ *(Hoàn thành)*
- [x] **3.1 — Chuẩn hóa hệ thống tài liệu & quy tắc Agent:** Hoàn thiện `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/UI_DESIGN_SYSTEM.md`, `docs/ROADMAP.md`, `docs/MASCOTS_AUDIT.md` theo chuẩn dự án `KuroStudio`.
- [x] **3.2 — Pilot #1 (`saigon-coffee` → Chim Lạc Cà Phê ★):** Đã chuyển đổi sang **Chim Lạc Việt Nam** (tông vàng & đỏ nhạt, uống cà phê phin + hút thuốc lào) trọn bộ 6 SVG theo chuẩn **SVG v2**, cập nhật theme/background/decor/sound *(chờ người dùng duyệt style trước khi nhân rộng 23 con còn lại)*.
- [x] **3.3 — Nâng cấp nhóm ưu tiên cao (SVG mỏng & chuyển động ngang đơn giản):** `onsen-capybara`, `matcha-panda` (đã nâng cấp trọn bộ 12 SVG theo chuẩn Style Mẫu 1).
- [x] **3.4 — Nâng cấp đồng bộ 21 linh vật còn lại sang chuẩn SVG v2 & kịch bản 3 nhịp `action.svg`:** Hoàn tất toàn bộ **21/21** qua 5 đợt (tổng **24/24 linh vật** có kịch bản 3 nhịp hài hước chuẩn `y=0..71` + SFX tiếng Anh).
- [x] **3.5 — Cập nhật đồng bộ `README.md` (24 chủ đề / 144 SVG) và trang preview `index.html` (giao diện PRO + Flash Intro trượt ngang).**

## Phase 4: Nâng cấp Âm thanh BGM v2 (Đa phong cách & Vòng lặp vô tận) ✅ *(Hoàn thành 24/24)*
- [x] **4.1 — Pilot #1 (`black-cat` — Dạ Khúc Đêm Mưa) & Chuẩn hóa `docs/AUDIO_AUDIT.md`:** Nâng cấp `black-cat` lên cấu trúc 5 phần 144 bước (~41s) theo kỹ thuật Nocturne *Ebb & Flow* (Tĩnh lặng → Ấm áp → Khoảng thở → Nở rộ êm → 2 ô Lắng đọng khép vòng không giật). Chốt quy tắc: mỗi chủ đề giữ đúng bản sắc style riêng (không sao chép logic Mèo Than sang style khác).
- [x] **4.2.1 — Đợt 1 (`code-cat` & `moon-witch`):** Nâng cấp `code-cat` lên 128 bước (4/4 Lo-Fi Micro-Swing · 28.2s) và `moon-witch` lên 96 bước (3/4 Fantasy Waltz · 23.0s).
- [x] **4.2.2 — Đợt 2 (`jade-dragon` & `gangster-pawn`):** Nâng cấp `jade-dragon` lên 128 bước (100% Acoustic Cổ Tranh + Sáo Tre trầm ấm · 34.6s) và `gangster-pawn` lên 96 bước (12/8 Noir Jazz Quartet + Saxophone lưỡi gà `WaveShaper` điểm nhấn · 23.0s).
- [x] **4.2.3 — Đợt 3 (`pixel-knight` & `summer-corgi`):** Nâng cấp `pixel-knight` lên 128 bước (16 ô Nintendo 8-bit liền mạch `A1–A2–B–A3` · 18.6s) và `summer-corgi` lên 128 bước (Tropical Acoustic Ukulele + Guitar + Rosewood Marimba · 27.5s).
- [x] **4.2.4 — Đợt 4 (`saigon-coffee` & `space-astronaut`):** Nâng cấp `saigon-coffee` (*Bèo Dạt Mây Trôi ★* 128 bước 100% Acoustic Đàn Tranh + Sáo Trúc · 35.8s) và `space-astronaut` (*Tinh Vân Mơ Màng* 128 bước Cosmic Sci-Fi Ambient · 28.2s).
- [x] **4.2.5 — Đợt 5 (`sakura-bunny` & `ai-robot`):** Nâng cấp `sakura-bunny` (*Gió Hoa Anh Đào* 128 bước Japanese Koto × Hộp Nhạc × Ghibli Bunny-Hop · 27.5s) và `ai-robot` (*Nhịp Đập Neon* 128 bước Cyber-Chill Dialogue & Zero-G Matrix · 21.5s).
- [x] **4.2.6 — Đợt 6 (`onsen-capybara` & `halloween-pumpkin`) + Tách mô-đun Audio:** Tách `soundService.js` thành lõi 396 dòng + phân hệ `src/services/audio/` (nhạc cụ, phím, ambient, 24 tệp BGM); nâng cấp `onsen-capybara` (*Suối Nóng Yuzu* 128 bước Chill Onsen Spa & Sáo Trúc quãng cao · 30.1s) và `halloween-pumpkin` (*Đêm Trăng Máu* 96 bước Coraline 3/4 Music-Box & Pizzicato Waltz liền mạch · 21.9s).
- [x] **4.2.7 — Đợt 7 (`matcha-panda` & `cloud-whale`):** Nâng cấp `matcha-panda` (*Trà Chiều Rừng Trúc* 128 bước Tỳ Bà Luân Chỉ + Mõ Tre + Sáo Địch Tử đối đáp · 26.2s) và `cloud-whale` (*Biển Mây Hoàng Hôn* 96 bước 3/4 Ghibli Lullaby `Fm6` & tiếng Cá Voi trời · 25.4s).
- [x] **4.2.8 — Đợt 8 (`wise-owl` & `fire-phoenix`):** Nâng cấp `wise-owl` (*Đêm Thư Viện Cổ* 128 bước Cổ Phong Nho Giáo Vũ Điều Am · Cổ Cầm + Cổ Tranh + Sáo Trúc · 34.6s) và `fire-phoenix` (*Phượng Hoàng Niết Bàn* 128 bước Cổ Phong Tiên Hiệp Vũ Điều Dm · Cổ Tranh + Trống trầm + Sáo Phượng Hoàng · 30.7s).
- [x] **4.2.9 — Đợt 9 (`ocean-shark` & `ice-penguin`):** Nâng cấp `ocean-shark` (*Sóng Biển Sâu* 128 bước Vực Thẳm Phrygian C–Db *Subnautica × Jaws* + Sonar · 30.7s) và `ice-penguin` (*Tuyết Rơi Bắc Cực* 128 bước Cánh Cụt Lạch Bạch & Đêm Cực Quang · 27.5s), tổng hoàn thành **19/24** bản BGM v2.
- [x] **4.2.10 — Đợt 10 (`valentine-cupid` & `fox-chibi`):** Nâng cấp `valentine-cupid` (*Bản Tình Ca Ngọt* 96 bước 3/4 Sweet Chanson d'Amour · Accordion Musette nhung + Guitar nilon + Celesta · 24.5s) và `fox-chibi` (*Hoàng Hôn Đền Inari* 128 bước Naruto Kitsune OST · Shamisen + Taiko + Sáo Nhật gắn kết 4 hồi · 28.2s), tổng hoàn thành **21/24** bản BGM v2.
- [x] **4.2.11 — Đợt 11 (Đợt cuối — `noel-snowman`, `tet-lion`, `midautumn-carp`):** Nâng cấp `noel-snowman` (*Đêm Noel Ấm Áp* 96 bước 3/4 Studio Felt Grand Piano + Chuông Đêm Thánh + `Fm6/C→Cmaj9` · 25.4s), `tet-lion` (*Khúc Xuân Rộn Ràng* 128 bước Tết Cổ Truyền Việt–Hoa + Tỳ Bà + Đàn Tranh + Trống Lân Chập Cheng + Sáo Trúc · 24.3s), và `midautumn-carp` (*Đêm Hội Trăng Rằm* 128 bước Thuần Acoustic Đầm Sen Trăng · Guitar Nilon + Đàn Tranh + Tỳ Bà + Sáo Trúc · 32.6s). **Hoàn tất 100% (24/24) bản nhạc BGM v2!**
- [x] **4.3 — Nâng cấp SFX v2 (24/24 Âm gõ phím & 24/24 Âm báo Done riêng biệt):** Thiết kế mới toàn bộ 24 bộ gõ phím thường/Space và 24 chuông hoàn thành AI trong `src/services/audio/keystrokes.js` & `soundService.js`, định tuyến độc lập qua `fxGain` (hoạt động kể cả khi tắt BGM), loại bỏ hoàn toàn các âm bị trùng lặp.

## Backlog 📋 *(Dự kiến)*
- [ ] Hoàn thiện nâng cấp 5 trạng thái SVG v2 còn lại (`idle`, `typing`, `thinking`, `done`, `pet`) cho 21 linh vật còn lại (sau nhóm Pilot 3 linh vật).
- [ ] Chế độ xem trước từng trạng thái (`idle / action / typing / thinking / done / pet`) nhanh ngay trên `index.html` để tiện QA.
- [ ] Tối ưu hóa bộ lọc chủ đề theo nhóm (Việt Nam, Lễ hội, Chill, Công nghệ, Huyền ảo) trong Settings.
