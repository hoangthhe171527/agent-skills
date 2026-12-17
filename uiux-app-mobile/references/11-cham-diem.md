# Chấm điểm một màn

Dùng khi rà màn đang chạy, khi so hai bản đề xuất, và trước khi merge. 100 điểm, 10 tiêu chí. **Đạt: ≥ 80 và không tiêu chí nào 0**, chấm trên ảnh thật. Một lỗi "chặn" (cột cuối) đánh 0 tiêu chí đó dù phần khác tốt. Không chụp được → chế độ `code-read` (dưới), điểm chỉ tạm.

| # | Tiêu chí | Điểm | Đạt đủ khi | Lỗi chặn |
|---|---|---|---|---|
| 1 | Mục đích rõ | 10 | Nhìn 3 giây biết màn để làm gì và việc chính là gì | Hai nút chính cạnh tranh nhau |
| 2 | Thứ bậc | 10 | Một điểm nhìn đầu tiên (tiêu đề hoặc số chính), rồi nhóm, rồi chi tiết; cỡ / độ đậm / màu theo thang | Mọi dòng cùng trọng lượng, không biết đọc từ đâu |
| 3 | Đúng khuôn | 10 | Thuộc một khuôn màn, đủ khối của khuôn, đúng thứ tự | Khối sai chỗ (nút chính trên đỉnh màn dữ liệu) |
| 4 | Thành phần chuẩn | 10 | Mọi phần dùng thành phần của hệ; không tự dựng ô tìm, nút, sheet | Material/UIKit thô trộn với thành phần hệ |
| 5 | Một tay | 10 | Việc thường làm ở nửa dưới; ≤ 3 chạm tới việc chính; vùng chạm ≥ 44 | Việc chính chỉ có ở góc trên |
| 6 | Nội dung | 10 | Ít chữ, nhãn nút là động từ, số đủ, ngày giờ đúng quy ước | Số bị cắt "…" hoặc rút gọn sai |
| 7 | Trạng thái | 10 | Đủ tải / trống / lỗi / làm mới / không quyền | Màn trắng khi lỗi hoặc rỗng |
| 8 | Trợ năng | 10 | Tương phản đạt (chữ 4.5:1, dấu không chữ 3:1), nhãn trợ năng, chữ 1.3× không vỡ và 200% không mất chức năng, cử chỉ có lối một chạm, không chỉ dựa màu | Chữ dưới 4.5:1 ở một giao diện; việc chỉ làm được bằng vuốt / kéo |
| 9 | Chuyển động | 5 | Có phản hồi chạm, chuyển cảnh đúng loại, tôn trọng giảm chuyển động | Hiệu ứng chặn thao tác hoặc lặp vô cớ |
| 10 | Thẩm mỹ & nhất quán | 15 | Lưới đều, khoảng cách theo thang, bo góc theo bậc, màu đúng bốn nghĩa (đang chọn khác hành động — mặc định `ink`; hành động = `accent`; chú ý = đỏ; phụ = xám), kính chỉ lớp nổi, giống các màn cùng khuôn; qua kiểm nheo mắt | Màu / bo góc / bóng lạ không có trong token; kính hoặc làm mờ trên nội dung; Tối có nền ánh màu |

## Cách chấm

1. Chụp màn ở 390 × 844, Sáng và Tối, chữ 1.0×, 1.3× và 2×.
2. **Duyệt heuristic 2 lượt** (bảng dưới): lượt 1 đi luồng chính để hiểu, lượt 2 soi lỗi. Mỗi phát hiện ghi: màn · heuristic · mức 0–4 · bằng chứng · sửa. Nên ≥ 2 người / agent chấm độc lập, không xem kết quả nhau trước khi gộp, lấy trung bình mức.
3. **Kiểm nheo mắt**: làm mờ ảnh chụp 390 ~8px (`filter: blur(8px)`) → mắt rơi đúng điểm chính (tiêu đề / số chính / nút chính); mờ ~20px → không còn đốm màu mạnh ngoài nút chính.
4. Đi lần lượt 10 tiêu chí; đổi mức lỗi thành điểm: có lỗi **mức 4** → tiêu chí liên quan = 0; **mức 3** → trừ ≥ 50% điểm tiêu chí; **mức 2** → trừ 20–30%; mức 1 → chỉ ghi. Ghi điểm + một câu bằng chứng cho mỗi tiêu chí bị trừ.
5. Liệt kê sửa theo thứ tự: lỗi chặn (mức 4) → mức 3 → tiêu chí điểm thấp nhất → còn lại.
6. So hai bản: chấm cả hai bằng cùng bảng; bản đề xuất phải hơn ở tiêu chí nó nhắm tới và không thua ở tiêu chí nào khác.

## Chế độ `code-read` (#34)

Dùng khi không chụp được màn (không thiết bị, không web demo). Chấm từ code trên nhánh chính.
- **Chấm được:** tiêu chí 1, 3, 4, 5, 6, 7, 8. Tương phản tính từ token / mã màu trong code (`scripts/do-tuong-phan.py` hoặc tính tay).
- **Ghi "tạm":** tiêu chí 2 (thứ bậc), 9 (chuyển động), 10 (thẩm mỹ) — cho điểm dự kiến.
- Điểm ghi **"code-read — tạm"** (vd "68/100, code-read — tạm"). Không dùng để nghiệm thu; nghiệm thu luôn cần ảnh thật.
- Bằng chứng trỏ theo symbol (lớp, hàm, widget), không số dòng — số dòng trôi.

## Lỗi chức năng (#35)

Soát cùng lượt heuristic. Mức theo cột; lỗi Cao ở tiêu chí nào thì tiêu chí đó bị trừ như mức 3–4.

| Lỗi | Mức | Tiêu chí |
|---|---|---|
| Mất dữ liệu đang nhập (rời màn, đóng sheet, lỗi gửi) | Cao | 3 · 7 |
| Việc chính > 3 chạm | Vừa | 5 |
| Thiếu lối thoát / quay lại (không ✕, không ‹, kẹt trong luồng) | Cao | 3 |
| Việc chỉ làm được bằng cử chỉ đường đi (vuốt, kéo) | Cao | 8 |
| Việc chỉ có qua **nhấn giữ**, không có lối hiện (nút, "…") | Vừa | 5 · 8 |
| Sai sự thật dữ liệu: lỗi tải hiện thành màn trống, tổng tính từ 1 trang phân trang, báo "Thành công" giả, bịa số liệu | Cao (mức 4) | 6 · 7 |
| AI / popup / quảng cáo chen ngang hoặc chiếm chỗ tác vụ chính không tắt được | Cao | 1 · 5 |
| Control có trạng thái bấm không đổi gì / đổi ARIA mà hình không đổi; nút tải mờ như khoá | Cao / Vừa | 7 · 8 |

Nhấn giữ một điểm không phạm WCAG 2.5.1 (không phải cử chỉ đường đi) nhưng không thấy được → vẫn cần lối hiện.

## Mục bắt buộc trong báo cáo (trước khi giao)

Mọi báo cáo chấm điểm / nghiệm thu **bắt buộc** ghi thêm:

- `Luận điểm màn hình: <1 câu: việc chính + điểm nhận diện / sự tĩnh lặng chính xác>`
- `Điểm tốt cần giữ: <mẫu tốt cụ thể để vòng sửa sau không làm mất>`
- `Hiệu năng cảm nhận: <Chưa đo + đầu mối tĩnh (list chưa ảo hoá, ảnh nặng, blur khi cuộn…), hoặc kết quả đo thật>`
- `Chưa kiểm: <liệt kê mọi mục chưa chạy (máy thật, chữ 200%, mất mạng…) — chưa chạy không tính đạt>`

Kỷ luật: **số đo thay tính từ** · **ghi hạng nguồn** (gốc / tính / đề xuất / giới hạn ảnh) · **nêu đánh đổi** · **không chấm thừa / phẳng hoá cá tính** · sửa file sau đo làm hết hạn kết quả; exit 2 không tính đạt.

## Nguyên lý lọc gốc & 4 phép thử di sản HIG

- **8 nguyên lý HIG 2026**: Mục đích · Chủ động · Trách nhiệm · Quen thuộc · Linh hoạt · Đơn giản · Tinh xảo · Hứng khởi (*đừng nhầm Delight với trang trí*).
- **4 phép thử phân xử**: (1) *4 câu Nhất quán* (nền tảng · nội bộ · bản cũ · kỳ vọng); (2) *Phi chế độ* (mode đổi nghĩa chạm phải rõ tại chỗ + thoát 1 bước); (3) *Nhiều cảnh báo = lỗi luồng* (thay bằng Hoàn tác); (4) *Lột trần* (gỡ hết trang trí — chỉ giữ thứ chứng minh được vai trò).

## Thang mức lỗi (0–4)

Mức = tần suất × tác động × lặp lại (người dùng có né được không).

| Mức | Nghĩa | Việc |
|---|---|---|
| 4 | Thảm hoạ: chặn việc, mất tiền / dữ liệu | Sửa trước phát hành |
| 3 | Lớn: làm sai / chậm nhiều, hay gặp | Ưu tiên cao |
| 2 | Nhỏ: vướng, né được | Sửa khi tiện |
| 1 | Thẩm mỹ | Ghi lại |
| 0 | Không phải lỗi | — |

Vi phạm heuristic chưa chắc là lỗi phải sửa; cố ý phá quy ước thì kiểm với người dùng trước.

## Bảng kiểm heuristic (10 mục, trên màn 390)

| H | Câu kiểm (có / không) | Tiêu chí | Ví dụ mức 4 |
|---|---|---|---|
| 1 Trạng thái hệ thống | Mọi chạm phản hồi < 0.1 s? Việc > 1 s có "đang chạy" tại chỗ, > 10 s có % + Huỷ? Biết đang ở đâu (tab chọn, bước n/N, cấp duyệt)? Trước việc có hệ quả có tóm tắt? | 7 · 9 | Gửi tiền không có trạng thái, bấm 2 lần thành 2 lệnh |
| 2 Khớp đời thực | Nhãn là chữ người dùng dùng ("đơn", "lô"), không tên hệ thống / mã lỗi? Thứ tự trường theo việc thật? | 6 | Nhãn "Entity status: 3" |
| 3 Kiểm soát & tự do | Mỗi lớp có đúng một ✕ thấy được; ‹ hệ thống, vuốt, chạm ngoài cùng đóng lớp trên cùng? Có hoàn tác cho việc hoàn tác được? Đóng không mất việc đã nhập? | 3 · 5 | Chạm ngoài sheet lọc mất hết lựa chọn |
| 4 Nhất quán | Cùng thành phần, cùng nghĩa màu, cùng vị trí nút như màn cùng khuôn? Theo quy ước nền tảng? | 4 · 10 | Hai màn cùng khuôn đặt "Lưu" khác chỗ |
| 5 Ngăn lỗi | Việc tốn kém có ràng buộc / mặc định tốt / xác nhận theo mức hệ quả? Vùng chạm phá huỷ cách vùng khác ≥ 12? Bàn phím đúng loại? | 5 · 6 | "Xoá" sát "Lưu", không hoàn tác |
| 6 Nhận ra hơn nhớ | Không bắt nhớ > 4 thứ từ màn trước? Lựa chọn hiện ra thay vì phải gõ nhớ? | 2 · 6 | Bước 3 thanh toán không còn thấy món đã chọn |
| 7 Linh hoạt & hiệu quả | Việc thường xuyên ≤ 2 chạm? Có lối tắt (vuốt, giữ) **và** lối bằng nút? Mặc định từ lịch sử? | 5 | Việc hằng ngày cần 5 chạm |
| 8 Tối giản | Bỏ được chữ / khối nào mà vẫn hiểu? Một nút chính, ≤ 2 phần tử ≥ 28? Qua kiểm nheo mắt? | 1 · 2 · 10 | Hai nút đặc cạnh tranh |
| 9 Nhận ra & sửa lỗi | Lỗi nói chuyện gì + làm gì, dưới đúng ô, không mã thô? Có "Thử lại"? | 6 · 7 | "Request failed" toàn màn, không lối ra |
| 10 Trợ giúp | Cần chỉ dẫn thì đặt tại chỗ (chú thích dưới ô, màn trống có nút), không màn hướng dẫn dài? | 6 · 7 | Màn trống không câu, không nút |

## Mười câu hỏi nhanh (khi không có thời gian chấm đủ)

1. Việc chính của màn là gì, nó có nằm trong tầm ngón cái không?
2. Mắt rơi vào đâu đầu tiên — đúng chỗ chưa?
3. Bỏ được chữ nào mà người dùng vẫn hiểu?
4. Có số nào bị cắt, rút gọn, hay không thẳng cột?
5. Có hai thứ trông giống nhau mà làm việc khác nhau không?
6. Có thứ gì chỉ phân biệt bằng màu không?
7. Mất mạng thì màn trông thế nào?
8. Danh sách rỗng thì màn trông thế nào?
9. Chữ to 1.3× và 200% thì có gì vỡ / mất?
10. Màn này có giống các màn cùng khuôn trong app không?
11. Đếm chỗ có màu nhấn: chỗ nào không bấm được mà vẫn màu nhấn (trừ bong bóng tin của mình — ngoại lệ có tên)? Huy hiệu điều hướng có đúng kiểu gói chọn (chấm / oval số) không?

## Mức lỗi khi rà nhiều màn

Ánh xạ sang thang 0–4: Cao ≈ 3–4 · Vừa ≈ 2 · Thấp ≈ 1.

- **Cao** (thấy ngay): nút chính không đặc, hai nút đặc cùng kiểu, hoặc nút phá huỷ là nút chính · kính / mờ trên nội dung · logo ngoài đăng nhập / khởi động, màn gốc tab không có tên màn · sai màu bốn nghĩa (màu nhấn chỗ không bấm, huy hiệu lệch kiểu gói / vàng, đang chọn trùng màu hành động, Tối ánh màu) · tab chọn iOS có ô nền · hành động nằm trong thanh tab · nút nổi ngang thanh tab hoặc che dòng cuối · chữ tràn, số bị cắt, phần tử bị che / dính · widget thô của nền tảng · màn mồi quyền có "Để sau" / ✕ · việc chỉ làm được bằng cử chỉ · mất dữ liệu đang nhập · thiếu lối thoát.
- **Vừa**: việc chính > 3 chạm · việc chỉ có qua nhấn giữ · trạng thái chỉ là chữ màu · tổng tiền chữ nhỏ xám · dải ô số rời · bo ngoài thang · tay nắm đôi · sheet tự đặt nền · nút "Thêm …" dưới danh sách · xoá lặp từng dòng · câu giải thích, tiêu đề lặp.
- **Thấp**: hex có lý do (màu nhãn, ảnh bìa, tông khu vực), vạch chia nhỏ.
