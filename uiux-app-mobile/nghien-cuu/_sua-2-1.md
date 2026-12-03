# Phán quyết sửa mâu thuẫn — bản 2.1.0 (2026-11-27)

Nguồn: bài đo lại sau gói ngành (255 quyết định, 87% có nguồn, 27 chỗ hai file nói ngược). Mỗi dòng: chỗ ngược → phán quyết → file phải sửa. Áp xong, không còn hai câu ngược nhau.

| # | Chỗ ngược | Phán quyết | Sửa ở |
|---|---|---|---|
| S1 | Số dòng tên (lõi 2, lms/ecom 3) | Thân: tối đa 2 dòng. Ngoại lệ lõi: tên đối tượng ở **đầu màn chi tiết** (khuôn 3, PDP, chi tiết khoá) ≤ 3 dòng. Thẻ trong lưới / dòng: 2. | SKILL luật cứng, 02 §3, lms, ecom |
| S2 | Cỡ tên khi có số chính (02 §3 ≤ 20; lms 22–26 + giá 28) | Một thứ lớn nhất: số chính lớn hơn tên ≥ 4px. Có số chính → tên 20–22; không có → tên 22–24. | 02 §3, lms, ecom |
| S3 | Mô tả dài → sheet (lms) vs nội dung dài không vào sheet (01, Sheet) | Mô tả dài: hiện 4 dòng + "Xem thêm" mở rộng tại chỗ, hoặc màn đẩy. Không sheet. | lms |
| S4 | Video 390×220 / 219; ▶ 44–52 / 52; FeedbackSheet bo 24 / 28–32 | 390×219 (16:9); ▶ 52; sheet bo trên 28–32. | lms |
| S5 | Trống của Việc học (lms icon 64–80 + tiêu đề 20–24) vs 07 | Theo 07 (ô icon 56–64 nền `fill` + một câu + một nút). | lms |
| S6 | Chữ HOA cho nhãn đề / trạng thái (lms, erp) vs 05 | HOA chỉ cho đầu nhóm. "Câu 3/10", "Chương 1 · Bài 1" chữ thường; trạng thái dùng StatusLabel chữ thường. Không chữ dưới 11 (SKU 11). | lms, erp |
| S7 | Nút "Tiếp tục" (lms) vs 05 | Nói việc cụ thể: "Câu tiếp", "Học bài tiếp", "Xem kết quả". "Tiếp tục" chỉ ở onboarding nhiều bước giống nhau. | lms, 05 (thêm ngoại lệ onboarding nếu chưa có) |
| S8 | Thanh tab ở màn con (01 luôn hiện; ecom ẩn ở PDP) | Luật lõi có điều kiện: màn con có **khay đáy việc chính** (BottomDock: mua, ghi danh, thanh toán, lưu chứng từ) → ẩn thanh tab; màn con khác → giữ. Ghi ở 01; ecom / lms / erp trỏ về. | 01, ecom, lms |
| S9 | "Giỏ (2)" 28/700 trên màn đẩy vs màn con 17 | Màn con: tiêu đề 17 (giữa) hoặc tiêu đề lớn `screen-title` khi gói cho phép tiêu đề lớn ở màn con. Ecom ghi "Giỏ (2)" theo luật đó, không số tay. | ecom |
| S10 | MediaGallery ≤ 3 nút nổi vs ecom cần giỏ | Tối đa 4 nút nổi trên ảnh (‹ · chia sẻ · giỏ · "…"). ♡ đặt cạnh tên sản phẩm khi trên ảnh đã đủ. | mo-rong MediaGallery, ecom |
| S11 | VariantPicker chip ~52×32 vs chip chọn 44 | Vùng chạm luôn ≥ 44; hình chip được 36 cao khi vùng chạm mở rộng ra 44. Ghi "hình 52×36, vùng chạm 44". | ecom |
| S12 | 16-mau §1 đòi màn Xem lại vs thanh toán một trang | Trang thanh toán một trang **là** bước Xem lại khi nó hiện đủ món, địa chỉ, phương thức, tổng trước nút "<Việc> · <số tiền>". Sửa câu ở 16-mau §1. | 16-mau |
| S13 | ecom "giỏ trống (xem mục 9)" gãy | Thêm trạng thái giỏ trống vào ecom §3 (theo 07, nút "Mua sắm tiếp"), bỏ tham chiếu gãy. | ecom |
| S14 | Duyệt có hoàn tác? (16-mau §1 không; erp §9 có; erp §8 mẫu xấu) | Duyệt cấp trung gian (chưa sinh bút toán, chưa chi tiền) → làm ngay + toast "Đã duyệt · Hoàn tác" (ở lại tới khi rời màn). Duyệt cấp cuối / sinh bút toán / chi tiền → Xem lại, không hoàn tác, đảo bằng "Huỷ duyệt" có lý do. Cấp cuối do luồng duyệt khai báo; giao diện phải hiện rõ "Cấp cuối · sẽ chi tiền" trên khay. Ba chỗ ghi cùng một câu. | 16-mau §1, erp §8 §9 |
| S15 | Duyệt hàng loạt: hộp thoại (16-mau, BulkActionBar) vs toast (erp) | Hộp thoại một lần nêu số phiếu + tổng tiền; với cấp trung gian có thêm toast Hoàn tác sau đó. | erp §9, 16-mau §1 |
| S16 | Thanh trên khi chọn nhiều: hai cách sắp | "Huỷ" trái · "Đã chọn 3" giữa · "Chọn tất cả" phải. | mo-rong BulkActionBar, 16-mau §7 |
| S17 | Lưu form chứng từ: chữ phải hoặc dính đáy (erp) vs 16-mau §5 | Form dài: nút Lưu dính đáy (đi theo bàn phím), thanh trên chỉ có ✕. Form ngắn trong sheet: "Xong" phải thanh. | erp §3 |
| S18 | Nút chính khi bàn phím mở (03: đáy nội dung; 16-mau / 02 / BottomDock: theo bàn phím) | Đi theo mép trên bàn phím. Sửa 03. | 03 |
| S19 | Chứng từ: ghi chú trước khi bấm (erp §4) vs Xem lại (16-mau) | Ghi sổ → màn Xem lại (16-mau §1). erp §4 trỏ về. | erp §4 |
| S20 | StepTracker dọc khi > 5 mốc vs erp dọc cho mọi duyệt | Ngang khi ≤ 5 mốc và mỗi mốc chỉ có tên; dọc khi > 5 mốc **hoặc** mốc có người / giờ / ý kiến (duyệt nhiều cấp luôn dọc). | mo-rong StepTracker, erp §9 |
| S21 | Cỡ tiêu đề lớn: 05 `screen-title` 28; 01 32–34; erp 34 | Mọi file gọi tên token `screen-title`, không số. 05 / token: gói chọn 28–34 (iOS Large Title 34; gói tham chiếu 28). | 01, erp, lms, ecom, fintech, giao-do-dat-cho, 05 |
| S22 | Khoảng 6 không có trong thang | Đổi "6–8" thành 8. | 03, mo-rong QuickActions, mọi chỗ khác grep "6–8" |
| S23 | "Giữ" trong ApprovalBar không định nghĩa | Bỏ "Giữ". "…" gồm: Yêu cầu sửa · Chuyển người duyệt. Từ chối và Yêu cầu sửa bắt buộc lý do (chip + ô chữ). | erp §5 §9 |
| S24 | AmountDueBar nhãn "Phải trả" cố định | Nhãn theo loại chứng từ: "Phải thu" (hoá đơn bán), "Phải trả" (hoá đơn mua / chi), "Tổng tiền hàng" (phiếu kho). | erp §5 |
| S25 | Nút đặc trong cặp ngang hàng không rõ | Nút đi tiếp luồng chính (Thêm vào giỏ / Duyệt / Đặt) đặc bên phải; nút kia viền / xám bên trái. "Mua ngay" khi có: đi thẳng Thanh toán với một món, không qua giỏ. | 04 hoặc 02 §3 (luật chung), ecom §7 |
| S26 | Thị trường VN (ecom) | Ghi mục "Thị trường Việt Nam" trong ecom (ghi rõ: kiến thức thị trường, chưa có ảnh app): địa chỉ theo địa giới hiện hành (từ 07/2025: tỉnh → xã / phường, bỏ cấp huyện); phương thức hay dùng: COD, chuyển khoản QR, ví nội địa, thẻ — đặt theo tần suất dùng, ví hệ điều hành không bắt buộc đứng đầu; đăng nhập SĐT + OTP thay "mua không cần tài khoản"; mã giảm giá sàn + mã cửa hàng + xu là ba dòng tách. | ecom |
| S27 | LMS nhánh khoá dài thiếu | Bài tập cuối bài mặc định là luyện tập (chấm ngay); thành kiểm tra (chấm khi nộp) khi tính vào chứng chỉ. Hết video mà bài có bài tập → lớp phủ trên video: nút chính "Làm bài tập · n câu" + "Xem lại"; không tự mở. Kết quả nhánh A: không minh hoạ lớn, chỉ điểm + nút "Học bài tiếp" về Trình phát. Bài nộp file / tự luận: trạng thái "Chờ chấm" (StatusLabel). Tab dưới video: "Bài học · Bản chữ · Tài liệu". | lms |
