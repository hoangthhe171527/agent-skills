# Khuôn màn

Mọi màn trong mọi app thuộc một trong 16 khuôn dưới đây. Chọn khuôn **trước** khi vẽ; màn không khớp khuôn nào thường là hai màn dính nhau. Mỗi khuôn ghi: thứ tự khối từ trên xuống, số đo, trạng thái bắt buộc, lỗi hay gặp.

Ký hiệu: `[ ]` khối bắt buộc · `( )` khối tuỳ chọn · `↓` cuộn được · `▭` cố định.

## 1. Bệ phóng (Home / Ứng dụng)

Nơi chọn khu vực trong app nhiều khu vực (ERP, siêu ứng dụng, ngân hàng).

```
▭ [Chào theo giờ + tên]            (avatar / chuông phải)
↓ [Ô tìm toàn app]                 cao 44, viên thuốc
↓ (Việc cần làm ngay: 1 thẻ)       chỉ khi có
↓ [Lưới khu vực 3 cột]             ô icon 52–56, nhãn 2 dòng, chấm đỏ góc
↓ (Nhóm thứ hai: lối tắt / công cụ)
▭ [Thanh tab]
```

- Lưới 3 cột ở 390 (4 cột từ 600). Ô icon dùng **màu phân loại** (tone), không màu nhấn.
- Ô có việc phải xử lý: chấm `notify-dot` (mặc định; oval số nếu gói chọn); số đếm nằm ở thẻ "Việc cần làm ngay" hoặc trong khu vực đó.
- Không: băng quảng cáo, thẻ "chào mừng" chiếm nửa màn, lưới 4 cột với nhãn bị cắt.

## 2. Danh sách

Màn có nhiều nhất trong mọi app.

```
▭ [Đầu trang: tiêu đề lớn | ‹ + tiêu đề]
↓ (Ô tìm)  (Hàng chip lọc cuộn ngang, chip cuối bị cắt ở mép)
↓ (Khối tổng: 1 số chính + 1–2 số phụ)
↓ [Đầu nhóm theo ngày / trạng thái]  [Dòng × n]
▭ (Nút + nổi)  [Thanh tab]
```

- Dòng 1 dòng chữ 48–52; 2 dòng 60–72; có avatar 72–80 (avatar 40–48).
- Số tiền / thời gian canh phải, chữ số đều độ rộng. Dòng mở được màn khác mới có ›.
- Đệm đáy = phần thanh che (cao thanh + khe đáy) + vùng an toàn + 24 (+ 56 + 20 nếu có nút +).
- Trạng thái: đủ 5 (chương *Trạng thái*) + tải thêm + làm mới.
- Không: mỗi dòng một thẻ có bóng (rối), 3 dòng chữ cùng trọng lượng, nút hành động trong mỗi dòng.

## 3. Chi tiết đối tượng

```
▭ [‹ | tiêu đề ngắn hoặc trống | "…"]
↓ [Đầu đối tượng: tên đầy đủ (xuống dòng), nhãn trạng thái, 1 số chính]
↓ (Hàng hành động nhanh: 3–4 nút icon + nhãn, ngang hàng)
↓ [Nhóm thông tin: dòng nhãn – giá trị]
↓ (Nhóm liên quan: 3 dòng + "Xem tất cả")
↓ (Dòng thời gian hoạt động)
▭ (Khay đáy: 1 nút chính + 1 nút phụ)
```

- Tên đối tượng ở thân màn, không ép vào thanh trên (thanh trên hiện tên khi cuộn qua đầu). Một thứ lớn nhất: có số chính (`money-hero`, giá) → tên tối đa 20–22 (trần, không phải sàn), nhỏ hơn số chính ≥ 4px — tên 15–16 như PDP vẫn hợp lệ; không có số chính → tên là phần tử lớn nhất 22–24. Tên ở đầu màn chi tiết xuống tối đa 3 dòng (ngoại lệ của luật 2 dòng ở thân), không cắt.
- Khay đáy chỉ khi có việc chính rõ (Ghi thu, Duyệt, Gửi); không quá 2 nút. Hai lựa chọn ngang hàng (Duyệt / Từ chối, Thêm vào giỏ / Mua ngay) → cùng cỡ, khác kiểu: nút đi tiếp luồng chính (Thêm vào giỏ, Duyệt, Đặt) đặc bên phải; nút kia viền / xám bên trái. Nút phá huỷ không là nút chính. Có khay đáy → ẩn thanh tab (chương 01).
- Việc hiếm (xoá, nhân bản, chia sẻ) vào "…".

## 4. Form tạo / sửa

```
▭ [✕ | Tạo … | Lưu]   — hoặc nút chính đáy khi form > 1 màn
↓ [Nhóm trường theo nghĩa, đầu nhóm HOA nhỏ]
↓ [Trường: nhãn trên, ô 48–52, lỗi dưới]
↓ (Mở rộng: "Thêm chi tiết" thu gọn trường phụ)
▭ [Nút chính đáy theo bàn phím]
```

- Một cột. Trường bắt buộc trước, tuỳ chọn sau (thu gọn). Nhóm ≤ 4–5 trường (mặc định).
- Mặc định thông minh: ngày = hôm nay, người = mình, đơn vị = lần trước. Không bắt nhập lại trong cùng quy trình (WCAG 3.3.7): địa chỉ thanh toán = giao hàng, dòng sau kế thừa kho / nhà cung cấp dòng trước.
- Khoá nút "Lưu": form ngắn (≤ 5 trường) được khoá đến khi đủ, chạm thì chỉ chỗ thiếu; form dài không khoá — bấm thì cuộn tới lỗi đầu tiên, hiện mọi lỗi một lượt. Mọi form khoá nút ngay sau khi gửi (chống gửi trùng).
- Đóng khi có thay đổi → tự lưu nháp, đóng không hỏi; không tự lưu được → action sheet Xoá nháp · Lưu nháp · Tiếp tục sửa (`16-mau.md` §2).
- **Một chỗ lưu**: chữ "Lưu" trên thanh (form ngắn, vừa một màn) **hoặc** nút chính đáy — không cả hai. Đáy thêm tối đa một nút nhẹ ("Lưu nháp"; "Huỷ" chỉ khi thanh không có ✕).
- **Nhóm trường**: trường liên quan chung một nhóm thẻ, kẻ thụt giữa (Email + Mật khẩu, Họ + Tên); nhóm cách nhóm 16–24, đầu nhóm `group-label` HOA (BẠN · CÔNG TY · BẢO MẬT).
- **Chọn giá trị** (người, ngày, loại, kho): dòng 52 — nhãn trái 16, giá trị phải `muted` + › — mở sheet chọn / bộ chọn ngày của hệ. Không dropdown, không bộ chọn ngày thô của nền tảng.
- **Ô tiền**: bàn phím số, dấu ngăn nghìn tự chèn, đ nhỏ; hiện đủ số khi gõ. Có số gợi ý (còn lại, lần trước) → chip giá trị dưới ô, chạm để điền. Màn nhập tiền là việc chính → mẫu Nhập số tiền (`16-mau.md` §8).
- **Số lượng**: số nhỏ → Stepper −/+; số lớn / thập phân / có đơn vị → ô gõ số (bàn phím số) + hậu tố đơn vị ("kg", "cái"); hệ thống tự tính thành tiền, quy đổi.
- **Ngày hay đổi từng ngày** (sổ thu chi, chấm công): dòng ngày có ‹ › đổi nhanh một ngày, chạm giữa mở bộ chọn.
- Mật khẩu mới: thanh độ mạnh 4 vạch + quy tắc ✓ dưới ô.

## 5. Tạo nhanh (sheet)

Việc ≤ 4 trường: ghi thu, thêm việc, đổi trạng thái.

```
[Tay nắm khi đổi cỡ được] [Huỷ / ✕ trái | Tiêu đề | (Lưu phải nếu không có nút đáy)]
[Ô chính lớn, tự focus — số tiền 34+ / tên việc]
[2–3 trường phụ dạng dòng chạm-để-chọn]
[Nút chính full ngang]
```

- Sheet cao theo nội dung, nấc vừa (~50%) / lớn; mở lần đầu ≤ 50% trên Android; nút chính luôn thấy trên bàn phím.
- Ghi tiền: số `money-sheet` 40 giữa, đ nhỏ → thanh chọn loại (Thu · Chi) ngay dưới số → dòng mục có icon đầu → một nút chính.
- Không: mở sheet khác khi sheet đang mở (một sheet mỗi lúc); cuộn dài trong sheet (dùng form toàn màn).

## 6. Tìm kiếm

```
▭ [Ô tìm focus sẵn + "Huỷ"]
↓ Chưa gõ: [Tìm gần đây (xoá từng mục)] (Gợi ý theo loại)
↓ Đang gõ: [Kết quả nhóm theo loại, tối đa 3/nhóm + "Xem tất cả"]
↓ Không thấy: 1 câu + gợi ý sửa ("Thử tên ngắn hơn")
```

- Kết quả hiện sau 250–300ms ngừng gõ; tô đậm phần khớp.
- Bàn phím giữ mở khi cuộn kết quả đến khi kéo mạnh.

## 7. Tổng quan / báo cáo

```
▭ [Tiêu đề | chọn kỳ]
↓ [Số chính 34–44 + so với kỳ trước (▲ 12% có màu + dấu)]
↓ [Biểu đồ 180–240: một cột / điểm nổi có nhãn, còn lại nhạt]
↓ [Ô chỉ số 2 cột: nhãn HOA nhỏ trên, số dưới]
↓ [Bảng xếp hạng / chi tiết dạng danh sách]
```

- Một kỳ, một số lớn, một điểm nổi. Đường mục tiêu nét đứt có nhãn.
- Không dữ liệu: giữ khung biểu đồ và chọn kỳ, chỉ ghi "Chưa có số liệu" đúng chỗ.
- Chú giải ghi cả % và giá trị.

## 8. Dòng hoạt động (feed / thông báo)

```
▭ [Tiêu đề | "Đánh dấu đã đọc"]
↓ (Phân đoạn: Tất cả · Chưa đọc · Nhắc tôi)
↓ [Đầu nhóm: Hôm nay / Hôm qua / Tuần này]
↓ [Dòng: avatar/icon, câu có chủ ngữ đậm, thời gian, chấm chưa đọc trái]
```

- Chạm dòng → đi thẳng tới đối tượng, đánh dấu đã đọc.
- Vuốt dòng: đã đọc / ẩn (luôn có lối nút tương đương trong "…").

## 9. Hộp thư / trò chuyện

Danh sách hội thoại theo khuôn 2 (avatar 48, tên đậm khi chưa đọc, xem trước 1 dòng, giờ phải, số chưa đọc).

Màn chat:
```
▭ [‹ | avatar + tên + trạng thái | gọi / "…"]
↓ [Tin nhóm theo ngày; bong bóng tối đa 75–80% ngang; tin liên tiếp cùng người khe 2, khác người 8–12]
▭ [Khung soạn: + | ô gõ tự cao tới 5 dòng | 🎤 / gửi]
```

- Tin của mình `chat-out` (= `accent`); tin nhận `chat-in` mặc định `fill`, không bóng (`card` + bóng là lựa chọn gói). Bo `radius-bubble` 18–20, góc đuôi 4–6.
- **Cụm** = các tin liên tiếp cùng người gửi, mỗi tin cách tin trước ≤ 5 phút. **Mốc giờ** chèn khi đổi ngày hoặc hai tin cách > 60 phút. Giờ từng tin: ở tin cuối cụm hoặc chạm để hiện (gói chọn).
- Nút gửi: ô trống → 🎤 nếu kênh nhận tin thoại; kênh không nhận → nút gửi khoá. Có chữ → gửi.
- Sàn chữ 11 (giờ, trạng thái, nhãn phụ). Luật chat: #36.
- Tin mới khi đang đọc phía trên: nút "↓ 3 tin mới", không nhảy cuộn.

## 10. Bảng / công cụ (Kanban, lịch, bảng tính)

- Mobile không phải màn thu nhỏ của desktop: ưu tiên **một cột đang xem** + chuyển cột bằng phân đoạn / vuốt ngang có chấm trang.
- Kanban: một cột rộng màn − 32, lộ mép cột sau 24; kéo thả dùng nhấn giữ + rung nhẹ; luôn có lối "Chuyển sang…" trong menu.
- Lịch: tuần ngang + danh sách ngày; tháng chỉ là bộ chọn.
- Bảng nhiều cột: cột đầu ghim, cuộn ngang có bóng mép; hoặc chuyển thành dòng 2 tầng.

## 11. Cài đặt

```
▭ [Tiêu đề lớn]
↓ [Thẻ hồ sơ: avatar 56 + tên + email + ›]
↓ [Nhóm bo góc trên nền xám, đầu nhóm HOA nhỏ]
↓ [Dòng: ô icon 28–30 màu + nhãn + giá trị phải + › | công tắc]
↓ [Nhóm cuối: Đăng xuất (chữ đỏ, giữa hoặc trái)] [Phiên bản app nhỏ]
```

- Dòng có công tắc không có ›; đổi có hiệu lực ngay, không nút Lưu.
- Thứ tự nhóm: Hồ sơ → Tài khoản (gói, khôi phục mua) → Giao diện (chỉ khi gói chọn cài đặt Sáng / Tối riêng; mặc định theo hệ thống, không có dòng này) → Ứng dụng (thông báo, quyền riêng tư, bộ nhớ) → Hỗ trợ → Pháp lý → Đăng xuất / Xoá tài khoản (thẻ riêng, chữ đỏ) → phiên bản.
- Nhóm thông báo có **công tắc tổng** ở đầu.
- Xoá tài khoản ở màn con, nhiều bước: lý do (tuỳ chọn) → nêu rõ mất gì / giữ gì → xác nhận (gõ chữ xác nhận cho dữ liệu lớn).

## 12. Hồ sơ (người, khách hàng, nhân viên)

- Đầu: avatar 72–88 giữa hoặc trái, tên 22–28, một dòng vai trò, hàng 3 hành động nhanh (Gọi · Nhắn · Email).
- Dưới: nhóm thông tin (khuôn 3), tab con chỉ khi ≥ 3 tập dữ liệu lớn.

## 13. Chào mừng và onboarding

```
Màn chào:   [Hình / chuyển động 50–60% trên] [Tiêu đề `screen-title` ≤ 2 dòng] [1 câu phụ] [Nút chính] [Đã có tài khoản? Đăng nhập]
Mỗi bước:   [‹ + thanh tiến độ cùng hàng] [Câu hỏi lớn] [Lựa chọn ô 56–64 / chip 44] [Nút Tiếp đáy, khoá đến khi chọn]
```

- Mỗi bước một quyết định; ≤ 5–7 bước trước khi vào app; bước nào bỏ được thì có "Bỏ qua".
- Cho **thấy giá trị trước khi bắt đăng ký** khi được (dùng khách, bản demo, số liệu thật của máy).
- Câu hỏi dạng câu hỏi ("Cửa hàng của bạn bán gì?"), ô nhập focus sẵn, đếm "1 / 3".
- Cá nhân hoá phải hiện kết quả ("Đã chuẩn bị 3 mẫu cho cửa hàng của bạn") — không hỏi rồi bỏ đó.
- Hoàn tất onboarding là cửa một chiều (thay màn, không ‹).

## 14. Xin quyền

- Màn mồi **ngay trước khi cần**: icon / hình nhỏ, 1 câu lợi ích cụ thể, **một nút** ("Tiếp tục" / "Bật thông báo") mở hộp thoại hệ thống. Không "Để sau", không ✕ trước khi người dùng thấy hộp thoại (HIG — vi phạm bị từ chối duyệt). Màn mồi theo dõi (ATT): không ưu đãi, không vẽ giống hộp thoại.
- Một việc cần nhiều quyền cùng lúc (quay video = camera + micro): **một màn danh sách** — mỗi dòng icon + tên quyền + lý do + chấm đã cấp / chờ; "Cho phép" hỏi lần lượt.
- Hộp thoại hệ thống hiện trên **nền có tiêu đề lợi ích**, không trên màn trắng.
- Bị từ chối: lối khác hoặc "Mở Cài đặt"; không hỏi lại mỗi lần mở.

## 15. Nâng cấp / gói trả phí

```
[✕ rõ ràng ≥ 3:1, trái hoặc phải]
[Lợi ích: 3–4 dòng icon + một cụm từ]
[Thẻ gói: chọn 1 — gói đề xuất có nhãn, giá / kỳ, giá quy tháng]
[Nút chính: hành động + giá ("Dùng thử 7 ngày, sau đó 99.000đ/tháng")]
[Khôi phục mua · Điều khoản · Quyền riêng tư]
```

- Có dùng thử: **dòng thời gian 3 mốc** — Hôm nay (mở khoá) → trước 2 ngày (nhắc) → ngày trừ tiền; ghi "Trả hôm nay 0đ".
- Dòng giá ngay dưới nút chính: "7 ngày miễn phí, sau đó 990.000đ/năm". "Khôi phục mua" ở góc trên hoặc chân trang.
- Gói được chọn có viền màu nhấn + ✓; nhãn "Tiết kiệm 40%" chỉ khi đúng.
- Không: ✕ mờ hoặc hiện trễ, đếm ngược giả, chọn sẵn gói đắt mà không nói.

## 16. Đăng nhập / xác thực

```
[Logo nhỏ (nơi duy nhất có logo lớn)] [Tiêu đề 1 dòng]
[Đăng nhập bằng Apple / Google — nút đầy đủ nhãn]
[hoặc] [Email / SĐT → Tiếp] → [Mã OTP 6 ô, tự điền từ SMS, gửi lại sau 30s]
```

- Apple / Google lên đầu (nút trơn đơn sắc, đủ nhãn); OTP thay mật khẩu khi được.
- Một trường mỗi bước; bàn phím đúng loại; dán mã tự điền đủ ô; mã quốc gia là ô chọn sát trái số điện thoại.
- Nút Tiếp ngay trên bàn phím, không bị che.
- Lỗi nói cách sửa ("Mã hết hạn — gửi lại"); không xoá chữ đã gõ.
- Đăng xuất là cửa một chiều; đăng nhập xong về đúng đích đang mở.
- Không bắt nhớ / gõ lại (WCAG 3.3.8): ô mật khẩu cho trình quản lý mật khẩu và cho dán, có nút hiện mật khẩu; OTP dùng **một ô thật** tự điền (SMS gắn `@domain #code` / app hash); ưu tiên **Passkey** (tự gợi ý trên bàn phím hoặc sheet 1 chạm) và **đăng nhập nhanh tại chỗ** ở bước ngữ cảnh (thanh toán, lưu mục) kèm fallback sang màn đăng nhập chuẩn khi máy chưa có khoá — **không** dùng prompt 1 chạm đơn độc trên màn đăng nhập chuyên dụng hay bước xác thực lại mức cao; không CAPTCHA chữ méo. Hoãn đăng nhập tới khi cần (ecom cho duyệt, đăng nhập khi mua).

## Kiểm khuôn nhanh

1. Màn này là khuôn số mấy? Nếu nói "vừa … vừa …" → tách.
2. Thứ tự khối có đúng khuôn không? Khối thêm có lý do không?
3. Màn có đúng **một** điểm nhìn đầu tiên (số lớn, tên đối tượng, câu hỏi)?
4. Việc chính nằm ở vùng ngón cái?
5. Đủ trạng thái tải / trống / lỗi của khuôn?
