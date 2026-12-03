# Gói ngành: Fintech / ngân hàng (tiền của chính người dùng)

Trạng thái: **Thử** — luật chính bậc A (WCAG 2.2: 3.3.4, 3.3.7, 3.3.8, 2.2.1, 1.4.1) + B (NN/g confirmation dialogs, 4 principles to reduce cognitive load, sneaking, case study ứng dụng đầu tư, homepage / investor relations); D (bảng tiền: Primer, Spectrum, EUI). Không có nghiên cứu có đo riêng về giao diện ngân hàng web → bố cục trang là **đề xuất** từ một case study. Chụp đo 27/11: phần lõi chưa đo được vì cần đăng nhập — giữ trạng thái (`nghien-cuu/do-san-pham-nganh-2711.md` §7). Khổ 1440.

Đọc khi: người dùng xem, chuyển, đầu tư tiền **của chính họ**. Sổ quỹ / chứng từ của tổ chức → `erp-b2b.md` (dùng nhánh C gói này cho cách ghi tiền).

## 1. Nhận diện + nhánh

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Ngân hàng / ví** | Số dư, chuyển, thanh toán hoá đơn, thẻ | Tổng quan + Chuyển tiền | Xem lại + xác thực mỗi lần tiền đi |
| **B. Đầu tư** | Danh mục, lãi / lỗ, đặt lệnh | Danh mục + Đặt lệnh | Cảnh báo bối cảnh (ngoài giờ, biến động) |
| **C. Chi tiêu / sổ thu chi** | Ghi thu chi, danh mục, ngân sách | Sổ giao dịch | Ghi tay là việc thường → làm ngay + Hoàn tác, không xem lại |
| **D. Trang công khai** [mkt] | Giới thiệu sản phẩm, biểu phí | Trang chủ, biểu phí | Minh bạch phí + giấy phép |

## 2. Người dùng & việc chính

1. Xem nhanh số dư / giá trị tổng (việc phổ biến nhất ở ứng dụng đầu tư — case study NN/g).
2. Chuyển tiền / thanh toán / nạp.
3. Xem, lọc, tìm giao dịch; tải sao kê / chứng từ thuế.
4. Mua bán tài sản, đặt lệnh (B).
5. Bảo mật: đăng nhập, xác thực, thiết bị, hạn mức.

## 3. Điều hướng

- Sidebar [app]: Tổng quan · Tài khoản · Chuyển tiền · Thanh toán · Giao dịch · (Đầu tư) · Cài đặt & bảo mật. Mục đầu = Tổng quan.
- Việc nhanh (Chuyển · Nạp · Thanh toán) ở đầu Tổng quan; không thêm nút "Chuyển" ở header nếu đã có trong sidebar (một lối chính).
- Chuông: giao dịch cần xử lý (OTP chờ, lệnh khớp, giao dịch lỗi) — không quảng cáo.
- Luồng chuyển tiền là trang riêng nhiều bước (qđ 20), không modal.

## 4. Trang chủ chốt

### Tổng quan · [app] → K4
- **BalanceHeader** (tổng + từng tài khoản, thấy ngay khi mở) → hiệu suất tổng (B) → việc nhanh → giao dịch gần đây (5–10 dòng + "Xem tất cả") → thông báo cần xử lý.
- Bấm tài khoản → nắm giữ / chi tiết theo lớp (progressive disclosure); "Chi tiết" mở bảng sắp xếp được.

### Chuyển tiền · [app] → K6
- **RecipientPicker** → **AmountInput** (khả dụng / hạn mức cạnh ô) → nội dung → phí + thời gian đến → **TransferReview** → **StepUpAuth** → **ReceiptView**.
- 1440: một cột form ~560 + cột tóm tắt dính phải (người nhận, số tiền, phí, tổng trừ) cập nhật theo từng bước; 390: tóm tắt thành khối đầu thu gọn.

### Giao dịch · [app] → K1
- Lọc (khoảng ngày, loại, số tiền, tài khoản) + tìm → **TransactionTable** (ngày · mô tả · trạng thái · số tiền căn phải có dấu) → chi tiết trong ngăn phải → tải sao kê theo đúng bộ lọc (PDF / CSV).

### Đặt lệnh · [app] → K3
- Loại lệnh → khối lượng / giá → ước tính tổng + phí → **RiskNotice** (ngoài giờ, biến động) → Xem lại → xác nhận. Dính cạnh: số dư khả dụng, sức mua.

### Sổ thu chi (nhánh C) · [app] → K1
- Đầu nhóm ngày + tổng ngày; tiền ra "−", tiền vào "+" kèm `success-ink`; ngân sách theo danh mục = thanh mảnh "Còn `2.500.000 ₫` / `5.000.000 ₫`" (theo gói mobile).
- Ghi tay: form ngắn (Thu · Chi · số tiền · danh mục · ngày) trong ngăn / modal ≤ 5 trường (qđ 20); lưu ngay + Hoàn tác, không hỏi.

### Trang công khai · [mkt] → K13
- Sản phẩm → **biểu phí đầy đủ** (không "từ 0 ₫" mà không điều kiện) → cách kiếm tiền của công ty → giấy phép / bảo hiểm tiền gửi / thông tin pháp nhân → bảo mật → hỗ trợ.

## 5. Luật kiểm được

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chuyển tiền, thanh toán, đặt lệnh, ký cam kết: bước Xem lại sửa được trước khi chốt (hoặc khung huỷ nêu mốc giờ) | — | [app] | Sàn | WCAG 3.3.4 · A |
| Phí, tỉ giá, tổng trừ hiện **trước** bước xác thực; không phí mới ở biên lai | — | [chung] | Sàn | NN/g sneaking · B; sai số liệu |
| Xác thực cho dán mật khẩu / OTP, cho trình quản lý mật khẩu, không bắt chép tay chuỗi | — | [app] | Sàn | WCAG 3.3.8 · A |
| Người thụ hưởng / thông tin đã nhập trong luồng tự điền hoặc chọn lại | — | [app] | Sàn | WCAG 3.3.7 · A |
| Hết phiên trong luồng chuyển tiền: theo 16 §12; giữ form đang nhập, **không** giữ bước OTP (§7) | ≥ 20 s | [app] | Sàn | WCAG 2.2.1 · A |
| Âm / dương, thu / chi, thành công / thất bại không chỉ bằng màu: dấu "−" "+" hoặc chữ "Chi" "Thu" + icon | — | [app] | Sàn | WCAG 1.4.1 · A |
| Nút gửi giao dịch khoá trong lúc gửi (`aria-busy`), bấm lại / tải lại không tạo giao dịch thứ hai | — | [app] | Sàn | an toàn dữ liệu · E |
| Số dư khả dụng / hạn mức hiện cạnh ô số tiền **trước** khi nhập; vượt → lỗi cạnh ô khi rời ô, nêu cách sửa; có nút "Tối đa" | — | [app] | Chuẩn | NN/g cognitive load · B |
| Tra tên chủ tài khoản trả về hiện để người dùng đối chiếu trước khi sang bước số tiền | — | [app] | Chuẩn | E |
| Cảnh báo bối cảnh rủi ro trước khi chốt (lệnh ngoài giờ, người nhận mới, số tiền khác thường) + cho huỷ hoặc tiếp | — | [app] | Chuẩn | WCAG 3.3.4 (ví dụ) · A; ngưỡng: E |
| Không xác nhận mọi lần lưu: chỉ việc tốn tiền / không đảo được; xoá người nhận đã lưu → Hoàn tác thay hộp thoại | — | [app] | Chuẩn | NN/g confirmation · B |
| Kết quả giao dịch là trang / khối cố định: mã giao dịch · thời điểm · trạng thái (Đang xử lý · Thành công · Thất bại · Đã hoàn) · tải PDF | — | [app] | Chuẩn | WCAG 3.3.4 G199 · A (khuyến nghị); D |
| Số tiền hiện ngay giá trị cuối, không hiệu ứng đếm số chạy | — | [chung] | Chuẩn | E (đọc nhầm giá trị trung gian) |
| Số dư tổng + từng tài khoản thấy ngay ở Tổng quan; chi tiết theo lớp | — | [app] | Chuẩn | NN/g case study · B |
| Ẩn / hiện số dư (`••••`) bằng nút có tên, nhớ theo phiên | — | [app] | Hoàn thiện | E |
| Trang công khai nói rõ công ty kiếm tiền thế nào, phí gì, giấy phép nào | — | [mkt] | Chuẩn | NN/g homepage · B |
| Thông tin tài chính công khai tóm tắt ngắn, nêu cả rủi ro / khó khăn | — | [mkt] | Hoàn thiện | NN/g investor relations · B |

Tiền đủ, không viết tắt, không cắt: qđ 26 (→ 05). Hộp xác nhận nêu đối tượng + số tiền, nút ghi kết quả, mặc định nút an toàn: qđ 21 (→ 16 §Xác nhận theo hệ quả). Cột tiền căn phải `tabular-nums`: qđ 9 (→ `thanh-phan.md` §DataTable).

## 6. Thành phần riêng

Lõi dùng ở đây: DataTable · Stepper (bước) · SidePanel · Combobox · Toast · Banner (`thanh-phan.md`).

**BalanceHeader** — nhãn "Số dư khả dụng" `text-sm` `ink-muted` → số `text-2xl` tabular đủ → dòng phụ "Số dư sổ sách …" → nút ẩn / hiện có tên. Đang cập nhật: giữ số cũ + "Cập nhật 10:42", không nháy về 0.

**AmountInput** — đơn vị cố định cạnh ô; phân cách nghìn khi rời ô (gõ không bị nhảy con trỏ); `inputmode="numeric"`; "Khả dụng: `12.500.000 ₫`" + nút "Tối đa"; lỗi vượt hạn mức cạnh ô.

**RecipientPicker** — tab Đã lưu · Gần đây · Nhập mới; nhập mới: ngân hàng (combobox có tìm) + số tài khoản → tên chủ tài khoản trả về để đối chiếu; "Lưu người nhận" là ô tick không chọn sẵn.

**TransferReview** — bảng nhãn–giá trị: người nhận · số tài khoản · ngân hàng · số tiền bằng số (+ bằng chữ) · phí · **tổng trừ** · nội dung; "Sửa" quay đúng bước giữ dữ liệu; nút chính "Chuyển `5.000.000 ₫`".

**StepUpAuth** — OTP **một ô** dán được (`autocomplete="one-time-code"`), passkey là lựa chọn; "Gửi lại mã sau 0:45" (đếm không đọc mỗi giây); nhập sai báo số lần còn lại.

**TransactionTable** — lọc + tìm; tiền căn phải tabular có dấu; trạng thái chữ + icon; nhóm theo ngày tuỳ chọn.

**ReceiptView** — mã giao dịch (chép được) · thời điểm · trạng thái · các trường đối chiếu · Tải PDF · Chia sẻ · "Giao dịch mới".

**RiskNotice** — khối cảnh báo `warning-tint` + `warning-ink` + icon, nêu rủi ro cụ thể + hệ quả; hai nút "Quay lại sửa" · "Vẫn tiếp tục".

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): ví `wallet` · ngân hàng `landmark` · chuyển tiền `arrow-right-left` · thẻ `credit-card` · tiền vào `arrow-down-left` · tiền ra `arrow-up-right` · biểu đồ `chart-line` · tiền mặt `banknote` · biên lai `receipt-text` · tiết kiệm `piggy-bank` · QR `qr-code` · xác thực `shield-check`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Báo thành công bằng toast `role="status"` (qđ 3) | Trang / khối kết quả cố định có mã giao dịch, không chỉ toast | Giao dịch tiền | WCAG 3.3.4 G199 · A (khuyến nghị) + D |
| Tự lưu / khôi phục form sau gián đoạn | Không khôi phục bước xác thực / OTP sau hết phiên; giữ phần nhập trước đó | Luồng chuyển tiền | an toàn · E; WCAG 2.2.1 cho phép bước bảo mật |

## 8. Lỗi hay gặp

- Chỉ báo "không đủ số dư" sau khi bấm Chuyển.
- Hộp "Bạn có chắc?" Có / Không; focus đặt sẵn vào nút đồng ý.
- Xác nhận mọi thao tác nhỏ → người dùng bấm qua theo thói quen.
- Phí / tỉ giá chỉ hiện ở biên lai.
- Hết phiên không cảnh báo, mất form chuyển tiền.
- OTP chia 6 ô không dán được; chặn dán mật khẩu.
- Tiền âm chỉ khác màu đỏ; cột tiền căn trái, chữ số không đều.
- Số dư đếm chạy từ 0 khi mở trang.
- Bấm "Chuyển" hai lần tạo hai giao dịch.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Nghiên cứu có đo về ngân hàng web | Bố cục trang theo case study + quy ước; chụp đo ≥ 3 ngân hàng số trước khi lên Ổn định |
| Ngưỡng "số tiền khác thường" cho RiskNotice | Theo cấu hình rủi ro của sản phẩm; mặc định: người nhận mới + số tiền > 2× trung bình 30 ngày (E) |
| Hạn mức xác thực mạnh (sinh trắc / OTP) theo số tiền | Theo quy định ngân hàng nơi phục vụ; UI chỉ hiện "Giao dịch này cần xác thực thêm" trước khi bấm |
| Lệnh định kỳ, thanh toán hoá đơn tự động | Danh sách lịch + "Tạm dừng" (Hoàn tác được) + "Huỷ" (xác nhận mức vừa, qđ 21) |
| Đa tiền tệ / tỉ giá khoá | Tỉ giá + thời hạn giữ ("giữ đến 10:45") — dùng HoldTimer của `giao-do-dat-cho` |

## 10. Tham chiếu

- Tài liệu: WCAG 2.2 Understanding 3.3.4 (G98, G155, G164, G99, G199), 3.3.7, 3.3.8, 2.2.1, 1.4.1 · NN/g (confirmation dialog, 4 principles to reduce cognitive load, sneaking, Vanguard mobile app case study, 113 homepage guidelines, investor relations report) · Primer / Spectrum data table. URL: `nghien-cuu/tl-goi-nganh.md` §Fintech.
- Sản phẩm để xem mẫu (chưa chụp đo): Wise, Revolut, Monzo, Vanguard, Robinhood, ứng dụng web ngân hàng số trong nước.
