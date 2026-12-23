---
name: uiux-web
description: "Use when designing, building, redesigning, restyling, polishing, auditing or scoring ANY web page, screen, flow or component: SaaS, CRM, ERP, WMS, LMS, admin, dashboard, inbox, landing, pricing, blog; sidebar, topbar, menu, tab, Ctrl+K, button, form, data table, filter, modal, drawer, toast, chart, KPI, empty / error / loading state, settings, login; brand pack, design tokens, DESIGN.md, dark mode, responsive, HTML artifact of a web screen, accessibility, motion, SEO metadata, 'AI slop'. Also the entry point for any UI work when the logo / brand is missing or web vs mobile is unclear; native mobile apps (Flutter, SwiftUI, Compose, React Native) use uiux-app-mobile. Triggers: 'làm giao diện', 'màn mới', 'trang mới', 'làm lại cho đẹp', 'chuẩn UI/UX', 'rà soát giao diện', 'chấm điểm', 'landing page', 'bảng dữ liệu', 'form', 'menu', 'sidebar', 'design system', 'trợ năng', 'premium hơn'."
---

# Chuẩn UI/UX Web (`uiux-web`)

Phiên bản 2.13.0 — xem `CHANGELOG.md`. Dùng cho mọi dự án web, kể cả web responsive trên điện thoại. **App điện thoại gốc** (Flutter, SwiftUI, Compose, React Native / Expo) → `uiux-app-mobile`.

## Đọc chuẩn bằng một lệnh

`SKILL.md` chỉ có cổng và luật cứng. Khuôn, số đo, trạng thái, thẻ thành phần nằm ở chương: **chạy lệnh này trước khi vẽ, chấm hoặc code**, đọc hết các phần nó in ra.

`node scripts/doc-muc.mjs <đường> --nganh=<gói> --khuon=<K> --the=<số thẻ>`

| Đường | Việc |
|---|---|
| `man-app` | Màn [app] mới, làm lại bố cục |
| `form` · `hop-thu` · `dashboard` | Form / modal / đăng nhập · hộp thư, chat · dashboard, biểu đồ |
| `landing` | Landing, trang giá, công ty, blog, bài viết |
| `danh-bong` | Làm đẹp màn có sẵn, giữ bố cục |
| `ra-soat` | Rà soát, chấm điểm |
| `nghiem-thu` | Code theo bản đã duyệt, kiểm máy |
| `thanh-phan` · `dieu-huong` · `icon` | Một thành phần · sidebar, topbar, menu, tab · icon |
| `luong` | Xác nhận, lọc, nhập / xuất, quyền, hết phiên, thông báo |
| `mau-chu` · `thuong-hieu` · `toc-do-seo` | Màu, token, nền tối, phông · DESIGN.md mới · hiệu năng, SEO |

- **Gói ngành** (theo đối tượng chính trên trang): `erp-b2b` `crm` `kho-pos` `nhan-su` `du-an-cong-viec` `quan-tri-saas` `inbox-cskh` `ecom` `giao-do-dat-cho` `xa-hoi-chat` `lms` `fintech` `y-te`. **Khuôn:** K1 danh sách · K2 chi tiết · K3 tạo / sửa · K4 dashboard · K5 cài đặt · K8 kanban · K9 lịch · K11 đăng nhập; đủ K1–K22: bỏ trống `--khuon` để script liệt kê (thẻ cũng vậy).
- `scripts/` tính từ thư mục skill này: đứng ở repo khác thì gọi bằng đường dẫn đầy đủ. Không có `node` trên PATH: `"C:\Program Files\nodejs\node.exe"`. Không chạy được: mở theo bảng ở `references/00-duong-doc.md`.
- Mục lẻ khi chương nhắc tới: `--them="16:4;08:5"`. Dự án có gói thương hiệu: đọc `DESIGN.md` của dự án (Viomni: `references/goi/viomni.md`).

## Thứ tự áp dụng

An toàn + trợ năng + luật bắt buộc **>** gói ngành (qua ngoại lệ có điều kiện) **>** lõi **>** gói thương hiệu. Riêng phông, màu, mật độ, bo, kiểu nút, vỏ và cách xếp màn: **dự án có kiểu nhất quán (≥ 2 màn đang chạy hoặc `DESIGN.md`) → theo kiểu đó**; luật chung là mặc định cho chỗ chưa định.

- **Nhánh bề mặt:** [app] màn thao tác, dày dữ liệu · [mkt] landing, công ty, giá, blog · [nd] bài viết, tài liệu, bài học · [chung]. Không dùng luật landing cho màn [app] và ngược lại.
- **Mức luật:** *Sàn* không miễn (trợ năng A/AA, mất dữ liệu, sai số liệu, bịa nội dung, cổng quy trình) · *Chuẩn* miễn được nếu ghi lý do · *Hoàn thiện* không chặn giao. Bằng chứng: WCAG / W3C > nghiên cứu có đo > một design system lớn > ≥ 3 hệ cùng theo > gu.
- **Tính năng trình duyệt:** *Widely Available* dùng được; *Newly* tăng cường dần; *Limited* chỉ hoàn thiện, bọc `@supports`, không là lối duy nhất.

## Quy trình có cổng (chi tiết: `references/12-quy-trinh.md`)

0. **Phân loại.** Sửa nhỏ ≤ 10 dòng, không đổi bố cục / luồng / màu → sửa thẳng, vẫn giữ luật cứng. Còn lại đi đủ các bước.
1. **Đọc hiện trạng thật:** `node scripts/detect-context.mjs <repo>`, code trên nhánh chính hoặc ảnh người dùng gửi, `DESIGN.md`, thư viện thành phần. Không đọc từ bản thiết kế cũ.
2. **Cổng thương hiệu.** Có logo / `DESIGN.md` → đọc. Chưa có logo → **DỪNG**: hỏi 2–3 câu, đề xuất bằng skill `brandkit`, chờ duyệt, lưu `logo.svg` + `DESIGN.md`. Không chọn màu, phông trước cổng này.
3. **Khám phá nhẹ** (chỉ trang / luồng mới): người dùng, top tác vụ, điểm đau, chỉ số, giả định.
4. **Chọn** nhánh, khuôn, gói ngành → chạy lệnh đọc ở trên.
5. **Artifact**: chọn bố cục theo việc chính của người dùng, khuôn K, kiểu của sản phẩm (không lấy màn có sẵn làm khuôn), viết thân màn, ghép bằng `scripts/dung-artifact.mjs` (`references/so-do-kit.md`). Hai cột "đang chạy" (vẽ từ code) | "đề xuất"; trang mới chỉ có cột đề xuất. Dữ liệu sát thật của ngành, đủ tải / trống / lỗi / không quyền, "Cần chốt" ≤ 3 câu. Chụp kiểm ở 1440 + 768 / 390, Sáng / Tối trước khi gửi.
   - Màn có sẵn: gọi mức **Nặng / Nhẹ / Đạt sẵn** trước khi vẽ; màn đã đạt không sửa chỉ để trông khác.
   - Màn có sẵn: ghi **3 điểm bản cũ phải giữ** trước khi vẽ cột đề xuất, đánh dấu đúng chỗ. Muốn bỏ một điểm → đưa vào "Cần chốt".
6. **DỪNG, chờ duyệt.** Không sửa file sản phẩm khi chưa được duyệt, trừ khi người dùng bảo bỏ qua.
7. **Code 1:1.** Thành phần dùng chung trước, rồi từng trang. Chỉ token. Giữ hợp đồng nghiệp vụ: API, route, state, `data-testid`, analytics. Chọn cách sửa rẻ nhất: Xoá → phần tử gốc → token sẵn → sửa giá trị → mới viết wrapper.
8. **Nghiệm thu** (đường `nghiem-thu`): kiểm máy ở 1440 / 1280 / 768 / 390, Sáng / Tối, đủ trạng thái, Tab thật; **subagent** ngữ cảnh mới chấm bằng đường `ra-soat`: mức 4 → CHẶN, mức 3 hoặc vi phạm Sàn → SỬA. Giao khi cổng ĐẠT **và** Q ≥ 80; so trang thật với bản đã duyệt; test đúng phạm vi file vừa sửa. "Đã sửa" chỉ tính khi thấy trên ảnh chụp mới.
9. **Học có chọn lọc** (`references/hoc-chon-loc.md`): sau khi người dùng duyệt, từ chối, sửa, hoặc lỗi lặp lại. ≤ 3 luật mỗi lượt, đúng tầng, ghi CHANGELOG, đồng bộ bản chép, báo một dòng.

## Luật cứng

| Luật | Cụ thể |
|---|---|
| Phông tiếng Việt | Có subset `vietnamese` và được tải thật. Poppins, DM Sans, Outfit, Sora, Lato, Rubik, Satoshi **không** có. Ô một dòng bị cắt: line-height ≥ 1.4 (12px: 1.5); CHỮ HOA dấu chồng: `overflow-x: clip` hoặc `padding-block ≥ 0.25em`. |
| Tương phản | Chữ 4.5:1, chữ lớn 3:1; viền ô nhập, icon mang nghĩa, vòng focus, đoạn biểu đồ 3:1; mọi theme, mọi nền, kể cả placeholder. Không alpha / `opacity` trên chữ. Chọn bậc màu theo số đo (`do-tuong-phan.mjs`), không theo tên "600". |
| Màu bốn nghĩa | Màu nhấn = bấm được · đỏ = lỗi / cần chú ý · xanh lá = thành công / tăng tốt · còn lại trung tính. Trạng thái = nền nhạt + chữ đậm + chữ / icon. [app]: màu ở dữ liệu và hành động, không ở khung. |
| Icon một bộ | Cùng nét, cỡ 16 / 20 / 24, `currentColor`; outline mặc định, filled = đang chọn; không emoji. Nút chỉ có icon phải có tên tả hành động ("Xoá đơn"). |
| Bàn phím, focus | Phần tử gốc (`button`, `a`, `input`, `dialog`, `popover`), không `div onClick`. Vòng `focus-visible` ≥ 2px, cấm `outline:none` trơn; thanh dính không che focus. Handler Enter kiểm bộ gõ: `e.isComposing \|\| e.keyCode === 229`. |
| Vùng bấm | Sàn 24×24; 44×44 cho nút chính, CTA [mkt], `pointer: coarse`, nút đóng lớp phủ; khe ≥ 8. Kéo-thả luôn có lối một nhấp ("Chuyển tới…", ↑/↓). |
| Một nút chính mỗi vùng | Tối đa 2 nổi bật khi ngang hàng (khác kiểu, cùng cỡ). Nút phá huỷ không là nút chính. Chân modal / panel: căn phải, nút chính ngoài cùng phải. |
| Form | Một cột. Nhãn trên ô, luôn hiện; placeholder không thay nhãn. Kiểm khi rời ô; lỗi cạnh ô, nói cách sửa, giữ dữ liệu; gửi lỗi → khung tóm tắt nhận focus. `aria-invalid="false"` sẵn, gắn ID lỗi vào `aria-describedby` chỉ khi đang lỗi. Không chặn dán; `autocomplete` đúng (`username webauthn`, `one-time-code`). |
| Bảng dữ liệu | Hàng 32 / 40 / 48. Số căn phải + `tabular-nums`, đơn vị ở tiêu đề cột. Tiêu đề dính. Chọn nhiều → thanh "N đã chọn". ≥ 3 hành động hàng → "⋯". |
| Xác nhận theo hệ quả | Thấp → làm ngay + Hoàn tác. Vừa → hộp thoại nêu đối tượng + số lượng / số tiền, nút ghi kết quả. Cao → gõ để xác nhận. Tiền / ghi sổ / nộp bài → bước Xem lại. |
| Toast | Không nút: 5–8 s, dừng khi hover / focus. Có nút hoặc báo lỗi → không tự ẩn. `role="status"`, không dời focus. Lỗi form không chỉ nằm ở toast. |
| Đủ trạng thái | Mỗi vùng dữ liệu có tải (khung xương đúng bố cục) · trống (một hành động) · lỗi (trong khối + Thử lại) · không quyền. Chờ < 1 s: không chỉ báo; 1–10 s: spinner kèm chữ / khung xương; > 10 s: thanh %, Huỷ. |
| Chữ đủ, số đủ | Không cắt tiền, ngày, trạng thái, mã. Tiền viết đủ (`12.500.000 ₫`), không `12,5tr`. "…" chỉ khi có lối xem đủ. Chừa 30–40% chiều dài cho bản dịch. |
| Nội dung thật | Không bịa số liệu, lời chứng thực, logo khách, JSON-LD. Lỗi tải không hiện thành màn trống; tổng không tính từ một trang phân trang; dữ liệu cache không gắn "Trực tiếp"; không có request thật thì không báo "thành công". |
| Điều hướng | [app] bên trái, [mkt] trên header. Desktop không giấu điều hướng chính sau ☰. Cây ≤ 4 tầng. Mục hiện tại ≥ 2 tín hiệu + `aria-current`. Lọc / tab nằm trong URL. |
| Chuyển động | Chỉ `transform` / `opacity`; cấm `transition: all`. [app] 150–250 ms, [mkt] 300–500 ms. Luôn có `prefers-reduced-motion`. |
| Chỉ token | Không hex thô, `text-[13px]`, `bg-[#..]`, `z-[..]` trong component. Màn chỉ ghép thành phần thư viện; thiếu thì thêm vào thư viện. |
| Responsive | Dùng được ở 320 px (bảng được miễn, khung quanh bảng thì không). `dvh`, `overflow-x: clip`. |
