# Quyết định gộp (2026-11-27)

Hồ sơ quyết định khi gộp 5 nghiên cứu ngành (Appllama) + 5 nghiên cứu tài liệu vào lõi. Ai sửa lõi về sau: đọc file này trước khi đảo một quyết định.

## Thứ tự bằng chứng (khi hai nguồn nói ngược)
1. WCAG 2.2 AA và luật bắt buộc của nền tảng / store (HIG, M3, chính sách duyệt app).
2. Nghiên cứu có đo đạc (NN/g, Baymard, dữ liệu học tập công bố).
3. Hướng dẫn chính thức không bắt buộc (HIG, M3, Carbon, Fluent…).
4. Quy ước hội tụ trong app thật (≥ 3/5 app).
5. Một app đơn lẻ.

## Thứ tự áp dụng (khi các tầng skill nói ngược)
An toàn + trợ năng + luật store **>** quyết định đã duyệt (#33) **>** gói ngành (chỉ qua "ngoại lệ có điều kiện" ghi rõ điều kiện) **>** lõi **>** gói thương hiệu (chỉ trong 9 quyết định thương hiệu: màu, nền, phông, bo, kính, icon, tông, giọng, kiểu thanh đáy, + các lựa chọn ghi "theo gói" bên dưới).

## Quyết định
| # | Chủ đề | Quyết định | Căn cứ |
|---|---|---|---|
| 1 | Màu đang chọn | Đang chọn phải khác hành động (đặc / đậm / màu). Mặc định lõi: `ink` đặc. Gói được chọn `accent` (mặc định iOS). | HIG mặc định accent; Viomni chọn ink |
| 2 | Số nút nổi bật | 1 nút chính mỗi màn / sheet. Tối đa 2 nút nổi bật khi hai lựa chọn ngang hàng (Thêm vào giỏ / Mua ngay · Duyệt / Từ chối · Huỷ chuyến / Chờ): phân bậc bằng KIỂU (đặc vs viền / xám đặc), không bằng cỡ. Nút phá huỷ không là nút chính; ngoại lệ duy nhất: màn huỷ đơn / chuyến đang chạy (đỏ đặc). | HIG buttons; ecom 2/4; giao đồ |
| 3 | Huy hiệu | Điều hướng mặc định = chấm. Ngoại lệ có điều kiện: icon giỏ hàng mang SỐ (+ tạm tính tuỳ chọn); đồng hồ đang chạy. Gói được chọn oval số (mặc định HIG). Số "cần xử lý" đặt trong màn (chip / phân đoạn). | ecom 4/4; ERP 4/5; HIG |
| 4 | Hoàn tác vs xác nhận | Theo MỨC HỆ QUẢ: thấp → làm ngay + hoàn tác; vừa (nhiều mục, có đối tượng tiền) → hộp thoại nêu đối tượng + số tiền; cao → gõ để xác nhận. Tiền rời hệ thống / chứng từ đã ghi sổ → không hoàn tác: an toàn đặt TRƯỚC (phí hiện sớm, màn Xem lại hoặc Trượt để xác nhận), đảo bằng hành động riêng có lý do. Bước "Xem lại" có nút "<Việc> · <số tiền>" thì không thêm hộp thoại. | Carbon, NN/g, WCAG 3.3.4, fintech 0/8 hộp thoại, ecom 0/5 |
| 5 | Toast / snackbar | Không nút: tự ẩn 4–7 s (nhân theo cài đặt trợ năng). Có nút (Hoàn tác, Xem): ở lại đến khi bấm / đóng / rời màn. Lỗi không tự ẩn. Trình đọc màn hình bật → không tự ẩn. Tối đa 1 nút, nằm trên nút + và thanh tab. | M3, Carbon, Fluent, NN/g, HIG |
| 6 | Đóng khi có thay đổi | Ưu tiên tự lưu nháp → đóng không hỏi, mở lại "Tiếp tục nháp". Không tự lưu được → action sheet: Xoá nháp (đỏ, trên) · Lưu nháp · Tiếp tục sửa (dưới). Chạm ngoài sheet có dữ liệu không được xoá dữ liệu. Android: chỉ chặn Back khi có thay đổi chưa lưu. | HIG, WCAG 2.2.6, M3 predictive back, NN/g 72 s |
| 7 | Màn mồi xin quyền | MỘT nút, mở hộp thoại hệ thống. Không "Để sau", không ✕ trước khi thấy hộp thoại. Màn mồi theo dõi (ATT): cấm ưu đãi, cấm hình giả hộp thoại. Bị từ chối → lối khác + "Mở Cài đặt". | HIG privacy (từ chối duyệt) |
| 8 | Sheet | Một sheet mỗi lúc (bỏ lồng). iOS: Huỷ / ✕ trái, Xong / Lưu phải. Có tay nắm khi đổi cỡ được; luôn có ✕ hoặc Huỷ (lối một chạm). Nấc: vừa (~50%) / lớn; mở lần đầu ≤ 50% trên Android. | HIG sheets, M3, WCAG 2.5.1 |
| 9 | Alert | ≤ 3 nút, tiêu đề ≤ 2 dòng. Nút mặc định phải / trên; Huỷ trái / dưới, không bao giờ mặc định; việc phá huỷ: không có nút mặc định. | HIG alerts |
| 10 | Chữ | Đoạn văn đọc dài 17; dòng dữ liệu 15. Bậc kề nhau chênh ≥ 2px hoặc khác đậm / màu / HOA. HOA giãn 0.05em. Cao dòng ≥ 1.2 (nhãn tab 11/14). Kiểm chữ tới 200%, và cỡ trợ năng lớn nhất không mất chức năng (xếp chồng). Tối đa 2 phần tử ≥ 28 mỗi màn. | HIG Dynamic Type, Butterick, NN/g |
| 11 | Vùng chạm | Sàn 44 (iOS) / 48 (Android); khe ≥ 8. Nút chính, nút +, app dùng khi di chuyển / đeo găng (kho, giao hàng, hiện trường): ≥ 56, khe ≥ 12. | HIG, M3, NN/g 1 cm |
| 12 | Màn lớn | Lề 16, từ 600 → 24. 2 khung từ 840. Không khoá xoay ở chiều rộng ≥ 600. Bề rộng đọc ≤ ~560. | M3 window classes, Android 16 |
| 13 | Công tắc | Bật = `switch-on` (xanh lá hệ thống). Sửa chỗ chương 10 ghi accent. | HIG, M3 lõi tự mâu thuẫn |
| 14 | Nút quay lại | ‹ trơn trên thanh trên. Ô tròn chỉ khi nổi trên ảnh / bản đồ / video. | lõi tự mâu thuẫn; iOS 26 |
| 15 | Tab đang chọn | iOS: icon đặc + nhãn, không ô nền. Android: chỉ báo viên M3 (56×32). Thanh tab không chứa hành động; nút tạo nằm ngoài thanh. | HIG tab bars, M3 nav bar |
| 16 | Thanh trên khi cuộn | iOS 26+: hiệu ứng mép cuộn; nền đặc + kẻ chỉ là phương án cho nền tảng cũ / gói chọn. | HIG |
| 17 | Không đủ quyền / chưa đủ điều kiện | Không có quyền → ẩn nút. Chưa đủ điều kiện → hiện nút, đổi nhãn thành việc cần làm ("Nạp tiền", "Chọn cỡ") hoặc khi bấm chỉ ra chỗ thiếu. Form ngắn (≤ 5 trường) được khoá nút; form dài cho bấm rồi chỉ lỗi đầu tiên. | Carbon, eToro, Baymard |
| 18 | Số lượng | Stepper −/+ cho số nhỏ (giỏ hàng: luôn −/+, không menu thả). Số lớn / thập phân / có đơn vị → ô gõ số (bàn phím số) + đơn vị. | Baymard, ERP 3/4 |
| 19 | Dấu không chữ | Mọi dấu mang nghĩa mà không kèm chữ (chấm, sao, đoạn vòng, `warning-mark`) ≥ 3:1 với nền kề. Sửa `warning-mark` Sáng (đang 2.17:1). | WCAG 1.4.11 |
| 20 | Thao tác cử chỉ | Mọi vuốt / kéo / chụm / lắc có lối một chạm (menu "Chuyển tới…", ô gõ số). Kích khi nhấc tay. | WCAG 2.5.1/2.5.2/2.5.4/2.5.7 |
| 21 | Chấm điểm | Duyệt heuristic 2 lượt; lỗi ghi mức 0–4; mức 4 = tiêu chí 0, mức 3 trừ ≥ 50 %, mức 2 trừ 20–30 %. Kiểm nheo mắt: mờ 8px thấy đúng điểm chính, mờ 20px không còn đốm màu ngoài nút chính. | NN/g |
| 22 | Sáng / Tối trong app | Mặc định theo hệ thống. Gói được chọn mặc định khác + cài đặt riêng khi đó là quyết định thương hiệu ghi trong gói (HIG chỉ khuyên, không bắt buộc); luôn có "Theo hệ thống". | HIG |
| 23 | Màu tăng / giảm | Xanh lá = tăng / nhận, đỏ = giảm; luôn kèm dấu ± và / hoặc ▲▼. Sổ giao dịch: tiền ra "−" màu chữ thường, tiền vào "+" xanh lá; đỏ chỉ cho giảm giá trị, vượt mức, lỗi. | fintech 16/16 |
| 24 | Sao đánh giá | Màu chữ (`ink`) hoặc một màu đánh giá duy nhất của gói dùng mọi nơi; ≥ 3:1. | LMS, ecom |
| 25 | Giá giảm | Giá gạch `muted` + nhãn % giảm. Màu nhãn giảm là lựa chọn của gói (xanh "tiết kiệm" hoặc đỏ / cam "khẩn"); không dùng đồng thời cả hai. | ecom 2/2 chia đôi |
| 26 | Tầng mẫu | Thêm `16-mau.md`: mẫu cấp trên thành phần (xác nhận theo hệ quả, thay đổi chưa lưu / nháp, thông báo & toast, trạng thái & khoá / chỉ đọc / ẩn, form dài, lọc, danh sách dày + chọn nhiều, nhập số tiền, chọn ngày giờ, ngoại tuyến & đồng bộ). | Carbon, Polaris |
| 28 | Số trong ô nhập tiền | Riêng AmountEntry: được giảm cỡ theo BẬC (56 → 44 → 36) khi số dài ra; không co liên tục, không dưới 36, số luôn đủ. Luật "số không thu" vẫn giữ cho mọi chỗ hiển thị. | fintech 5/6; lõi "không FittedBox" |
| 29 | Chỉ số tăng là xấu | Màu theo NGHĨA tốt / xấu, mũi tên theo HƯỚNG. Chi phí, lỗi, thời gian chờ tăng → mũi tên ▲ + màu xấu. Chỉ số trung tính (cân nặng xu hướng…) → màu chữ thường. | DeltaText; suc-khoe |
| 30 | Sao rỗng / dấu nền | `fill-strong` chỉ ~1.35:1 trên card → không dùng cho dấu mang nghĩa. Sao chưa chấm: viền `field-edge` (≥ 3:1) hoặc bỏ, luôn kèm số. | đo 27/11, WCAG 1.4.11 |
| 31 | Thông báo chưa đọc (gói xã hội) | Mặc định chấm trái (khuôn 8). Gói xã hội được tô nền nhạt cả dòng nếu kèm chấm hoặc nền ≥ 3:1. | xa-hoi 2/2 |
| 32 | Nút đỏ đặc là nút chính | Chỉ hai nơi: màn huỷ đơn / chuyến đang chạy (#2) và "Kết thúc" trong màn cuộc gọi. | giao đồ, xa-hoi |
| 33 | Bậc "quyết định đã duyệt" | Thứ tự áp dụng mới: WCAG + luật store > **quyết định đã duyệt** > gói ngành > lõi > gói thương hiệu (9 quyết định). "Quyết định đã duyệt" = dòng trong bảng "Quyết định đã duyệt" của gói thương hiệu, có ngày + ai duyệt + phạm vi (màn / tính năng). Được: bố cục màn đặc thù, bỏ / thêm tính năng, lựa chọn ngoài 9 quyết định. Không được: đảo WCAG / store. Thiếu ngày / người duyệt → không phải quyết định đã duyệt. | chạy thử 1 vướng chặn 1–2 |
| 34 | Chấm từ code | Chế độ `code-read` khi không chụp được màn: chấm được tiêu chí 1, 3, 4, 5, 6, 7 và 8 (tương phản tính từ token / mã màu trong code); tiêu chí 2, 9, 10 ghi "tạm". Điểm ghi "code-read — tạm", không dùng để nghiệm thu; nghiệm thu luôn cần ảnh thật. | chạy thử 1 vướng chặn 3 |
| 35 | Lỗi chức năng trong chấm điểm | Chương 11 thêm nhóm lỗi chức năng: mất dữ liệu đang nhập (Cao), việc chính > 3 chạm (Vừa), thiếu lối thoát / quay lại (Cao), việc chỉ làm được bằng cử chỉ đường đi (vuốt, kéo) (Cao), việc chỉ có qua NHẤN GIỮ không có lối hiện (Vừa — nhấn giữ một điểm không phạm 2.5.1 nhưng không thấy được). | chạy thử 1 vướng 7 |
| 36 | Luật chat | Cụm = các tin liên tiếp cùng người gửi, mỗi tin cách tin trước ≤ 5 phút. Mốc giờ chèn khi đổi ngày hoặc hai tin cách > 60 phút; giờ từng tin: ở tin cuối cụm hoặc chạm để hiện (gói chọn). Nút gửi: ô trống → 🎤 nếu kênh nhận tin thoại, kênh không nhận → nút gửi khoá; có chữ → gửi. Bong bóng nhận mặc định `fill`, không bóng (`card` + bóng là lựa chọn gói). Bo bong bóng: token `radius-bubble` 18–20, góc đuôi 4–6 (thêm vào thang). Sàn chữ 11. | chạy thử 1 vướng 6 |
| 37 | Thẻ Thử → Ổn định | Thẻ lõi mở rộng lên Ổn định khi: dùng thật trong ≥ 2 màn đạt chấm ≥ 80 (ảnh thật) ở ≥ 1 app, và không còn mục "(chưa kiểm)" ở phần Giải phẫu. Gói ngành: 3 màn thật đạt (đã có). Kích thước gói ngành ≤ ~20KB. | rà cấu trúc §5 |
| 38 | Tinh hoa UX / tương tác & đồng bộ công cụ (2.6.0) | Chắt lọc các mẫu UX / trợ năng / cử chỉ / nền tảng áp dụng được cho native mobile từ `GoogleChrome/modern-web-guidance` (bậc C) mà **không** nhập API thuần CSS/HTML web: an toàn bộ gõ IME Telex/VNI, gợi ý trên ô & xoá lỗi sớm đồng bộ trình đọc, Passkey/đăng nhập nhanh theo ngữ cảnh, tách rõ vuốt-để-lộ vs vuốt-hết-cỡ, kéo tự do 2D, gợi ý còn cuộn tiếp, `scroll-target-on-load`, đầu mục dính theo trạng thái, chặn rò cuộn dưới sheet, teaser mờ dần, bề mặt cố định tối, căn quang học icon, tư thế màn gập & bàn phím ngoài. Đẩy chi tiết nặng vào các file đọc theo yêu cầu (`06`, `10`, `17`, `18`) để mọi đường đọc trong `00-duong-doc.md` giữ dưới trần 125 KB (g ≤ 130 KB). | GoogleChrome/modern-web-guidance · C; HIG / M3 · C; WCAG 2.2 · A |
| 27 | Bảo trì | `CHANGELOG.md` + phiên bản trong SKILL.md (semver). Vòng đời thành phần: Nháp → Thử → Ổn định → Ngưng dùng. Gói ngành có template. `references/*.md` là nguồn sự thật. | design systems |

## Thành phần — chia tầng (tên cố định, mọi agent dùng đúng tên này)
**Lõi mở rộng** (`references/thanh-phan-mo-rong.md`, dùng ở ≥ 2 ngành): MediaGallery · VideoPlayer · ScanView · DocViewer · RatingSummary · PriceBlock · AmountEntry (số lớn + bàn phím số tự vẽ + chip số nhanh) · DateTimePicker (bánh xe · dải ngày · lịch khoảng · lưới khung giờ) · MapSheet (bản đồ + sheet 3 nấc + nút nổi + ghim giữa) · StepTracker (mốc trạng thái đơn / chuyến / duyệt nhiều cấp) · ContextSwitcher (đổi công ty / tài khoản / không gian) · CountdownTimer · Accordion · QuickActions (hàng 3–4 nút icon + nhãn) · DeltaText (số ± + mũi tên + màu) · SlideToConfirm · BulkActionBar (thanh chọn nhiều + hành động hàng loạt).

**Lõi mở rộng thêm ở 2.1–2.2:** StreakCalendar (LMS + sức khoẻ) · OptionCard (thẻ lựa chọn viền 2: hình thức nhận, giờ giao, chọn xe, gói ghi danh) · SummaryDock (biến thể BottomDock: tổng tiền + ⌃ mở chi tiết + nút; thay AmountDueBar, khay giỏ, thanh xem đơn, khay giá + nút) · ScrollTabs (tab chữ cuộn ngang, dính khi cuộn, neo theo mục) · SetupChecklist (thẻ "còn vài bước": thiết lập, xác minh, sao lưu) · ReasonSheet (sheet lý do: chip + ô chữ; huỷ, từ chối, yêu cầu sửa, báo cáo, "không quan tâm") · LimitBar (thanh hạn mức / ngân sách + dấu "hôm nay"; thay BudgetLine của fintech) · ThresholdProgress ("Còn x để <lợi ích>": miễn phí giao, phí đơn nhỏ, mốc thưởng). Gói ngành chỉ trỏ tên.

**Lõi mở rộng thêm ở 2.3:** Composer (ô soạn — biến thể: chat (+ trái, 🎤 ↔ gửi), prompt AI (nổi đáy bo ≥ 24, nút gửi ↔ ■ dừng, chip model), bình luận dính đáy, tạo nhanh (sheet dính bàn phím + hàng chip thuộc tính + đích ▾)) · ConversationRow (chat, hộp thư CRM, email, lịch sử trợ lý) · MessageCard (thẻ trong luồng tin: tệp, vị trí, đơn hàng / báo giá, sản phẩm AI, có nút chữ) · AssigneePicker (sheet gán người: "Giao cho tôi" / "Không ai" đứng đầu) · MoveToSheet ("Chuyển tới…": lối một chạm thay kéo thả — không gian → danh sách → vị trí) · MiniPlayer (trình phát nhỏ trên thanh tab, sống qua mọi tab, ⌄ thu từ toàn màn) · MediaShelf (kệ ngang lộ mép thẻ kế 2,4–3,5 thẻ; tỉ lệ bìa theo loại nội dung).

**Tách file (2.3):** `references/thanh-phan-mo-rong.md` thành MỤC LỤC (luật tầng + bảng tên thẻ → file nhóm), giữ nguyên đường dẫn. Thẻ nằm ở `references/mo-rong/`: `media.md` (MediaGallery, VideoPlayer, MiniPlayer, MediaShelf, DocViewer, ScanView) · `nhap-lieu.md` (AmountEntry, DateTimePicker, OptionCard, ReasonSheet, SlideToConfirm) · `giao-tiep.md` (Composer, ConversationRow, MessageCard, AssigneePicker) · `tien-thanh-toan.md` (PriceBlock, SummaryDock, DeltaText, LimitBar, ThresholdProgress, RatingSummary) · `dieu-huong.md` (ScrollTabs, ContextSwitcher, Accordion, QuickActions, BulkActionBar, MoveToSheet, MapSheet) · `tien-do.md` (StepTracker, CountdownTimer, StreakCalendar, SetupChecklist). Tổng 32 thẻ; mỗi file ≤ ~30KB.

**Riêng ngành** (trong `references/nganh/<ngành>.md`):
- ecom: ProductCard · VariantPicker · CartLine · PriceBreakdown · SellerCard · ShopThisPostSheet · PhotoSlots
- lms: CourseCard · LessonRow · LessonPath · StatStrip · AnswerOption · FeedbackSheet · Flashcard
- erp-b2b: DocHeader · LineItemRow · DocTotals · ApprovalBar
- fintech: BalanceHeader · PriceChart · ReceiveCode · AddressChip
- giao-do-dat-cho: StoreCard · MenuItemRow · ItemOptionsSheet · DriverCard · SlotHold
