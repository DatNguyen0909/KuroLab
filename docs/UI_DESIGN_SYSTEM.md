# KuroLab UI & Mascot SVG v2 Design System

Tài liệu này quy định chuẩn mỹ thuật **Chibi Vector v2**, quy tắc phối màu Dark/Light và quy chuẩn chuyển động 6 trạng thái áp dụng thống nhất khi nâng cấp toàn bộ 24 linh vật của **KuroLab**.

---

## 1. Chuẩn Mỹ thuật Linh vật SVG v2 (Chibi Sticker Nét Ấm — Đã duyệt theo Mẫu 1)

Mọi tệp SVG nâng cấp bám sát phong cách **Chibi Tròn Nét Đậm (Duolingo / Sticker tối giản)** đã được người dùng duyệt ở Pilot #1:

1. **Bold Warm Colored Lineart (Nét viền màu ấm rõ nét, không dùng đen thuần):**
   - Dùng nét viền đậm đồng nhất (`2.0–2.3px`, `stroke-linecap="round"`, `stroke-linejoin="round"`) mang tông đậm ấm cùng họ (ví dụ nâu ấm `#5c3317` cho tông vàng/cam/đỏ), giúp nhân vật cực kỳ sắc nét và dễ đọc ngay cả ở cỡ nhỏ `48–60px` trên cả Dark Mode lẫn Light Mode.
2. **Hình khối Gọn gàng & Chuyển sắc 2–3 điểm dừng:**
   - Ưu tiên mảng khối tròn trịa, đường cong Bezier mượt, ít chi tiết rườm rà; mỗi khối dùng `linearGradient` 2–3 điểm dừng sạch sẽ, tránh nhồi nhét hoa văn li ti gây rối khi thu nhỏ.
   - Luôn có bóng tiếp đất mềm (`<ellipse>` opacity `0.18–0.22`) dưới chân nhân vật.
3. **Khuôn mặt & Đôi mắt Chibi tối giản có hồn:**
   - Mắt oval tối ấm (`#4a2511`) kèm đốm sáng trắng rõ nét (`#ffffff`), má hồng oval mềm (`#ff758f`).
4. **Hài hòa tỷ lệ & Khung hình an toàn (`Safe Margin`):**
   - Với `120×120` (`idle`, `typing`, `thinking`, `done`, `pet`): giữ nhân vật & đạo cụ chính tách thoáng trong vùng an toàn `x: 4..114`, `y: 8..112` để khi rung/nhảy không bị cắt mép hay đè lên nhau.
   - Với `260×95` (`action.svg`): **BẮT BUỘC đặt toàn bộ nền sân khấu trong vùng `y = 0..71` (`clipPath height="71"`)** và để trống trong suốt vùng `y = 71..95` để sân khấu nằm gọn trên nóc bong bóng chat, tuyệt đối không cấn đè lên chữ tin nhắn.
5. **Tối ưu XML & Hiệu năng:**
   - Toàn bộ hoạt ảnh dùng CSS `@keyframes` với thuộc tính GPU-friendly (`transform`, `opacity`).
   - Đặt tiền tố class/keyframe riêng theo từng chủ đề (ví dụ `cl-` cho Chim Lạc) để không bao giờ đụng tên khi nhúng.

---

## 2. Quy chuẩn Chuyển động Sân khấu Ngang (`action.svg`) — Chống "Kì cục"

Để khắc phục triệt để lỗi nhân vật trượt ngang cứng đơ như bìa cắt dán:

- **Cấm trượt tuyến tính đều (`linear`) thiếu tương tác:** Không dùng 1 vòng `translateX(-36px -> 225px) linear` đơn điệu mà không có nhịp nghỉ/tương tác.
- **Áp dụng Kịch bản 3 nhịp tự nhiên:**
  1. **Nhịp 1 — Vào cảnh mượt (0% → 25%):** Nhân vật bay/nhảy theo đường cong (kết hợp `translateX` + `translateY` + `rotate` nhẹ theo gia tốc) với `ease-out` vào vùng trung tâm.
  2. **Nhịp 2 — Dừng & Diễn đặc trưng (25% → 75%):** Nhân vật tương tác trực tiếp với đạo cụ đặc trưng (ví dụ Chim Lạc nhấp cà phê phin, rít hơi thuốc lào, nhả vòng khói bay lên trời) kèm chuyển động thứ cấp (vỗ cánh, chớp mắt, đuôi nhún).
  3. **Nhịp 3 — Lướt tiếp / Khép vòng mượt (75% → 100%):** Cất cánh nhẹ hoặc khép vòng liền mạch (`seamless loop`) không giật khựng frame cuối.
- **Độ mượt `mascots.css`:** Các animation CSS ngoài khung SVG giữ biên độ nhỏ gọn, tránh `scaleX(-1)` lật ngang đột ngột giữa chừng hoặc xoay `360deg` thiếu tự nhiên.

---

## 3. Bảng màu Chuẩn Pilot #1 — Chim Lạc Cà Phê (`saigon-coffee`)

Lấy cảm hứng từ **Trống Đồng Đông Sơn**, **Hoa Sen / Sơn Mài** và **Cà Phê Phin Việt Nam**:

| Vai trò | Mã màu | Mô tả |
|---|---|---|
| Vàng Lạc Chủ đạo | `#F59E0B` → `#FDE047` | Lông thân vàng nắng, hào quang mặt trời Đông Sơn |
| Đỏ Nhạt / Đỏ San Hô | `#F87171` / `#FB7185` / `#FCA5A5` | Mào lông, viền cánh, họa tiết khăn/đèn lồng, má hồng |
| Kem Ngà / Sữa Đặc | `#FFFBEB` / `#FEF3C7` | Bụng lông mềm, lớp sữa đặc, làn khói thuốc lào |
| Nâu Cà Phê / Gỗ Gụ | `#78350F` / `#451A03` | Cà phê phin, nét viền nâu ấm đồng tông |
| Tre Điếu Cày | `#A3E635` / `#65A30D` / `#D97706` | Thân điếu cày tre vàng-xanh tự nhiên & nõ điếu ánh đỏ lửa |


---

## 5. Chuẩn Chuyển Tư thế Đa góc (Multi-Pose Swap) cho `action.svg`
Để tránh cảm giác cứng nhắc khi nhân vật chỉ có duy nhất 1 tư thế nhìn ngang xuyên suốt cả 3 nhịp:
- **Nhịp 1 (`0–26%`) & Nhịp 3 (`72–100%`) — Di chuyển:** Dùng **Pose góc ngang (Side-Profile)** chạy / nhảy / bay / bơi mượt vào và rời khỏi khung.
- **Nhịp 2 (`26–72%`) — Dừng tương tác:** Chuyển mượt (`step-end` opacity swap) sang **Pose góc 3/4 hoặc chính diện** riêng (ngồi vờn đồ vật, uống trà, nhảy múa, tung hứng, biểu cảm gương mặt) để tự do sáng tạo hoạt cảnh sinh động nhất!
