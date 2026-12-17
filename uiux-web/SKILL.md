---
name: uiux-web
description: "Chuẩn UI/UX web chung cho MỌI dự án — web application (SaaS, CRM, ERP, WMS, LMS, admin, dashboard, inbox) và marketing site (landing, trang công ty, giá, blog); dựa trên WCAG 2.2, W3C APG, NN/g, Baymard, Carbon / Atlassian / Fluent / Polaris / M3. Use when designing, building, redesigning, restyling, polishing, auditing, critiquing or scoring ANY web page, screen, flow or component — sidebar, topbar, menu, Ctrl+K, button, form, data table, filter, modal, drawer, toast, chart, KPI, dashboard, empty / error / loading state, settings, login, pricing, hero, landing section — or creating a brand pack, design tokens, DESIGN.md, dark mode, responsive layout, HTML artifact of a web screen, or fixing accessibility, motion performance, metadata / SEO, 'AI slop'. Also the UI/UX entry point: Logo / brand gate, scope triage, artifact-first-then-approval workflow; routes native mobile apps (Flutter, SwiftUI, Compose, React Native) to uiux-app-mobile. Triggers: 'làm giao diện', 'màn mới', 'trang mới', 'làm lại cho đẹp', 'chuẩn UI/UX', 'rà soát giao diện', 'chấm điểm', 'landing page', 'dashboard', 'bảng dữ liệu', 'form', 'menu', 'sidebar', 'dark mode', 'responsive', 'design system', 'trợ năng', 'premium hơn'."
---

# Chuẩn UI/UX Web (`uiux-web`)

Phiên bản 2.4.0 — xem `CHANGELOG.md`. Nguồn sự thật: `references/*.md`. Hồ sơ quyết định: `nghien-cuu/_quyet-dinh-gop.md` (đọc trước khi đảo một luật).

## Phạm vi & ba tầng

Dùng cho mọi dự án web. Viomni chỉ là một gói thương hiệu mẫu. **App điện thoại gốc** (Flutter, SwiftUI, Compose, React Native / Expo) → skill `uiux-app-mobile`. Web responsive trên điện thoại vẫn thuộc skill này.

- **Lõi** (`references/01…17`, `token.md`): đúng cho mọi web. Mỗi luật mang nhãn nhánh theo **bề mặt**:
  - **[app]**: màn thao tác, dày dữ liệu.
  - **[mkt]**: landing, trang công ty, giá, blog.
  - **[nd]**: bài viết, tài liệu, bài học.
  - **[chung]**: mọi bề mặt.
  
  Một sản phẩm thường có nhiều bề mặt.
- **Gói ngành** (`references/nganh/`, 13 gói):
  - Doanh nghiệp: `erp-b2b` · `crm` · `kho-pos` · `nhan-su` · `du-an-cong-viec` · `quan-tri-saas`.
  - Khách hàng / người dùng cuối: `inbox-cskh` · `ecom` · `giao-do-dat-cho` · `xa-hoi-chat` · `lms` · `fintech`.
  - Y tế: `y-te` (luật an toàn người bệnh = Sàn).
  
  Chọn gói ở `nganh/README.md`.
- **Gói thương hiệu** (`references/13-goi-thuong-hieu.md`, `DESIGN.md` của dự án; mẫu: `references/goi/viomni.md`): phông, màu, mật độ, bo góc, kiểu nút, cỡ control mặc định… Ở bề mặt [app], gói **không** quyết bố cục, điều hướng hay hành vi control.

**Thứ tự áp dụng:** an toàn + trợ năng + luật bắt buộc **>** gói ngành (chỉ qua ngoại lệ có điều kiện) **>** lõi **>** gói thương hiệu.

**Bậc bằng chứng:** A (WCAG / W3C) > B (nghiên cứu có đo: NN/g, Baymard, WebAIM) > C (một design system lớn) > D (≥ 3 hệ cùng theo) > E (một nguồn / gu).

**Mức luật:**
- **Sàn**: không được miễn (trợ năng A/AA, mất dữ liệu, sai số liệu, bịa nội dung, hoặc cổng quy trình do người dùng quy định: dừng ở cổng thương hiệu, không sửa code trước duyệt).
- **Chuẩn**: miễn được nếu ghi lý do.
- **Hoàn thiện**: không chặn giao.

**Chính sách nền tảng Baseline (qđ 39):** tính năng *Widely Available* được làm `Chuẩn` / `Sàn`; *Newly Available* dùng tăng cường dần; *Limited / Experimental* chỉ `Hoàn thiện` (bọc `@supports` hoặc polyfill **tải điều kiện**, không bao giờ là lối duy nhất cho `Sàn` → `references/phu-luc-nen-tang-web-hien-dai.md`).

## Quy trình — có cổng, không nhảy bước (chi tiết: `references/12-quy-trinh.md`)

0. **Phân loại việc.** Sửa nhỏ ≤ 10 dòng, không đổi bố cục / luồng / màu → sửa thẳng, vẫn qua sàn kỹ thuật (`14`). Còn lại đi đủ các bước. App gốc → `uiux-app-mobile`.
1. **Đọc hiện trạng thật.** Chạy `node scripts/detect-context.mjs <repo>`; nếu `node` không có trên PATH thì dùng `"C:\Program Files\nodejs\node.exe"`. Đọc code trên nhánh chính hoặc ảnh người dùng gửi, không đọc từ bản thiết kế cũ. Đọc `DESIGN.md`, thư viện thành phần.
2. **Cổng thương hiệu.**
   - Có logo / `DESIGN.md` → đọc.
   - Chưa có logo → **DỪNG**: hỏi 2–3 câu, đề xuất bằng skill `brandkit`, chờ duyệt, lưu `logo.svg` + `DESIGN.md`.
3. **Khám phá nhẹ** (chỉ trang / luồng mới): brief một trang gồm người dùng, top tác vụ, điểm đau, chỉ số, giả định.
4. **Chọn** nhánh theo bề mặt, khuôn trang (`02` mục lục → `02a` / `02b`), mẫu (`16`), gói ngành.
5. **Artifact** bằng `templates/web-so-sanh.html`:
   - Hai cột: "đang chạy" vẽ từ code, "đề xuất". Trang mới chỉ có cột đề xuất.
   - Khổ 1440 + 768 / 390; Sáng / Tối; công tắc tải / trống / lỗi / không quyền.
   - "Cần chốt" ≤ 3 câu; dùng dữ liệu thật của ngành.
   - Chụp kiểm trước khi gửi.
6. **DỪNG chờ duyệt.** Không sửa file sản phẩm khi chưa được duyệt, trừ khi người dùng bảo bỏ qua.
7. **Code 1:1.** Sửa thành phần dùng chung trước, rồi từng trang. Chỉ dùng token. Giữ hợp đồng nghiệp vụ: API, route, state, `data-testid`, analytics.
8. **Nghiệm thu.**
   - Kiểm máy (tuần tự, một Chrome, ~5 phút / trang): `scripts/chup-do.ps1` ở 1440 / 1280 / 768 / 390, Sáng / Tối, + `--trang-thai` cho tải / trống / lỗi / không quyền · `scripts/chup-do/ban-phim.mjs` (Tab thật) · `scripts/do-tinh.ps1` (app SPA: quét URL bằng `-Phien`) · `scripts/kiem-token.cjs` · đổi token → `scripts/do-tuong-phan.mjs`. Trang cần đăng nhập: `chup-do/dang-nhap.mjs` một lần.
   - Chấm điểm (`11`) do subagent ngữ cảnh mới chấm, hai đầu ra: **cổng** (mức 4 → CHẶN; mức 3 hoặc vi phạm Sàn → SỬA; còn lại ĐẠT) + **điểm chất lượng Q** 0–100 không kẹp. Giao = cổng ĐẠT **và** Q ≥ 80.
   - So trang thật với bản đã duyệt.
   - Chạy test trong phạm vi file vừa sửa.
9. **Học có chọn lọc** (`references/hoc-chon-loc.md`): sau khi người dùng duyệt, từ chối hoặc sửa, hoặc khi bắt được lỗi lặp lại, chỉ ghi luật qua được cửa vào và không dính cửa loại; ghi đúng tầng (lõi / ngành / gói), ≤ 3 luật mỗi lượt, gỡ luật cũ bị thay, ghi CHANGELOG, đồng bộ bản chép, báo người dùng một dòng.

## Luật cứng

| Luật | Cụ thể | Nhà |
|---|---|---|
| Phông tiếng Việt | Phông phải có subset `vietnamese` và được tải thật; đứng trên mọi danh sách ưu / cấm. Poppins, DM Sans, Outfit, Sora, Lato, Rubik, Satoshi **không** có. Không cắt dọc mất dấu: ô một dòng bị cắt line-height ≥ 1.4 (12px: 1.5); CHỮ HOA dấu chồng → `overflow-x: clip` hoặc `padding-block ≥ 0.25em`. | `05` |
| Tương phản | Chữ 4.5:1, chữ lớn 3:1. Viền ô nhập, icon mang nghĩa, vòng focus, đoạn biểu đồ 3:1. Áp ở mọi theme, kể cả placeholder và chữ phụ; `ink-muted` ≥ 4.5:1 trên **mọi** nền nó đứng (kể cả `*-tint`). Không alpha / `opacity` trên chữ (miễn vô hiệu). Đo token bằng `do-tuong-phan.mjs`. | `06` |
| Bậc màu theo số đo | Gán bậc cho vai theo tỉ lệ tương phản **đo được**, không theo chỉ số ("600", "bậc 6"): lục / vàng / cam thường phải lên 700. Mỗi màu 4 giá trị Sáng / Tối / Sáng-hc / Tối-hc. | `06` |
| Icon một bộ | Một bộ icon cho cả sản phẩm, cùng nét / cỡ (16 / 20 / 24), `currentColor`; outline mặc định, filled = đang chọn; không emoji, không trộn bộ. | `17` |
| Bàn phím & focus | Dùng phần tử gốc (`button`, `a`, `input`, `dialog`, `popover`), không `div onClick`. Vòng focus ≥ 2px, `focus-visible`, cấm `outline:none` trơn. Header dính không che focus (`scroll-padding`). Handler `Enter` / phím tắt kiểm bộ gõ IME (`e.isComposing \|\| e.keyCode === 229`). | `09`, `16` |
| Vùng bấm | Sàn 24×24 ([app] dùng chuột). 44×44 cho nút chính, CTA [mkt], `pointer: coarse`, nút đóng lớp phủ. Khe giữa control ≥ 8. | `04` |
| Tên cho nút icon | Mọi nút chỉ có icon có tên truy cập tả hành động ("Xoá đơn"); tên chứa chữ nhìn thấy. | `09` |
| Màu bốn nghĩa | Màu nhấn = **bấm được**; đỏ = cần chú ý / lỗi / giảm xấu; xanh lá = thành công / tăng tốt; còn lại trung tính. Trạng thái = nền nhạt + chữ đậm + chữ / icon, không màu đơn độc. [app]: màu đặt trên dữ liệu và hành động, không trên khung. | `06` |
| Một nút chính mỗi vùng | Tối đa 2 nổi bật khi ngang hàng (khác kiểu, cùng cỡ). Nút phá huỷ không là nút chính. Chân modal / panel: căn phải, nút chính ngoài cùng phải. | `04` |
| Form | Một cột. Nhãn trên ô, luôn hiện; gợi ý đặt trên ô; placeholder không thay nhãn. Kiểm khi rời ô (`:user-invalid`, đặt sẵn `aria-invalid="false"`, chỉ gắn ID lỗi vào `aria-describedby` khi đang lỗi). Lỗi cạnh ô, nói cách sửa, giữ dữ liệu. Gửi lỗi → khung tóm tắt lỗi nhận focus. Không chặn dán; `autocomplete` đúng (Passkey `username webauthn`, OTP một ô `one-time-code`). | `thanh-phan`, `09`, `16` |
| Bảng dữ liệu | Hàng 32 / 40 / 48 theo mật độ. Số căn phải + `tabular-nums`, đơn vị ở tiêu đề cột, không căn giữa. Tiêu đề dính. Chọn nhiều → thanh "N đã chọn". ≥ 3 hành động hàng → "⋯". | `thanh-phan` |
| Xác nhận theo hệ quả | Thấp → làm ngay + Hoàn tác. Vừa → hộp thoại nêu đối tượng + số lượng / số tiền, nút ghi kết quả. Cao → gõ để xác nhận. Tiền / ghi sổ / nộp bài → bước Xem lại trước khi gửi. | `16` |
| Toast | Không nút: 5–8 s, dừng đếm khi hover / focus. Có nút hoặc báo lỗi → không tự ẩn. `role="status"`, không dời focus. Lỗi form không chỉ nằm ở toast. | `thanh-phan` |
| Đủ trạng thái | Mỗi vùng dữ liệu có đủ: tải (khung xương đúng bố cục) · trống (có một hành động) · lỗi (trong khối + Thử lại) · không quyền. Không có request thật thì không báo "thành công". | `08` |
| Thời gian chờ | < 1 s: không chỉ báo. 1–10 s: spinner kèm chữ / khung xương. > 10 s: thanh %, thời gian còn lại, nút Huỷ. | `08` |
| Chữ đủ, số đủ | Không cắt tiền, ngày, trạng thái, mã. Tiền viết đủ (`12.500.000 ₫`), không `12,5tr`. "…" chỉ khi có lối xem đủ. Dành 30–40% chiều dài cho bản dịch. | `05` |
| Kéo-thả có lối một nhấp | Kanban, sắp xếp, slider đều phải làm được bằng nhấp (menu "Chuyển tới…", nút ↑/↓). | `04`, `09` |
| Điều hướng | [app]: điều hướng chính bên trái. [mkt]: trên header. Desktop không giấu điều hướng chính sau ☰. Cây ≤ 4 tầng. Mục hiện tại có ≥ 2 tín hiệu + `aria-current`. Trạng thái lọc / tab nằm trong URL. | `01` |
| Chuyển động | Chỉ animate `transform` / `opacity`; cấm `transition: all`. [app] 150–250 ms, [mkt] 300–500 ms. Luôn có bản `prefers-reduced-motion`. | `07` |
| Chỉ token | Không hex thô, không `text-[13px]` / `bg-[#..]` / `z-[..]` trong component. Màn chỉ ghép thành phần thư viện; thiếu thì thêm vào thư viện. | `06`, `14` |
| Nội dung thật | Không bịa số liệu, lời chứng thực, logo khách hàng, JSON-LD. Lỗi tải không hiện thành màn trống; tổng không tính từ 1 trang phân trang; dữ liệu cache không gắn nhãn "Trực tiếp". | `14` |
| Mức can thiệp & thang sửa | Làm lại màn có sẵn: gọi mức **Nặng / Nhẹ / Đạt sẵn** trước khi vẽ; màn đã đạt không sửa chỉ để trông khác. Sửa code theo *Thang chi phí sửa*: Xoá → Phần tử gốc → Token sẵn → Sửa giá trị → Mới viết wrapper. | `12` |
| Responsive | Dùng được ở 320 CSS px (bảng được miễn, khung quanh bảng thì không). Kiểm 1440 · 1280 · 768 · 390. Dùng `dvh`; `overflow-x: clip`. | `03` |

## Số đo nhanh

| Thứ | Số |
|---|---|
| Thang khoảng cách | 0·2·4·8·12·16·20·24·32·40·48·64·80·96·128; trong nhóm < giữa nhóm |
| Chữ [app] | gốc 14: 12/18 · 14/20 · 16/24 · 20/28 · 24/32 · 28–32; ≤ 3 cỡ mỗi màn |
| Chữ [nd] / [mkt] | thân 16–18; dòng 45–75 ký tự (`66ch`); line-height 1.5–1.65; hero 48–60 bằng `clamp()` |
| Tiếng Việt | nhãn một dòng bị cắt dọc line-height ≥ 1.4 (12px: 1.5); đoạn 1.5–1.65; tiêu đề ≥ 20px nhiều dòng ≥ 1.3; CHỮ HOA dấu chồng không cắt dọc — `overflow-x: clip` hoặc `padding-block ≥ 0.25em` (đo render 27/11 · B, 05 §3) |
| Mật độ | compact / chuẩn / thoáng chỉ đổi control, hàng bảng, padding ô, khe thanh công cụ, khoảng ô form — không đổi chữ, lề trang |
| Control | 24 / 32 / 40 / 48; mặc định theo gói {32, 36, 40}; không trộn cỡ trong một nhóm |
| Hàng bảng | compact 32 · chuẩn 40 · thoáng 48 |
| Form | 32 giữa ô (trang) · 16–24 (modal / panel) · 48 ô cuối → nút |
| Modal | S / M / L ≈ 400 / 600 / 800; ≤ 5 trường, nhiều hơn → panel / trang |
| Điểm gãy | theo nội dung; mốc 600 · 840 · 1200 · 1600; reflow 320 |
| Thời lượng | phản hồi ≤ 150 ms (màu) / ≤ 200 ms (transform); thoát ≈ 60–70% vào; so le 30–50 ms |
| Z | dropdown 1000 · sticky 1100 · modal 1200 · popover 1300 · toast 1400 · tooltip 1500 |
| Biểu đồ | line < 4 điểm → KPI; bar ≤ 12 dọc / 13–50 ngang / > 50 bảng; pie ≤ 5 lát |

## Đọc gì khi nào

| Việc | Đọc |
|---|---|
| Trang / màn mới | `12` → `02` (mục lục K-số → `02a-khuon-app.md` [app] hoặc `02b-khuon-mkt-nd.md` [mkt] / [nd]) → `nganh/<gói>` → `01` / `03` → `thanh-phan` → `08` |
| Làm lại / đánh bóng trang có sẵn | `12` → `11` (chấm hiện trạng) → `14` → `15` |
| Thành phần (bảng, form, modal…) | `04` → `thanh-phan.md` (mục lục → `thanh-phan-1…4-*.md`) → `09` |
| Màu, phông, token, nền tối, tương phản cao, Liquid Glass | `06` → `token.md` → `05` → `phu-luc-he-mau.md` (đối chiếu M3 / Ant / Carbon / HIG, dựng từ seed) → `phu-luc-token-dtcg.md` (file token) → `phu-luc-shadcn-tailwind.md` |
| Icon (chọn bộ, cỡ, trợ năng, tên icon theo nghiệp vụ) | `17` → `icon-nghiep-vu.md` |
| Thương hiệu mới / DESIGN.md | `13` (+ skill `brandkit` cho logo) |
| Rà soát / chấm điểm | `11` → `09` → `14` |
| Hiệu năng, SEO, metadata | `10` → `07` |
| API Web hiện đại, Baseline, bẫy trình duyệt, React/SSR, WebMCP, Tauri/Electron, Apple Pay WebView | `phu-luc-nen-tang-web-hien-dai.md` |
| Luồng nhiều trang (xác nhận, lọc, nhập / xuất, quyền) | `16` |
| Dự án shadcn / Tailwind | `phu-luc-shadcn-tailwind.md` |

## Công cụ (`scripts/README.md`)

| Script | Việc |
|---|---|
| `detect-context.mjs` | đọc stack, `DESIGN.md`, logo, `components.json`, Tailwind v3/v4; báo nếu là mobile |
| `do-tinh.ps1` | bộ dò tĩnh (luật sàn kỹ thuật + chống slop) theo nhánh `-Nhanh app\|mkt\|nd`; `-Phien` quét trang đã render (trên `.tsx` gần như mù) |
| `kiem-token.cjs` | bắt hex thô, giá trị Tailwind tuỳ tiện, `transition-all`, `outline-none` trơn, alpha trên chữ (`chu-alpha`), phông khai báo mà không tải (`phong-khong-tai`), nút phá huỷ gắn `primary` (`intent-pha-huy`) |
| `do-tuong-phan.mjs` | tương phản mọi cặp token × 4 theme (Sáng / Tối / Sáng-hc / Tối-hc) theo ngưỡng vai 06 §4; `data-*` qua mô phỏng mù màu (ΔE00); đọc `token.md` / `DESIGN.md` / CSS |
| `chup-do.ps1` | chụp + đo trên Chrome thật ở nhiều khổ, Sáng / Tối; `-Phien` (trang đăng nhập), `-JsToi`, `-TrangThai` (ảnh tải / trống / lỗi / không quyền) |
| `chup-do/dang-nhap.mjs` · `chup-do/ban-phim.mjs` · `chup-do/mo-trang.mjs` | lưu phiên đăng nhập một lần · đi Tab thật (lượt C bằng máy) · giữ trang đã đăng nhập cho `do-tinh -Phien` |
| `tests/chay-kiem.ps1` | kiểm hồi quy các script trên fixture (`-Chrome` thêm chụp-đo) |

## Dấu hiệu đang làm sai

- Chọn màu hoặc phông trước khi qua cổng thương hiệu.
- Sửa `.tsx` / `.css` trước khi artifact được duyệt.
- Dùng luật landing (eyebrow, hero gradient, phông "lạ") cho màn [app]. Hoặc ngược lại: dồn bảng dày vào landing.
- Tin "đã sửa" mà không chụp lại.
- Dùng phông không có dấu tiếng Việt.
- Bảng căn giữa số.
- Toast báo lỗi rồi tự biến mất.
