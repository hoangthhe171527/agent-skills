# Tài liệu: design system & enterprise UX

> Người nghiên cứu: phạm vi "Design system, thư viện thành phần, SaaS / dashboard / admin / enterprise UX". Ngày: 2026-11-27.
> Bậc: A = W3C/WCAG · B = nghiên cứu có đo · C = hướng dẫn chính thức một hệ · D = quy ước ≥3 hệ · E = ý kiến.
> Nhánh: chung · web-app · marketing.
> Ký hiệu **[nhớ]** = số liệu lấy từ hiểu biết sẵn có về hệ đó, KHÔNG tải được trang trong đợt này (M3 render bằng JS nên WebFetch trả trang rỗng; Polaris docs cũ đã chuyển về shopify.dev; trang Spectrum button trả 404). Trước khi đưa số [nhớ] vào lõi như bậc C/D, cần kiểm lại.
> Hệ đã đọc trực tiếp: Carbon (IBM), Atlassian, Fluent 2, Polaris (bản mdx trên GitHub + shopify.dev), USWDS, NN/g, Atomic Design. Spectrum chỉ đọc được trang dữ liệu thành phần (không có số đo).

## Tóm tắt

1. Các hệ hội tụ mạnh ở **hành vi**, không hội tụ ở **hình dáng**: một primary/khu vực, nhãn ở trên ô, form một cột, Esc đóng modal + trả focus, 4 mức trạng thái (info/success/warning/error), không dùng màu một mình, skeleton cho vùng dữ liệu → đều đạt bậc D.
2. Số đo control hội tụ về **thang bước 8 px: 24 / 32 / 40 / 48** (Carbon đủ 4 cỡ; Fluent, Spectrum, Atlassian dùng một phần [nhớ]). Mặc định thì chia đôi: 32 (Atlassian, Fluent, Spectrum M) vs 40 (Carbon, M3). Bo góc KHÔNG hội tụ (0 → pill) ⇒ thuộc gói thương hiệu.
3. Bảng dữ liệu: Carbon cho thang hàng 24/32/40/48/64, toolbar/batch bar/pagination cao bằng hàng; chọn nhiều bằng checkbox + header 3 trạng thái; chọn xong thì thanh batch thay toolbar (Carbon, Polaris, NN/g) → D.
4. Token: mọi hệ có ít nhất 2 tầng **primitive (global/ref) → semantic (alias/sys)**, nhiều hệ có thêm tầng **component**; chọn token theo nghĩa, không theo giá trị màu; hover/active là hậu tố của token gốc; mật độ được coi như một "theme" (Atlassian).
5. Toast: các hệ nói ngược nhau về vị trí (Carbon trên-phải, Atlassian dưới-trái, Fluent trên/dưới-phải, Polaris/M3 dưới-giữa [nhớ]) và thời gian (5 s / 7 s / 4–10 s) — chỉ thống nhất: không tự tắt với lỗi/thông tin bắt buộc, thông tin phải tìm lại được ở chỗ khác.
6. Dashboard (NN/g + Carbon): một việc, một màn hình, đọc lướt; mã hoá độ lớn bằng chiều dài/vị trí (bar, line, scatter), tránh pie/donut/gauge/3D, không dùng màu để chỉ độ lớn; quan trọng nhất ở trên-trái; cùng một dataset giữ cùng màu toàn dashboard.
7. Enterprise (NN/g complex apps): người dùng dừng ở mức "tạm được" ⇒ phải dạy đường tắt ngay trong giao diện (tooltip kèm phím tắt), lưu tự động + lịch sử phiên bản, luồng không tuyến tính, giảm rối mà không giảm năng lực (staged disclosure), chờ >10 s phải có tiến độ chi tiết.

## Bảng so sánh thành phần

Mỗi mục: **Quy ước chung** (hệ nào) | **Số đo** | **Khác biệt** | **Đề xuất cho lõi** (bậc · nhánh).

### 1. Button

- **Quy ước chung**
  - Chỉ **một primary** trong một trang/khu vực/section: Atlassian ("Only include one primary button… in a page or area"), Fluent ("Only use one primary button in a layout"), Polaris ("no more than one per section or screen"), Carbon [nhớ]. → D.
  - Cấp bậc 3–4 bậc + biến thể danger: Carbon (primary/secondary/tertiary/ghost + danger primary/tertiary/ghost), Polaris (primary/default/tertiary/plain + critical), Atlassian (primary/default/subtle/warning/danger [nhớ]), Fluent (primary/default/outline/subtle/transparent), Spectrum (accent/primary/secondary/negative × fill/outline). → D.
  - Nhãn bắt đầu bằng động từ, sentence case, ngắn, không dấu chấm: Fluent, Polaris, USWDS, Carbon (sentence case). → D.
  - Hành động phá huỷ: dùng biến thể danger/critical **và** mở hộp xác nhận: Carbon (danger modal), Polaris ("Critical buttons should open a confirmation dialog"), USWDS alert (xoá công việc → modal xác nhận). → D.
  - Nút bị disabled phải có lời giải thích vì sao/cách mở lại: Polaris, USWDS, Fluent, Carbon (form dài không disable). → D.
  - Không dùng button để điều hướng giữa trang — dùng link: USWDS, Polaris. (Hai hệ → C.)
  - Hiển thị trạng thái loading sau khi bấm, chặn gửi trùng: Polaris, Carbon form pattern ("Disable the primary button after submission"), Atlassian form ("Show feedback, such as a spinner"). → D.
- **Số đo**
  - Carbon: XS 24 · S 32 · M 40 · L 48 (productive & expressive) · XL 64 · 2XL 80. Chữ 14 px (expressive 16), icon 16 (expressive 20). Padding trái 16; không icon: phải 64 (nút Carbon kéo dài theo lưới); khoảng cách nhóm nút 16; không trộn cỡ trong một nhóm. Bo góc 0 [nhớ].
  - Fluent: small 24 · medium 32 · large 40; bo 4 px [nhớ].
  - Spectrum: S 24 · M 32 · L 40 · XL 48 (desktop scale), padding ngang = ½ chiều cao (search snippet từ tài liệu Spectrum); Spectrum 2 bo pill [nhớ].
  - Atlassian: mặc định 32, compact 24 [nhớ].
  - M3: 40 dp, bo full [nhớ].
  - Polaris: full-width "rarely exceed 320 px".
- **Khác biệt đáng kể**
  - **Vị trí primary**: Fluent đặt primary **trên/trái** các nút khác (cả footer drawer). Carbon/Atlassian: trong dialog, panel, wizard → căn phải, primary ngoài cùng **bên phải**; trong form một trang → căn trái, primary **bên trái**. M3 dialog: nút xác nhận bên phải [nhớ].
  - **Disabled**: Atlassian "Avoid disabling buttons… Never disable the submit button"; Carbon: form ngắn được disable đến khi hợp lệ, form dài thì không; Polaris cho dùng disabled nếu giải thích. Tooltip trên nút disabled: Atlassian **cấm**, Fluent **khuyến nghị**.
- **Đề xuất cho lõi**
  - L-BTN-1: Tối đa 1 primary trong mỗi vùng (trang, card, modal, panel). (D · chung)
  - L-BTN-2: Thang cỡ 32/40/48 (thêm 24 chỉ cho icon button trong bảng/toolbar dày, phải đủ 24×24 vùng chạm — WCAG 2.5.8). Không trộn cỡ trong một nhóm nút. (D + A · web-app)
  - L-BTN-3: Footer modal/panel/wizard căn phải, primary ngoài cùng bên phải; form trang đầy đủ căn trái, primary bên trái. (D: Carbon, Atlassian, M3[nhớ]; Fluent ngược · web-app)
  - L-BTN-4: Không disable nút submit của form dài; với form ngắn nếu disable phải có chữ giải thích tại chỗ (không dựa vào tooltip). (D · web-app)
  - L-BTN-5: Nút danger → hộp xác nhận với nhãn động từ lặp lại tiêu đề ("Xoá khách hàng?" → "Xoá"). (D · chung)
  - Bo góc, màu primary → gói thương hiệu.

### 2. Text input / select / combobox

- **Quy ước chung**
  - Nhãn luôn hiển thị, đặt **trên** ô, căn trái: Carbon ("Labels sit above inputs… the only arrangement offered"), Atlassian, Polaris [nhớ]. M3 dùng floating label (khác). → D.
  - Placeholder **không** thay nhãn, không chứa thông tin cần thiết: Carbon, Atlassian ("Placeholder text isn't accessible"), USWDS [nhớ]. → D.
  - Helper text nằm dưới ô; lỗi thay thế helper text tại cùng vị trí: Carbon, Atlassian, USWDS (căn lỗi theo ô). → D.
  - Độ rộng ô theo độ dài dữ liệu mong đợi: Carbon ("Match the expected content length"), Atlassian (thang 75/150/250/350/500 px), USWDS (width classes trong input package). → D.
  - Read-only ≠ disabled: read-only vẫn focus được, đọc được bởi screen reader, đạt tương phản (Carbon); USWDS tránh disabled, dùng `aria-disabled`. (C/C)
- **Số đo**: Carbon xs 24 · sm 32 · md 40 (mặc định) · lg 48; giữ cùng chiều cao cho các control đặt cạnh nhau. Atlassian 32 [nhớ]. Fluent small 24 / medium 32 / large 40 [nhớ]. M3 filled/outlined 56 dp [nhớ].
- **Khác biệt**: M3 56 dp + floating label là ngoại lệ (thiết kế cho mobile); các hệ web-app dùng 32–40.
- **Đề xuất cho lõi**
  - L-INP-1: Nhãn trên ô, luôn hiển thị; placeholder chỉ để gợi ví dụ định dạng. (D + A: WCAG 3.3.2 · chung)
  - L-INP-2: Chiều cao input = chiều cao button cùng hàng (mặc định 40 cho form, 32 cho toolbar/bộ lọc). (D · web-app)
  - L-INP-3: Viền ô ≥ 3:1 so với nền (WCAG 1.4.11). (A · chung)
  - L-INP-4: Độ rộng ô theo dữ liệu (mã bưu chính ngắn, địa chỉ dài), không kéo full-width mọi ô trên màn rộng. (D · web-app)

### 3. Checkbox / radio / switch

- **Quy ước chung**: checkbox = chọn nhiều độc lập + trạng thái indeterminate cho "chọn tất cả" (Carbon data table, Polaris index table, M2 [nhớ]); radio = chọn 1 trong nhóm, nhóm dùng `fieldset/legend` (USWDS); switch = bật/tắt có hiệu lực **ngay**, không cần nút Lưu (Carbon toggle, Fluent switch, M3 [nhớ]). → D [một phần nhớ].
- **Số đo**: checkbox 16×16 vùng nhìn (Carbon, Fluent [nhớ]), vùng chạm ≥ 24×24 (WCAG 2.5.8).
- **Đề xuất**: L-CHK-1: Switch chỉ cho thay đổi tức thì; trong form có nút Lưu → dùng checkbox. (D[nhớ] · chung). L-CHK-2: Nhóm radio/checkbox bọc `fieldset` + `legend`. (A/C · chung)

### 4. Data table — xem chi tiết ở mục "Dashboard & bảng dữ liệu"

Tóm số đo: Carbon hàng xs 24 · sm 32 · md 40 (mặc định) · lg 48 · xl 64 (chỉ khi 2 dòng); header = cỡ hàng. Fluent table extra-small 24 / small 32 / medium 44 [nhớ]. M2 hàng 52 dp, header 56 dp, padding cột 16 dp [nhớ].

### 5. Modal / dialog

- **Quy ước chung**
  - Chỉ dùng cho việc chặn: xác nhận quyết định, nhập liệu bắt buộc, cảnh báo khẩn; dùng tiết kiệm: Carbon ("highly disruptive"), Atlassian ("use them sparingly"), Fluent (dialog cho tin quan trọng phải hành động), USWDS (xoá → modal). → D.
  - Esc đóng; nút X ở header; focus bị nhốt trong modal; đóng thì focus trả về phần tử kích hoạt: Carbon (focus trap, Esc), Atlassian (X bắt buộc, Esc, trả focus về trigger), WAI-ARIA APG Dialog [nhớ]. → D + A.
  - Tiêu đề là cụm động từ; nhãn primary khớp tiêu đề: Carbon ("reuse the button's label as the title"), Atlassian ("Fork repository" → "Fork"), Fluent ("match labels to the dialog… title"). → D.
  - Một modal tại một thời điểm, không mở dialog từ dialog: Atlassian; Fluent ("Don't open multiple overlay drawers"); M3 [nhớ]. → D.
  - Không cuộn ngang; chỉ body cuộn, header/footer cố định: Carbon, Atlassian ("Avoid… horizontal scrolling, and extensive vertical scrolling"). → D (2 hệ + M3 [nhớ]).
  - Không đặt bảng lớn / tương tác phức tạp trong modal: Atlassian; Carbon (form >5 ô → side panel). → C/C.
- **Số đo**: Carbon 4 cỡ xs/sm/md/lg (không ghi px; nội dung cuộn nhiều → lên 1 cỡ). Atlassian small 400 · medium 600 · large 800 · x-large 968 [nhớ]. M3 dialog rộng 280–560 dp [nhớ]. Carbon nút footer: 2 nút mỗi nút 50% bề rộng, 3 nút mỗi nút 25%, chỉ nút phải cùng là primary.
- **Khác biệt**: Click nền đóng modal — Carbon chỉ cho **passive** modal (transactional thì không, tránh mất dữ liệu); Atlassian cho phép click blanket. Focus đầu tiên: Carbon → ô nhập đầu tiên (không có thì nút primary); Atlassian → nút X ở header.
- **Đề xuất cho lõi**
  - L-MOD-1: Modal chỉ cho hành động chặn (xác nhận, ≤5 ô nhập). >5 ô → side panel; phức tạp/nhiều bước → trang riêng. (C Carbon + D · web-app)
  - L-MOD-2: Esc + nút X + focus trap + trả focus. Modal có dữ liệu đang nhập: KHÔNG đóng khi click nền; nếu đóng bằng Esc/X thì hỏi xác nhận mất dữ liệu. (D + A · chung)
  - L-MOD-3: Không lồng modal; không cuộn ngang; 3 cỡ chuẩn (≈400 / 600 / 800 px) [nhớ cho px]. (D · chung)

### 6. Side panel / drawer

- **Quy ước chung**: panel bên phải cho chi tiết/sửa một bản ghi mà vẫn thấy danh sách: NN/g ("A nonmodal side panel lets users edit a record while still viewing the table"), Carbon (form >5 ô → side panel; empty state xuất hiện trong side panel), Fluent (inline drawer đặt cạnh nội dung; overlay drawer chặn nền). Điều hướng bên trái, thông báo bên phải (Fluent). → D.
- **Số đo**: Fluent small/medium/large/full (px không ghi trên trang; 320 / 592 / 940 [nhớ]). Carbon khoảng cách field trong panel 16–24.
- **Khác biệt**: modal vs nonmodal — Fluent overlay mặc định là modal; NN/g khuyên nonmodal cho sửa bản ghi.
- **Đề xuất**: L-PAN-1: Xem/sửa chi tiết từ bảng → panel phải, **nonmodal** (bảng vẫn cuộn/đọc được). Panel full-width chỉ khi không cần tham chiếu nền. (B/D · web-app). L-PAN-2: Không mở 2 overlay drawer cùng lúc; đóng panel có dữ liệu chưa lưu → cảnh báo. (C Fluent · web-app)

### 7. Popover / tooltip

- **Quy ước chung**
  - Tooltip chỉ chứa văn bản ngắn, không link/nút/ảnh; chỉ gắn vào phần tử tương tác; hiện khi hover **và** focus bàn phím: Atlassian, Carbon (icon-only tab có tooltip hover+focus), WCAG 1.4.13 (nội dung hover: dismissible, hoverable, persistent). → D + A.
  - Icon-only button bắt buộc có tooltip/nhãn truy cập: Atlassian, Carbon, Polaris ("Icon-only buttons need an accessibility label"). → D.
  - Không để thông tin bắt buộc trong tooltip: Atlassian, Fluent (toast/tooltip không cho việc bắt buộc). → D (2 + NN/g).
  - Tooltip hiện đầy đủ chữ bị cắt: Atlassian, Carbon (tag, vertical tab). → C/C.
  - Nội dung tương tác → popover/popup; dài → inline message: Atlassian, Fluent drawer guidance. → C.
- **Đề xuất**: L-TIP-1: Mọi icon-only button có `aria-label` + tooltip; tooltip có cả phím tắt nếu có (NN/g: hiện phím tắt trong tooltip). (D · web-app). L-TIP-2: Tooltip không chứa phần tử tương tác; nếu cần → popover có focus. (A · chung)

### 8. Toast / notification / banner / inline message

- **Quy ước chung**
  - 4 mức ngữ nghĩa info / success / warning / error (USWDS thêm emergency): Carbon, Atlassian, Fluent, USWDS, Polaris (banner tone). → D.
  - Không truyền mức độ chỉ bằng màu — kèm icon và chữ: Carbon, Atlassian ("Don't rely on color alone"), USWDS, WCAG 1.4.1. → D + A.
  - Phân tầng theo độ khẩn: toast/flag (nhẹ, theo sự kiện) < inline/section message (gần chỗ liên quan, không tự tắt) < banner/message bar (toàn trang, mất dữ liệu/chức năng) < modal (phải hành động ngay): Atlassian, Fluent, Carbon. → D.
  - Không tự tắt với lỗi/cảnh báo nghiêm trọng hoặc thông tin bắt buộc; nếu toast tự tắt thì thông tin phải tìm lại được ở nơi khác: Atlassian, Fluent, Carbon. → D. (Liên quan WCAG 2.2.1 Timing Adjustable.)
  - Toast tối đa 1 hành động ngắn (1–2 từ): Carbon (actionable: 1 action), Fluent (1–2 từ, ≤36 ký tự), M3 snackbar [nhớ]. Atlassian flag cho tới 2. → D.
  - Lỗi form: inline notification phía trên nút submit + lỗi tại từng ô: Carbon, USWDS. → C/C.
  - ARIA: lỗi/khẩn → `role="alert"`; thành công → `role="status"`; thông tin/cảnh báo không ngắt → `role="region"` + label: USWDS; Fluent: mọi intent trừ info dùng live region assertive. (C)
- **Số đo / thời gian**: Carbon toast mặc định không tự tắt, tuỳ chọn 5 s; Fluent 7 s, tối đa 4 toast, cách nhau 16 px, hover tạm dừng; Polaris 5 s [nhớ]; M3 4–10 s [nhớ]. Nội dung: Carbon ≤ 2 dòng; Fluent body ≈ 60 ký tự.
- **Khác biệt**: vị trí toast — Carbon trên-phải, Atlassian dưới-trái (nổi trên cả modal), Fluent trên-phải hoặc dưới-phải (đồng bộ với khay thông báo), Polaris/M3 dưới-giữa [nhớ]. Không có quy ước.
- **Đề xuất cho lõi**
  - L-NTF-1: Chọn bề mặt theo độ khẩn: toast (xác nhận đã xong) · inline (gắn chỗ, không tự tắt) · banner (toàn ứng dụng) · modal (phải quyết). (D · web-app)
  - L-NTF-2: Toast thành công tự tắt 5–7 s, dừng khi hover/focus; toast lỗi hoặc có hành động KHÔNG tự tắt. Tối đa 3–4 toast chồng. (D + A · chung)
  - L-NTF-3: Một vị trí toast cố định toàn sản phẩm (đề xuất dưới-phải hoặc trên-phải, không che nút primary ở footer). Vị trí cụ thể → gói thương hiệu. (E)

### 9. Tabs

- **Quy ước**: tabs nhóm nội dung **liên quan** trong cùng ngữ cảnh; không dùng để lọc (dùng content switcher/segmented), không dùng cho các bước (dùng progress indicator): Carbon, M3 [nhớ], Atlassian [nhớ]. Nhãn 1–2 từ (Carbon). Phím mũi tên trái/phải di chuyển giữa tab; kích hoạt tự động khi nội dung tải nhanh, thủ công (Enter/Space) khi tải chậm: Carbon, WAI-ARIA APG Tabs. Tràn → cuộn ngang có nút mũi tên, không xuống dòng (Carbon). → D (một phần nhớ) + A.
- **Số đo**: Carbon line tab 32/40 (mặc định 40); contained 32/40/48; vertical tới 64; grid-aware ≤ 8 tab ở màn lớn, ≤ 4 khuyến nghị.
- **Đề xuất**: L-TAB-1: 2–7 tab, nhãn 1–2 từ, không icon trừ khi mọi tab có icon. (D/E · chung). L-TAB-2: Tab đổi URL (deep link) trong web-app. (E · web-app)

### 10. Breadcrumb

- **Quy ước** [nhớ]: dùng khi phân cấp ≥ 3 tầng; mục cuối là trang hiện tại, không là link (`aria-current="page"`); không thay thế side nav (Carbon, USWDS, Atlassian, M3 không có). → D[nhớ].
- **Đề xuất**: L-BRC-1: Breadcrumb cho trang chi tiết ≥ 2 tầng dưới mục điều hướng; rút gọn giữa bằng "…" khi > 4 mục. (E/D · web-app)

### 11. Side nav / header (app shell)

- **Quy ước**: side nav tối đa **2 tầng** (Carbon: "does not support three tiers"); dùng side nav khi > 5 mục cấp 2 hoặc người dùng chuyển qua lại thường xuyên (Carbon); nội dung dưới cấp 2 → tabs trong trang (Carbon). Header 48 px (Carbon UI shell [nhớ]); badge số trên nút header tối đa 3 chữ số với "+" (Carbon status pattern). Điều hướng bên trái, thông báo bên phải (Fluent).
- **Đề xuất**: L-NAV-1: Side nav ≤ 2 tầng; tầng 3 thành tabs/bộ lọc trong trang. (C · web-app). L-NAV-2: Header 48–56 px, chứa: chuyển ngữ cảnh (workspace/công ty), tìm kiếm/command, thông báo, tài khoản. (E · web-app)

### 12. Empty state

- **Quy ước**: Carbon (rất chi tiết), Atlassian (component empty state), Polaris (EmptyState [nhớ]). Thành phần: ảnh (tuỳ chọn, decorative `alt=""`) + tiêu đề ngắn tích cực + 1 câu hướng dẫn + **1 primary action** + link tài liệu tuỳ chọn. → D.
- **Phân loại (Carbon)**: lần đầu (chưa có dữ liệu) · do người dùng (tìm không thấy → gợi ý đổi bộ lọc) · lỗi: thiếu quyền (nói cách xin quyền), lỗi hệ thống (chỉ tới activity log), cần cấu hình, không hỗ trợ.
- **Quy tắc kiểm được (Carbon)**: bảng rỗng không hiện header/footer; nhiều empty state cùng lúc → chỉ chữ hoặc tertiary button (không lặp minh hoạ, không nhiều primary); căn trái (chỉ căn giữa trong tile nhỏ); không dead-end; không mã lỗi.
- **Đề xuất**: L-EMP-1: Mọi danh sách/bảng/widget có 3 trạng thái rỗng phân biệt: chưa có dữ liệu · không khớp bộ lọc (kèm "Xoá bộ lọc") · không có quyền (kèm cách xin). (C+D · web-app)

### 13. Loading / skeleton / progress

- **Quy ước**: skeleton cho vùng chứa dữ liệu khi tải lần đầu (Carbon, Atlassian có token `color.skeleton`, Polaris SkeletonPage [nhớ]); không skeleton cho nút/ô nhập/toast/menu/modal (Carbon); thao tác cục bộ → inline loading; tiến trình dài → progress có số (%/bước): Carbon, Fluent toast progress (determinate khi đoán được, indeterminate khi không — không dùng cả hai), NN/g (>10 s không dùng spinner chung chung, hiển thị thời gian đã trôi/bước đã xong). → D + B(NN/g).
- **Đề xuất**: L-LOAD-1: < 1 s không chỉ báo; 1–10 s skeleton (vùng) hoặc inline spinner (nút); > 10 s progress có số + cho phép rời đi/thông báo khi xong. (D + E cho ngưỡng; ngưỡng 1 s/10 s theo NN/g response times [nhớ] · chung)

### 14. Pagination

- **Quy ước**: phân trang ở **dưới** bảng (Carbon "Always placed at the bottom", Atlassian dynamic table "at the end of the table", Polaris index table). Carbon: cao bằng hàng bảng. Polaris web component chỉ có trước/sau → tự hiển thị tổng số. → D.
- **Đề xuất**: L-PAG-1: Dưới bảng: "1–50 của 1.240" + chọn số dòng/trang (25/50/100) + trước/sau; giữ trang khi quay lại từ chi tiết. (D + E · web-app)

### 15. Date picker / file upload (chưa tải trang — dựa trên [nhớ])

- Date picker: cho phép gõ tay ngày theo định dạng hiển thị trên nhãn/helper (Carbon, USWDS memorable date: 3 ô ngày/tháng/năm cho ngày đã biết như ngày sinh); lịch popup cho ngày gần. Khoảng ngày cho báo cáo: có preset (Hôm nay, 7 ngày, Tháng này). → D[nhớ]/E.
- File upload: vùng kéo-thả + nút chọn; nêu loại file & dung lượng tối đa trước khi tải; mỗi file có trạng thái (đang tải %, xong, lỗi + lý do) và nút xoá (Carbon file uploader, USWDS file input, Atlassian [nhớ]). → D[nhớ].

### 16. Tag / badge / status

- **Quy ước**: tag/lozenge/badge phân biệt (a) **nhãn phân loại** (nhiều màu, không mang nghĩa trạng thái) với (b) **chỉ báo trạng thái** (màu có nghĩa + icon/hình + chữ): Carbon tag vs status indicator, Polaris badge tone (active/draft/archived), Atlassian lozenge [nhớ]. Tag không làm link điều hướng (Carbon). Tag ≤ 20 ký tự, không xuống dòng, cắt bằng "…" + tooltip (Carbon).
- **Bảng màu trạng thái (Carbon status pattern)**: đỏ = lỗi/nguy hiểm · cam = cảnh báo nghiêm trọng · vàng = cảnh báo · xanh lá = bình thường/thành công · xanh dương = thông tin/đang xử lý · xám = nháp/chưa bắt đầu · tím = bất thường/không xác định. Trạng thái gộp lấy màu mức cao nhất. Badge số ≤ 3 chữ số ("99+"). Badge chấm khi số không quan trọng.
- **Đề xuất**: L-TAG-1: Trạng thái = màu + icon/hình + chữ (≥ 2 trong 3), tương phản ≥ 3:1 với nền. (D + A · chung). L-TAG-2: ≤ 5–6 mức trạng thái trong một màn (Carbon). (C · web-app)

### 17. Progress (bước / thanh)

- Progress indicator cho quy trình nhiều bước (Carbon tabs: "use a progress indicator" thay vì tabs); Fluent: luồng nhiều bước trong drawer ≤ 2–3 bước; NN/g: cho phép nhảy bước, quay lại không mất dữ liệu (không tuyến tính). → C/B.
- **Đề xuất**: L-PRG-1: Wizard ≤ 5 bước, cho quay lại không mất dữ liệu, lưu nháp. (E + B · web-app)

### 18. Form layout

- **Quy ước**: một cột (Carbon, Atlassian "Use one column only", USWDS "simple vertical layouts"); chỉ ghép 2–3 ô liên quan trên một hàng (họ/tên, thành phố/mã) (Carbon). Nhóm thành section có tiêu đề (Carbon, Atlassian, USWDS fieldset/legend). Nút ở cuối form, không ghim lên đầu (Carbon). Validate inline khi rời ô (Carbon on blur; Atlassian, USWDS inline). → D.
- **Số đo (Carbon)**: giữa các ô 32 px (trang) / 16–24 px (modal, panel); trước section 32 hoặc 40; ô cuối → nút 48; input mặc định 40. Atlassian độ rộng ô 75/150/250/350/500.
- **Khác biệt — đánh dấu bắt buộc**: Carbon: đánh dấu nhóm **thiểu số** bằng chữ "(optional)" hoặc "(required)"; Atlassian: dấu * đỏ + dòng chú thích "Required fields are marked with an asterisk *"; USWDS: * đỏ + chú thích đầu form + "(optional)" cho ô tuỳ chọn.
- **Đề xuất**: L-FRM-1: Form một cột, max-width ≈ 640–720 px trên trang rộng (E), section có tiêu đề, khoảng cách theo Carbon 24/32/48. L-FRM-2: Đánh dấu bắt buộc: dấu * + chú thích đầu form; ô tuỳ chọn ghi "(không bắt buộc)" khi đa số là bắt buộc (gộp Atlassian+USWDS = D). L-FRM-3: Lỗi server: inline notification trên nút submit + lỗi tại ô, focus vào lỗi đầu tiên. (D · chung)

## Token & theme

### Cấu trúc tầng (đã đọc)

| Hệ | Tầng | Ví dụ tên | Ghi chú |
|---|---|---|---|
| Fluent 2 | global → alias | global giữ giá trị thô (hex, radius, stroke, motion); alias mang nghĩa, có thể gói nhiều giá trị (shadow, type) | hỗ trợ light/dark/high-contrast + brand (fluent2.microsoft.design/design-tokens) |
| Carbon | core (global) → component | `$background`, `$layer-01..03`, `$field-01..03`, `$text-primary`, `$border-subtle-01`, `$button-primary-hover`, `$tag-background-blue` | lớp xếp chồng đánh số; hover/active = hậu tố `-hover`/`-active` (`$layer-hover-01`); **component token không được dùng ngoài component của nó**; 4 theme White, Gray 10, Gray 90, Gray 100 |
| Atlassian | foundation.property.modifier | `color.icon.success`, `color.text` (mặc định), `opacity.disabled`, `space.100`=8px | "Choose tokens based on meaning… not specific values"; theme màu: light, dark, high-contrast; theme không màu: **density (cozy/comfortable/compact)**, reduced motion, typography |
| M3 [nhớ] | ref → sys → comp | `md.ref.palette.primary40` → `md.sys.color.primary` → `md.comp.filled-button.container.color` | dynamic color, density scale 0…−3 (mỗi bước −4 dp) |
| Spectrum [nhớ] | global → alias → component | `gray-100` → `background-base-color` → `button-…`; platform scale desktop/mobile (mobile ≈ ×1.25) | |
| USWDS | token là khoá (chuỗi/số không đơn vị) qua function/mixin/utility | màu `'primary-vivid'`, spacing `units(2)`, font `'lg'` | không viết giá trị trực tiếp vào Sass; màu theo "grade" 0–100, chênh ≥ 50 grade ⇒ 4.5:1, ≥ 40 ⇒ 3:1 [nhớ] |

**Quy ước (D)**: ≥ 2 tầng primitive → semantic (Fluent, Carbon, M3, Spectrum, Atlassian-semantic); tầng component tuỳ chọn (Carbon, M3, Spectrum). Semantic đặt tên theo **vai trò/thuộc tính**, không theo màu (Atlassian, Carbon, Fluent). Hover/active/disabled là biến thể của token vai trò (Carbon hậu tố, Atlassian modifier). Thay mọi giá trị cứng bằng token (cả 5 hệ).

### Thang spacing

- Carbon: 2 · 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 160 (`$spacing-01..13`); bậc nhỏ cho bên trong component, bậc lớn cho layout; token không responsive — ở breakpoint có thể nhảy bậc.
- Atlassian: 0 · 2 · 4 · 6 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 (`space.0..space.1000`, base 8 = `space.100`); 0–8 cho nội bộ (badge, ô bảng, icon button), 12–24 cho component lớn, 32–80 cho layout; có negative space.
- Fluent: base 4; 2 · 4 · 6 · 8 · 10 · 12 · 16 · 20 · 24 · 28 · 32 · 36 · 40 · 48 · 52 · 56; touch target 44×44 (web/iOS), 48×48 (Android); breakpoint 320 / 480 / 640 / 1024 / 1366 / 1920.
- **Quy ước (D)**: lưới 4 px, nhịp chính 8 px; bậc 2/6 chỉ cho tinh chỉnh icon/viền.

### Mật độ

- Atlassian coi density là một theme (cozy/comfortable/compact). Carbon dùng cỡ component (row xs–xl, input xs–lg). M3 density scale −1…−3 [nhớ]. Fluent table sizes [nhớ].
- **Quy ước (D)**: mật độ đổi **chiều cao control/hàng và padding**, KHÔNG đổi cỡ chữ thân (Carbon chữ 14 ở mọi cỡ nút).

### Dark mode / theme

- Carbon: 4 theme, lớp nền tăng dần (layer-01/02/03) thay cho bóng; data viz sequential: theme sáng → màu đậm nhất = giá trị lớn nhất; theme tối → màu sáng nhất = lớn nhất; diverging giữ nguyên.
- Atlassian: chọn token theo nghĩa để không vỡ ở theme khác ("Don't pick a token just because its color matches").
- Fluent: light, dark, high-contrast ở cấp OS.
- **Quy ước (D)**: dark mode = đổi giá trị semantic token, không đổi tên; elevation trong dark thể hiện bằng nền sáng dần hơn (Carbon layers, M3 tonal surface [nhớ]); có chế độ high-contrast (Atlassian, Fluent, Carbon [nhớ]).

### Đề xuất cấu trúc token cho lõi

```
primitive (không dùng trực tiếp trong component)
  color.{blue|gray|red|green|yellow|orange|purple}.{50..950}
  space.{0,25,50,75,100,150,200,250,300,400,500,600,800,1000}   # ×8px/100 (Atlassian)
  radius.{0,2,4,6,8,12,full}  · font.size.{12,14,16,20,24,28,32,40}
  size.control.{24,32,40,48}  · duration.{100,200,300} · shadow.{1..4}
semantic (component chỉ được dùng tầng này)
  color.bg.{canvas|surface|surface-raised|surface-sunken|overlay}
  color.layer.{1|2|3}  + .hover/.active                         # Carbon layering
  color.text.{default|subtle|disabled|inverse|link|on-brand}
  color.border.{default|subtle|strong|focus|input}
  color.action.{primary|secondary|danger}.{bg|bg-hover|bg-active|fg}
  color.status.{info|success|warning|error|neutral}.{bg|fg|border|icon}
  color.data.cat.{1..14} · color.data.seq.{1..10} · color.data.div.{-5..5}
  density.{compact|default|comfortable} → size.control, space.cell-x/y, size.row
component (tuỳ chọn, chỉ dùng trong component đó — Carbon)
  button.primary.bg … table.row.height … input.border
theme = bộ giá trị semantic: light · dark · high-contrast  (+ brand override)
```

- Luật: L-TOK-1 component chỉ tham chiếu semantic/component, không primitive (D). L-TOK-2 không hard-code hex/px (D). L-TOK-3 mỗi semantic có giá trị cho light + dark và đạt tương phản ghi trong mô tả token (Carbon ghi 3:1/4.5:1 trong mô tả) (C+A). L-TOK-4 density đổi `size.control` 32/40/48 và `size.row` 32/40/48, không đổi font (D/E).

## Dashboard & bảng dữ liệu & admin

### Bảng dữ liệu — luật kiểm được

| # | Luật | Bậc | Nguồn |
|---|---|---|---|
| T1 | Cột đầu mặc định là **định danh đọc được** (tên, mã đơn), không phải ID tự sinh | B/C | https://www.nngroup.com/articles/data-tables/ |
| T2 | Số căn **phải**, chữ căn **trái**, header căn theo dữ liệu, **không căn giữa** | D (Polaris + M2 [nhớ] + Carbon spec [nhớ]) | https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/components/tables/data-table.mdx |
| T3 | Đơn vị (đ, %, kg) đặt ở **header**, không lặp trong ô; số chữ thập phân thống nhất trong cột; nên dùng `font-variant-numeric: tabular-nums` (E) | C | Polaris data-table (như trên) |
| T4 | Cỡ hàng theo mật độ: 24 (rất dày) / 32 (compact) / **40 (mặc định)** / 48 (thoáng) / 64 (chỉ khi 2 dòng); header = cỡ hàng | C | https://carbondesignsystem.com/components/data-table/usage/ |
| T5 | Toolbar, batch bar, pagination cao bằng hàng (xl → dùng lg) | C | Carbon data table |
| T6 | Header **sticky** và cột định danh **cố định** khi bảng lớn hơn màn hình | D (NN/g, Polaris fixed first column + sticky, Carbon [nhớ]) | NN/g data-tables; Polaris data-table |
| T7 | Hover hàng luôn bật (kể cả hàng không click được); zebra tuỳ chọn; không dựa vào highlight để báo chọn/focus | D (Carbon, NN/g, Atlassian) | Carbon; NN/g; https://atlassian.design/components/dynamic-table/usage |
| T8 | Chọn nhiều = checkbox cột đầu; header checkbox 3 trạng thái (indeterminate); click hàng có thể toggle checkbox (Polaris) | D (Carbon, Polaris, NN/g) | Carbon; https://shopify.dev/docs/api/app-home/latest/patterns/compositions/index-table.md |
| T9 | Khi đã chọn: thanh batch **thay** toolbar/tìm kiếm, hiện "N đã chọn" + hành động + Huỷ; khi ở batch mode tắt hành động từng hàng | D (Carbon, Polaris, NN/g) | như trên |
| T10 | "Chọn tất cả N kết quả" (vượt trang) khi hành động hàng loạt trên toàn bộ là phổ biến | B/C | NN/g data-tables |
| T11 | Hành động hàng loạt phá huỷ → modal xác nhận; xong → toast kết quả | C | Polaris index table |
| T12 | Hành động từng hàng: ≤ 2 → icon inline (có tooltip); ≥ 3 → overflow menu "⋯" | D (Carbon <3 inline, NN/g 1–2 inline, Polaris hover) | Carbon; NN/g |
| T13 | Toolbar chỉ chứa hành động toàn bảng (cài đặt cột, lọc phức tạp, xuất, sửa), ≤ 5 hành động hiện, còn lại vào overflow | C | Carbon |
| T14 | Sắp xếp: chỉ cột đang sort hiện icon; 3 trạng thái (không, tăng, giảm); dùng `aria-sort`; nút sort là `<button>` | D (Carbon, Polaris, APG) | Carbon; Polaris |
| T15 | Bộ lọc dễ thấy, nhanh; **chỉ báo rõ khi đang lọc** (chip bộ lọc + "Xoá bộ lọc"); chỉ báo khi có cột bị ẩn | B/C | NN/g data-tables |
| T16 | Ẩn/sắp xếp lại cột dễ, **không chỉ bằng kéo-thả** (kém truy cập) | B/C | NN/g |
| T17 | Sửa tại chỗ chỉ cho bảng hẹp, hàng đang sửa phải khác biệt rõ; sửa sâu → side panel nonmodal (NN/g) — Atlassian lại khuyên modal/trang riêng | B vs C | NN/g; Atlassian dynamic table |
| T18 | Hàng mở rộng chỉ cho thông tin phụ; chật → chuyển panel/trang; không lồng bảng trong bảng | C | Carbon |
| T19 | Ưu tiên **xuống dòng hơn cắt chữ** cho tiêu đề hàng (cắt làm các tên cùng tiền tố trông giống nhau); nếu cắt → tooltip đầy đủ | C (Polaris) vs C (Carbon tag cắt) | Polaris data-table |
| T20 | Dòng tổng (totals) ở đầu hoặc chân bảng, không chứa công thức | C | Polaris |
| T21 | Bảng rỗng: không hiện header/footer, thay bằng empty state | C | https://carbondesignsystem.com/patterns/empty-states-pattern/ |
| T22 | Tải: skeleton hàng (không spinner toàn trang); đổi bộ lọc → tải lũy tiến | C | https://carbondesignsystem.com/patterns/loading-pattern/ |
| T23 | Nút sửa/xoá trong hàng có nhãn truy cập riêng ("Sửa đơn #1023"), xoá xong focus sang phần tử kế | C | Atlassian dynamic table |
| T24 | Trên màn hẹp: chọn cột primary/secondary để xếp dọc (Polaris listSlot) | C | Polaris index table |
| T25 | Sticky header không được che phần tử đang focus | A | WCAG 2.4.11 Focus Not Obscured https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html |

### Dashboard — luật kiểm được

| # | Luật | Bậc | Nguồn |
|---|---|---|---|
| DB1 | Mỗi dashboard **một mục đích**; phân biệt operational (thời gian thực, hành động ngay) và analytical (phân tích sau) | B/C | https://www.nngroup.com/articles/dashboards-preattentive/ |
| DB2 | Nhìn được trên **một màn hình**, không cần tương tác để hiểu | B/C | NN/g (như trên) |
| DB3 | Độ lớn mã hoá bằng **chiều dài / vị trí 2D**: bar (so sánh, nên sắp xếp), line (xu hướng), scatter (quan hệ) | B | NN/g |
| DB4 | Tránh pie/donut "most of the time", treemap, gauge tròn; dùng **bullet chart** cho giá trị so với mục tiêu | B | NN/g |
| DB5 | Cấm 3D | B | NN/g |
| DB6 | Không dùng màu để thể hiện độ lớn định lượng; màu là tín hiệu phụ cho phân loại, kèm hình/viền | B | NN/g |
| DB7 | Quan trọng nhất ở **trên-trái** (mẫu F), tương phản cao nhất và diện tích lớn nhất; giới hạn số chỉ số | C | https://carbondesignsystem.com/data-visualization/dashboards/ |
| DB8 | Một dataset giữ **một màu** trên toàn dashboard; legend cùng vị trí; một hệ đo lường | C | Carbon dashboards |
| DB9 | Dashboard khám phá: lọc/zoom đồng bộ giữa các chart liên kết; chú thích (đỉnh, trung bình) không che dữ liệu | C | Carbon dashboards |
| DB10 | Bảng màu phân loại 14 màu dùng **đúng thứ tự**; biết trước số nhóm → dùng nhóm đơn sắc; sequential: sáng → đậm nhất = lớn nhất, tối → sáng nhất = lớn nhất; diverging cho dữ liệu có điểm giữa; không gradient thay sequential | C | https://carbondesignsystem.com/data-visualization/color-palettes/ |
| DB11 | Delta: + xanh / − đỏ kèm mũi tên/dấu (trừ dữ liệu nhiệt độ) | C | https://carbondesignsystem.com/patterns/status-indicator-pattern/ |
| DB12 | Phần tử đồ hoạ cần hiểu (đường, cột) tương phản ≥ 3:1 với nền và với nhau | A | WCAG 1.4.11 https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html |
| DB13 | Chi tiết phụ (giá trị chính xác) qua tooltip trên chart, không rời màn | B | https://www.nngroup.com/articles/complex-application-design/ |
| DB14 | Dashboard nhiều nguồn: tải lũy tiến (khung + skeleton trước, dữ liệu sau) | C | Carbon loading pattern |
| DB15 | Số KPI: **không** hệ lớn nào đưa con số; đề xuất ≤ 4–6 thẻ KPI một hàng, ≤ 7 KPI trên màn đầu | E | (nguồn thứ cấp nói 3–7, không phải bậc C) |

### Admin (CRUD) — luật gợi ý cho lõi

- Danh sách → chi tiết: link ở cột định danh (Polaris đặt `href` trên tên, không trên cả hàng khi hàng có checkbox). (C)
- Tạo/sửa: ≤ 5 ô → modal; > 5 ô → side panel; phức tạp/nhiều bước → trang riêng (Carbon forms pattern https://carbondesignsystem.com/patterns/forms-pattern/). (C)
- Xoá: modal danger, nhãn động từ, nêu số bản ghi bị ảnh hưởng; ưu tiên **hoàn tác** (undo toast) cho xoá mềm (E, khớp NN/g "undo & user control").

## Enterprise UX

Nguồn chính: NN/g complex applications — https://www.nngroup.com/articles/complex-application-design/ · https://www.nngroup.com/articles/usability-heuristics-complex-applications/ · https://www.nngroup.com/articles/complex-apps-users/ (3 kiểu người dùng: Legacy, Legend, Learner — đừng nhầm "dùng lâu" với "thành thạo").

| # | Luật | Bậc | Nguồn |
|---|---|---|---|
| EN1 | Người dùng thường dừng ở mức "tạm được" → chủ động gợi ý cách nhanh hơn **ngay trong giao diện** (tooltip ghi phím tắt, gợi ý theo ngữ cảnh) | B | NN/g complex-application-design |
| EN2 | Có accelerator (phím tắt, thao tác hàng loạt, macro) nhưng **giữ đường chính có nhãn** cho người mới; cho tuỳ biến phím tắt | B | NN/g heuristics |
| EN3 | Phím tắt phải tìm được: hiện trong tooltip/menu + một bảng/dialog liệt kê (không chỉ tooltip) | B + C | NN/g; https://atlassian.design/components/tooltip/usage |
| EN4 | Luồng không tuyến tính: nhảy bước, quay lại không mất dữ liệu | B | NN/g |
| EN5 | Giúp theo dõi việc & suy nghĩ: ghi chú trên bản ghi/chart, tiếp tục sau gián đoạn | B | NN/g |
| EN6 | Chuyển giữa công cụ: xuất Excel/CSV, sao chép biểu đồ, link sâu tới bản ghi | B | NN/g |
| EN7 | Giảm rối mà không giảm năng lực: staged/progressive disclosure (tuỳ chọn nâng cao hiện khi liên quan) | B + C | NN/g; Carbon forms (progressive disclosure) |
| EN8 | Làm nổi thông tin quan trọng bằng cách **bớt** yếu tố trang trí, không chỉ thêm màu/đậm | B | NN/g |
| EN9 | Chờ > 10 s: thời gian đã trôi / bước đã xong; không spinner lặp chung chung; > vài phút → thông báo khi xong (Carbon) | B + C | NN/g heuristics; Carbon loading |
| EN10 | Ngăn lỗi: kiểm tra + xác nhận trước khi commit; xem trước trực tiếp khi cấu hình | B | NN/g heuristics |
| EN11 | Hoàn tác & phiên bản: lưu tự động, lịch sử phiên bản, khôi phục | B | NN/g heuristics |
| EN12 | Trợ giúp ngắn trong ngữ cảnh (tooltip mô tả + phím tắt), không dựa vào tài liệu dài | B | NN/g heuristics |
| EN13 | **Quyền**: khi thiếu quyền, nói rõ không có quyền và **cách xin quyền** (empty state "permissions issue"); không ẩn dữ liệu im lặng | C | Carbon empty states |
| EN14 | **Nhật ký**: lỗi hệ thống chỉ tới activity log; (đề xuất) mỗi bản ghi có tab Lịch sử: ai, lúc nào, đổi gì | C + E | Carbon empty states |
| EN15 | Thao tác lặp phải làm được ngay trên trang chính, không bắt qua modal ("If a task is repeated often, make it possible on the main page") | C | https://carbondesignsystem.com/components/modal/usage/ |
| EN16 | Mật độ chọn được (compact/comfortable) và nhớ theo người dùng | C + D | Atlassian tokens (density theme); Carbon row sizes |
| EN17 | Nhận diện thay vì nhớ: icon có nhãn, xem trước khi hover mã vật tư | B | NN/g heuristics |
| EN18 | Bàn phím: mọi thao tác chính làm được bằng bàn phím, focus thấy được, thứ tự hợp lý | A | WCAG 2.1.1, 2.4.7 |

## Quy trình design system cho chương 12/13

### Khi nào dùng thư viện có sẵn
- Mặc định **dùng thư viện có sẵn** (headless/primitive có a11y: dialog, combobox, menu, tabs, date picker) — các hệ lớn tốn nhiều năm cho focus trap, keyboard, ARIA; tự viết lại dễ vỡ (E, dựa trên độ chi tiết a11y ở Carbon/Atlassian/USWDS).
- Chọn một hệ "gốc" cho hành vi (Carbon cho enterprise dày dữ liệu; Fluent cho sản phẩm hệ Microsoft; Polaris cho admin thương mại) và **phủ token thương hiệu** lên — không trộn 2 hệ trong một sản phẩm (E).
- Bảng dữ liệu nặng (> vài nghìn hàng, cột cố định, resize, ảo hoá) → dùng grid chuyên dụng thay cho bảng tự viết (E).

### Khi nào thêm thành phần mới
- Atomic Design (https://atomicdesign.bradfrost.com/chapter-2/): atoms (label, input, button) → molecules (ô tìm kiếm = label+input+button) → organisms (header, lưới sản phẩm) → templates (khung trang) → pages (template + nội dung thật). Không tuyến tính; tên gọi linh hoạt; kiểm component cả riêng lẻ lẫn trong trang thật.
- Luật đề xuất (E, dựa trên Atomic Design + Carbon component token):
  1. Một mẫu xuất hiện ≥ 3 nơi với cùng hành vi → tạo component (dưới 3 → dùng lại component có sẵn + slot).
  2. Sửa lỗi ở **tầng nhỏ nhất** (atom/molecule) khi nội dung thật làm vỡ (Atomic: tên dài xuống dòng sửa ở atom).
  3. Biến thể thay vì component mới khi khác nhau chỉ ở hình (size, tone, density); component mới khi khác hành vi/ARIA role.
  4. Component mới phải khai báo: trạng thái (default/hover/focus/active/disabled/loading/error/empty), mật độ, light/dark, token component riêng, nội dung dài/ngắn (trang "pages" của Atomic).
  5. Component token chỉ dùng trong component đó (Carbon).
- Tài liệu mỗi component nên có: Usage (khi dùng/không dùng + thay thế), Style (số đo), Code, Accessibility — cấu trúc 4 tab mà Carbon/Atlassian/Fluent đều dùng (D, quan sát cấu trúc trang).
- Tra cứu tên gọi khác nhau giữa các hệ (toast = flag = snackbar; drawer = side panel = sheet; lozenge = badge = tag): https://component.gallery/ (chưa tải trong đợt này).

## Chỗ chưa chắc / các hệ nói ngược nhau

1. **Vị trí primary**: Fluent primary trái/trên; Carbon, Atlassian, M3 [nhớ] primary phải trong dialog; Carbon & Atlassian primary trái trong form trang. → Lõi chọn theo đa số, ghi rõ ngoại lệ Fluent.
2. **Disabled button / tooltip trên disabled**: Atlassian cấm disable submit và cấm tooltip trên disabled; Fluent khuyên tooltip giải thích; Carbon cho disable ở form ngắn. → Lõi: giải thích bằng chữ tại chỗ, dùng `aria-disabled` nếu cần focus được (USWDS).
3. **Vị trí toast**: 4 vị trí khác nhau ở 5 hệ; thời gian 5 / 7 / 4–10 s. → Để gói thương hiệu chọn, lõi chỉ bắt "một vị trí cố định".
4. **Sửa bản ghi từ bảng**: NN/g khuyên side panel nonmodal, tránh modal; Atlassian dynamic table khuyên modal/trang riêng; Carbon theo số ô (≤5 modal, >5 panel).
5. **Click nền đóng modal**: Atlassian cho; Carbon chỉ cho passive modal.
6. **Focus đầu khi mở modal**: Carbon → ô nhập đầu; Atlassian → nút X.
7. **Đánh dấu bắt buộc**: Carbon chữ "(optional)/(required)" cho nhóm thiểu số; Atlassian/USWDS dấu * + chú thích.
8. **Cắt chữ trong bảng**: Polaris "wrap instead of truncate"; Carbon cho cắt + tooltip (tag, vertical tab).
9. **Chiều cao control mặc định**: 32 (Atlassian, Fluent, Spectrum M [nhớ]) vs 40 (Carbon, M3 button [nhớ]). Đề xuất lõi: 40 cho form, 32 cho toolbar/bảng/bộ lọc — cần nhóm khác kiểm chéo với WCAG 2.5.8 và nghiên cứu Fitts.
10. **Bo góc**: Carbon 0, Atlassian 3–4 [nhớ], Fluent 4 [nhớ], Polaris ~8 [nhớ], M3/Spectrum 2 pill [nhớ] → không có quy ước, để gói thương hiệu.
11. **Số KPI tối đa**: không hệ lớn/NN/g nào cho con số (đã kiểm NN/g dashboards-preattentive, Carbon dashboards). Con số 3–7 chỉ từ nguồn thứ cấp → bậc E.
12. **Số đo [nhớ] cần kiểm lại**: toàn bộ M3 (data table 52/56 dp, dialog 280–560, snackbar 4–10 s, token ref/sys/comp), Polaris toast 5 s, Atlassian modal 400/600/800/968, Fluent drawer 320/592/940 và table 24/32/44, Spectrum button 24/32/40/48, USWDS grade "magic number" 40/50, Carbon UI shell header 48 px. Trang M3 không đọc được bằng WebFetch (render JS) — nên đọc qua GitHub `material-components/material-web` hoặc `material-foundation` tokens.
13. **Không tải được**: Spectrum button (404), Fluent table usage (404), Atlassian messaging pattern (404), Polaris web docs (chuyển hướng shopify.dev — đã thay bằng mdx trên GitHub, bản đó có thể đã cũ so với Polaris web components 2025+), designsystems.com, component.gallery, Figma help (bỏ qua theo phạm vi).

### URL đã đọc trong đợt này
- Carbon: components/button/style · components/data-table/usage · components/modal/usage · components/notification/usage · components/text-input/usage · components/tabs/usage · components/tag/usage · components/UI-shell-left-panel/usage · patterns/forms-pattern · patterns/empty-states-pattern · patterns/loading-pattern · patterns/status-indicator-pattern · elements/color/tokens · elements/spacing/overview · data-visualization/chart-types · data-visualization/color-palettes · data-visualization/dashboards (tất cả dưới https://carbondesignsystem.com/)
- Atlassian: components/button/usage · components/modal-dialog/usage · components/flag/usage · components/form/usage · components/tooltip/usage · components/dynamic-table/usage · foundations/tokens/design-tokens · foundations/spacing (dưới https://atlassian.design/)
- Fluent 2: components/web/react/core/button/usage · …/toast/usage · …/drawer/usage · design-tokens · layout (dưới https://fluent2.microsoft.design/)
- Polaris: https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/components/actions/button.mdx · …/tables/data-table.mdx · https://shopify.dev/docs/api/app-home/latest/patterns/compositions/index-table.md
- USWDS: https://designsystem.digital.gov/components/button/ · /components/alert/ · /components/form/ · /design-tokens/
- Spectrum: https://opensource.adobe.com/spectrum-design-data/components/button/
- NN/g: /articles/data-tables/ · /articles/dashboards-preattentive/ · /articles/complex-application-design/ · /articles/usability-heuristics-complex-applications/ (dưới https://www.nngroup.com)
- Atomic Design: https://atomicdesign.bradfrost.com/chapter-2/
