# Thành phần mở rộng — mục lục (32 thẻ)

File này là mục lục của 32 thẻ lõi mở rộng, bổ sung cho 37 thẻ ở `thanh-phan-37.md`. Thẻ nằm trong `references/mo-rong/*.md`, chia 6 nhóm. Cùng khuôn thẻ, cùng luật lõi (SKILL.md) và các quyết định gộp (`nghien-cuu/_quyet-dinh-gop.md`, ghi tắt "QĐ n"). Chỉ dùng tên token ở `token.md`.

Khuôn thẻ: một câu mô tả · "Trạng thái chuẩn" · Khi dùng · Giải phẫu và số đo · Trạng thái · Trợ năng · Nền tảng (iOS, Android, Flutter, SwiftUI, Compose, React Native — API chuẩn, không widget riêng của app nào) · Nên / không nên · Học từ app thật. Chỗ ghi "(chưa kiểm — đề xuất)" là suy luận chưa có bằng chứng, không phải quy ước.

**Luật tầng:** thành phần dùng ở ≥ 2 ngành nằm ở đây. Thành phần chỉ một ngành dùng nằm trong `references/nganh/<ngành>.md`. Gói ngành chỉ trỏ tên thẻ và thêm ngoại lệ có điều kiện, không sửa thẻ ở đây.

**Vòng đời** (chi tiết: `04-thanh-phan.md`): Nháp → Thử (dùng được trong màn thật, số đo còn có thể đổi) → Ổn định → Ngưng dùng (báo trước + nêu thẻ thay thế). Thẻ mới vào ở Thử. Hiện cả 32 thẻ đang ở **Thử**. Lên **Ổn định** khi: dùng thật trong ≥ 2 màn đạt chấm ≥ 80 (ảnh thật) ở ≥ 1 app, và Giải phẫu không còn "(chưa kiểm)" (#37, `04-thanh-phan.md` § Vòng đời).

| Thẻ | Dùng khi | File |
|---|---|---|
| MediaGallery | Băng ảnh vuốt ngang đầu chi tiết, chạm xem toàn màn, phóng to | `mo-rong/media.md` |
| VideoPlayer | Phát video bài học, sản phẩm, hướng dẫn; ⌄ thu về MiniPlayer | `mo-rong/media.md` |
| MiniPlayer | Trình phát nhỏ trên thanh tab, sống qua mọi tab | `mo-rong/media.md` |
| MediaShelf | Kệ ngang lộ mép thẻ kế; tỉ lệ bìa theo loại nội dung | `mo-rong/media.md` |
| DocViewer | Xem PDF / ảnh chứng từ, sản phẩm AI toàn màn | `mo-rong/media.md` |
| ScanView | Quét mã vạch, QR, chụp chứng từ; có lối gõ tay | `mo-rong/media.md` |
| AmountEntry | Số tiền là trường chính: số lớn, bàn phím số tự vẽ, chip số nhanh | `mo-rong/nhap-lieu.md` |
| DateTimePicker | Chọn ngày, giờ, khoảng ngày, khung giờ | `mo-rong/nhap-lieu.md` |
| OptionCard | 2–4 thẻ viền chọn một (hình thức nhận, giờ giao, gói) | `mo-rong/nhap-lieu.md` |
| ReasonSheet | Hỏi lý do: huỷ, từ chối, yêu cầu sửa, báo cáo | `mo-rong/nhap-lieu.md` |
| SlideToConfirm | Chốt lệnh tiền không đảo ngược khi không có màn Xem lại | `mo-rong/nhap-lieu.md` |
| Composer | Ô soạn dính đáy: chat · prompt AI · bình luận · tạo nhanh | `mo-rong/giao-tiep.md` |
| ConversationRow | Dòng hội thoại: chat, hộp thư CRM, email, lịch sử trợ lý | `mo-rong/giao-tiep.md` |
| MessageCard | Thẻ trong luồng tin: tệp, vị trí, đơn / báo giá, sản phẩm AI | `mo-rong/giao-tiep.md` |
| AssigneePicker | Sheet gán người; "Giao cho tôi" / "Không ai" đứng đầu | `mo-rong/giao-tiep.md` |
| PriceBlock | Giá một món: giá bán, giá gốc gạch, % giảm, dòng phụ | `mo-rong/tien-thanh-toan.md` |
| SummaryDock | Khay đáy tổng tiền + ⌃ chi tiết + nút việc kế | `mo-rong/tien-thanh-toan.md` |
| DeltaText | Số tăng / giảm có dấu, mũi tên, màu theo nghĩa | `mo-rong/tien-thanh-toan.md` |
| LimitBar | Đã dùng so với trần: hạn mức, ngân sách, dấu "hôm nay" | `mo-rong/tien-thanh-toan.md` |
| ThresholdProgress | "Còn x để <lợi ích>": miễn phí giao, phí đơn nhỏ, mốc thưởng | `mo-rong/tien-thanh-toan.md` |
| RatingSummary | Tổng đánh giá: điểm, số lượt, phân bố, nhận xét mẫu | `mo-rong/tien-thanh-toan.md` |
| ScrollTabs | Tab chữ cuộn ngang, dính khi cuộn, neo theo mục | `mo-rong/dieu-huong.md` |
| ContextSwitcher | Đổi công ty / tài khoản / không gian | `mo-rong/dieu-huong.md` |
| Accordion | Nội dung phụ dài thu gọn / mở tại chỗ | `mo-rong/dieu-huong.md` |
| QuickActions | Hàng 3–4 nút icon + nhãn dưới đầu đối tượng | `mo-rong/dieu-huong.md` |
| BulkActionBar | Chọn nhiều + hành động hàng loạt thay thanh tab | `mo-rong/dieu-huong.md` |
| MoveToSheet | "Chuyển tới…": lối một chạm bắt buộc cho mọi kéo thả | `mo-rong/dieu-huong.md` |
| MapSheet | Bản đồ tràn màn + sheet 3 nấc + nút nổi + ghim giữa | `mo-rong/dieu-huong.md` |
| StepTracker | Mốc trạng thái đơn / chuyến / duyệt nhiều cấp | `mo-rong/tien-do.md` |
| CountdownTimer | Đếm ngược tới mốc thật; đếm lên cho việc đang chạy | `mo-rong/tien-do.md` |
| StreakCalendar | Chuỗi ngày đã làm: số chuỗi + dải tuần / lịch | `mo-rong/tien-do.md` |
| SetupChecklist | Thẻ "Còn vài bước": thiết lập, xác minh, sao lưu | `mo-rong/tien-do.md` |
