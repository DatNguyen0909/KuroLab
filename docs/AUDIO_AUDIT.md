# Bảng Audit & Quy chuẩn Nâng cấp Âm thanh BGM v2 — KuroLab

Tài liệu quy định chuẩn phối khí **Audio v2** (Web Audio API `0 KB MP3` trong `src/services/soundService.js`) và theo dõi tiến độ nâng cấp 24 bản nhạc nền theo từng đợt nhỏ.

---

## 1. Quy chuẩn Bắt buộc khi Nâng cấp BGM v2

1. **Mỗi chủ đề theo đúng bản sắc thể loại (KHÔNG sao chép logic Mèo Than sang style khác):**
   - Bản Pilot **`black-cat` (*Dạ Khúc Đêm Mưa*)** là mẫu chuẩn cho chất lượng chuyển đoạn & vòng lặp của dòng **Piano Nocturne / Ambient**, **không phải khuôn mẫu chung để copy sang các style khác**.
   - Nhạc **Lo-Fi** cần groove mềm & biến tấu drum/chord; **Jazz Lounge** cần swing 12/8 & walking bass; **8-Bit** cần giai điệu chiptune A–B–C vui tươi; **Dân ca / Đông Á** cần thang âm ngũ cung & luyến láy Sáo/Đàn Tranh; **Waltz** giữ nhịp 3/4 dập dìu; **Electro/Sci-Fi** dùng filter/arpeggio không gian.
2. **Nguyên lý nhạc nền lặp khi code (Endless Coding BGM):**
   - **Không ép cao trào máy móc** (tránh nhồi trống dồn, tăng âm lượng đột ngột hay riser kiểu EDM gây mệt tai).
   - **Tạo khoảng thở (*Textural Thinning*) & biến hóa lớp nhạc cụ:** Rút mỏng nhạc nền đúng lúc rồi mở rộng không gian/quãng âm sẽ tạo chiều sâu tự nhiên hơn là đánh to.
   - **Vòng lặp vô tận không giật:** Ô cuối và ô đầu phải khớp năng lượng, tốc độ rải và màu hòa âm (có thể chèn đoạn lắng 1–2 ô ở cuối để hạ nhiệt mượt trước khi quay về Ô 1).
3. **Quy trình triển khai từng đợt nhỏ (2–3 chủ đề / lượt):**
   - Mỗi đợt chỉ làm **2–3 chủ đề**, **bắt buộc dựng bản nghe thử tương tác** để người dùng duyệt trực tiếp từng mối nối & vòng lặp trước khi gộp vào `src/services/soundService.js` và build `clean_bundle.js`.

---

## 2. Tiến độ Nâng cấp 24 Bản Nhạc BGM v2

| # | `themeId` | Tên bài nhạc | Nhóm Style | Hiện tại | Trạng thái v2 | Ghi chú thiết kế |
|:-:|:---|:---|:---|:---:|:---:|:---|
| 1 | `black-cat` | Dạ Khúc Đêm Mưa | Nocturne / Piano Mưa | 144 bước (4/4 · 41s) | ✅ **Pilot #1** | 5 phần *Ebb & Flow* (Tĩnh lặng → Ấm áp → Khoảng thở → Nở rộ êm → 2 ô Lắng đọng), mở Ô 1 mềm không giật |
| 2 | `saigon-coffee` | Bèo Dạt Mây Trôi ★ | Dân ca Việt Nam (Ngũ cung) | 128 bước (4/4 · 35.8s) | ✅ **Đợt 4** | 100% Acoustic không synth: Đàn Tranh vật lý (`guzhengAt` dây F2–D3 thanh thoát + vuốt khoảng nghỉ) & Sáo Trúc Quan Họ (`bambooFluteNoteAt` chuẩn phách) |
| 3 | `code-cat` | Lo-Fi Đêm Khuya | Lo-Fi Hip-Hop Study | 128 bước (4/4 · 28.2s) | ✅ **Đợt 1** | 4 phần Micro-Swing: Vinyl & Jazz Intro → Boom-Bap Groove → Neo-Soul Guitar Solo → Drum-Drop Breathe khép vòng êm |
| 4 | `matcha-panda` | Trà Chiều Rừng Trúc | Chinese Pipa & Muyu Courtyard | 128 bước (4/4 · 26.2s) | ✅ **Đợt 7** | Đàn Tỳ Bà (`pipaAt` + vê dây Luân Chỉ `pipaRollAt`) + Mõ gỗ Trung Hoa (`muyuAt`) + Cổ Tranh + Sáo Địch Tử đối đáp Tỳ Bà tươi vui + tiếng chén trà sứ (`teaClinkAt`) |
| 5 | `onsen-capybara` | Suối Nóng Yuzu | Chill Onsen Spa & Shinobue | 128 bước (4/4 · 30.1s) | ✅ **Đợt 6** | Chill-Spa Piano ấm + giọt nước suối (`waterDropAt`) + ống tre *Shishi-odoshi* (`shishiOdoshiAt`) + Koto + Sáo Trúc quãng cao trong trẻo (`shinobueNoteAt` ngân vắt sang đầu Hồi 4) |
| 6 | `wise-owl` | Đêm Thư Viện Cổ | Cổ Phong Nho Giáo (Yu Mode Am) | 128 bước (4/4 · 34.6s) | ✅ **Đợt 8** | Quãng 5 mở Đàn Cổ Cầm (`guqinAt`) + Cổ Tranh vuốt *Gua Zou* & nhấn *Rou Xian* (`'press'`) + Sáo Trúc đối đáp từ Hồi 2 và hát điệp khúc vắt sang đầu Hồi 4 |
| 7 | `sakura-bunny` | Gió Hoa Anh Đào | Japanese Koto × Ghibli Hop | 128 bước (4/4 · 27.5s) | ✅ **Đợt 5** | Đàn Koto dây tơ (`kotoAt` nhấn *oshide*) + Hộp nhạc gỗ (`musicBoxAt`) + Piano nhảy nhịp staccato + rẽ chuyển điệu Ghibli `Gm6→Bbmaj7→C6` + chuông gió Furin (`suzuBellAt`) |
| 8 | `ice-penguin` | Tuyết Rơi Bắc Cực | Arctic Waddle & Aurora | 128 bước (4/4 · 27.5s) | ✅ **Đợt 9** | Tuyết rơi Piano + Hộp nhạc băng → Nhịp cánh cụt lạch bạch (`pizzAt` trái–phải + staccato) → Đêm Cực Quang Pad ấm & Hộp nhạc lấp lánh → nối êm về Ô 1 |
| 9 | `noel-snowman` | Đêm Noel Ấm Áp | Lyrical Fireside Christmas Waltz (3/4) | 96 bước (3/4 · 25.4s) | ✅ **Đợt 11** | Studio Felt Grand Piano rải nôi du dương + Dây ấm + Chuông Đêm Thánh (`christmasChimeAt`) + tuyết mịn (`sleighBellAt`) + kết ôm ấm `Fm6/C→Cmaj9` |
| 10 | `valentine-cupid` | Bản Tình Ca Ngọt | Sweet Chanson d'Amour (3/4) | 96 bước (3/4 · 24.5s) | ✅ **Đợt 10** | Nhạc tình yêu Pháp ngọt ngào: Accordion Musette nhung (`accordionAt`) + Guitar nilon rải êm (`nylonGuitarAt`) + Piano & Celesta ánh đèn Paris + vòng hòa âm `Bbmaj7→Bbm6` |
| 11 | `summer-corgi` | Nắng Gió Biển Hè | Acoustic Beach / Ukulele | 128 bước (4/4 · 27.5s) | ✅ **Đợt 3** | Quạt chả Ukulele lên-xuống + sóng biển rì rào + Shaker cát + Guitar nắng + Marimba gỗ nhiệt đới (`marimbaAt`) ở phần hoàng hôn |
| 12 | `jade-dragon` | Ngọc Long Du Vân | Đông Á / Cổ Tranh & Tiêu | 128 bước (4/4 · 34.6s) | ✅ **Đợt 2** | 100% Acoustic không synth: Đàn Tranh vật lý (`guzhengAt` móng gảy + vuốt dây *Gua Zou* + nhấn dây *An Yin*) & Sáo Tre trầm ấm (`bambooXiaoPhrase` hơi trúc) |
| 13 | `fox-chibi` | Hoàng Hôn Đền Inari | Naruto Kitsune OST (Em9) | 128 bước (4/4 · 28.2s) | ✅ **Đợt 10** | Mạch Shamisen (`shamisenAt`) + Piano xuyên suốt 4 hồi + Trống Taiko (`taikoAt`) vào/ra êm + Sáo trúc Nhật (`shinobueNoteAt`) mô-típ `A→A'→B→A''` giàu cảm xúc Naruto |
| 14 | `tet-lion` | Khúc Xuân Rộn Ràng | Tết Cổ Truyền Việt–Hoa (Cung C) | 128 bước (4/4 · 24.3s) | ✅ **Đợt 11** | Nhộn nhịp náo nức: Tỳ Bà Luân Chỉ + Đàn Tranh vuốt *Gua Zou* + Trống Lân & Chập Cheng (`lionDrumAt`) + Chiêng Xuân (`festiveGongAt`) + Sáo Trúc chuẩn cân âm |
| 15 | `midautumn-carp` | Đêm Hội Trăng Rằm | Đầm Sen Ánh Trăng (Thuần Acoustic) | 128 bước (4/4 · 32.6s) | ✅ **Đợt 11** | An lành dịu dàng không bộ gõ: Guitar Nilon + Đàn Tranh gợn sóng + Tỳ Bà êm + Sáo Trúc chuẩn (`shinobueNoteAt`) ngân nhẹ trên mặt hồ trăng |
| 16 | `fire-phoenix` | Phượng Hoàng Niết Bàn | Cổ Phong Tiên Hiệp (Yu Mode Dm) | 128 bước (4/4 · 30.7s) | ✅ **Đợt 8** | Vòng bi tráng `Dm9→Csus2→Bbadd9→Am7` + Cổ Tranh vuốt lửa *Gua Zou* + trống đại cổ trầm êm (`softTangguAt`) + Sáo Phượng Hoàng vút cao vắt sang Hồi 4 |
| 17 | `ocean-shark` | Sóng Biển Sâu | Abyssal Predator (Phrygian) | 128 bước (4/4 · 30.7s) | ✅ **Đợt 9** | Vực thẳm *Subnautica × Jaws*: nhịp bass cá mập `C–Db` (`sharkBassAt`) + sóng áp suất đồng trầm (`abyssalSwellAt`) + Radar Sonar (`sonarPingAt`) + bong bóng tối (`bubbleClusterAt`) & hợp âm `F#dim7` |
| 18 | `gangster-pawn` | Jazz Đêm Noir | Late-Night Jazz (12/8) | 96 bước (12/8 · 23.0s) | ✅ **Đợt 2** | Tam tấu Contrabass gỗ + Chổi sắt + Vibraphone rung motor giữ groove; Saxophone lưỡi gà `WaveShaper` lên sân điểm nhấn Phần 2 & 3 (kiểu TFT 10) |
| 19 | `moon-witch` | Vũ Điệu Ánh Trăng | Fantasy Waltz (3/4) | 96 bước (3/4 · 23.0s) | ✅ **Đợt 1** | 4 chương Waltz 3/4: Hộp nhạc Celesta → Mở sáng Sol Trưởng + Piano → Sáo Ocarina sao băng → Harp rút Bass nối êm về `Em9` |
| 20 | `cloud-whale` | Biển Mây Hoàng Hôn | Ghibli Sunset Lullaby (3/4) | 96 bước (3/4 · 25.4s) | ✅ **Đợt 7** | Piano hát sâu lắng kiểu Joe Hisaishi (`A1→A2→B(Fm6 da diết)→A3`) + Đàn Hạc mây ôm đều + Pad mịn + tiếng Cá Voi trời ngân xa xăm (`whaleSongAt`) |
| 21 | `halloween-pumpkin` | Đêm Trăng Máu | Coraline Music-Box & Pizzicato Waltz (3/4) | 96 bước (3/4 · 21.9s) | ✅ **Đợt 6** | Hộp nhạc cổ hơi lệch dây (`musicBoxAt`) + dây Pizzicato nhón chân (`pizzAt`) + chuyển điệu `C#dim7→Bbmaj7` & Theremin ma mị (`thereminWhisperAt`), nối cầu mượt qua cả 4 đoạn |
| 22 | `space-astronaut` | Tinh Vân Mơ Màng | Cosmic Sci-Fi Ambient | 128 bước (4/4 · 28.2s) | ✅ **Đợt 4** | Analog Space Pad mở lọc sáng dần (`spacePadAt`) + Deep Sub-Orbit + Chuông sao stereo 2 quãng tám (`spacePluckAt`) khép vòng vô tận |
| 23 | `ai-robot` | Nhịp Đập Neon | Cyber-Chill Glitch & Zero-G | 128 bước (4/4 · 21.5s) | ✅ **Đợt 5** | Phá khuôn không đẩy ồn: Active Pulse (`cyberPluckAt`) → Bot Dialogue đối đáp `aiChirpAt` + data-packet → Zero-G Matrix rút Kick lơ lửng Dorian → Re-Sync nối vòng |
| 24 | `pixel-knight` | Hành Trình 8-Bit | Retro NES Chiptune | 128 bước (4/4 · 18.6s) | ✅ **Đợt 3** | 1 mạch 16 ô liên hoàn `A1 (Hỏi) → A2 (Đáp) → B (Mở rộng) → A3 (Hồi quy)` giữ nguyên nhịp nền Nintendo xuyên suốt, kết D5→C5 mượt |

---

## 3. Nâng cấp Âm Gõ Phím & Âm Báo Hoàn Thành (SFX v2 — 24/24 Riêng Biệt) ✅

- **24/24 Bộ tiếng gõ phím (`src/services/audio/keystrokes.js`):** Loại bỏ toàn bộ tình trạng trùng âm sắc giữa các chủ đề; mỗi chủ đề sở hữu bộ phím thường + phím Space/Enter đặc trưng theo đúng nhạc cụ BGM v2 (PBT Thock, Shamisen, Tỳ Bà + chén trà, Đá ly phin, Giọt nước Onsen, Cổ Cầm, Koto, Guitar Nilon + Accordion, Trống Lân + Chập Cheng, Radar Sonar, Hộp nhạc Coraline lệch dây, Máy đánh chữ đồng cổ, v.v.).
- **24/24 Chuông báo hoàn thành AI (`DONE_CHIMES` trong `keystrokes.js` & `playDoneChime` trong `soundService.js`):** Thay thế 5 nhóm chuông chung bản cũ bằng 24 mini-fanfare riêng biệt, định tuyến qua `fxGain` để hoạt động độc lập ngay cả khi tắt nhạc nền BGM.
