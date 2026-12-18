# 01 · Điều hướng và kiến trúc thông tin

Mục đích: chọn khung điều hướng đúng nhánh và trả lời mọi lúc ba câu "tôi đang ở đâu · đi được đâu · quay lại thế nào".
Đọc khi: dựng vỏ ứng dụng (shell), sidebar, topbar, header marketing, breadcrumb, tab, Ctrl/⌘+K, thêm khu vực mới vào sản phẩm, rà soát điều hướng.

Điều hướng là giao diện của IA. Chốt IA (kê nội dung → nhóm → đặt nhãn → cây) **trước** khi chọn kiểu menu; chọn menu "cho đẹp" sẽ bóp méo IA.

## 1. Mô hình điều hướng theo nhánh

| Nhánh | Khung mặc định | Lối phụ | Không dùng |
|---|---|---|---|
| [app] | Sidebar trái (điều hướng chính) + topbar (tiện ích) + tab trang / local nav trong khu vực | Ctrl/⌘+K, breadcrumb (cây ≥ 3 tầng), trang bệ phóng `/apps` khi có nhiều ứng dụng con | Hamburger trên desktop; lặp cùng bộ mục ở thanh ngang và dọc |
| [mkt] | Header ngang (logo trái · 3–7 mục · 1 CTA phải) + footer | Mega menu (site lớn ≥ 2 tầng con), ô tìm (site nhiều nội dung), breadcrumb (ecom, tài liệu) | Menu xổ tầng 2; sidebar app cho site < 7 trang |
| [nd] | Header của site/app + mục lục bài (cột phải) + điều hướng cây tài liệu (cột trái) | Trước / Sau, breadcrumb, anchor heading | Ẩn mục lục sau icon trên desktop |

Mô hình cấu trúc (chọn theo việc, ghi vào bản IA): **bệ phóng** (`/apps` → ứng dụng con) · **liên thông** (sidebar toàn cục, đi đâu cũng được) · **cây** (cài đặt nhiều tầng + breadcrumb) · **tuần tự** (wizard: tiến độ + Quay lại / Huỷ, ẩn sidebar → 02 K6) · **danh sách ↔ chi tiết** (có Trước / Sau). Mọi màn sâu có **lối thoát** về điểm quen.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| [app] điều hướng chính bên trái; [mkt] trên header; tiện ích (tài khoản, trợ giúp, ngôn ngữ) ở topbar / góc phải; link phụ ở footer | — | [chung] | Chuẩn | NN/g menu-design · B; qđ 18 |
| Từ 840 px trở lên (mốc drawer, qđ 18a), điều hướng chính không nằm sau ☰ hay icon trơ | 0 mục chính bị ẩn | [chung] | Chuẩn | NN/g vertical-nav · B |
| Một trang tới được bằng ≥ 2 cách (menu, tìm, sitemap, link chéo), trừ bước trong một quy trình | ≥ 2 | [chung] | Sàn | WCAG 2.4.5 · A |
| Điều hướng lặp lại giữ cùng thứ tự trên mọi trang; cùng chức năng cùng nhãn + icon | — | [chung] | Sàn | WCAG 3.2.3, 3.2.4 · A |
| Lối trợ giúp (chat, liên hệ, FAQ) ở cùng vị trí tương đối trên mọi trang | — | [chung] | Sàn | WCAG 3.2.6 · A |
| Không dùng mẫu điều hướng lạ (chấm carousel làm menu, menu xoay, icon bí ẩn) | 0 | [chung] | Chuẩn | NN/g menu-design · B |
| Có skip link "Bỏ qua tới nội dung" (ẩn tới khi focus) và landmark `header` `nav` `main` `aside` `footer`; nhiều `nav` thì mỗi cái có `aria-label` | — | [chung] | Sàn | WCAG 2.4.1, 1.3.1 · A |

## 2. Kiến trúc thông tin

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Cây nội dung sâu tối đa 4 tầng tính từ mục cấp 1 | ≤ 4 | [chung] | Chuẩn | NN/g ia-vs-navigation · B; qđ 18 |
| Sidebar [app] tối đa 2 tầng; tầng 3 thành tab trang / bộ lọc trong trang | ≤ 2 | [app] | Chuẩn | Carbon UI shell · C |
| Không đặt luật cứng "7±2"; quá ~9 mục cấp 1 thì **nhóm** có tiêu đề, không cắt bớt | nhóm khi > 9 | [chung] | Chuẩn | NN/g vertical-nav · B |
| Nhãn dùng từ của người dùng, cụ thể, đưa từ khoá lên đầu; không biệt ngữ nội bộ, không lặp tiền tố ("Dịch vụ A, Dịch vụ B" → nhóm "Dịch vụ": A, B) | 0 biệt ngữ | [chung] | Chuẩn | NN/g menu-design · B |
| Nhãn không VIẾT HOA toàn bộ; icon không thay chữ ở điều hướng chính | — | [chung] | Chuẩn | NN/g · B |
| Một màn có một nhà trong cây; lối tắt được, bản sao không | 0 màn ở 2 nơi | [chung] | Chuẩn | NN/g · B |
| Mục điều hướng mở một màn, không phải anchor cuộn trong một trang dài ([app]) | — | [app] | Chuẩn | số đo 23 màn · B |
| Mục ít dùng xếp cuối nhóm; khu vực theo tần suất, không theo sơ đồ tổ chức công ty | — | [app] | Chuẩn | NN/g vertical-nav · B |

Đầu ra IA tối thiểu (danh mục nội dung, sitemap ≤ 4 tầng, mô hình điều hướng, bảng nhãn + từ đồng nghĩa) và khi nào chạy card sort / tree test → `12-quy-trinh.md`. Thêm một khu vực vào app đã có: tree test nhẹ cho vị trí + nhãn mới.

## 3. Sidebar [app]

Mô hình chuẩn cho app nghiệp vụ nhiều phân hệ (`ERP` / `SaaS`): **Sidebar 2 cấp dạng 2 cột liên tục (Dual-Rail)**.

```
┌─ Cột 1 (72px) ─┬─ Cột 2 (204px) ─────────────────────┐
│ [Logo 40×40]   │ Tên phân hệ · Tổ chức ▾             │
│ [Icon + Cấp 1] │ ─────────────────────────────────── │
│ [Icon + Cấp 1] │   Mục cấp 2 (chữ thường, không icon)│
│ ...            │   Mục cấp 2 đang chọn (nền tint)    │
│                │   Mục cấp 2                         │
│ ── ghim đáy ── │                                     │
│ [⚙ Cài đặt]    │ (khi chọn Cài đặt → 5 mục cấu hình) │
└────────────────┴─────────────────────────────────────┘
```

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| **Sidebar 2 cấp dạng 2 cột liên tục (Dual-Rail) & Cài đặt 3 tầng** — Cột 1 `72px` (icon 20px + nhãn cấp 1 dưới icon + `Cài đặt` ghim đáy) + Cột 2 `204px` (mục cấp 2 của phân hệ đang chọn, kể cả `Cài đặt`); nút thu gọn Cột 2 đặt ở góc trái Topbar (thay `☰` ở desktop `≥ 840px`). Khu vực `Cài đặt` có nhiều nhóm cấu hình dùng **menu 3 tầng dọc** (`208px` cột tầng 3 + Breadcrumb 3 tầng `Cài đặt › Cấp 2 › Cấp 3`), không dùng tab ngang dễ rớt dòng. *(Sai: 8 tab ngang rớt thành 2 hàng; Đúng: cột dọc 208px bên trái bảng)* | 72 + 204 (+ 208) | [app] | Chuẩn | 2026-12-18, Evovi ERP v2.6.0, góp ý người dùng · E |
| Dòng mục cao bằng `control-sm`–`control-md`; icon 16–20 cùng một bộ nét; nhãn `text-sm`; khoảng icon–nhãn `space-8` | 32–36 | [app] | Hoàn thiện | số đo 23 màn · B |
| Mục hiện tại có ≥ 2 tín hiệu thị giác (nền `selected` + đậm / icon đặc…) và `aria-current="page"` | ≥ 2 | [chung] | Sàn | NN/g · B; WCAG 1.4.1 · A |
| Nền mục đang chọn trung tính (`selected`); không sọc màu trái dày, không tô màu nhấn cả dòng | — | [app] | Hoàn thiện | số đo 23 màn (1/23 dùng sọc) · B |
| Sidebar cùng tông với vùng nội dung (`surface-1` cạnh `bg`); không sidebar tối / màu thương hiệu bão hoà cạnh nội dung sáng, trừ gói ghi rõ | 0/17 màn sáng làm vậy | [app] | Chuẩn | số đo 23 màn · B |
| Nhóm tách bằng khoảng trắng + tiêu đề nhóm; khi thu thành rail, tiêu đề nhóm thành vạch mảnh `line` | nhóm cách `space-16`–`space-24` | [app] | Hoàn thiện | số đo 23 màn · B |
| Rail: mỗi icon có tooltip khi hover **và** focus; nhãn vẫn trong DOM (ẩn thị giác); icon không đổi vị trí khi thu / mở | 0 icon trơ | [app] | Sàn | NN/g tooltip · B; WCAG 1.1.1, 4.1.2 · A |
| Nút thu / mở là `<button>` có tên + `aria-expanded`; phím tắt tuỳ chọn Ctrl/⌘+B | — | [app] | Sàn | WCAG 4.1.2 · A |
| Phần đang ẩn (nhóm thu, sidebar thu) dùng `inert` / `hidden`, không chỉ `aria-hidden`; thu nhóm chứa focus thì trả focus về nút nhóm | — | [app] | Sàn | WCAG 2.4.3 · A; qđ 18 |
| Nhóm con mở bằng click, có caret; không mở bằng hover | — | [app] | Chuẩn | NN/g menu-design · B; qđ 19 |
| Dưới tablet sidebar thành drawer (không thành rail): topbar 48–56 + nút "Menu" → ngăn trái có nhốt focus, Esc / chạm nền / đổi route là đóng | < 840 · ngăn 280–320 | [app] | Chuẩn | qđ 17, 18; số đo 23 màn |
| Ở 390 px sidebar không chiếm cố định > 30% bề rộng (thành drawer; drawer mở thì phủ, không đẩy nội dung) | ≤ 30% | [app] | Sàn | số đo 23 màn · B; WCAG 1.4.10 · A |
| Không dùng `role="menu"` / `menubar` cho điều hướng site; dùng `nav` + danh sách link, nhóm con là disclosure | — | [chung] | Sàn | APG disclosure · A |
| **Không cuộn dọc & không lặp tiêu đề trang** — cả Cột 1 lẫn Cột 2 nằm gọn trong viewport desktop (`scrollHeight <= clientHeight`, không thanh cuộn dọc); tiêu đề trang (`h1`) nằm một lần duy nhất trong Breadcrumb Topbar, không lặp `h1` thứ hai trong `<main>`. | ≤ 2 cấp · 0 cuộn dọc | [app] | Chuẩn | 2026-12-18, prototype Evovi ERP · E |

**Huy hiệu trên mục** (qđ 25): hàng đợi cần xử lý (Hộp thư, Chờ duyệt, Quá hạn) → **số** `text-xs` `ink-muted` căn phải, không nền đỏ; ≥ 1.000 → "999+". "Có mới" không cần đếm → chấm. Đỏ chỉ khi khẩn / lỗi. Không đếm tổng bản ghi ("Khách hàng 12.480" là sai). Ở rail: số → chấm. Số đổi → đọc qua `role="status"` kèm ngữ cảnh ("Hộp thư: 5 chưa đọc").

## 4. Topbar [app] · header [mkt] · footer

**Topbar [app]**: `▭ [☰ (chỉ khi hẹp)] [Breadcrumb] ······ [Ô tìm ⌘K] [Tạo (tuỳ)] [Trợ giúp] [Chuông] [Tài khoản]`

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Topbar cao 48–56, dính; khoá **cùng một chiều cao `--header-h` (`56px`)** qua cả 3 vùng đầu (Cột 1 logo · Cột 2 tiêu đề phân hệ · Topbar chính) với đường viền đáy chạy thẳng liền mạch (`0px` lệch bậc). Góc trái đặt nút thu gọn Cột 2 (`≥ 840px`, `☰` chỉ hiện `< 840px`), Breadcrumb mang tiêu đề `h1` duy nhất của màn (không lặp tiền tố tên app khi đã có Logo bên trái, không lặp `h1` dưới `<main>`). | 56px đều 3 vùng | [app] | Chuẩn | Carbon shell · C; Evovi ERP v2.6.0, góp ý người dùng |
| Ô tìm toàn cục **hiện sẵn** (không chỉ icon) kèm gợi ý phím `⌘K` / `Ctrl K` theo hệ điều hành; với app dày bảng nghiệp vụ đã có ô tìm gắn từng bảng, dùng phím tắt `⌘K`/`Ctrl K` ngầm để giữ Topbar thoáng | rộng ≥ 320 hoặc `⌘K` ngầm | [app] | Chuẩn | NN/g search-visible · B; Evovi ERP v2.6.0 |
| Chuông mở bảng nổi neo vào chuông, không chuyển trang; "Xem tất cả" mới sang trang → 16 §14 | — | [app] | Chuẩn | quy ước Gmail/Jira/Linear · D |
| Nút tài khoản: avatar + `aria-label` chứa đúng tên hiển thị; menu gồm hồ sơ, giao diện (sáng/tối/hệ thống), đổi tổ chức, đăng xuất (cuối) | — | [app] | Sàn (tên) / Chuẩn (menu) | WCAG 2.5.3 · A |
| Nút icon trên topbar có tên + tooltip; vùng bấm theo qđ 1 | ≥ 24 | [chung] | Sàn | WCAG 2.5.8 · A |
| Hai phần tử dính không chồng `top:0`; phần tử dính không che phần tử đang focus (`scroll-padding` → 09 §6) | — | [chung] | Sàn | WCAG 2.4.11 · A |
| **Tiện ích góc phải Topbar gọn vào Chuông + Avatar (`≤ 300px`, không cuộn)**: không bày nút Sáng/Tối hay Vai trò rời trên Topbar; gom Không gian làm việc (`Tổ chức + Chi nhánh` 1 hàng 2 cột), Đổi vai trò (1 hàng select), Giao diện (`Sáng\|Tối\|Hệ thống`), Cài đặt và Đăng xuất vào popover Avatar gọn không có thanh cuộn. *(Sai: danh sách vai trò dài ~540px có thanh cuộn; Đúng: popover gọn `≤ 300px`, không cuộn)* | ≤ 300px · 2 nút | [app] | Chuẩn | 2026-12-18, Evovi ERP v2.6.0, góp ý người dùng · E |

**Header [mkt]**: logo trái (link về trang chủ, `aria-label`) · 3–7 mục · 1 CTA nút riêng bên phải · đăng nhập là link phụ.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Header một dòng, chiếm ≤ ~1/10 màn đầu; dính khi trang > 2 màn cuộn | 56–80, mặc định 64–72 | [mkt] | Chuẩn | NN/g menu-design · B; số đo landing · D |
| Header trong suốt trên ảnh hero vẫn đạt tương phản chữ | ≥ 4.5:1 | [mkt] | Sàn | WCAG 1.4.3 · A |
| Dropdown đơn: 1 tầng, ≤ ~10 mục, mở bằng click, có caret | ≤ 1 tầng | [mkt] | Chuẩn | NN/g menu-design · B; qđ 18 |
| Mega menu: panel đè trang (không phủ kín màn), nhóm có tiêu đề, mỗi mục một lần, không form / ô tìm trong panel; mục cấp 1 có trang đích liệt kê đủ mục con | trùng mục = 0 | [mkt] | Chuẩn | NN/g mega-menus · B |
| Mega menu mở bằng hover: chờ 500 ms đứng yên, hiện ≤ 100 ms; giữ 500 ms sau khi rời, giữ khi đi chéo; vẫn mở được bằng click / Enter, Esc đóng | 500 / 100 / 500 | [mkt] | Chuẩn | NN/g mega-menus · B; qđ 19 |
| Điện thoại: ≤ 5 mục thì hiện thẳng; giấu thì nút có chữ "Menu" + icon, tách khỏi logo; ngăn mở toàn màn có nhốt focus | ≤ 5 | [mkt] | Chuẩn | NN/g hamburger · B |

**Footer [mkt]**: lối liên hệ, pháp lý (Chính sách bảo mật, Điều khoản — **Sàn** nơi luật sở tại đòi), sitemap rút gọn, mạng xã hội. Trang có footer quan trọng không dùng cuộn vô hạn (→ 16 §5). Footer là phần kết có thiết kế, không phải "trại link" 4 cột vô hạn.

## 5. Breadcrumb

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Breadcrumb thể hiện thứ bậc (không phải lịch sử), mục cuối là trang hiện tại không link + `aria-current="page"`, chỉ chứa mục có trang thật | — | [chung] | Chuẩn | NN/g breadcrumbs · B; APG · A |
| Chỉ dùng khi cây ≥ 3 tầng hoặc trang hay được mở từ link sâu; không dùng cho app phẳng 2 tầng hay luồng tuần tự | ≥ 3 tầng | [chung] | Chuẩn | NN/g · B |
| Trang nhiều cha: hiện một đường chuẩn | 1 | [chung] | Chuẩn | NN/g · B |
| Một dòng; > 4 mục thì rút giữa thành "…" (là nút mở danh sách); hẹp chỉ hiện "‹ Cấp cha" | 1 dòng | [chung] | Chuẩn | NN/g · B; D |
| [app] breadcrumb ở topbar hoặc ngay trên h1, cỡ `text-sm`, cấp cha `ink-muted`; không thay sidebar | — | [app] | Hoàn thiện | Carbon · C |
| Bọc `nav aria-label="Breadcrumb"` + danh sách có thứ tự; dấu phân cách là trang trí (CSS / `aria-hidden`) | — | [chung] | Sàn | APG breadcrumb · A |

## 6. Tab trang, tab nội dung, local nav

Hai thứ trông giống nhau nhưng khác bản chất:

| | **Tab trang** (điều hướng) | **Tab nội dung** (trong trang) |
|---|---|---|
| Đổi | URL / route (`/khach-hang/42/don-hang`) | Panel tại chỗ, không đổi route (có thể ghi `?tab=` để chia sẻ) |
| Markup | `nav` + link, mục hiện tại `aria-current="page"` | `role="tablist"` / `tab` / `tabpanel`, phím mũi tên |
| Dùng cho | Các mặt của một đối tượng (Tổng quan · Đơn · Hoạt động), khu vực con | Nhóm nội dung liên quan cùng ngữ cảnh, không cần so sánh |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không dùng tab ARIA (`role="tab"`) để đổi route; điều hướng dùng link | 0 | [chung] | Sàn | APG tabs · A; WCAG 4.1.2 |
| Không trộn tab trang và tab nội dung cùng kiểu trên một màn | — | [chung] | Chuẩn | NN/g tabs-used-right · B |
| Tab: một hàng, nhãn 1–2 từ, tab chọn ≥ 2 tín hiệu, tab chưa chọn vẫn đạt tương phản | 2–7 tab | [chung] | Chuẩn | NN/g · B; Carbon · C |
| Thiếu chỗ thì hàng tab cuộn ngang (có nút mũi tên / mép mờ báo còn), không xuống dòng, không giấu tab vào "Thêm" khi còn chỗ | — | [chung] | Chuẩn | Carbon · C |
| Tab mặc định là nội dung dùng nhiều nhất; không dùng tab khi người dùng cần so sánh giữa các tab, không dùng tab cho các bước (dùng stepper) hay để lọc (dùng segmented / chip) | — | [chung] | Chuẩn | NN/g · B; Carbon · C |
| Local nav nhẹ hơn điều hướng chính về thị giác, luôn hiện (không chỉ khi hover); ngang tối đa 2–3 tầng, sâu hơn thì chuyển cột trái | ≤ 3 tầng | [chung] | Chuẩn | NN/g local-navigation · B |
| Hero / ảnh lớn không đẩy nội dung chính và local nav xuống dưới màn đầu ở trang nội dung | — | [nd] | Chuẩn | NN/g local-navigation · B |

Phím và ARIA của tab, disclosure, menu button → `thanh-phan.md`.

## 7. Ctrl/⌘+K và phím tắt

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Ctrl/⌘+K và phím tắt chỉ là lối phụ; mọi lệnh làm được bằng UI thường | 0 lệnh chỉ có qua phím | [app] | Sàn | NN/g ui-accelerators · B; qđ 18 |
| Bảng lệnh có khi app ≥ ~20 màn / lệnh và có người dùng hằng ngày; tìm cả màn, đối tượng (bản ghi), lệnh; nhóm kết quả theo loại; gần đây ở đầu khi ô rỗng | ≥ ~20 | [app] | Chuẩn | NN/g · B; D |
| Mở tức thì, ô nhập giữ focus suốt; ↑↓ di chuyển, Enter chọn, Esc đóng và trả focus; có trạng thái "Không có kết quả cho '…'" | mở ≤ 100 ms | [app] | Sàn | APG combobox · A; WCAG 2.1.1 |
| Kết quả hiện phím tắt căn phải, kiểu chữ khác nhãn (`kbd`); từ đồng nghĩa trong bảng nhãn được tìm thấy | — | [app] | Chuẩn | NN/g · B |
| Tìm không dấu khớp có dấu ("nguyen" → "Nguyễn") | — | [chung] | Chuẩn | vi-VN · E |
| Không đè phím hệ thống / trình duyệt (Ctrl+C/V/A/P/F/L/T/W) | 0 | [chung] | Sàn | NN/g · B |
| Có bảng liệt kê phím tắt (mở bằng `?` hoặc từ menu Trợ giúp); phím tắt hiện trong tooltip và menu | — | [app] | Chuẩn | NN/g complex apps · B |

Phím một ký tự, phím trong danh sách, thao tác lặp → `16-mau.md` §10.

## 8. Quay lại, lịch sử, URL là trạng thái

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không chặn nút Back; Back đóng lớp phủ đang mở (modal, panel, ảnh phóng) thay vì văng khỏi trang | Back = Đóng | [chung] | Chuẩn | NN/g user-control · B; qđ 20 |
| Back từ chi tiết về danh sách khôi phục đúng bộ lọc, sắp xếp, trang / số mục đã tải và vị trí cuộn | 100% | [chung] | Sàn | Baymard return-same-place · B |
| Trạng thái người dùng muốn chia sẻ / quay lại nằm trong URL: bộ lọc, sắp xếp, trang, tab trang, truy vấn tìm, chế độ xem, bản ghi đang mở trong panel, ngày đang xem ở lịch | — | [app] | Chuẩn | số đo 23 màn · B; D |
| Trạng thái tạm (hover, menu đang mở, ô đang gõ dở) không vào lịch sử; đổi bộ lọc dùng `replaceState`, đổi trang / mở bản ghi dùng `pushState` | — | [app] | Chuẩn | D |
| Link thật là `<a href>`: mở tab mới được (Ctrl/⌘+click, chuột giữa), sao chép được; không dùng `onclick` trên `div` để chuyển trang | — | [chung] | Sàn | WCAG 4.1.2, 2.1.1 · A |
| Luồng tuần tự: Back trình duyệt = bước trước, không mất dữ liệu; sau khi gửi / thanh toán là cửa một chiều (thay route, Back không gửi lại) | — | [chung] | Sàn | NN/g · B; WCAG 3.3.4 · A |
| Đổi route: cập nhật `<title>` theo trang (Sàn); chuyển focus về h1 hoặc báo qua live region (Chuẩn, → 09 §2) | — | [app] | Sàn / Chuẩn | WCAG 2.4.2 · A; APG |
| Danh sách ↔ chi tiết có Trước / Sau giữa các bản ghi theo đúng bộ lọc đang áp | — | [app] | Hoàn thiện | Tidwell pyramid · E |

## 9. Điều hướng trang đọc dài [nd]

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Bài ≥ 3 heading cấp 2: có mục lục; ≥ 1200 là cột phải dính, đánh dấu mục đang đọc; hẹp hơn thì thu gọn đầu bài | ≥ 3 h2 | [nd] | Chuẩn | D |
| Tài liệu nhiều trang: cây trái (≤ 4 tầng, mở sẵn nhánh hiện tại) + mục lục phải + breadcrumb + Trước / Sau cuối trang | ≤ 4 | [nd] | Chuẩn | NN/g local-navigation · B |
| Heading có anchor sao chép được; link `#` nhảy tới không bị header dính che | — | [nd] | Chuẩn | WCAG 2.4.11 · A |
| Bài học trong [app]: cây khoá học (có trạng thái xong / đang học) + "Bài tiếp" cuối bài → `nganh/lms.md` | — | [nd] | Chuẩn | qđ 34 |

Khuôn trang bài → `02-khuon-trang.md` K17.

## Soát nhanh
- [ ] Đúng khung nhánh: [app] sidebar trái, [mkt] header, [nd] mục lục; desktop không giấu điều hướng sau ☰.
- [ ] Mục hiện tại: ≥ 2 tín hiệu + `aria-current`; cây ≤ 4 tầng, sidebar ≤ 2 tầng.
- [ ] Rail có tooltip hover + focus, phần ẩn `inert`; dưới 840 là drawer.
- [ ] Huy hiệu sidebar: số chỉ cho hàng đợi, không nền đỏ; rail → chấm.
- [ ] Ô tìm hiện sẵn + gợi ý ⌘K; mọi lệnh trong bảng lệnh có lối UI thường.
- [ ] Không `role="tab"` để đổi route, không `role="menu"` cho điều hướng site.
- [ ] Bộ lọc, trang, tab, truy vấn nằm trong URL; Back khôi phục đúng chỗ.
- [ ] Skip link + landmark; thanh dính không che focus.
- [ ] Trợ giúp cùng vị trí mọi trang; ≥ 2 cách tới một trang.
