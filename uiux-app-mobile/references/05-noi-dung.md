# Nội dung, số và bản địa hoá

Chữ là giao diện. Mỗi chữ thừa là một thứ người dùng phải đọc rồi bỏ qua.

## Giọng

- Ngắn, cụ thể, như người trong nghề nói với nhau. Gọi đồ vật bằng tên người dùng quen ("đơn", "lô", "khách"), không bằng tên hệ thống ("bản ghi", "entity", "object").
- Viết hoa chữ đầu câu. CHỮ HOA chỉ cho nhãn đầu nhóm ngắn.
- Không "Vui lòng", không dấu chấm than, không emoji trừ khi gói thương hiệu chọn giọng vui.
- Không câu giải thích dưới tiêu đề; cần giải thích nghĩa là giao diện chưa rõ.

## Thang chữ trên màn

Giá trị ở `token.md` § Chữ. Đây là cách dùng.

| Vai | Kiểu | Luật |
|---|---|---|
| Tên màn gốc tab | `screen-title` | Gói chọn 28–34 (iOS Large Title 34; gói tham chiếu 28). Một trên màn; độ đậm 700 (gói được chọn 800). Mọi chương và gói ngành gọi tên token, không ghi số |
| Tiêu đề màn con | `nav-title` 17 / 700 | Dòng phụ `micro` 12 / 500 (mã đơn) |
| Tiêu đề sheet | `sheet-title` 20 / 700 | Trái; dòng phụ 14 `muted` |
| Số chính | `money-hero` 32 · `money-sheet` 40 | 700, khít −0.03em; số phụ `stat` 15 / 600 + nhãn `micro` |
| Tên dòng · tiền dòng | `row-title` · `row-money` | Tiền bằng hoặc đậm hơn tên một bậc (600 → 700) |
| Dòng phụ | `row-sub` 400 `muted` | Khe 2 dưới tên |
| Đoạn đọc dài (≥ 3 dòng) | `body-long` 17 / 26 | Bài học, bài viết, mô tả dài; bề rộng ≤ ~560 |
| Đầu nhóm | `group-label` 13 / 600 HOA | Giãn 0.05em, `muted` |
| Nhãn trạng thái | `label` 12 / 600 | Trong nhãn có nền, không chữ màu trơn |
| Nhãn tab | `tab-label` 11 | Chưa chọn 500, chọn 600 |

- Thân một màn tối đa ~4 cỡ chữ, 3 bậc đậm (400 · 500–600 · 700). Thứ bậc bằng cỡ + độ đậm, không bằng màu.
- **Tối đa 2 phần tử ≥ 28 mỗi màn** (vd tên màn + số chính). Hai bậc kề nhau chênh ≥ 2px **hoặc** khác đậm / màu / HOA — chênh 1px mắt không thấy. Tối đa 2 cấp đầu mục trong thân; nhấn đầu mục bằng khoảng trống phía trên, không bằng cỡ to.
- Dòng dữ liệu 15; đoạn đọc dài 17. Cao dòng ≥ 1.2 mọi kiểu (nhãn tab 11/14); thân đọc tiếng Việt ≥ 1.4. Đoạn cách đoạn 8–12, không thụt đầu dòng.
- Nhấn mạnh bằng đậm, không nghiêng; không đậm cả đoạn; không gạch chân trừ liên kết; không canh giữa đoạn nhiều dòng.
- Mọi số trong thành phần (dòng, cột, chip, thanh chọn, giờ, tiền) dùng chữ số tabular để số đếm không nhảy rộng; số nằm trong câu văn thân để mặc định. Kiểm: dòng "000" dài bằng dòng "111".
- Số lớn (≥ 28) khít −0.02 đến −0.03em. Chữ HOA nhỏ giãn +0.05em (13) tới +0.08em (11) — sàn 5%.
- CHỮ HOA chỉ cho đầu nhóm, nhãn nhóm trong bộ lọc và form. Đầu cột của bảng số = đầu nhóm (được HOA). Không cho nút, tiêu đề, nhãn trạng thái, vạch chia ("hoặc").
- Cỡ chữ mới → thêm vào thang của hệ, không đặt cỡ tay trong màn.

## Nút và hành động

| Đúng | Sai |
|---|---|
| "Ghi thu", "Tạo đơn", "Gửi lời mời" | "OK", "Xác nhận", "Tiếp tục" (khi nói được việc cụ thể) |
| "Câu tiếp", "Học bài tiếp", "Xem kết quả" | "Tiếp tục" sau mỗi câu / bài |
| "Xem 24 kết quả" | "Áp dụng" |
| "Xoá đơn" (đỏ) + "Huỷ" | "Có" / "Không" |
| "Thử lại" | "Lỗi! Bấm để thử lại" |

"Tiếp tục" chỉ dùng ở: onboarding nhiều bước giống nhau (không bước nào có việc riêng để gọi tên); nút của màn mồi xin quyền (luật store: nút mở hộp thoại hệ thống, chương 02 §14); màn chen giữa chỉ có một lối đi tiếp (ăn mừng, chúc mừng mốc). "Tiếp tục nháp", "Tiếp tục sửa" là việc cụ thể (quay lại việc dở), không thuộc luật này. Giữ **nhất quán động từ xuyên luồng** ("Xuất bản" → "Đã xuất bản") và **không trộn kiểu viết hoa** trong cùng một màn.

## Số, tiền, đơn vị

- Tiền luôn đủ: `12.500.000đ` (vi-VN), `$12,500.00` (en-US). Không rút gọn trong giao diện thao tác; được rút gọn (`12,5 tr`) **chỉ** trên nhãn trục biểu đồ; giá trị điểm đang chọn vẫn đủ số.
- Không bao giờ "…" trên số; không thu nhỏ số để vừa (`FittedBox`) — cho tên xuống dòng, giữ số.
- Số đặt cột phải dùng số tabular để thẳng hàng.
- Ký hiệu tiền nhỏ và nhạt hơn số: trong dòng 0.7em / 600 `muted`; số lớn (≥ 28) 0.56em. Làm một lần trong thành phần tiền, không từng màn.
- Dương / âm: dùng dấu trừ thật `−`; luôn kèm dấu ± và / hoặc ▲▼, không chỉ màu.
- **Tăng / giảm**: xanh lá (`success-ink`) = tăng / nhận, đỏ (`danger-ink`) = giảm. **Sổ giao dịch**: tiền ra "−" màu chữ thường (`ink`), tiền vào "+" xanh lá; đỏ chỉ cho giảm giá trị, vượt mức, lỗi — không tô đỏ mọi khoản chi.
- Phần trăm: `12,5%` (vi), `12.5%` (en); xu hướng có mũi tên + chữ ("+6 so với tháng 10").
- **Sao đánh giá**: màu chữ (`ink`) hoặc một màu đánh giá duy nhất của gói dùng mọi nơi; sao đã chấm ≥ 3:1 với nền. Luôn kèm số ("4,6 · 1.204 đánh giá").
- **Giá giảm**: giá gạch `muted` + nhãn % giảm cạnh giá bán. Màu nhãn giảm là lựa chọn của gói — xanh "tiết kiệm" **hoặc** đỏ / cam "khẩn", không dùng cả hai trong app. Giá gạch phải là giá thật đã bán (giá gạch ảo là mẫu lừa).

## Ngày giờ (theo độ gần)

| Khi nào | Hiện |
|---|---|
| Vài phút | "Vừa xong", "8 phút" |
| Hôm nay | `13:34` |
| Hôm qua | "Hôm qua" |
| Trong 7 ngày | "Thứ Hai" |
| Cùng năm | `12/11` |
| Khác năm | `12/11/2025` |
| Hạn | "Quá hạn 3 ngày" (đỏ), "Còn 2 ngày" (vàng khi ≤ 2), ngày thường |

Luôn theo múi giờ người xem; hiển thị múi giờ khi người dùng ở nhiều nơi.

## Trống, lỗi, xác nhận

- **Trống:** một câu nói điều gì sẽ ở đây + một nút để tạo cái đầu tiên. "Chưa có khoản chi tháng này" · "Thêm khoản chi".
- **Trống do lọc:** "Không có đơn khớp bộ lọc" · "Bỏ lọc".
- **Lỗi:** chuyện gì + làm gì, nói thẳng, không xin lỗi sáo ("Rất tiếc…"). "Không tải được đơn hàng. Kiểm tra mạng rồi thử lại." · "Thử lại". Không mã lỗi thô, không "Đã có lỗi xảy ra".
- **Xác nhận** (hệ quả vừa / cao): tiêu đề là câu hỏi nêu đối tượng, thân là hệ quả cụ thể + số tiền: "Xoá vĩnh viễn khoản này?" · "Khoản 3.200.000đ trong thùng rác sẽ mất hẳn, không khôi phục được." Không "Bạn chắc chứ?", không "Cảnh báo!". Hệ quả thấp (xoá thường, hoàn tác được) → không hỏi, toast "Hoàn tác". Mức hệ quả: `16-mau.md` §1.
- **Hoàn tác** ghi rõ việc khi có chỗ: "Hoàn tác xoá đơn".
- **Thành công:** không báo nếu kết quả đã hiện trước mắt; báo bằng toast khi kết quả ở chỗ khác, kèm "Hoàn tác" nếu được. Luồng ≥ 3 bước (thanh toán, onboarding, nộp hồ sơ) kết bằng màn xong có tóm tắt + bước tiếp theo, không kết bằng toast.

## Bản địa hoá

- Chữ tiếng Việt nhiều dấu chồng: line-height thân ≥ 1.4, tiêu đề ≥ 1.2; kiểm "Ở Ữ Ỳ ộ ễ ẵ" không bị cắt đỉnh.
- Chừa chỗ nở chữ khi dịch: nhãn ngắn (1–10 ký tự) có thể dài gấp 2–3 lần, đoạn dài +30–40%; nhãn nút / tab vỡ trước — không cố định bề rộng.
- Định dạng số, tiền, ngày theo locale của thiết bị / tài khoản, không ghép chuỗi tay.
- Không ghép câu từ mảnh ("Bạn có " + n + " việc") — dùng chuỗi có tham số và quy tắc số nhiều.
- Chiều phải-sang-trái (nếu hỗ trợ): icon có hướng (‹ ›, mũi tên) lật theo; số và mã không lật.
