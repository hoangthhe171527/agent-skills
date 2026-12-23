# Nhật ký thay đổi — `uiux-web`

Quy ước phiên bản (semver):
- **MAJOR**: đổi luật Sàn, đổi hoặc xoá tên token, tên thẻ thành phần hay mã khuôn trang (K-số).
- **MINOR**: thêm thành phần, khuôn, mẫu, gói ngành, token.
- **PATCH**: sửa chữ, số, ví dụ.

Nguồn sự thật là `references/*.md`. Trước khi đảo một quyết định, đọc `nghien-cuu/_quyet-dinh-gop.md`. Mỗi mục ghi rõ việc cần làm cho gói hoặc dự án, nếu có.

## 2.13.0 — 2026-12-23

MINOR: khung điện thoại cuộn được và cách làm kính, dùng chung cho web lẫn app. Người dùng: "Đưa vào skill", sau khi xem hai màn thử Liquid Glass. Chỉ nhận cách làm; bố cục hai màn thử không thành mẫu. Không đổi token, tên thẻ, K-số.

### Thêm
- **`dung-artifact.mjs --may=web|app`** + `templates/kit/khung-may.html`, `app.css`: máy 390 × 844 cuộn thật, lớp nổi `noi`, tấm `tam`, `data-cuon` / `data-xuong`, đủ trạng thái, cỡ chữ 200%, giảm trong suốt; `?sach=1` = màn trần để đo. Bảng tra: `references/so-do-may.md` (3,3 KB).
- **`chup-do/do-kinh.mjs`**: đo chữ và icon trên kính ở mọi vị trí cuộn.

### Đổi
- **Số của kính (06 §8c)**: nền 60–80%, mờ 20–40px → nền 50–60%, mờ 12–20px. Đo được: trên 65% không còn thấy nội dung trôi bên dưới, dưới 45% chữ tụt khỏi 4.5:1.

### Sửa
- `chup-do` báo nhầm `chu-chong` khi chữ trôi dưới thanh kính, và `covered-text` khi lớp phủ đang ẩn (`opacity: 0`). Có kính thì nhắc chạy `do-kinh`.
- Trang trắng mà bộ đo vẫn báo sạch (hai agent thử cùng gặp): `chup-do` FAIL `trang-trong`; `do-kinh` exit 1 khi mọi lớp kính đang ẩn.
- `ban-phim` nhận file `.html` như các lệnh khác; vùng có tên (`region`, `group`, `dialog`) không còn bị báo "tên khác chữ thấy", vòng focus vẽ vào trong không còn bị báo cắt.

## 2.12.0 — 2026-12-23

MINOR: bố cục linh hoạt theo từng dự án. Người dùng: "đây chỉ là của VIOMNI… không dùng mẫu cho mọi trang, dự án khác được, cần linh hoạt"; "kể cả viomni cũng không nhất quyết theo màn có sẵn, theo chuẩn rule là được". Không đổi token, tên thẻ, K-số, luật Sàn.

### Đổi
- **Bỏ bước "chép màn mẫu gần nhất"** ở `SKILL.md`, `12`, `so-do-kit.md`. Thay bằng §Chọn bố cục: việc chính → khối cần có → chất riêng của sản phẩm → một câu lý do.
- **`dung-artifact.mjs`** bắt buộc ô `bo-cuc:` (lý do chọn bố cục), hiện cạnh tên bản đề xuất; nhận `<template id="css">` để màn có lớp riêng.
- **Dự án có kiểu nhất quán → theo dự án** (qđ 40). Gói thương hiệu được quyết vỏ và cách xếp quen thuộc (trước đây bị cấm); khuôn K là dàn gợi ý, đổi thứ tự được.
- **Luật rút từ một dự án về đúng gói**: "6 tầng" danh sách, thanh lọc phải tách khung, biểu đồ bắt buộc ở Tổng quan, nền lưới chấm ở đăng nhập, cụm Chuông + Avatar → `goi/viomni.md`, `goi/evovi.md`. Chương chung chỉ còn nguyên tắc.
- **Kit không khoá hình**: `strip` / `bon` mấy ô cũng được, `cot` chia cột bằng `--cot`, vỏ không sidebar, menu ngang (`brand` + `nav` trong `top`). Gói không có khối dark = dự án chỉ có chế độ sáng: không vẽ nút Tối, lệnh đo chỉ chạy Sáng.
- **`doc-muc.mjs`**: thiếu khuôn, ngành hoặc thẻ thì chỉ in lựa chọn (trước đây in 27 KB rồi phải chạy lại); `=khong` khi không cái nào hợp; sai `--the` thì kể tên thẻ.

### Sửa (thử thật: trung tâm dạy nhạc, menu ngang, chỉ có chế độ sáng)
- Màn đặt lớp `.so` trùng ô đếm của kit → khối bẹp, chữ đè nhau, khối `hidden` cũng hiện. Giờ `dung-artifact.mjs` chặn CSS riêng trùng tên lớp kit (trừ vỏ và khung lớn), kit có `[hidden] { display: none !important }`.
- **Cờ mới `chu-chong` (Sàn, FAIL)** trong `chup-do`: chữ đè lên chữ, đo ở từng màn cuộn. Trước đây màn vỡ như trên vẫn "0 FAIL".
- Artifact mở ở 390 / 768 tự vẽ đúng khổ; lệnh chụp in ra mở thẳng bản đề xuất. Trước đây đo trên bản 1440 thu nhỏ nên báo lỗi oan.

### Chuyển chỗ
- `templates/kit/mau-*.html` → `templates/kit/tham-khao-viomni/`: chỉ để xem lại điều từng duyệt, không phải khuôn.

### Việc cho gói / dự án
- Thân màn viết từ 2.11.0 phải thêm `bo-cuc:` ở dòng đầu mới ghép lại được.

## 2.11.0 — 2026-12-23

MINOR: kit màn mẫu rút từ 4 artifact người dùng đã duyệt (20–22/12), để artifact đẹp đều mà agent đọc ít hơn. Không đổi token, tên thẻ, K-số.

### Thêm
- **`templates/kit/`**: `kit.css` (thành phần, sáng + tối), `khung.html` (khung so sánh), `icon.json` (49 icon), `goi/viomni.css`, `goi/evovi.css`, 4 màn mẫu `mau-danh-sach`, `mau-chi-tiet`, `mau-form`, `mau-dashboard`.
- **`scripts/dung-artifact.mjs`**: ghép thân màn thành artifact so sánh. Dừng khi thiếu 3 điểm giữ, tiền rút gọn, emoji, quá 1 nút chính, quá 3 câu "Cần chốt", icon lạ.
- **`references/so-do-kit.md`**: bảng tra lớp, thêm vào 8 đường có dựng artifact. Đường `man-app` bỏ `03` §1, §4 và `08` §1 vì kit đã mang sẵn.
- **Bước "3 điểm bản cũ phải giữ"** ở `SKILL.md` bước 5 và `12` bước 5. Lý do: người dùng 3 lần nói bản cũ đẹp hơn hoặc đòi làm lại như cũ (01/12, 09/12, 14/12).
- **`references/goi/evovi.md`**: số và quyết định riêng của Evovi ERP.
- **`scripts/tests/kit.test.mjs`** (13 ca), nối vào `chay-kiem.ps1`.
- **`templates/kit/goi/_mau.css`**: khuôn gói màu để chép cho dự án chưa có gói; `dung-artifact.mjs` tự đưa `@import` phông lên đầu trang. Lớp mới: `hoi` (hộp xác nhận), `btn xoa`, `nhom`, `details.xem`. Rút từ 3 lần thử với agent sạch: chỗ nào họ phải tự viết CSS thì kit có sẵn.

### Sửa
- **Thanh lọc còn một chuẩn**: tách khỏi khung bảng (`04` §bảng theo `nganh/erp-b2b.md`, người dùng duyệt 20/12), thay bản 18/12 đặt trong thẻ bảng.
- **Luật chung hết số của một dự án**: sidebar 2 cột 64–80 + 200–240, header 48–56 một biến; `h1` một lần, vị trí theo loại màn.
- **Mục đang chọn** không còn gợi ý vạch bên trái (khớp luật cấm vạch màu ở cạnh).
- **`do-tuong-phan.mjs`** đọc được token trong artifact `.html`; **`chup-do`** tìm `h1` đang hiện, không lấy `h1` ẩn ở cột kia.
- **`do-tuong-phan.mjs`** với artifact: token kit không dùng gộp một dòng, không tính là trượt; thiếu token gốc vẫn là lỗi.

### Bỏ
- **`templates/web-so-sanh.html`** (29 KB, có vạch trái 3px và nút chuyển đoạn tô đặc, trái góp ý người dùng) → dùng `dung-artifact.mjs`.

Việc cho gói / dự án: Evovi: màn mới theo thanh lọc chuẩn chung, màn cũ sửa khi có dịp.

## 2.10.0 — 2026-12-23

MINOR: đường đọc theo việc, để agent đọc đúng chương mà không phải mở từng file. Lý do: trong 78 phiên dùng skill, các chương khuôn trang, trạng thái, icon có 0 lượt mở. Không đổi luật Sàn, token, tên thẻ, K-số.

### Thêm
- **`scripts/doc-muc.mjs`**: một lệnh in đúng các mục của một đường (`man-app`, `form`, `dashboard`…), chia phần ≤ 28 KB (tính theo byte, vì công cụ Bash cắt theo byte). `--them="16:4"` lấy mục lẻ, `--muc-luc=16` xem tiêu đề mục. File này giống hệt bản ở `backend-db-architecture`.
- **`references/00-duong-doc.md`**: 15 đường, mỗi đường cộng `SKILL.md` ≤ 60 KB với mọi gói ngành và khuôn đã kiểm.
- **`references/so-do-nhanh.md`**: bảng "Số đo nhanh" dời nguyên văn từ `SKILL.md`; các đường có vẽ màn tự in kèm.
- **`scripts/tests/duong-doc.test.mjs`**: kiểm trần dung lượng, mục trỏ tới có thật, cổng và luật cứng còn đủ. Đã nối vào `chay-kiem.ps1`.

### Sửa
- **`SKILL.md`** 17,6 → 11,0 KB: gộp các luật cứng cùng chủ đề, bỏ bảng "Đọc gì khi nào" và "Công cụ" (đã có ở đường `nghiem-thu` và `scripts/README.md`), `description` còn ≤ 1024 ký tự.

Đổi mục (`## `, `### `) của một chương thì chạy lại `duong-doc.test.mjs`.

## 2.9.0 — 2026-12-22

MINOR: `references/03-bo-cuc.md` thêm luật thanh công cụ thiếu chỗ thì tìm + lọc xuống hàng cùng một cụm, lọc sát phải (nguồn: người dùng góp ý nút đứng giữa, lặp ở 3 màn Viomni, PR #375).

## 2.8.0 — 2026-12-22

MINOR: Đúc kết 3 quy tắc tối giản & rõ nét cho màn `[app]` và hộp thư CSKH từ artifact Evo Helpdesk (góp ý người dùng qua `hoc-chon-loc.md`).

### Thêm & Sửa
- **`references/04-thanh-phan.md` §1**: thêm luật **Không dùng thanh màu dọc ở đầu/cạnh phần tử & chống lặp thông tin** (bỏ `border-left: 3–4px` / vạch dọc ở dòng chọn và ghi chú, dùng nền mềm + viền mảnh `1px`; không lặp tên dự án/kênh/trạng thái ở nhiều cột; ẩn thuật ngữ kỹ thuật thừa khỏi màn nghiệp vụ).
- **`references/nganh/inbox-cskh.md` §5**: thêm luật **Bộ lọc hộp thư dạng tab gạch chân tối giản (`Tất cả` | `Chưa đọc`) & in đậm hội thoại chưa đọc** (bỏ khung hộp xám segmented và pill "N hội thoại mới"); cập nhật quy ước **Dòng hội thoại 2 dòng gọn + logo/icon kênh nhỏ (`28×28`)** thay cho dòng chữ kênh dài trên danh sách (đánh dấu Ngưng quy ước cũ).
- **`SKILL.md`**: nâng phiên bản lên `2.8.0`.

Việc cho gói / dự án: đồng bộ các bản chép bằng `dong-bo-skill-web.ps1 -Apply`.

## 2.7.0 — 2026-12-20

MINOR: Chuẩn hoá quy tắc danh sách & bộ lọc ERP 6 tầng (`K1`) từ đợt rà soát 48 màn hình Viomni (đã duyệt & triển khai PR #357–#360).

### Thêm
- **`references/nganh/erp-b2b.md` §5**: thêm luật **Chuẩn danh sách & bộ lọc ERP 6 tầng (`K1`)** — tách rõ tab cấp trên (0 cuộn ngang), `PageHeader` chứa mọi nút hành động (≤ 1 nút xanh chính), dải KPI đủ số `tabular-nums` (vạch trên 2px, không lặp thành tab), `ListToolbar` tách khỏi thẻ bảng (`tabs` → `search` → `FilterPopover`), `ActiveFilterChips`, và `TablePanel` phẳng.
- **`SKILL.md`**: nâng phiên bản lên `2.7.0`.

Việc cho gói / dự án: đồng bộ các bản chép bằng `dong-bo-skill-web.ps1 -Apply`.

## 2.6.0 — 2026-12-18

MINOR: Tinh lọc bộ luật thực chiến từ hoàn thiện prototype Evovi ERP (gộp gọn vào luật sẵn có, giữ skill gọn).

### Thêm & Sửa
- **`references/01-dieu-huong.md` §3 & §4**: bổ sung **menu 3 tầng dọc (`208px` + Breadcrumb 3 tầng)** cho toàn bộ khu `Cài đặt` (thay tab ngang rớt dòng); khoá **3 vùng đầu Header cùng `--header-h` (`56px`)** liền đường đáy (`0px` lệch bậc), bỏ tiền tố tên app thừa trên Breadcrumb; thu gọn popover Avatar (`≤ 300px`, không cuộn) chứa Không gian làm việc (`Tổ chức + Chi nhánh`), Vai trò, Giao diện và Đăng xuất.
- **`references/04-thanh-phan.md` §1, §3 & §4**: gắn Tìm kiếm (trái) + Lọc (phải) trực tiếp vào `.table-card-toolbar` trên đầu thẻ bảng kèm phân trang chân bảng; thay `<select>` thô bằng Custom Popover (`position: fixed`); sửa bẫy Chromium 121+ bằng `@supports not selector(::-webkit-scrollbar)` để giữ thanh cuộn `4px`; dùng viền trung tính đơn ở khung ngoài ô nhập/tìm khi focus (tránh 2 vòng xanh lồng nhau).
- **`references/02a-khuon-app.md` §K4 & §K11**: `Tổng quan` thuần xem không đặt nút `+ Tạo`/CRUD; màn nhiều bảng nghiệp vụ dùng tab ngang thay vì xếp dọc; màn Đăng nhập tối giản (Logo + 2 ô + 1 nút chính trên nền chuyển động nhẹ).
- **`references/nganh/erp-b2b.md` §5**: thêm 2 luật **Danh mục tùy biến động (Dynamic Picklists)** (cấm fix cứng mảng dropdown/lọc trong code) và **Phiếu phê duyệt dạng báo cáo chuẩn mực** (bảng phẳng + SidePanel phiếu có lưới 2 cột, bảng dòng hàng kèm Tổng cộng, 2 ô chữ ký song song).
- **`SKILL.md`**: nâng phiên bản lên `2.6.0`.

Việc cho gói / dự án: chạy `dong-bo-skill-web.ps1 -Apply` đồng bộ bản chép; rà các dropdown nghiệp vụ để chuyển sang đọc từ Danh mục tùy biến động và kiểm tra thanh cuộn `4px` trên Chromium mới.

## 2.5.1 — 2026-12-18

PATCH/MINOR: Chuẩn hoá Dual-Rail 2 cột liên tục, thanh lọc 1 hàng, SidePanel click-to-edit và 1 phông thống nhất từ prototype Evovi ERP.

### Sửa & Thêm
- **`references/01-dieu-huong.md` §3 & §4**: chuyển chuẩn Sidebar sang **2 cấp dạng 2 cột liên tục (Dual-Rail)** (Cột 1 `72px` icon + nhãn cấp 1 + `Cài đặt` ghim đáy; Cột 2 `204px` mục cấp 2 của phân hệ đang chọn kể cả `Cài đặt`; nút thu gọn trên Topbar thay `☰` ở desktop; không cuộn dọc ở cả 2 cột; tiêu đề `h1` duy nhất nằm trong Breadcrumb Topbar, không lặp `h1` dưới `<main>`).
- **`references/04-thanh-phan.md` §1, §2 & §4**: bổ sung **1 hàng lọc chuẩn ERP** (ô tìm + `<select>` gộp 1 dòng, không rải chip 2 hàng), **SidePanel click-to-edit mượt + click ra ngoài để đóng**, **1 phông sans thống nhất `tabular-nums` + thanh cuộn mảnh `6px`**, và quy tắc **chỉ 1 nút `primary` tô xanh mỗi màn** (segmented/tab chọn dùng nền trung tính nâng nhẹ).
- **`SKILL.md`**: nâng phiên bản lên `2.5.1`.

Việc cho gói / dự án: chạy `dong-bo-skill-web.ps1 -Apply` để đồng bộ sang mọi agent; kiểm tra không còn lặp `h1`, mọi màn chỉ có 1 nút `.btn-primary` và 1 phông sans duy nhất.

## 2.5.0 — 2026-12-18

MINOR: Đúc kết bài học bố cục từ prototype Evovi ERP (2026-12-18, góp ý người dùng qua `hoc-chon-loc.md`).

### Thêm
- **`references/01-dieu-huong.md` §3**: thêm luật **Sidebar không cuộn dọc** (mặc định nằm gọn trong viewport desktop `<= ~640px`, tối đa 2 cấp, chỉ mở 1 nhóm cấp 1 đang chọn; các mục cài đặt/danh mục gom vào 1 mục `Cài đặt` tổng ghim đáy).
- **`references/01-dieu-huong.md` §4**: thêm luật **Tiện ích góc phải Topbar gọn vào Chuông + Avatar** (không bày công tắc Sáng/Tối, đổi vai trò hay chế độ xem thành nhiều nút rời; gom Sáng/Tối/Hệ thống, đổi vai trò/tổ chức và Đăng xuất vào dropdown Avatar, Chuông sát bên).
- **`references/02a-khuon-app.md` §K4**: thêm luật **Ít chữ & Biểu đồ trực quan trên Tổng quan / Báo cáo** (bỏ mô tả dài/banner giải thích thừa, tối đa 1 nhãn trạng thái mỗi dòng bảng; Tổng quan và Báo cáo bắt buộc có biểu đồ cột hoặc tròn kèm số liệu và chú giải rõ).
- **`SKILL.md`**: nâng phiên bản lên `2.5.0`.

Việc cho gói / dự án: kiểm tra chiều cao sidebar (`scrollHeight <= clientHeight` ở desktop 1440/1280), gom tiện ích Topbar vào Chuông + Avatar, và đảm bảo mọi màn Tổng quan/Báo cáo có biểu đồ SVG kèm chú giải.

## 2.4.0 — 2026-12-17

MINOR: Chắt lọc tinh hoa từ `plugin87/ux-ui-agent-skills` (XIAS v3.1.1) vào bản gốc `~/.claude/skills/uiux-web` (qđ 42).

### Thêm & Sửa
- **`references/06-mau-token.md` §1 & §4**: thêm quy tắc **Token theo ý định (Token by Intent)** (nút phá huỷ luôn dùng `danger` hoặc trung tính ghost/outline, cấm tô `action` và nhất quán xuyên luồng) và **Đo tương phản theo trạng thái (State-Aware WCAG)** trên cả default / hover / focus ở Sáng & Tối.
- **`references/04-thanh-phan.md` §1 & §3**: bổ sung cách chống lệch chiều cao hàng form khi 1 ô có dòng gợi ý (`align-items: start` + `block-size` tường minh từ `control-*`), và làm rõ **Loading ≠ Disabled** (giữ nguyên độ đậm màu + spinner + `aria-busy`, không mượn `opacity` của trạng thái khoá).
- **`references/08-trang-thai.md` §1 & §4**: cấm để sót UI scaffolding/debug trên màn sản phẩm; trạng thái trống toàn màn phải làm chủ khung nhìn thay vì dính sát đỉnh để lại khoảng trắng trống rỗng.
- **`references/03-bo-cuc.md` §8 & §10**: thêm **4 bẫy tràn màn hẹp (280–320px) + bẫy ẩn `.sr-only` không có cha `position: relative`**, quy tắc **Tiết kiệm màn hình & pin OLED (Screen Economy)**, và **Màn gập iPhone Duo** (5 mốc Safari 27.1 + `@media (horizontal-viewport-segments: 2)` với `env()`).
- **`references/07-chuyen-dong.md` §8**: thêm dòng **Sàn** **Parity Loss** — mọi nội dung hiển thị ở `no-preference` phải giữ nguyên hiển thị ở `prefers-reduced-motion: reduce`.
- **`references/11-cham-diem.md` §4b & §6**: bổ sung kiểm **Sự thật tương tác (Interactive Truth)** chống hợp đồng ARIA chết / trạng thái vô hình, và **Kỷ luật bằng chứng đo** (mã thoát `2` không coi là đạt; sửa file sau khi đo làm hết hạn kết quả cũ).
- **`references/14-chong-slop.md` §1 & §2**: thêm 2 dòng bắt (nút phá huỷ tô `action`/`primary`, hợp đồng ARIA chết / trạng thái vô hình) và 1 dòng (loading mờ như `disabled`, sót UI debug).
- **`scripts/kiem-token.cjs`** + **`scripts/tests/chay-kiem.ps1`** + fixture `Bad.tsx`/`Ok.tsx`: thêm rule tĩnh `intent-pha-huy` (bắt nút phá huỷ gắn `variant="primary"`).
- **`SKILL.md`**, **`nghien-cuu/_quyet-dinh-gop.md`** (qđ 42).

### Bỏ (không nhập)
- Cấm tuyệt đối native `<select>`, ép display heading ≥ 2.5× body cho `[app]`, thư viện 2.144 design system (27.6 MB) + luật gu `slop_tells` / `taste preflight`, và luật chữ tiếng Thái.

Việc cho gói / dự án: chạy `kiem-token.cjs` kiểm tra thêm `intent-pha-huy`; khi rà trang thật kiểm thêm trạng thái hover/focus, `prefers-reduced-motion: reduce` và bấm thật các control có `aria-*`.

## 2.3.0 — 2026-12-16

MINOR: Chắt lọc tinh hoa từ `dickwu/apple-design-skill` vào bản gốc `~/.claude/skills/uiux-web` (qđ 41), giữ nguyên quyết định bỏ luật gu thẩm mỹ (qđ 40).

### Thêm & Sửa
- **`references/06-mau-token.md` §8c & Soát nhanh**: bổ sung kỷ luật **Liquid Glass** (mô hình 2 lớp Nội dung vs Chức năng nổi, 2 biến thể Regular vs Clear + lớp dimming 35% trên ảnh sáng, cấm kính chồng kính, nhấn nút bằng nền nút), fallback `prefers-contrast: more` / `prefers-reduced-motion` và cảnh báo bẫy `prefers-reduced-transparency` chỉ hỗ trợ trên Chromium.
- **`references/phu-luc-he-mau.md` §5**: tách 3 vai accent khi dùng màu kiểu iOS (`#007AFF` cho focus/icon, `#0071EC` nền nút ≥ 4.5:1, `#0062CE` chữ nhấn ≥ 4.5:1) và quy tắc trộn alpha nhiều lớp từ trong ra ngoài trước khi tính độ chói WCAG trên nền kính/lớp phủ.
- **`references/05-noi-dung.md` §4 & §7**: cấm nhúng file phông hệ thống Apple (SF Pro/New York) lên web; thêm nhất quán động từ xuyên luồng ("Xuất bản" → "Đã xuất bản"), thông báo lỗi nói thẳng không xin lỗi sáo, và không trộn kiểu viết hoa trong cùng một màn.
- **`references/11-cham-diem.md` §1b & §7**: thêm **8 nguyên lý Apple HIG 2026** + **5 phép thử di sản HIG** để phân xử xung đột; bổ sung vào khung báo cáo dòng `Luận điểm màn hình` + `Điểm tốt cần giữ` cùng 4 kỷ luật review studio (số đo thay tính từ, ghi rõ hạng nguồn, nêu đánh đổi, không chấm thừa & không làm phẳng cá tính).
- **`references/14-chong-slop.md` §1 & §2**: thêm dòng **Sàn** cấm tự vẽ nút / mark Apple Pay, dùng glyph `` (`U+F8FF`) hoặc icon bên thứ 3 trên web/WebView thanh toán (App Store 4.9); thêm dòng **Chuẩn** cấm ẩn/vô hiệu hoá im lặng tab điều hướng; cập nhật dòng kính trỏ về `06 §8c`.
- **`references/15-lop-premium.md` §6**: thêm 3 phép tự kiểm giữ bản sắc ở bước đề xuất nâng cấp (1 điểm chữ ký *Signature moment*, tự kiểm không dán sang sản phẩm khác, phép lột trần & bỏ 1 phụ kiện).
- **`references/phu-luc-nen-tang-web-hien-dai.md` §7**: thêm quy tắc **WebView thanh toán/đăng nhập (Apple Pay 4.9)** và **Desktop Webview (Tauri / Electron)** (menu bar, cửa sổ co giãn, vật liệu gốc OS `vibrancy`/`backgroundMaterial`, bẫy `prefers-reduced-transparency` trên WebKit).
- **`SKILL.md`**, **`nghien-cuu/_quyet-dinh-gop.md`** (qđ 41).

### Bỏ (không nhập)
- 123 trang HIG thô, `pt-br-copy.md`, ép Title Case tiếng Anh đè chuẩn viết hoa đầu câu tiếng Việt, và danh sách cấm gu "3 look AI" (giữ qđ 40).

Việc cho gói / dự án: kiểm tra các trang thanh toán mở từ WebView app iOS (dùng `<apple-pay-button>` / mark gốc Apple, bỏ icon thư viện hay glyph ``).

## 2.2.0 — 2026-12-09

MINOR: **Gộp bản Gemini 02/12 + 08/12** vào bản gốc `~/.claude/skills/uiux-web` (người dùng duyệt gộp 09/12), rồi đồng bộ 4 nơi. Giữ nguyên 2.1.0 (Học có chọn lọc). Hồ sơ: `nghien-cuu/_quyet-dinh-gop.md` qđ 39 (Gemini) + qđ 40 (gộp).

### Lấy từ Gemini 08/12 — nền tảng web hiện đại (`GoogleChrome/modern-web-guidance`, qđ 39), lấy đủ

- **`references/phu-luc-nen-tang-web-hien-dai.md`**: phụ lục chuẩn hoá chính sách Baseline (Widely / Newly / Limited + cấm nạp polyfill vô điều kiện), hướng dẫn thích ứng React/Vue/SSR (`useId()` cho `anchor-name`, giữ `@starting-style`/`::view-transition-*` ngoài scoped CSS, gọi `showModal()`/`moveBefore()` qua `ref`), bảng 3 hướng lớp phủ top-layer gốc, 11 bẫy trình duyệt thực tế đã kiểm chứng (Chromium `color-mix(in oklch)` ánh hồng, Safari IME `keyCode === 229`, WebKit `scrollbar-color` nháy, Firefox `allow-discrete`, `text-box-trim` cắt dấu Việt, `aria-describedby` đọc lỗi ẩn, VoiceOver lặp tin…) và bản đồ Sanitizer API / Temporal / Passkeys / WebOTP / WebMCP (Early Preview).
- **Trợ năng, bộ gõ & form (`09`, `16`, `02a K11`, `thanh-phan-1`, `thanh-phan-4`)**: luật **Sàn** an toàn bộ gõ IME Telex/VNI (`e.isComposing || e.keyCode === 229`); đồng bộ `:user-invalid` + đặt sẵn `aria-invalid="false"` + chỉ gắn ID lỗi vào `aria-describedby` khi đang lỗi; đặt gợi ý **trên ô** tránh bị autofill/bàn phím che; OTP ưu tiên một `<input type="text" inputmode="numeric" autocomplete="one-time-code">` + WebOTP; Passkey Conditional UI (`username webauthn`) & Quick Sign-In (`uiMode: 'immediate'` có giới hạn); skip link trỏ `<h1 tabindex="-1">`; `content: " →" / ""`; Safari `role="list"`; không `aria-pressed` khi nhãn đổi; CopyButton không `disabled` lúc hiện "Đã chép", `role="status"` ngoài `<button>`, xen `\u00A0` cho VoiceOver; `field-sizing: content`, `appearance: base-select`, `<input switch>`.
- **Bố cục, chữ, màu & chuyển động (`03`, `04`, `05`, `06`, `07`, `15`, `thanh-phan-3`)**: ngân sách thanh dính < 12% viewport / banner pháp lý < 15%; `subgrid`, `align-items: safe center`, `overscroll-behavior: contain`, `<meta name="text-scale">`, kéo 2D không khoá trục (giữ `pinch-zoom`); toán `clamp()` WCAG 1.4.4 (`max ≤ 2.5 × min`), `font-size-adjust: from-font`, `text-box-trim` kèm cảnh báo cắt dấu tiếng Việt, giữ chữ đủ trong DOM khi cắt 1 dòng + giữ đuôi file, teaser `mask-image` theo `lh`; `color-mix(in oklab)` tránh lỗi ánh hồng Chromium, `light-dark()`, đồng bộ theme đa tab qua `storage`; nâng `<dialog>.showModal()` + Popover API lên `Chuẩn · C` kèm CSS Anchor Positioning (`@supports` chặn rơi `(0,0)`), Invoker Commands (`commandfor`), `@starting-style` + `transition-behavior: allow-discrete` tách dòng; `linear()` cho `[mkt]`; cấm reset `* { animation-duration: 0.01ms !important }`; View Transitions Level 2 (`@view-transition`, `types`, element-scoped); `hidden="until-found"` + `beforematch`; cấm đặt heading trong `<summary>`; không bắn toast sau modal đang mở; `moveBefore()` khi sắp xếp động + báo một lần qua `role="status"`.
- **Hiệu năng & bảo mật DOM (`10`)**: `scheduler.yield()` / `postTask()` + LoAF / `web-vitals/attribution`; làm rõ `fetchpriority="low"` (chỉ cho ảnh màn đầu ban đầu ẩn); `scrollend`; Speculation Rules (chỉ MPA, loại trừ URL đổi trạng thái); `content-visibility: auto` chỉ dưới màn đầu hoặc vùng Kanban tự khép; luật **Sàn** không gán HTML chưa làm sạch (`setHTML()` / DOMPurify + Trusted Types); ghi chú WebMCP (Early Preview).

#### Sửa & Công cụ
- `templates/web-so-sanh.html`: sửa `--lh-xs: 16px` → `18px` (khớp qđ 15a), thêm `<meta name="text-scale" content="scale">`, nâng `.sr-only` sang `clip-path: inset(50%)` + `:where(:not(:focus-within, :active))`, đổi dấu mục nav đang chọn sang `border-left` an toàn `forced-colors`, thêm `overscroll-behavior: contain`.
- `scripts/do-tuong-phan.mjs`: hỗ trợ phân tích cú pháp CSS `light-dark(<sáng>, <tối>)` (gồm cả `oklch(...)` lồng nhau) khi đọc file `.css`.
- `scripts/kiem-token.cjs`: thêm 5 luật tĩnh không báo nhầm — `forced-color-none` (Sàn), `viewport-khoa-zoom` (Sàn), `oklch-neutral-mix` (bắt lỗi ánh hồng Chromium), `break-all`, `reduced-motion-001ms` — kèm ca kiểm hồi quy trong `scripts/tests/chay-kiem.ps1` (và thêm kiểm `do-tuong-phan.mjs` vào bộ hồi quy).
- `scripts/chup-do/lib/do-uiux.mjs`, `chup-do.mjs`, `ban-phim.mjs`: bổ sung kiểm `thieu-lang` (Sàn, 3.1.1), `viewport-khoa-zoom` (Sàn, 1.4.4), `color-scheme-lech` (Chuẩn, 06 §8), `lcp-lazy` (Chuẩn, 10 §2), `tabindex-duong` (Sàn, 2.4.3) và `focus-trong-an` (Sàn, `aria-hidden="true"`).
- `SKILL.md`, `references/token.md`, `nghien-cuu/_quyet-dinh-gop.md` (qđ 39).

### Lấy từ Gemini 02/12 (`unslop-anything`) — chỉ phần chức năng / trung thực dữ liệu

- `references/14-chong-slop.md` §5 **Luật nội dung thật (Sàn)**: thêm 3 dòng — lỗi tải / lỗi mạng không hiện như trạng thái trống; tổng / KPI không tính từ 1 trang phân trang khi không ghi phạm vi; dữ liệu cache / trễ không dán nhãn "Trực tiếp / Live".
- `references/12-quy-trinh.md` Bước 7: **Phân mức can thiệp** (Nặng / Nhẹ / Đạt sẵn — màn đã đạt không sửa chỉ để trông khác) và **Thang chi phí sửa** (Xoá bớt → Phần tử gốc → Token sẵn → Sửa giá trị → Mới thêm token / wrapper).
- `references/11-cham-diem.md`: dòng lỗi mức 4 (Sàn) cho sai sự thật dữ liệu ở §2; 2 dòng bắt buộc **Hiệu năng cảm nhận** và **Chưa kiểm** trong khung báo cáo §7.
- `SKILL.md`: dòng "Nội dung thật" thêm 3 luật trên; dòng mới "Mức can thiệp & thang sửa".

### Bỏ (không gộp)

- `14` §2b **Mẫu mặc định mới (New Default Slop)** — thẻ trắng viền xám 1px, icon ô vuông tint, 3 KPI, tiêu đề nhóm HOA giãn…; `14` §6 **Che logo**, **Kiểm đối thủ**, **Đếm khung & màu** (giữ §6 bản gốc); 5 dòng định hướng của mức Nặng (có "Điểm sáng: 1–2 chỗ mang màu"); dòng "Tránh mẫu mặc định mới" trong `SKILL.md`. Lý do: đây là luật thẩm mỹ ép bớt màu / bớt khung, cùng hướng unslop người dùng đã từ chối 01/12 ("bỏ unslop đi tôi thấy bản cũ đẹp hơn" — đã gỡ chương 18, qđ ghi "không gộp lại").

Việc cho gói / dự án: không. Bộ hồi quy `scripts/tests/chay-kiem.ps1` có thêm ca cho 5 luật `kiem-token` mới và `do-tuong-phan.mjs`.

## 2.1.0 — 2026-12-09

MINOR: thêm quy trình **Học có chọn lọc** (`references/hoc-chon-loc.md`) và bước 9 trong `SKILL.md`. Sau mỗi lần người dùng duyệt / từ chối / sửa artifact, hoặc khi bắt được lỗi lặp lại, skill tự cập nhật luật nhưng chỉ khi qua được cửa vào (đã duyệt, lặp ≥ 2 lần, có chuẩn / số đo, thay cách làm bị chê) và không dính cửa loại (sở thích một lần, trùng luật cũ, mâu thuẫn luật Sàn, dữ liệu dự án, chưa duyệt). Tối đa 3 luật mỗi lượt, ghi đúng tầng (lõi / ngành / gói), ghi CHANGELOG, đồng bộ bằng `~/.claude/scripts/dong-bo-skill-web.ps1`, báo người dùng một dòng. Không đổi luật Sàn.

Việc cho gói / dự án: không.

## 2.0.0 — 2026-11-27

Đợt đo và thử thật: token màu đo bằng script, line-height tiếng Việt đo bằng render, xác minh luật Fiori / Redwood, chạy đủ bước 8 trên 3 trang omni-flow, thang điểm 2, chụp đo sản phẩm ngành ở trang công khai, soát cuối. **MAJOR** vì thêm / nâng luật Sàn (mục đầu). Biên bản: `nghien-cuu/do-token-mau.md` · `do-line-height-vi.md` · `xac-minh-fiori-redwood.md` · `thu-nghiem-omni-flow-2711.md` · `do-san-pham-nganh-2711.md` · tự đánh giá `danh-gia-2.0.0.md`.

### Đổi luật Sàn
- **Sàn mới — line-height tiếng Việt** (05 §3, đo render · B): nhãn / ô một dòng bị cắt dọc (chiều cao cứng + `overflow: hidden` / ellipsis / `line-clamp`) cần line-height **≥ 1.4 (12px: 1.5)**; **CHỮ HOA dấu chồng không cắt dọc** (cần 1.4 → > 1.7 tuỳ phông) → `overflow-x: clip` (vẫn có `…`) hoặc `padding-block ≥ 0.25em`. Lý do Sàn: mất dấu đổi nghĩa (`ĐỘ` → `ĐÔ`) = mất nội dung (qđ 0a).
- **Sàn cụ thể hoá WCAG 1.4.3** (06 §4 là nhà; 09, 14 chỉ trỏ về): `ink-muted` ≥ 4.5:1 trên **mọi** nền nó đứng (`bg`, `surface-*`, `fill`, `selected`, mọi `*-tint`); **không alpha trên chữ** (`/80`, `opacity` < 1, `color … / a`; miễn control vô hiệu, chữ đang mờ dần).
- **Đồng bộ mức** (không phải luật mới): tiền viết tắt là Sàn ở mọi chương — 02b nay trỏ về 05 §8; 14 "chữ bị cắt" là Sàn khi chữ thiết yếu / control ra khỏi khung.
- **Sàn trong chấm điểm** (qđ 29c thay 29a / 29b): còn lỗi Sàn → cổng **SỬA** (không giao) thay vì "trần 79"; mức 4 → **CHẶN**.

### Thêm
- **Thang điểm 2** (11 §3, qđ 29c): hai đầu ra tách bạch — **cổng** ĐẠT / SỬA / CHẶN và **Q 0–100 không kẹp**: mỗi phát hiện quy về một trong 14 tiêu chí; d = 4 − mức nặng nhất − 0,5 × lỗi khác mức ≥ 2 − 0,5 nếu đa số chỗ (≥ 0); X4 × 2; Q = 100 × Σw·d / Σw·4 − 2√S (S = số Sàn + mức 4); tiêu chí chưa kiểm bỏ khỏi tử và mẫu. **Giao = cổng ĐẠT và Q ≥ 80**; chênh Q < 5 = ngang. Bỏ bảng phạt 25 / 8 / 3 / 1 và trần 59 / 79.
- 11 §2 bảng **quy đổi nhanh** (Sàn = 3; `kiem-token` = một vấn đề mức 1–2; theme không theo hệ thống = 2; phông không tải = 1–2; `chu-alpha` = Sàn, một vấn đề); 11 §3.3 quy ước đếm (tần suất theo chỗ trong trang, không theo khổ; gốc chung nhiều trang gom "Khung chung"; dòng kết quả `Cổng SỬA · Q 72 · …`); 11 §4 gộp lượt = trung bình trên lượt **đã thấy**, Sàn giữ ≥ 3, mẫu prompt có mã tiêu chí + cờ Sàn, subagent không tự tính cổng / Q; 11 §4b trạng thái bằng `--trang-thai`, thiếu ảnh lớp phủ = GIẢM CẤP, ảnh không hợp lệ (trang đăng nhập, khung xương); 11 §6 chụp trước, đọc kết quả máy sau lượt mắt; 11 §7 khung báo cáo có cổng + Q + bảng d 14 tiêu chí.
- 06 §5: luật bảng `data-*` qua mô phỏng mù màu, mọi đôi ΔE00 ≥ 10, xen độ sáng. 06 §8: theme mặc định `system`, lưu theo người dùng, gắn lớp trước khi vẽ; app dùng lớp `.dark` tính `matchMedia` khi `system`.
- 05: tiền đủ số ở KPI, dòng phụ, phễu, thẻ nhóm, chú giải / tooltip (số gọn nhìn thấy + số đủ ở `title` / sr-only vẫn vi phạm); phông đầu `font-family` phải được tải (Chuẩn; Sàn khi phông đang hiện thiếu subset `vietnamese`); bảng tối thiểu line-height theo 7 phông; `line-clamp` chỉ khi line-height ≥ 1.5, không cho chuỗi HOA; bài đo lại khi gói đổi phông.
- 14: 3 dòng bắt (tiền viết tắt, mã bẻ dòng, biểu đồ nhận focus không tên) + 2 dòng (alpha trên chữ, phông không tải) + ghi chú `do-tinh` mù trên `.tsx` SPA.
- thanh-phan-2: DataTable mã / tiền / ngày `nowrap`; ChartCard Recharts `accessibilityLayer` + chú giải khác màu; KpiCard tiền đủ ở dòng phụ + lưới 3 + 2. 09: 2.5.3 chỉ cho nhãn (không giá trị ô chọn, không chữ tắt avatar); tên ô sửa tại chỗ / nút lặp theo hàng = việc + đối tượng + giá trị.
- 12 bước 8: đăng nhập, quét URL, `ban-phim`, giả lập trạng thái, ~5 phút / trang; gói giao subagent (chỉ đọc, không Chrome, chép ảnh ra chỗ riêng, kèm nội dung report); "rà soát không code" vẫn chạy kiểm máy.
- `Soát nhanh` cho `icon-nghiep-vu.md`, `phu-luc-he-mau.md`.

### Sửa
- **Token màu** (giữ hue + chroma; 312 → 332 cặp, trước 5 trượt + 2 sát ngưỡng → sau 0): `action` / `focus` Sáng L 0.50 → **0.46** (`action-ink` 6.24 → 7.47 ≥ 7), `action-hover` 0.45 → 0.41, `inverse-action` Tối 0.50 → 0.46; Sáng-hc `action` / `focus` 0.40 → **0.36** (9.57 → 11.35 ≥ 11), `action-hover` 0.34 → 0.30; Tối-hc `selected` 0.36 → 0.35; theme hc thêm `success` / `warning` (Sáng-hc 0.52 / 0.56 — icon cảnh báo 3.78 → 4.81). `data-1…8` đổi thứ tự (lam · cam · **lam trời** · đỏ son · tím hồng · **ô liu** · **lục lam** · xám), L xen đậm / nhạt → 8 / 8 series phân biệt khi protan / deutan / tritan (ΔE00 ≥ 11; trước 3 Sáng, 2 Tối). `token.md`: mọi "≈" thay bằng số đo, hàng hc viết đủ `oklch()`. qđ 13a thêm căn cứ số đo.
- **Line-height**: tiêu đề ≥ 20 nhiều dòng **≥ 1.3** (1.4 khi mở dòng bằng HOA dấu chồng; Be Vietnam Pro 1.5); đoạn 1.5–1.65 giữ (không chạm từ 14px). Token `leading-*` không đổi (đều đạt). qđ 15 / 15a lên bậc B với số mới; SKILL.md "Số đo nhanh" dòng Tiếng Việt.
- **Fiori / Redwood** (48 luật [tìm] đối chiếu tài liệu SAPUI5, mã `SAP/openui5`, `@sap-theming/theming-base-content`, SAP CAP, ACR Redwood; sap.com / oracle.com vẫn 403): xác nhận 25 → C · sửa 5 · hạ E 17 · bỏ 1. Sửa: khoá nháp **30 → 15 phút** (mặc định SAP CAP, cấu hình được; `erp-b2b` §5); toast Fiori **3.000 ms mặc định** cho thành công / thông tin ngắn (ghi nguồn, lõi giữ 5–8 s); Wizard **3–8 bước**; thanh lọc Fiori elements **mặc định nút Go**, áp ngay chỉ khi dữ liệu nhỏ (02a K20); FCL cấp 4+ → **cột cuối toàn màn** (02a K21, trước "dịch trái"). Bỏ: "Information không tô xanh" (Horizon: `sapInformativeTextColor` = `sapLinkColor`). Dòng đổi ở tl-ds-doanh-nghiep, 02a K19–K21, 03 (mật độ), thanh-phan-1 / 2 / 4 (ValueHelpDialog, VariantSelect, MessageButton), `erp-b2b`, `kho-pos`, `nhan-su`, `du-an-cong-viec`.
- **Quy trình / SKILL.md**: 12 (bảng luật, cổng bước 8, đầu ra, Soát nhanh) theo thang 2; SKILL.md bước 8 (kiểm máy đủ script, cổng + Q), Luật cứng (tiếng Việt cắt dọc, `ink-muted` mọi nền, không alpha chữ), bảng Công cụ (`do-tuong-phan`, `mo-trang`, `-Phien`); qđ 29 / 29a / 29b trỏ sang 29c.
- **Soát cuối** (một nhà, tham chiếu): 02b dòng tiền → trỏ 05 §8; `nganh/README.md` lõi `01`–`17`, quy ước cỡ gói; `_brief-viet.md` cây file khớp `scripts/` hiện có; 13 căn cứ "Google Stitch". Kiểm máy tham chiếu chéo: § chương, `thanh-phan §<Tên>` (66 / 66 thẻ có nhà), K1–K22, tên file, tên script, tên token — 0 gãy.

### Công cụ
- **Mới**: `do-tuong-phan.mjs` (tương phản WCAG mọi cặp token có nghĩa × 4 theme theo ngưỡng vai 06 §4; ép gam CSS Color 4 + lượng tử 8 bit, khớp Chrome 172 giá trị lệch ≤ 1/255; gợi ý L khi trượt; `data-*` ≥ 3:1 + ΔE2000 khi mù màu, Machado 2009; đọc `token.md` / `DESIGN.md` / CSS; exit 1 khi trượt) · `chup-do/dang-nhap.mjs` (đăng nhập bằng form thật, lưu phiên) · `chup-do/ban-phim.mjs` (lượt C bằng máy: thứ tự Tab, vòng focus so lúc nghỉ, vòng bị khung cắt, không tên, 2.5.3, bẫy focus) · `chup-do/mo-trang.mjs` (giữ trang đã đăng nhập cho `--cdp`) · `chup-do/lib/phien.mjs`, `lib/gia-lap.mjs` · `tests/chay-kiem.ps1` + `tests/fixtures/` (`-Chrome` cho chup-do).
- **`chup-do`**: `--phien`, `--cho`, `--cho-het`, `--cho-ms`, chờ mạng rảnh; `--js-toi` (theme bằng lớp `.dark`); `--trang-thai tai|trong|loi|khong-quyen --api <mẫu>` (chặn API qua CDP); cuộn khung chính của app shell; phát hiện mới `cat-mep`, `vung-bam-sat` (2.5.8 có khoảng cách), `tien-rut-gon`, `ma-xuong-dong`, `chu-tran-khung`, `cuon-hai-lop`, `anh-khong-hop-le`, `chua-xong-tai`; tương phản trộn alpha / opacity (trước: chữ bán trong suốt bị bỏ qua), miễn `disabled`; bỏ báo nhầm skip link, chữ tắt avatar, span đo Recharts, thanh tab đáy, bảng sr-only, cột chính + cột phụ; **FAIL chỉ cho Sàn** (luật gu hạ WARN). Trên 3 trang: bỏ sót 7 → 0 đã biết, báo nhầm 8 → 2.
- **`do-tinh`**: `-Phien` / `-Kho` / `-Theme` / `-JsToi` quét trang render (mã nguồn `.tsx` gần như mù — đo bằng fixture); ẩn sr-only trước khi quét (26 báo nhầm `text-occlusion` → 0); `low-contrast` / `text-occlusion` / `gray-on-color` / `broken-image` luôn là lỗi; gộp dòng trùng.
- **`kiem-token`**: `chu-alpha`, `phong-khong-tai` (đọc cả `index.html` / `package.json` cho `@fontsource`), bắt `text-[clamp(…)]`; file logo / brand-mark miễn màu thô, khung lớp phủ miễn `outline-none` (11 báo nhầm → 0). Trên `omni-flow/src`: `chu-alpha` 82, `phong-khong-tai` 1 (đúng lỗi đã biết).
- **Kết quả soát cuối**: `tests/chay-kiem.ps1` 27 / 27 (không Chrome); `do-tuong-phan.mjs references/token.md` 332 cặp, 0 trượt, 0 sát ngưỡng, 8 series ΔE00 nhỏ nhất 11.

### Gói ngành
- **Chụp đo trang công khai** (Chrome 1440 qua CDP, không đăng nhập / giỏ / captcha): `ecom` 5 cửa hàng, `giao-do-dat-cho` 6, `xa-hoi-chat` 5, `y-te` 5, `lms` 4, `du-an-cong-viec` 3 bảng + 1 trang việc; bị chặn: Shopee, Uniqlo VN, Tiki (chủ / PDP), Amazon (tìm), Traveloka, Klook, Trip.com chi tiết. 14 ảnh ở `nghien-cuu/bang-chung/nganh/`.
- **Căn cứ "đo 27/11 · D"** thêm vào: ô tìm hiện sẵn (5/5), lưới 5 thẻ / bớt 1 cạnh cột lọc (3/4), không cuộn vô tận thuần (4/4), PDP 2 cột (3/3), 2 nút mua ngang hàng (2/2); ô đặt chỗ trên màn đầu (3/3), giá + ảnh trên thẻ (3/3), lọc đặc thù (4/4), vị trí + khoảng cách ở chi tiết (3/3), tham số tìm trong URL (3/4); thời gian tương đối + tuyệt đối khi hover (3/3), sidebar trái + feed giữa (4/4); CourseOutline thu gọn (3/3); đầu cột Kanban tên + số thẻ (3/3).
- **`ecom`**: bố cục lọc PLP 1440 thành **lựa chọn hợp lệ** — cột lọc trái **hoặc** hàng lọc ngang + "Tất cả bộ lọc" mở đủ nhóm; cả hai giữ dải chip đã áp + số kết quả (Baymard applied filters · B; đo 3/4 hàng ngang · D). Bỏ khỏi "Chưa kiểm".
- **`y-te`**: "câu ≤ 20 từ" → **tiếng Anh ≤ 20 từ, tiếng Việt ≤ 28 âm tiết** (đếm theo dấu cách ra âm tiết; từ tiếng Việt ~1,3–1,5 âm tiết · E).
- **Trạng thái**: `xa-hoi-chat` Nháp → **Thử** cho nhánh A bảng tin + B diễn đàn (A2 masonry, D kiểm duyệt vẫn Nháp). `ecom`, `giao-do-dat-cho` giữ Thử (Ổn định cần dựng ≥ 3 trang ≥ 80). `lms`, `y-te`, `du-an-cong-viec` giữ Nháp (trang chủ chốt sau đăng nhập). `fintech`, `crm`, `erp-b2b`, `kho-pos`, `nhan-su`, `quan-tri-saas`, `inbox-cskh` giữ — "chưa đo được vì cần đăng nhập". Trạng thái gói dựa Fiori chưa đổi (đề xuất cuối `xac-minh-fiori-redwood.md`).
- **Cỡ gói**: cắt hàng lặp lõi thành một dòng "Đã ở lõi, không chép: … (→ …)" ở `giao-do-dat-cho`, `xa-hoi-chat`, `lms`, `inbox-cskh`, `erp-b2b`, `ecom`; `nganh/README.md`: đích ≤ ~15 KB, gói có luật Sàn / an toàn dày được tới ~20 KB, không cắt luật riêng ngành để đạt cỡ.

### Việc cho dự án
- Gói / `DESIGN.md` đã chép giá trị mặc định `action*` / `data-*` → chép giá trị mới hoặc chạy `do-tuong-phan.mjs` trên `DESIGN.md`; biểu đồ đang dùng `data-3` / `data-6` / `data-7` sẽ đổi màu (thứ tự mới).
- Tìm ô `overflow: hidden` + ellipsis chứa chữ HOA tiếng Việt (mã, nhãn HOA, tiêu đề cột viết hoa) → `overflow-x: clip`; ô một dòng cắt dọc line-height < 1.4 → nâng.
- Chạy `kiem-token`: thay `text-*/NN` / `opacity` trên chữ bằng token đã đo; bỏ phông không tải khỏi đầu stack; theme mặc định `system` + lưu.
- Trang cần đăng nhập: `dang-nhap.mjs` một lần, truyền `-Phien`; app theme bằng lớp → `-JsToi`; file phiên để ngoài repo, xoá khi xong.
- Báo cáo chấm cũ ghi "thô x → 60 (kẹp)" → chấm lại bằng thang 2 nếu cần so trang.
- Khoá nháp đặt 30 phút theo `erp-b2b` cũ → xem lại (gợi ý 15, cấu hình được); FCL đang "dịch trái" ở cấp 4 → cột cuối toàn màn.
- PLP theo `ecom` được dùng hàng lọc ngang (≤ ~8 nhóm + "Tất cả bộ lọc"); trang đặt chỗ vẫn phải hiện giá tổng gồm phí dù đối thủ hiện giá / đêm.
- Nội dung bệnh nhân tiếng Việt: kiểm câu ≤ 28 âm tiết thay cho "≤ 20 từ".

### Bậc E còn lại (chỉ Chuẩn / Hoàn thiện; đo thêm trước khi nâng)
- Thang 2: hiệu chỉnh trên 3 trang, một người gán tiêu chí; K1 − K4 = 2 < ngưỡng ngang 5; hệ số 2√S và X4 × 2 chọn từ 6 công thức.
- Ngưỡng ΔE00 ≥ 10 cho `data-*`; ngưỡng câu tiếng Việt 28 âm tiết; hàng lọc ngang "≤ ~8 nhóm".
- 17 luật Fiori / Redwood hạ E: Initial Page (K19 Nhập mã giữ Chuẩn nhờ WCAG 4.1.3 + E), ba lựa chọn rời nháp + popover bỏ nháp, làm xám kết quả khi chưa Go, "Lưu bị tắt với view người khác", tab đếm của value help, ví dụ màu ngữ nghĩa, Redwood Foldout ≤ 6 ô…
- Luật bị thực tế bác, **giữ** (ghi "Chưa kiểm" ở gói): số lượng mỗi giá trị lọc (1/4, Baymard B); PDP không tab ngang (1/3, Baymard B); giá tổng nổi hơn giá / đêm (1/4 — giữ Sàn, luật bảo vệ người tiêu dùng); ResultsMapSplit 1440 (1/4); hạn huỷ có giờ + thành phố (0/2); `role=feed` (1/4); diễn đàn phân trang (1/3).

## 1.1.0 — 2026-11-27

Mở rộng doanh nghiệp, y tế, ngành khách hàng; thêm hệ màu theo số đo và chương icon. Nguồn mới: `nghien-cuu/tl-ds-doanh-nghiep.md` (SAP Fiori, Oracle Redwood, PatternFly, Cloudscape, Primer, Atlassian kéo thả), `nghien-cuu/tl-y-te.md` (NHS, NHS CUI, ISMP 2025, NIST IR 7804, HL7 FHIR, Nghị định 13/2023), `nghien-cuu/tl-ds-nganh-khach-hang.md` (Salesforce Lightning, Zendesk Garden, Polaris admin, eBay Playbook, Orbit, Gestalt, GOV.UK / DfE, Canvas), `nghien-cuu/tl-he-mau-icon.md` (M3 `ContrastCurve`, Ant, Carbon, HIG, W3C DTCG 2025.10, Lucide / Material Symbols / Phosphor). Luật Fiori / Redwood ghi **[tìm]** (trang gốc trả 403, chỉ đọc qua đoạn trích) → tối đa mức **Chuẩn**, không Sàn. Điểm HubSpot / Orbit Itinerary / Canvas đọc gián tiếp → E hoặc D.

### Khuôn trang (K1…K22) — tách 02 (qđ 30b)
- `02-khuon-trang.md` (33,8 KB) tách thành **mục lục** `02-khuon-trang.md` (bảng K-số · tên · nhánh · file · dùng khi, luật chung mọi khuôn, danh sách khuôn riêng gói) + `02a-khuon-app.md` (K1–K12, K19–K22) + `02b-khuon-mkt-nd.md` (K13–K18). Nội dung khuôn giữ nguyên văn; mã K-số không đổi; mọi "02 K<n>" tra qua mục lục, không phải sửa nơi trỏ.
- **K19 Nhập mã** (Fiori Initial Page) · **K20 Danh sách phân tích** (Analytical List Page) · **K21 Cột linh hoạt** (Flexible Column Layout) · **K22 Lưới sửa** (trước là "KHUÔN MỚI" trong `erp-b2b`; Moodle grader + Cloudscape inline edit).
- K3 áp qđ 22a: chế độ sửa → Lưu / Huỷ / nút chốt ở thanh chân dính, căn phải; chế độ xem → hành động ở RecordHeader. Trước đây trang chứng từ đặt thanh nút dính ở **trên** — trang đã dựng theo 1.0.0 cần dời xuống chân.
- K2 (qđ 34d): thân **2/3 – 1/3**, cột phụ ≥ 320 (trước: cột phụ cố định 320–384); h1 không cắt, bản RecordHeader dính thu gọn được cắt 1 dòng; gợi ý StagePath dưới đầu bản ghi. K10 trỏ TaskList.

### Thẻ thành phần (58 → 66)
- Mới: **59 ValueHelpDialog** · **60 VariantSelect** · **61 DragHandle + DropIndicator** · **62 MessageButton** · **63 NotificationDrawer** · **64 TypeToConfirmDialog** · **65 StagePath** (thanh giai đoạn bản ghi: ✓ + chữ, `listbox` / `option` hoặc `tablist` khi có panel hướng dẫn, ←/→, kết cục Thắng / Thua; SLDS Path · C) · **66 TaskList** (thứ tự tuỳ ý, cả dòng là link, "Đã xong" chữ trầm, việc cần làm là tag; GOV.UK · C). Thêm dòng ở `thanh-phan.md` và bảng tóm 04 §8.
- Avatar: hình theo loại — **tròn = người, vuông bo = tổ chức / thương hiệu / bot** (qđ 34d, Garden · C). RecordHeader: highlights ≤ 4 trường.
- `thanh-phan-2-du-lieu-khoi-trang.md` (30,4 KB) tách thành `thanh-phan-2-du-lieu-so-lieu.md` (18–20, 40–43, 60–61) + `thanh-phan-4-khoi-trang-mau-ghep.md` (44–58, 62). Số thẻ và tên thẻ giữ nguyên; trỏ bằng `thanh-phan §<Tên>` không đổi.
- Sửa thẻ: DataTable + BulkActionBar (qđ 9a) · StickyActionBar + RecordHeader (qđ 22a) · Alert dialog + DangerZone trỏ TypeToConfirmDialog (qđ 21a).

### Mẫu và lõi khác
- `16-mau.md` §1 (mức Cao theo qđ 21a; ghi ngoại lệ qđ 21b: TypeToConfirmDialog đặt focus vào ô gõ) · §4 (qđ 34d: **áp ngay** cho chip, menu, checkbox trong menu; **áp bằng nút "Xem N kết quả"** cho panel nhiều nhóm, khoảng giá, vị trí — chưa đổi gì → "Xong"; nhãn chip "**Nhóm: giá trị**") · §6 (qđ 9a; thêm một luật Sàn: hành động hàng loạt không áp lên mục bị giữ ngầm sau khi đổi bộ lọc) · §14 trỏ NotificationDrawer.
- `04-thanh-phan.md` §2 + thẻ StickyActionBar: vị trí nút theo kiểu thanh (qđ 6a) — thanh dính dưới chân căn phải; form ngắn không dính căn trái theo mép ô.
- `03-bo-cuc.md` §9: thêm luật mật độ theo thiết bị nhập (qđ 8b).

### Hệ màu & icon
- `06-mau-token.md`: sửa câu cũ "bậc nền nút 500–600 đạt 4.5:1" → **chọn bậc theo số đo tương phản**, không theo chỉ số bậc (lục / vàng / cam / lam trời thường phải lên 700; chỉ thang cân độ sáng như Carbon 60, M3 ≤ T40 mới chọn theo số bậc); hover nút đặc đậm hơn, không sáng hơn; dựng thang từ seed giữ thương hiệu (OKLCH / Ant / M3 Fidelity, không TonalSpot).
- **Ngưỡng theo vai** (M3 `ContrastCurve` mức 0): `ink` 7 · `ink-muted` 4.5 · `action` chữ 4.5 · `action-ink` 7 · `*-ink` trên tint 4.5 · `line-strong` 3; không thêm bậc chữ dưới `ink-muted`.
- **Theme `hc`** (§8b Tăng tương phản): bật bằng `prefers-contrast: more` hoặc `data-contrast`; mỗi màu **4 giá trị** Sáng / Tối / Sáng-hc / Tối-hc; `forced-colors` không `forced-color-adjust: none` cho nội dung.
- **6 vai token mới**: `action-tint`, `action-tint-ink`, `inverse-surface`, `inverse-ink`, `inverse-action`, `link-visited` (`token.md`).
- Phụ lục mới: `phu-luc-he-mau.md` (đối chiếu M3 / Ant / Carbon / HIG, dựng từ seed) · `phu-luc-token-dtcg.md` (W3C DTCG 2025.10: `.tokens.json`, Resolver cho theme / hc / mật độ; xuất CSS, Tailwind v4, Flutter).
- Chương mới **`17-icon.md`** (một bộ cho cả sản phẩm; mặc định web Lucide; cỡ 16 / 20 / 24, nét 1.5–2, `currentColor`; outline mặc định, filled = đang chọn; icon mang nghĩa ≥ 3:1; bảng đổi tên Lucide 1.x) + **`icon-nghiep-vu.md`** (13 nhóm, tên Lucide + Material Symbols đã kiểm).
- `13-goi-thuong-hieu.md`: thêm **"Hướng màu theo ngành — quy ước"** (điểm xuất phát khi chưa có logo; logo thắng; mọi màu đo trước khi vào `DESIGN.md`).
- Mỗi gói ngành có dòng **Icon nghiệp vụ** (trỏ → 17). Đã kiểm tên với `lucide-static@1.82.0` (`tags.json`): sửa `trash-2` → `trash` (`trash-2`) ở `quan-tri-saas`, `triangle-alert` → `triangle-exclamation-point` (`triangle-alert`) ở `y-te`; thêm dòng icon cho `fintech`, `ecom`, `inbox-cskh`, `lms`, `giao-do-dat-cho`, `xa-hoi-chat`.

### Gói ngành
- **Đảo một phần qđ 34**: `erp-b2b` không còn gồm CRM / kho / nhân sự. Còn nhánh chứng từ bán, kế toán / sổ quỹ, mua hàng (E), sản xuất (E), duyệt; thêm nháp-khoá, MessageButton, VariantSelect, ValueHelpDialog, K19 / K20 / K21; mật độ theo qđ 8b. Vẫn **Thử**.
- Mới, đều **Nháp**: `kho-pos` (POS chưa có nguồn chính thức), `nhan-su`, `du-an-cong-viec` (Gantt chưa có nguồn), `quan-tri-saas`, `y-te` (luật [ATNB] = Sàn theo qđ 34c; khuôn riêng: PatientBanner, Danh sách thuốc + MedicationLine, Kết quả có khoảng tham chiếu, Đặt lịch theo lịch trống).
- Mới, **Nháp**: **`crm`** (qđ 34e) — lead / liên hệ / công ty / deal / pipeline / hoạt động / chiến dịch; KHUÔN MỚI "Bản ghi CRM" (biến thể K2: RecordHeader dính + highlights ≤ 4 · StagePath · chính 2/3 hoạt động | cột phụ 1/3 ≥ 400 danh sách liên quan), danh sách K1 có ListViewSwitcher, pipeline K8 có tổng theo trường, console / split view (listbox). Căn cứ SLDS (C, đọc trực tiếp repo) + WCAG; HubSpot gián tiếp → E. Chưa chụp đo.
- Bổ sung 5 gói (trạng thái giữ nguyên vì mỗi gói tự đặt điều kiện "chụp đo ≥ 3 sản phẩm" trước khi lên Thử):
  - `inbox-cskh` (Nháp): nhánh **A2 Phiếu** (thuộc tính trái · luồng giữa · ngữ cảnh phải, khung kéo đổi bề rộng); thứ tự luồng; thanh định dạng ≤ 4 nhóm, cao 48 / 40; **Alt+F10** vào thanh (Sàn); lưu tường minh (Lưu luôn bật, Huỷ không xoá trắng); lọc → bỏ chọn; bản ghi khách trỏ `crm`. Garden cấm hành động trong toast — giữ qđ 3 (qđ 34d).
  - `ecom` (Thử): giải mục "áp ngay vs áp theo lô" (bỏ khỏi Chưa kiểm, → 16 §4); ProductCard theo eBay (ảnh 1:1, giá dòng riêng, ≤ 2 nút đè ảnh, thẳng hàng); signal do hệ thống tính; lưới 2 / 3 / 4 / 5 thẻ; mục phụ **Admin người bán** (Polaris). Bỏ 2 hàng Sàn trùng lõi (Xem lại → 16 §1; băng chuyền dừng → 09).
  - `giao-do-dat-cho` (Thử): một hành động chính mỗi bước; số khách tóm tắt + popover; thẻ hành khách mở rộng; lọc khoảng giá / vị trí áp bằng nút; ItineraryTimeline là **đề xuất E**.
  - `xa-hoi-chat` (Nháp): nhánh A2 + **KHUÔN MỚI: Lưới masonry** (cột 236, tối thiểu 3 cột); thẻ không đổi chiều cao sau lần vẽ đầu; ảo hoá; thứ tự Tab theo thị giác (Sàn); avatar theo loại.
  - `lms` (Nháp): ô sổ điểm Muộn / Thiếu / Miễn / Nộp lại / Bị loại có icon / chữ (Sàn); không tước tiến độ khi sửa tiên quyết (Sàn); ba kiểu khoá; hồ sơ ghi danh dùng TaskList; ô chọn trường (DfE); sổ điểm trỏ K22.
- `nganh/README.md`: bảng chọn gói thêm 6 dòng + `crm` (bỏ "đang viết"); quan hệ **cụm doanh nghiệp** (erp-b2b ↔ kho-pos ↔ nhan-su ↔ crm ↔ quan-tri-saas) và **cụm khách hàng** (crm ↔ inbox-cskh ↔ ecom ↔ giao-do-dat-cho ↔ xa-hoi-chat ↔ lms); danh sách gói còn thiếu bỏ CRM, thêm Marketing automation. Dòng **Icon nghiệp vụ** trỏ → 17.
- 13 gói ngành: `erp-b2b`, `crm`, `kho-pos`, `nhan-su`, `du-an-cong-viec`, `quan-tri-saas`, `y-te`, `inbox-cskh`, `ecom`, `lms`, `fintech`, `giao-do-dat-cho`, `xa-hoi-chat`.

### Quyết định áp dụng
6a (vị trí nút theo kiểu thanh) · 8b (mật độ theo thiết bị nhập) · 9a (chọn nhiều qua trang) · 12a (bậc màu theo số đo) · 13a (ngưỡng theo vai + theme `hc`) · 20a (modal ≤ 5 trường giữ nguyên, Cloudscape 1 trường là tuỳ chọn chặt hơn) · 21a (gõ để xác nhận: một đối tượng → tên, nhiều → từ cố định đã dịch) · 21b (focus ô gõ trong TypeToConfirmDialog) · 22a (thanh hành động chứng từ) · 30b (tách 02) · 34b (K19–K22 + 6 thẻ lên lõi) · 34c (định dạng y tế, [ATNB] = Sàn) · 34d (ngành khách hàng: giữ phân trang, chip "Nhóm: giá trị", giữ Hoàn tác trong toast, h1 không cắt; lên lõi K2 2/3 – 1/3, StagePath, TaskList, Avatar theo loại, lọc áp ngay / bằng nút) · 34e (tách `erp-b2b`; gói `crm`) · 36 (icon) · 37 (file token DTCG) · 38 (màu theo ngành là quy ước).

Luật Sàn mới đợt ngành khách hàng: 9 (StagePath 3 ý [Sàn] trong lõi; `crm` 2; `inbox-cskh` 1; `xa-hoi-chat` 1; `lms` 2).

### Việc cho gói hoặc dự án
- Trang chứng từ đã dựng theo 1.0.0: dời thanh nút chốt từ đầu trang xuống chân dính (qđ 22a).
- Liên kết tới `thanh-phan-2-du-lieu-khoi-trang.md` (nếu có ở dự án / skill khác): đổi theo cột "Ở đâu" của `thanh-phan.md`.
- Liên kết thẳng tới một mục trong `02-khuon-trang.md` (ngoài skill): trỏ lại `02a-khuon-app.md` hoặc `02b-khuon-mkt-nd.md` theo bảng mục lục.
- Trang chi tiết đã dựng theo 1.0.0 có cột phụ cố định 320–384: đổi sang 2/3 – 1/3 (cột phụ ≥ 320).
- `DESIGN.md` / gói thương hiệu: đo lại bậc màu `action` / trạng thái theo số đo (qđ 12a), thêm giá trị `hc` (4 giá trị mỗi màu) và 6 vai token mới; ghi bộ icon + phiên bản vào "Ghi kèm" (qđ 36). Dự án Lucide 0.x giữ tên cũ (alias), viết mới trên 1.x dùng tên chính.
- **omni-flow (Viomni):** kiểm avatar công ty / trang / bot trong hộp thư (qđ 34d: vuông bo, khác người) và nhãn chip lọc "Nhóm: giá trị" — chưa đối chiếu code.
- Trước khi nâng gói mới lên **Thử**: mở lại các trang Fiori bằng Chrome thật; chụp đo ≥ 3 sản phẩm mỗi gói. `crm`: thử dải StagePath (`listbox`) với NVDA / VoiceOver.

## 1.0.0 — 2026-11-27

Bản đầu. Gộp khoảng 30 skill UI/UX web thành một lõi ba tầng (lõi · gói ngành · gói thương hiệu), có hai nhánh bề mặt: [app] và [mkt], thêm [nd] cho trang đọc dài.

### Nguồn
- **Học liệu (ưu tiên):** NN/g, Laws of UX, W3C WAI (WCAG 2.2, APG, tutorials), WebAIM Million 2026, Material 3, Carbon, Atlassian, Fluent 2, Polaris, USWDS, Baymard, web.dev, practicaltypography, Moodle, 1EdTech. Ghi chép ở `nghien-cuu/tl-*.md`.
- **Skill cũ đã rút rồi thay thế:**
  - Bộ tự viết: `uiux-architect` (cổng Logo, quy trình, template), `uiux-erp-workspace`, `uiux-nav-shell`, `uiux-chat-inbox`, `uiux-web-marketing`, `uiux-design`, `uiux-master-craft`, `messenger-ui-pro`.
  - Bộ ngoài: `impeccable`, `ui-ux-pro-max` (skill lẫn plugin), `hallmark`, `design-taste-frontend` (×3), `gpt-taste`, `high-end-visual-design`, `frontend-design`, `minimalist-ui`, `industrial-brutalist-ui`, `stitch-design-taste`, `redesign-existing-projects`, `baseline-ui`, `improve-ui`, `fixing-accessibility`, `fixing-motion-performance`, `fixing-metadata`, `design-system`, `ui-styling`, `create-design-md`, `component-canvas`, `create-canvas`, `imagegen-frontend-web`, `image-to-code`, `ui-skills-root`.
  - Ghi chép ở `nghien-cuu/nguon-*.md`.
- **Giữ riêng:** `brandkit` (sinh logo cho cổng thương hiệu).

### Nội dung
- 16 chương lõi, `thanh-phan.md` (58 thẻ), `token.md`, phụ lục shadcn / Tailwind v4.
- 17 khuôn trang (K1–K17).
- 7 gói ngành:
  - `erp-b2b`, `ecom`, `fintech`, `giao-do-dat-cho`: trạng thái **Thử**.
  - `inbox-cskh`, `lms`, `xa-hoi-chat`: trạng thái **Nháp**.
- Gói thương hiệu mẫu: `goi/viomni.md`, còn 5 câu "Cần chốt".
- 35 quyết định gộp, cộng các bổ sung 8a, 15a, 18a, 29a, 31a.

### Thay đổi so với các skill cũ
- **Vùng bấm** trên web là 24×24 (WCAG 2.5.8). 44 chỉ cho nút chính, CTA [mkt] và khi dùng cảm ứng. Bỏ "44 mọi nơi".
- **Phông** phải có subset `vietnamese`: đây là luật Sàn, đứng trên mọi danh sách ưu tiên hay cấm. Nhiều gợi ý cũ không đạt: Poppins, DM Sans, Satoshi, Clash…
- **Toast** có nút hoặc báo lỗi thì không tự ẩn. Bỏ "3–5 s mọi toast".
- **Nút chưa dùng được** dùng `aria-disabled`, không dùng `pointer-events:none`.
- **Luật riêng ERP / Viomni** (navy, topbar 48, ngân sách màu ≤ 5%) không còn là luật lõi; nay thuộc gói ngành hoặc gói thương hiệu.
- **Luật landing** (eyebrow, phông "quá phổ biến", gradient) chỉ áp cho nhánh [mkt].
- **Quy trình** thêm bước nghiệm thu: kiểm máy, chấm điểm ≥ 80 bằng subagent ngữ cảnh mới, so trang thật với bản đã duyệt. Bộ `uiux-architect` cũ thiếu bước này.
- **`text-xs`** là 12/18 để chữ tiếng Việt có line-height ≥ 1.4.
- **Mật độ** chỉ đổi các token mật độ (control, hàng bảng, padding ô, khe thanh công cụ), không đổi lề trang.

### Công cụ (qđ 32: mỗi việc một công cụ)
- `detect-context.mjs`: viết lại. Tìm `DESIGN.md` ở cả thư mục cha, đọc `components.json`, nhận Tailwind v3 / v4, báo khi gặp mobile.
- `do-tinh.ps1` + `bin/impeccable.exe` 4.8.0: bộ dò tĩnh 62 luật, chạy offline. Nhánh app lọc `overused-font`, `hero-eyebrow-chip`, `kicker-above-heading`, `numbered-section-labels`, `first-viewport-column-overflow`. Bản nguồn không kèm file LICENSE.
- `chup-do.ps1` + `chup-do/`: chọn bản viết lại từ `inspect.mjs` của design-taste, **không** chọn `capture.mjs` của hallmark. Lý do: không cần npm (CDP qua WebSocket của Node 24), đo sẵn tràn ngang, tương phản, chữ nhỏ, chữ bị che, chế độ app. Còn `capture.mjs` cần puppeteer và không đo gì. Đã thêm `--theme light,dark` và `--kho`, đo vùng bấm 24 / 44, tắt mặc định 56 luật gu (bật lại bằng `--gu`).
- `kiem-token.cjs`: viết lại từ validate-tokens. Bắt hex / oklch thô, giá trị Tailwind tuỳ tiện, `bg-blue-500`, `transition-all`, `outline-none` trơn.
- Không mang theo: search.py cùng các CSV của ui-ux-pro-max, sloplint, lint.mjs, audit-uiux-craft.mjs, theme / draw / imagegen.
- `templates/web-so-sanh.html` thay `erp-web-compare.html`. Template mới đạt AA ở cả hai theme, có công tắc khổ / theme / trạng thái qua `?kho=&state=&theme=&mode=`.
- `mobile-frame.html` chuyển sang `uiux-app-mobile/templates/`.

### Bậc E cần kiểm lại khi có dữ liệu
- Bảng phạt điểm 25 / 8 / 3 / 1 (qđ 29a).
- Line-height tiếng Việt (≥ 1.4, đoạn văn 1.5–1.65): cần chụp kiểm trên trang thật.
- Giá trị OKLCH có sắc trong `token.md` (`action`, trạng thái, `data-1…8`) mới ước lượng: phải đo tương phản và mô phỏng mù màu trước khi coi là mặc định.
- Số liệu M3 / Spectrum / Fluent ghi [nhớ] chưa đọc lại được trang gốc.
- Gói `lms`, `inbox-cskh`, `xa-hoi-chat` chưa có nghiên cứu có đo. Chưa gói nào đạt mức **Ổn định**.

### Việc cho dự án dùng skill
- **omni-flow (Viomni):** `kiem-token.cjs` báo 1.609 phát hiện, chủ yếu `text-[13px]` / `text-[12.5px]`, nên đưa về thang chữ. Nút tắt dùng `pointer-events-none`, trái qđ 4. Phông khai báo Be Vietnam Pro nhưng chỉ nạp Inter.
