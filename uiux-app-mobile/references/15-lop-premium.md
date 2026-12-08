# Lớp premium

Premium = **chiều sâu + số có hình + điểm nhìn đầu dòng + chuyển động có chủ đích**. Không thêm màu nhấn, không thêm chữ, không thêm khối, không đổi thứ tự khối. Áp sau khi màn đã đúng khuôn và đạt chấm điểm — premium không chữa được màn sai khuôn.

Học từ: Sortly (kho), Spendee · Buddy (danh sách tiền), Todoist · TickTick (chi tiết việc), Billdu · Wallet (thẻ tổng), WhatsApp (hộp thư), Wave (chi tiết hoá đơn).

## Công thức từng phần

Mọi thứ dưới đây làm **một lần trong thành phần** (nhóm, khối tổng, dòng tiền, dòng), không từng màn.

| Phần | Làm | Số đo |
|---|---|---|
| Thẻ, nhóm, khối | Bóng rất nhẹ thay nền phẳng; Tối chỉ viền mảnh | `shadow-card` (`token.md`) |
| Ký hiệu tiền | Nhỏ, nhạt; số vẫn đủ | dòng 0.7em / 600 `muted` · số lớn 0.56em |
| Số chính | Nhẹ hơn, khít hơn (700, không 800) | khối tổng 32 / 700 −0.03em · sheet 40 / 700 · số phụ 15 / 600 + nhãn 12 `muted`, ≤ 3 |
| Hình tỉ lệ trong khối tổng | Màn **có nút nổi**: vòng 44 cạnh số (không thêm chiều cao). Màn **không nút nổi** (kể cả có khay đáy): thanh 8 dưới số. Mục tiêu / mốc: thanh + nhãn 13 dưới | Màu đoạn = màu nhãn trạng thái tương ứng; khớp nhãn thì không chú thích chữ; luôn có nhãn trợ năng đọc đủ số |
| Tổng đầu nhóm | Đầu nhóm (vẫn HOA `group-label`) bên phải = tổng tiền nhóm | 13 / 600 `ink-2` tabular; phải cộng đúng |
| Điểm nhìn đầu dòng | **Chỉ khi dòng là vật / người**: vật → ô 36 bo 10 (ảnh thật hoặc icon loại); người → avatar 32. Đơn hàng, khoản tiền: **không** (tên đã đủ, ô làm tên xuống dòng) | khe 10; kẻ thụt sau ô (16 + 36 + 10 = 62) |
| Cảnh báo ngầm | Chấm `warning-mark` 12 viền 2 ở góc ô đầu dòng (tồn lâu, sắp hết) thay chữ | ≥ 3:1 với nền kề (dấu không chữ); có nhãn trợ năng nói lý do |
| Dòng thời gian | Đường nối 2 màu `sep` giữa các avatar; bỏ kẻ ngang | từ dưới avatar tới avatar kế |
| Ảnh xem trước | Ô 72 bo 10, ảnh thật; chờ tải = nền tối trung tính + icon ảnh trắng, không ô xám | giải mã 72 × mật độ điểm ảnh |
| Thuộc tính màn chi tiết | Icon 20 `muted` đầu mỗi dòng (người, lịch, sao, cờ) | kẻ thụt 48 |
| Tiến độ việc con | Vòng 22 nét 3 cạnh "2/4", thay thanh mảnh | — |
| Ô bình luận | Ghim tệp trái · @ + gửi phải, nền đặc | — |
| Gợi ý còn cuộn tiếp | Mờ mép cho dải ngang (tab, chip, kệ ảnh); bóng mảnh cho danh sách dọc giáp thanh cố định — chỉ hiện phía còn nội dung | 16–24 mờ mép; ẩn ở hai đầu |
| Mờ dần đoạn trích / paywall | Gradient mờ về `canvas` / `card` phủ 1–2 dòng cuối; CTA nằm ngoài vùng mờ; không dùng `BackdropFilter` sống khi cuộn | 1.5–2 dòng; ẩn chữ khoá khỏi trình đọc |

Chuyển động đi kèm (đếm số, lấp thanh, Hero cho dòng có ô hình): chương 06.

## Kiểm sau khi thêm

Mỗi thứ thêm vào đều chiếm chỗ — chụp lại và soát:

| Thêm gì | Hay hỏng gì | Sửa |
|---|---|---|
| Thanh / chú thích trong khối tổng | Khối cao lên → nút nổi đè số dòng cuối | Đổi sang vòng 44 cạnh số; bỏ chú thích |
| Ô đầu dòng | Cột chữ hẹp → dòng phụ bị "…", tên xuống dòng | Ô 36 (không 44), khe 10; dòng phụ cho 2 dòng, không cắt |
| Class mới trong artifact | Trùng class bộ khung → kiểu lạ bị tô vào | Đặt tên riêng |
| Hình tỉ lệ | Màu mới lạc hệ | Chỉ màu đã có trong nhãn trạng thái |

## Đề xuất theo loại màn

Áp khi làm hoặc rà các màn này; vẫn qua cổng artifact. Mục **✚** là thêm khối / đổi bố cục: ghi rõ "phần thêm", đưa vào "Cần chốt", không tự áp. Mục không ✚ là đổi phong cách, áp thẳng.

| Loại màn | Học từ | Đề xuất |
|---|---|---|
| Sheet ghi tiền (thu / chi) | Buddy | Số lớn giữa, đ nhỏ; thanh chọn loại ngay dưới số; dòng mục có icon đầu; dòng ngày có ‹ › đổi nhanh một ngày; ✚ chip giá trị "Còn lại 203.500.000đ" (chỉ số, không câu) chạm để điền đủ |
| Sheet "…" của một vật (đơn, sản phẩm, lô) | Sortly | Đầu sheet = ô hình + tên + số chính; ✚ 2 ô thao tác lớn hay dùng nhất; còn lại dòng có icon; Xoá chữ đỏ cuối; ✕ tròn 32 |
| Nút + có nhiều loại tạo | Billdu | Sheet nhỏ liệt kê loại (dòng có icon); không menu dài, không màn trung gian |
| Chi tiết hoá đơn / đơn | Wave | Nhãn trạng thái trên tên khách; số chính lớn; ✚ thanh chọn Hoạt động / Chi tiết; Hoạt động = dòng thời gian có icon (tạo, gửi, thu một phần…); một nút chính |
| Hộp thư — danh sách | WhatsApp | Theo ConversationRow (`mo-rong/giao-tiep.md`): avatar 52 + huy hiệu kênh nhỏ ở góc; tên 17 / 600 + giờ `muted` phải; CRM xem trước 1 dòng; chưa đọc = chấm + tên, xem trước đậm (giờ giữ `muted`) |
| Hộp thư — khung chat | WhatsApp | Chip ngày dính đầu khi cuộn; giờ theo luật chat (#36): mốc khi đổi ngày / cách > 60 phút; giờ từng tin ở tin cuối cụm hoặc chạm để hiện (gói chọn); ô soạn: + trái, gửi / mic phải; nút ↓ về tin mới nhất |
| Trạng thái trống | Todoist, Wave | Ô icon 64 nền `fill` icon `muted` + một tiêu đề ngắn + nút chính; không đoạn giải thích, không hình minh hoạ lớn |
| Thông báo | — | Dòng: icon loại 32 + nội dung + giờ; chưa đọc chấm 8 đầu dòng; nhóm Hôm nay / Trước đó |

## Không phải premium

- Gradient, bóng màu, viền sáng kiểu kính trên thẻ / nút.
- Thêm chữ phụ "cho rõ", thêm dải ô số.
- Rút gọn tiền (12,5tr) cho vừa chỗ.
- Hiệu ứng nảy, xoay, lắc; đếm số mỗi lần dựng lại.
- Thêm màu thứ hai "cho sang" — tinh tế là ít màu.
