# Đường đọc theo việc

Đọc phần đầu này + đúng một mục đường, không đọc cả file. Rồi đọc đúng file + mục theo thứ tự, dừng ở đó. Mỗi đường ≤ ~125 KB. Câu hỏi lẻ: § Tra cứu ở cuối.

- **Mục** = từ dòng `## <mục>` tới `## ` kế (tìm bằng `grep -n "^## "`, đọc bằng offset). **Thẻ** = từ `## <Tên thẻ>` tới thẻ kế.
- Tổng KB đã gồm SKILL.md + phần đầu và một mục đường của file này. Chưa gồm gói thương hiệu: đọc `goi/<tên>/GOI.md` (gốc skill) ngay sau SKILL.md, rồi đúng file gói mà GOI.md chỉ cho đường đang đi. App Viomni (omni-flow-app): `goi/viomni/GOI.md` § Đường đọc → file gói.
- Gói ngành: chọn ở `nganh/README.md` § Chọn gói; đọc gói của **đối tượng chính trên màn**.
- Màn thuộc nhiều đường (vd chat có thẻ báo giá): đọc đường chính, thêm đúng thẻ / mục của đường kia.
- Ký hiệu qđ n / #n / S# / V#: tra `nghien-cuu/_quyet-dinh-gop.md`, `nghien-cuu/_sua-2-1.md`, `CHANGELOG.md`.

## a. Rà soát một màn có sẵn

| # | File | Mục | KB |
|---|---|---|---|
| 1 | `12-quy-trinh.md` | §1 Đọc hiện trạng thật · §5 Nghiệm thu · §6 Rà soát nhiều màn (khi > 1 màn) | 4.8 |
| 2 | `11-cham-diem.md` | cả file (có `code-read`, lỗi chức năng) | 12.1 |
| 3 | `02-khuon-man.md` | khuôn của màn · Kiểm khuôn nhanh | 2.5 |
| 4 | `nganh/README.md` | Chọn gói · Thứ tự áp dụng | 4.7 |
| 5 | `nganh/<gói>.md` | §1 · §2 · §3 (chỉ màn đang rà) · §7 · §8 | 6.0 |
| 6 | `04-thanh-phan.md` | Luật chung · Chọn đúng thành phần | 4.5 |
| 7 | `thanh-phan-37.md` → `co-ban/*.md` | mục lục, rồi thẻ có trên màn (thường 5–7) | 14.3 |
| 8 | `03-bo-cuc.md` | cả file | 8.1 |
| 9 | `05-noi-dung.md` | Thang chữ · Số, tiền · Trống, lỗi, xác nhận | 5.5 |
| 10 | `07-trang-thai.md` | Năm trạng thái | 1.8 |
| 11 | `08-tro-nang.md` | Bắt buộc · Luật WCAG 2.2 · Lối thay cho cử chỉ | 4.2 |
| 12 | `token.md` | § Màu (khi đo tay; đo máy: `scripts/do-tuong-phan.py`) | 10.2 |
| 13 | `15-lop-premium.md` | Đề xuất theo loại màn (khi đề xuất) | 1.9 |
| 14 | `12-quy-trinh.md` | §3 Artifact đề xuất (khi ra artifact) | 3.2 |

Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này.

Tổng ≈ 98 KB. Không cần đọc: `01`, `06`, `09`, `10`, `13`, `14`, `17`, `18`, `16-mau.md` (trừ mẫu dính tới lỗi), `mo-rong/` (trừ thẻ có trên màn), `nghien-cuu/` (trừ tra ký hiệu).

## b. Màn mới

| # | File | Mục | KB |
|---|---|---|---|
| 1 | `12-quy-trinh.md` | Khi nào phải đề xuất trước · §2 Nghiên cứu (Appllama) · §3 Artifact đề xuất | 5.1 |
| 2 | `nganh/README.md` | Chọn gói · Thứ tự áp dụng | 4.7 |
| 3 | `nganh/<gói>.md` | §1 · §2 · §3 (màn này) · §5 · §7 | 8.0 |
| 4 | `01-dieu-huong.md` | Đẩy màn, sheet… · Quay lại và thoát · Đầu trang · Ô tìm đặt ở đâu | 5.8 |
| 5 | `02-khuon-man.md` | khuôn đã chọn · Kiểm khuôn nhanh | 3.0 |
| 6 | `16-mau.md` | mẫu dính tới màn (thường 2–3 mục) | 5.0 |
| 7 | `03-bo-cuc.md` | cả file | 8.1 |
| 8 | `04-thanh-phan.md` | Luật chung · Chọn đúng thành phần · Giới hạn lựa chọn | 5.3 |
| 9 | `thanh-phan-37.md` → `co-ban/*.md` | mục lục, rồi thẻ dùng trên màn | 14.3 |
| 10 | `thanh-phan-mo-rong.md` → `mo-rong/*.md` | chỉ thẻ dùng trên màn (nếu có) | 5.0 |
| 11 | `05-noi-dung.md` | Thang chữ · Nút và hành động · Số, tiền · Trống, lỗi, xác nhận | 6.5 |
| 12 | `07-trang-thai.md` | Năm trạng thái · Phản hồi thao tác | 3.4 |
| 13 | `08-tro-nang.md` | Bắt buộc | 1.8 |
| 14 | `15-lop-premium.md` | Công thức từng phần · Đề xuất theo loại màn | 4.6 |
| 15 | `token.md` | Chữ · Khoảng cách · Bo góc · Kích thước (§ Màu chỉ khi đổi màu: +10.2) | 6.4 |
| 16 | `../uiux-web/references/so-do-may.md` (skill cạnh bên) | khung điện thoại cuộn được, kính | 4.0 |

Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này.

Tổng ≈ 106 KB. Không cần đọc: `06`, `09`, `10`, `11` (chấm khi nghiệm thu), `13` (trừ khi lập gói), `14`, `17`, `18`, `nghien-cuu/`.

## c. Form / sheet

| # | File | Mục | KB |
|---|---|---|---|
| 1 | `02-khuon-man.md` | §4 Form tạo / sửa · §5 Tạo nhanh | 3.3 |
| 2 | `01-dieu-huong.md` | Đẩy màn, sheet, toàn màn hay hộp thoại · Quay lại và thoát | 3.8 |
| 3 | `16-mau.md` | §1 Xác nhận · §2 Nháp · §3 Toast · §5 Form dài · §8 Nhập tiền / §9 Ngày giờ (khi có) | 11.9 |
| 4 | `03-bo-cuc.md` | Khung chuẩn · Vùng ngón cái · Lớp · Kiểm dòng cuối · Bàn phím | 5.5 |
| 5 | `04-thanh-phan.md` | Luật chung · Chọn đúng thành phần | 4.5 |
| 6 | `co-ban/form-trang-thai.md` | cả file (FormField, Chip, Stepper, OtpField…) | 11.6 |
| 7 | `co-ban/hanh-dong.md` | Button · Sheet · ConfirmDialog · Toast | 10.1 |
| 8 | `co-ban/dieu-huong.md` | BottomDock | 1.5 |
| 9 | `mo-rong/nhap-lieu.md` | thẻ dùng: AmountEntry, DateTimePicker, OptionCard, ReasonSheet | 10.0 |
| 10 | `05-noi-dung.md` | Nút và hành động · Số, tiền · Trống, lỗi, xác nhận | 3.9 |
| 11 | `07-trang-thai.md` | Phản hồi thao tác · Ngoại tuyến và đồng bộ | 2.5 |
| 12 | `08-tro-nang.md` | Bắt buộc · Cỡ chữ trợ năng · Nhãn và thông báo | 4.0 |
| 13 | `nganh/README.md` + `nganh/<gói>.md` | Chọn gói · gói: §3 (form này) · §7 | 7.8 |
| 14 | `token.md` | Chữ · Khoảng cách · Bo góc · Kích thước | 6.4 |
| 15 | `11-cham-diem.md` | Lỗi chức năng | 1.2 |

Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này.

Tổng ≈ 102 KB. Không cần đọc: khuôn khác ở `02`, `06`, `09`, `10`, `14`, `15`, `17`, `18`, `co-ban/du-lieu.md`, `co-ban/luong.md`, nhóm khác ở `mo-rong/`.

## d. Màn chat / hộp thư

| # | File | Mục | KB |
|---|---|---|---|
| 1 | `02-khuon-man.md` | §9 Hộp thư / trò chuyện (luật chat #36) · §2 Danh sách | 2.0 |
| 2 | `nganh/README.md` | Chọn gói (điều 5: hộp thư CRM = nhánh C) | 3.8 |
| 3 | `nganh/xa-hoi-chat.md` | §1–§8 + "Áp cho hộp thư đa kênh…" (bỏ §9, §10) | 17.8 |
| 4 | `mo-rong/giao-tiep.md` | cả file (Composer, ConversationRow, MessageCard, AssigneePicker) | 19.1 |
| 5 | `co-ban/du-lieu.md` | ChatBubble · Avatar · Badge · StatusLabel · SwipeRow | 7.4 |
| 6 | `co-ban/hanh-dong.md` | ActionMenu · Sheet · Toast | 6.8 |
| 7 | `co-ban/dieu-huong.md` | TopBar · SearchBar · SegmentedControl | 6.3 |
| 8 | `mo-rong/media.md` | MediaGallery · DocViewer (khi có ảnh / tệp) | 8.4 |
| 9 | `16-mau.md` | §2 Nháp · §3 Toast · §7 Chọn nhiều · §10 Ngoại tuyến | 7.4 |
| 10 | `03-bo-cuc.md` | Lớp · Kiểm dòng cuối · Bàn phím | 2.4 |
| 11 | `07-trang-thai.md` | Phản hồi thao tác · Ngoại tuyến và đồng bộ | 2.5 |
| 12 | `08-tro-nang.md` | Bắt buộc · Lối thay cho cử chỉ | 2.4 |
| 13 | `11-cham-diem.md` | Lỗi chức năng (nhấn giữ, mất nháp) | 1.2 |
| 14 | `token.md` | dòng `chat-*`, `radius-bubble` | 1.0 |
| 15 | `05-noi-dung.md` | Ngày giờ | 0.4 |

Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này.

Tổng ≈ 103 KB. Rà soát màn chat: thêm `11-cham-diem.md` cả file (+9.8). Không cần đọc: `01`, `06`, `09`, `10`, `14`, `15`, `17`, `18`, gói ngành khác (trừ đơn / báo giá mở từ hội thoại → `erp-b2b` §3 màn đó).

## e. Danh sách / chi tiết nghiệp vụ (ERP, kho, đơn)

| # | File | Mục | KB |
|---|---|---|---|
| 1 | `02-khuon-man.md` | §2 Danh sách · §3 Chi tiết đối tượng · §1 Bệ phóng (khi có) | 3.2 |
| 2 | `01-dieu-huong.md` | Đẩy màn, sheet… · Quay lại · Tab và trạng thái · Đầu trang · Ô tìm | 6.7 |
| 3 | `nganh/README.md` | Chọn gói · Thứ tự áp dụng | 4.7 |
| 4 | `nganh/erp-b2b.md` | cả file trừ §10 Tham chiếu | 19.0 |
| 5 | `co-ban/du-lieu.md` | TotalCard · GroupList · SwipeRow · StatusLabel · Badge · Avatar · Timeline · ProfileHeader | 11.8 |
| 6 | `co-ban/dieu-huong.md` | TopBar · SearchBar · FilterSheet · SegmentedControl · BottomDock | 9.4 |
| 7 | `co-ban/hanh-dong.md` | Button · Fab · ActionMenu | 6.3 |
| 8 | `co-ban/form-trang-thai.md` | EmptyState · StateViews | 2.2 |
| 9 | `mo-rong/*.md` | chỉ thẻ dùng: StepTracker, BulkActionBar, QuickActions, MoveToSheet (kho), SummaryDock, LimitBar (duyệt) | 12.3 |
| 10 | `16-mau.md` | §1 Xác nhận · §4 Trạng thái & khoá · §6 Lọc · §7 Danh sách dày | 10.8 |
| 11 | `15-lop-premium.md` | Đề xuất theo loại màn (khi đề xuất; thêm Công thức từng phần khi đề xuất lớp premium: +2.7) | 1.9 |
| 12 | `05-noi-dung.md` | Số, tiền · Ngày giờ · Trống, lỗi, xác nhận | 3.3 |
| 13 | `07-trang-thai.md` | Năm trạng thái | 1.8 |
| 14 | `03-bo-cuc.md` | Khung chuẩn · Vùng ngón cái · Kiểm dòng cuối | 3.8 |

Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này.

Tổng ≈ 112 KB. Sổ quỹ / thu chi trong app ERP → thêm `nganh/fintech.md` §3 màn đó. Không cần đọc: `06`, `09`, `10`, `14`, `17`, `18`, `co-ban/luong.md`, `mo-rong/media.md` (trừ ScanView khi quét mã: +5.5).

## f. Màn tiền / thanh toán

| # | File | Mục | KB |
|---|---|---|---|
| 1 | `02-khuon-man.md` | §4 Form tạo / sửa · §7 Tổng quan / báo cáo | 3.1 |
| 2 | `nganh/README.md` | Chọn gói | 3.8 |
| 3 | `nganh/fintech.md` (sổ, ví, chuyển) hoặc `nganh/ecom.md` (giỏ, thanh toán đơn) | §1–§8 | 16.0 |
| 4 | `16-mau.md` | §1 Xác nhận theo hệ quả · §2 Nháp · §8 Nhập số tiền · §10 Ngoại tuyến | 8.1 |
| 5 | `mo-rong/tien-thanh-toan.md` | cả file (PriceBlock, SummaryDock, DeltaText, LimitBar…) | 24.9 |
| 6 | `mo-rong/nhap-lieu.md` | AmountEntry · SlideToConfirm · DateTimePicker | 12.6 |
| 7 | `co-ban/du-lieu.md` | TotalCard · ChartCard · GroupList | 5.4 |
| 8 | `co-ban/hanh-dong.md` | Button · ConfirmDialog · Toast | 7.1 |
| 9 | `co-ban/dieu-huong.md` | BottomDock · PeriodPicker | 2.5 |
| 10 | `05-noi-dung.md` | Số, tiền, đơn vị · Trống, lỗi, xác nhận | 2.9 |
| 11 | `07-trang-thai.md` | Phản hồi thao tác · Mốc thời gian phản hồi | 2.3 |
| 12 | `08-tro-nang.md` | Bắt buộc | 1.8 |
| 13 | `11-cham-diem.md` | Lỗi chức năng | 1.2 |

Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này.

Tổng ≈ 106 KB. Màu tăng / giảm, tiền vào / ra: đo bằng `scripts/do-tuong-phan.py`, không cần đọc `token.md`. Không cần đọc: `01`, `06`, `09`, `10`, `14`, `17`, `18`, `co-ban/luong.md`, `mo-rong/media.md`, `mo-rong/giao-tiep.md`.

## g. Làm lại / redesign màn đang có

Giữ thứ tự khối, dữ liệu, thao tác của màn; đổi phong cách và sửa lỗi theo luật. Rà hiện trạng trước, đề xuất sau.

| # | File | Mục | KB |
|---|---|---|---|
| 1 | `12-quy-trinh.md` | Khi nào phải đề xuất trước · §1 Đọc hiện trạng thật · §3 Artifact đề xuất · §5 Nghiệm thu | 6.7 |
| 2 | `11-cham-diem.md` | cả file trừ Nguyên lý lọc gốc · Mười câu hỏi nhanh · Mức lỗi khi rà nhiều màn (chấm bản đang chạy trước khi đề xuất) | 9.3 |
| 3 | `02-khuon-man.md` | khuôn của màn · Kiểm khuôn nhanh | 2.5 |
| 4 | `nganh/README.md` | Chọn gói · Thứ tự áp dụng | 4.7 |
| 5 | `nganh/<gói>.md` | §1 · §2 · §3 (màn này) · §5 · §7 · §8 | 8.0 |
| 6 | `04-thanh-phan.md` | Luật chung · Chọn đúng thành phần · Giới hạn lựa chọn | 5.3 |
| 7 | `thanh-phan-37.md` → `co-ban/*.md` | mục lục, rồi thẻ có trên màn | 14.3 |
| 8 | `thanh-phan-mo-rong.md` → `mo-rong/*.md` | chỉ thẻ có trên màn (nếu có) | 5.0 |
| 9 | `16-mau.md` | mẫu dính tới màn (thường 2–3 mục) | 5.0 |
| 10 | `03-bo-cuc.md` | cả file | 8.1 |
| 11 | `05-noi-dung.md` | Thang chữ · Số, tiền · Ngày giờ · Trống, lỗi, xác nhận | 5.9 |
| 12 | `07-trang-thai.md` | Năm trạng thái · Phản hồi thao tác | 3.4 |
| 13 | `08-tro-nang.md` | Bắt buộc · Lối thay cho cử chỉ | 2.4 |
| 14 | `15-lop-premium.md` | Công thức từng phần · Đề xuất theo loại màn | 4.9 |
| 15 | `token.md` | Chữ · Khoảng cách · Bo góc · Kích thước | 6.4 |
| 16 | `../uiux-web/references/so-do-may.md` (skill cạnh bên) | khung điện thoại (đang chạy + đề xuất), kính | 4.0 |

Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này.

Tổng ≈ 111 KB. Màn chat / tiền / form: thay mục 5–9 bằng thẻ của đường d / f / c. Rà nhiều màn: thêm `12-quy-trinh.md` §6 + `11-cham-diem.md` Mức lỗi khi rà nhiều màn (+3.1). Không cần đọc: `01` (trừ khi đổi điều hướng), `06`, `09`, `10`, `13`, `14`, `17`, `18`, `nghien-cuu/` (trừ tra ký hiệu).

## Tra cứu

Một câu hỏi lẻ, không thuộc đường nào.

| Cần | Đọc |
|---|---|
| Gói Viomni (omni-flow-app): quyết định, ánh xạ widget | `goi/viomni/GOI.md` |
| Tab, đẩy hay sheet, ✕ ở đâu, ô tìm đặt đâu, kiểu thanh đáy | `01-dieu-huong.md` |
| Khung từng loại màn (16 khuôn) | `02-khuon-man.md` |
| Lưới, vùng ngón cái, khoảng cách theo quan hệ, lớp, bàn phím | `03-bo-cuc.md` |
| Luật thành phần + chọn đúng thành phần | `04-thanh-phan.md` |
| Thẻ 37 thành phần cơ bản (số đo, trạng thái, 4 nền tảng) | `thanh-phan-37.md` (mục lục → `co-ban/*.md`) |
| Chữ, nút, số tiền, ngày, câu trống / lỗi | `05-noi-dung.md` |
| Chuyển động, rung | `06-chuyen-dong.md` |
| 5 trạng thái, phản hồi, ngoại tuyến, quyền | `07-trang-thai.md` |
| Trợ năng | `08-tro-nang.md` |
| Ngân sách làm mờ, tốc độ cảm nhận | `09-hieu-nang.md` |
| iOS vs Android, Flutter / SwiftUI / Compose / RN, Apple Pay 4.9, Liquid Glass, iPhone Duo | `10-nen-tang.md` |
| Chấm điểm 100 | `11-cham-diem.md` |
| Quy trình, Appllama, artifact, nghiệm thu, rà nhiều màn, giao việc agent | `12-quy-trinh.md` |
| Lập gói thương hiệu (9 quyết định, quyết định đã duyệt) | `13-goi-thuong-hieu.md` |
| App thật đã học, mẫu xấu, mã màn Appllama | `14-tham-chieu.md` |
| Lớp premium: bóng, số có hình, ô đầu dòng, đề xuất theo loại màn | `15-lop-premium.md` |
| Mẫu cấp trên thành phần (xác nhận, nháp, lọc, chọn nhiều, nhập tiền…) | `16-mau.md` |
| 32 thẻ lõi mở rộng: media, quét, bản đồ, ngày giờ, nhập tiền, chat… | `thanh-phan-mo-rong.md` (mục lục → `mo-rong/*.md`, 32 thẻ) |
| Gói ngành (10): LMS, ERP/B2B, ecom, fintech, giao đồ / đặt chỗ, sức khoẻ, xã hội / chat, năng suất, nội dung, trợ lý AI | `nganh/README.md` |
| Tên + giá trị token (Sáng / Tối / hc / Tối-hc) | `token.md` |
| Hệ màu: vai ↔ iOS / M3 / Flutter, `fromSeed` Fidelity, ngưỡng theo vai, tương phản cao, mù màu | `17-he-mau.md` |
| Icon: bộ theo nền tảng, cỡ, thanh tab, icon nghiệp vụ | `18-icon.md` |
| Khung điện thoại cho artifact, kính, đo chữ trên kính | `../uiux-web/references/so-do-may.md` (không có skill `uiux-web` cạnh bên: `templates/mobile-frame.html`) |
| Quét tĩnh code mobile (Flutter / SwiftUI / Compose / RN) | `scripts/do-tinh-mobile.mjs` (`node scripts/do-tinh-mobile.mjs <path>`) |
