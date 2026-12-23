# Hiệu năng cảm nhận

Người dùng không đo khung hình; họ cảm thấy "nhanh" hay "đơ". Mục tiêu: **60 khung/giây khi cuộn trên máy tầm trung (≤ 16ms/khung), phản hồi chạm < 100ms, màn có dữ liệu < 1 giây khi đã có bộ nhớ đệm, khởi động > 2 s phải có chỉ báo.** Mốc 0.1 / 1 / 10 s cho hành động: chương 07 § Mốc thời gian phản hồi. Bản web / webview: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200ms ở p75.

## Ngân sách làm mờ (kính)

Làm mờ nền đè lên nội dung cuộn là chi phí đồ hoạ lớn nhất trên mobile (đo ở một app thật: tắt làm mờ đưa một màn từ 14 lên 58 khung/giây ở CPU chậm ×4).

| Luật | Vì sao |
|---|---|
| Màn tab tối đa 2 lớp mờ sống: thanh tab + thanh trên khi đã cuộn | Mỗi lớp vẽ lại mỗi khung cuộn |
| Lớp phủ sau sheet / menu: màu `scrim`, không làm mờ (gói chọn mờ thì chỉ khi đang mở — nội dung sau đứng yên nên không tính vào 2 lớp sống khi cuộn) | Toàn màn là lớp đắt nhất |
| Không làm mờ trong dòng, thẻ, sheet, nút, chip | n lớp khi cuộn |
| Mép cuộn dưới thanh nổi: gradient màu nền, không blur | Rẻ, đủ đẹp |
| Bậc máy: đủ / giảm / tắt (nền đặc) theo RAM, đời máy, tiết kiệm pin | Máy yếu không được giật |
| Kính tự vẽ đi qua một lớp bọc chung theo bậc; không gọi bộ lọc làm mờ thẳng trong màn | Thêm kính mới mà không theo bậc → máy yếu giật |
| Thanh nổi bọc vùng vẽ lại riêng (repaint boundary); không bọc kính trong hoạt ảnh độ đục | Độ đục động trên lớp mờ = vẽ lại cả lớp mỗi khung |

### Bậc máy (gợi ý ngưỡng)

| Bậc | Kính | Khi nào |
|---|---|---|
| Đủ | mờ đầy đủ + bão hoà | Máy còn lại |
| Giảm | mờ ~½, không bão hoà, lớp phủ không mờ | Android < 12 · RAM < 4 GB · iPhone đời cũ · iOS cũ |
| Tắt | nền đặc | Android < 10 · RAM < 3 GB |

Tiết kiệm pin hạ một bậc. Phát hiện giật lúc chạy (p90 thời gian khung > 20ms hai cửa sổ liền) → tự hạ một bậc và nhớ. Hỏi bậc qua một điểm chung, không mỗi màn tự đọc cài đặt tương phản / pin.

### Kỷ luật Liquid Glass (2 lớp & 2 biến thể)

- **2 lớp**: Lớp **Nội dung** (văn bản, danh sách, thẻ, media) luôn đặc; Lớp **Chức năng nổi** (tab bar, thanh trên khi cuộn, sidebar, popover, sheet) mới dùng kính. Ngoại lệ duy nhất ở lớp nội dung: control tương tác thoáng qua chỉ trong lúc đang kéo/chạm (núm slider, công tắc).
- **2 biến thể**:
  - `Regular` (kính tự vẽ: mờ 12–20, nền 50–60%, bão hoà 1.8× ở Sáng, 1.4× ở Tối; iOS 26 gốc để hệ điều hành lo): dùng cho bề mặt có chữ, thanh điều hướng, popover, sidebar, nền phức tạp.
  - `Clear` (mờ ~8–16, nền 20–40%): **chỉ** dùng trên ảnh / video / bản đồ giàu hình ảnh; trên nền sáng kèm lớp làm tối (`dimming`) ~35% đen (HIG · C).
- **Cấm chồng kính & màu trên kính**: không xếp hai lớp kính chồng nhau (gom bằng `GlassEffectContainer` / `UIGlassContainerEffect`); không sơn nền đặc/bán đục sau thanh kính làm mất hiệu ứng mép cuộn; chữ/icon trên kính mặc định đơn sắc tự đảo theo độ sáng nền (kiểm cả trạng thái nghỉ đầu trang); nhấn hành động chính bằng tô nền nút (≤ 1–2 nút, `.glassProminent`), không tô màu nhiều nút kính.
- **Đo khi cuộn, không đo một ảnh**: nền trên 65% mất cảm giác kính, dưới 45% chữ tụt khỏi 4.5:1 (số đo 23/12/2026). Artifact: `uiux-web/scripts/chup-do/do-kinh.mjs`. App thật: chụp lúc khối tối và khối sáng nhất của màn trôi dưới thanh.
- **Fallback trợ năng**: `Reduce Transparency` → nền đặc; `Increase Contrast` → nền đặc + viền rõ; `Reduce Motion` → tắt hiệu ứng biến hình/khúc xạ. (Flutter chưa lộ tín hiệu Reduce Transparency → dùng `MediaQuery.highContrastOf` hoặc tuỳ chọn trong app; React Native đọc `AccessibilityInfo.isReduceTransparencyEnabled()`, trên Android ưu tiên nền đặc/bán đục nhẹ thay vì giả kính iOS).

## Nhanh như cảm giác

- Hiện ngay dữ liệu đệm, làm mới ngầm (stale-while-revalidate).
- Cập nhật lạc quan: tick, đổi trạng thái, gửi tin hiện kết quả ngay, hoàn lại nếu máy chủ từ chối.
- Khung xương đúng hình thay vòng quay; khung xương xuất hiện sau 150ms (tránh nháy khi dữ liệu về nhanh).
- Tải trước màn chi tiết khi ngón tay chạm dòng (prefetch on press).
- Ảnh: kích thước giải mã = kích thước hiển thị × mật độ điểm ảnh; có ảnh giữ chỗ cùng màu chủ đạo.

## Danh sách

- Danh sách dài luôn ảo hoá (builder / lazy / FlatList); không dựng hết rồi cuộn.
- Một dòng đổi không dựng lại cả danh sách (chọn đúng phần trạng thái).
- Hiệu ứng vào chỉ chạy lần đầu.

## Nền và pin

- Kết nối realtime tạm ngắt khi app ở nền > 60 giây; nối lại khi mở, thử lại giãn dần có nhiễu.
- Mở lại app: tải lại dữ liệu / đăng ký lại thông báo đẩy chỉ khi đã ở nền > 60 giây.
- Hỏi định kỳ (poll): mỗi lượt tự hẹn lượt sau (không bộ đếm lặp cố định), giãn cách có nhiễu, dừng khi màn / tab ẩn hoặc app ở nền.
- Dữ liệu ít dùng tự giải phóng khi rời màn (giữ thêm một lúc để quay lại nhanh).
- Video / âm thanh / ghi âm dừng khi rời màn hoặc app vào nền.

## Tiết kiệm màn hình & pin OLED (Screen Economy)

- Màn đầu (390×844) phải hiển thị ngay nội dung thật và lối hành động chính, không để ảnh/thẻ mở đầu nuốt trọn màn.
- Ở chế độ Tối OLED: tránh mảng trắng/sáng lớn kéo dài; dừng animation lặp khi ra khỏi khung nhìn hoặc app vào nền.

## Đo

Đo trên **máy thật tầm trung**, không chỉ máy dev. Ghi: fps khi cuộn, p95 thời gian khung, % khung > 33ms, thời gian tới dữ liệu đầu tiên. Số đo trên web / giả lập chỉ để so tương đối — ghi rõ khi chưa đo máy thật.

Ba phép đo nên có script: (1) cuộn lần lượt các màn chính ở CPU ×1 và ×4; (2) cùng màn, làm mờ bật / tắt (A/B); (3) so ba bậc máy. Có test đếm số lớp làm mờ trên một màn → khi bớt kính thì sửa con số, không xoá test.
