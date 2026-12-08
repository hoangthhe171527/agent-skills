# Bố cục, lưới và vùng chạm

## Khung chuẩn

- Thiết kế ở **390 × 844**; kiểm thêm **360 × 780** (Android phổ biến; khung Android gốc 412), **375 × 667** (iPhone nhỏ), **320** rộng (= 1280 phóng 400%, WCAG 1.4.10: chỉ cuộn một chiều, trừ bảng / bản đồ / biểu đồ), màn ngang, chữ hệ thống **1.3×** và **200%**, Sáng và Tối.
- Lề ngang `space-16` ở mọi màn điện thoại (20 khi app có đoạn đọc dài / thương mại hình ảnh — lựa chọn gói, M3 không có bậc 20); cửa sổ ≥ 600: 24. Nội dung không chạm mép, trừ ảnh tràn và băng chuyền.
- Lưới 4pt; mọi khoảng cách lấy từ thang `space-*` (2, 4, 8, 10, 12, 16, 20, 24, 32). Không số lẻ ngoài thang.
- Tôn trọng vùng an toàn trên (tai thỏ / Dynamic Island) và dưới (thanh home); thanh nổi cộng vùng an toàn vào đệm của nó. Code luôn đọc API (`MediaQuery.paddingOf` / `safeAreaInset` / `WindowInsets` / `useSafeAreaInsets`), không gán số. Số chỉ để vẽ artifact: iPhone 390 × 844 trên 47 / dưới 34 (Dynamic Island: trên 59); Android thanh trạng thái 24, thanh 3 nút 48.

### Edge-to-edge (Android, bắt buộc từ targetSdk 35, không tắt được từ 36)

- Nền, ảnh, kẻ, băng chuyền vẽ **dưới** thanh hệ thống và vào vùng tai thỏ; chữ và nút lùi vào theo insets (system bars, display cutout, IME).
- Không đặt vùng chạm / vùng kéo dưới insets cử chỉ: hai mép trái–phải (Back), mép đáy (Home).
- Thanh cử chỉ đáy luôn trong suốt, không thêm nền. Thanh trạng thái: trong suốt trên ảnh / nền tĩnh, mờ (gradient che) khi nội dung cuộn dưới; không chồng hai lớp che.
- Thanh tab / khay của app tự đệm insets đáy; thanh 3 nút thì trong suốt phía sau thanh đó.

## Vùng ngón cái

| Vùng | Đặt gì | Không đặt |
|---|---|---|
| Đáy (thanh tab, nút +, khay đáy, nút chính của sheet) | Việc làm nhiều nhất, chuyển khu vực | Thông tin chỉ để đọc |
| Giữa (nội dung) | Danh sách chạm để mở, thẻ, số liệu | Nút nhỏ dày đặc |
| Đỉnh (thanh trên) | Tiêu đề, quay lại, "…", chuông, avatar | Việc chính hằng ngày |

- Việc chính ≤ 3 chạm từ tab; việc thường xuyên nhất ≤ 2.
- Nút chính đáy cao 50–56, full ngang trừ lề, vùng chạm ≥ 56; cách vùng an toàn ≥ 12.
- **Vùng chạm**: sàn 44 (iOS) / 48 (Android), khe ≥ 8. Nút chính, nút +, và mọi nút ở app dùng khi di chuyển / đeo găng (kho, giao hàng, hiện trường): ≥ 56 (≈ 1 cm), khe ≥ 12. Khe ≥ 12 bắt buộc khi một bên là phá huỷ. Phần tử không khung (icon trơn, chữ) chừa ~24 quanh mép nhìn thấy.
- Dưới 44 chỉ ở bảng dày trên màn rộng: sàn 24 × 24 hoặc vòng đường kính 24 không giao vùng khác (WCAG 2.5.8).
- Đặt điều khiển kế tiếp sát chỗ vừa thao tác (nút "Áp dụng" cạnh ô mã, gửi cạnh ô gõ). Giữa màn cũng dễ chạm; chọn sheet vì giữ ngữ cảnh, không vì "dễ với".

## Khoảng cách theo quan hệ

Gần nghĩa thì gần nhau (luật nhóm Gestalt) — khoảng cách là cách nói "cái này thuộc cái kia".

| Quan hệ | Khoảng |
|---|---|
| Tên ↔ dòng phụ trong một dòng | 2 |
| Icon ↔ chữ | 8–12 |
| Ô đầu dòng ↔ chữ | 10–12 |
| Dòng ↔ dòng trong nhóm | 0 (kẻ mảnh thụt theo chữ) |
| Đầu nhóm ↔ nhóm | 8 |
| Nhóm ↔ nhóm | 12–16; có đầu nhóm: 16–24 phía trên đầu nhóm (16 khi màn chật) |
| Thanh trên ↔ khối đầu của thân | ≥ 12 |
| Ô tìm ↔ thanh chọn / hàng chip | 8–10 |
| Thanh chọn ↔ khối tổng | 12 |
| Khối ↔ khối trong sheet | 12–16 (dày: 10) |
| Phần lớn của màn dài (báo cáo, bệ phóng) | 24–32 |

Khoảng cách gói sẵn trong thành phần (nhóm, sheet, lớp nút nổi). Đặt đệm / số đo tay trong màn là nguồn chính của lỗi "dính", "bị che", "lệch".

## Lớp

| Lớp | Thứ tự | Ghi chú |
|---|---|---|
| Nội dung | 0 | Cuộn dưới thanh trên và thanh tab |
| Thanh trên khi cuộn, thanh tab | 1 | Thanh trên iOS 26+: hiệu ứng mép cuộn; nền tảng cũ / Android / gói chọn: kính hoặc nền đặc + đường viền mảnh. Thanh tab: kính hoặc đặc theo gói |
| Nút nổi (FAB, nút ↓ về cuối) | 2 | Trên thanh tab một khe, không ngang hàng |
| Lớp phủ | 3 | Sau sheet / hộp thoại |
| Sheet, menu, hộp thoại | 4 | — |
| Toast | 5 | Trên nút + và thanh tab, dưới bàn phím; nút + không chạy theo toast |

Sheet mở: thanh tab, nút nổi của màn dưới nằm dưới lớp phủ — không bao giờ nổi trên sheet. Mép cuộn: dải màu `canvas` mờ dần ở đáy màn tab, cao ≈ thanh tab + khe đáy + 26 (~118 ở 390), không nhoè; màn con, sheet, bệ phóng không có.

## Kiểm dòng cuối

Khi chưa cuộn, nút nổi và khay đáy không được che số hay nhãn của dòng cuối nhìn thấy. Phần tử đang focus (bàn phím ngoài, trình đọc) không bao giờ bị lớp nổi che trọn (WCAG 2.4.11): đệm cuộn = cao lớp nổi. Đệm đáy danh sách = phần thanh che (cao thanh + khe đáy) + vùng an toàn + 24 (+ khay nếu có). Che → thu khoảng cách dọc (sàn: đệm dòng 10, trên đầu nhóm 16; khối tổng dùng vòng cạnh số thay thanh dưới số), không dời nút nổi xuống ngang thanh tab. Thêm gì vào khối trên (thanh, chú thích, ô đầu dòng) → chụp lại dòng cuối.

## Bàn phím

- Ô đang nhập không bao giờ bị bàn phím che; cuộn ô lên trên bàn phím + 16.
- Nút chính của form (nút đáy, BottomDock, nút của sheet) đi theo mép trên bàn phím — cả form ngắn lẫn form dài.
- Chạm ra ngoài / kéo danh sách: ẩn bàn phím.
- Loại bàn phím đúng nội dung: số (tiền, số lượng — có dấu ngăn nghìn tự chèn), điện thoại, email, URL, mã OTP (`oneTimeCode` / autofill SMS); gợi ý định dạng đặt **trên ô** để thanh gợi ý / bàn phím không che.
- **An toàn bộ gõ IME (Telex / VNI & bàn phím ngoài)**: không gửi Enter / Done hoặc báo lỗi ngay khi vùng đang ghép dấu còn mở (`composing.isValid` / `markedTextRange` / `composition` → chương 10).

## Cuộn và mép

- **Khung dính gọn**: thanh cố định trên / đáy < 12% chiều cao màn mỗi thanh, không chồng nhiều thanh dính; thông báo pháp lý không chặn luồng và < 15% cao.
- **Gợi ý còn cuộn tiếp**: chỉ hiện phía còn nội dung và ẩn ở hai đầu — mờ mép cho dải ngang (tab, chip, băng chuyền), bóng mảnh cho danh sách dọc giáp thanh cố định.
- **Định vị trước khi vẽ (`scroll-target-on-load`)**: chat (tin mới nhất / chưa đọc), lịch (hôm nay), tab đang chọn mở đúng chỗ ngay khung đầu không nhảy; chừa tỉ lệ ảnh chống xô lệch.
- **Đầu mục dính & chặn rò cuộn**: chưa dính phẳng / trong suốt → dính sang nền đặc + một kẻ `sep` (không kẻ đôi dưới TopBar); sheet / hộp thoại chặn cuộn nền phía sau và bàn giao kéo đóng ở `scrollOffset == 0`.

## Màn rộng

Bố cục theo **bề rộng cửa sổ** (M3 window class / iOS size class), không theo loại máy hay hướng. Chi tiết mốc: chương 10 § Kích thước màn.

- 600–839: lề 24, vẫn một khung (hai khung chỉ khi nội dung thưa, vd cài đặt); thanh điều hướng có thể thành rail.
- Từ 840: danh sách–chi tiết hai khung, khe 24; rail trái thay thanh đáy.
- Bề rộng đọc ≤ ~560 (≈ 37em ở cỡ 15, ≤ 75 ký tự). Đoạn văn ≥ 3 dòng cần ≥ ~40 ký tự mỗi dòng → không đặt đoạn dài trong thẻ lồng thẻ. Ô nhập không tràn hết bề ngang.
- Không kéo dãn dòng danh sách hết bề ngang. Không khoá xoay khi cửa sổ ≥ 600 (Android 16 bỏ qua khoá); xoay / gập / đổi cỡ giữ nguyên trạng thái và chữ đang gõ.
