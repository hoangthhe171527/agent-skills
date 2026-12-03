# Tự đánh giá độ hoàn thiện — `uiux-web` 2.0.0 (2026-11-27)

Người soát cuối, ngữ cảnh mới. Mức: **Cao** = luật chính có số đo thật trong skill (script / render / sản phẩm) và đã chạy thử · **Khá** = căn cứ A / B / C đọc tận gốc, có chạy thử một phần hoặc số đo một phần · **Trung bình** = chủ yếu tài liệu (C / E), chưa đo trên trang thật. Bằng chứng: **đã đo** (số đo do skill tự làm) · **đã chạy thử** (áp lên trang thật) · **chỉ tài liệu**.

Không phần nào được ghi Cao chỉ vì căn cứ là WCAG: WCAG nói ngưỡng, không nói skill áp ngưỡng đúng.

## Lõi

| Phần | Mức | Bằng chứng | Còn thiếu để lên mức tiếp |
|---|---|---|---|
| Màu: token, tương phản, theme hc, `data-*` | **Cao** | đã đo: `do-tuong-phan` 332 cặp × 4 theme, 0 trượt; cách tính khớp Chrome 172 giá trị (≤ 1/255); 8 series ΔE00 ≥ 11 khi mù màu; đã chạy thử trên omni-flow (`ink-muted` 4.1–4.3 bắt được) | Đo trên ≥ 2 `DESIGN.md` gói khác ngoài token mặc định; theme hc chưa chụp trên trang thật (`prefers-contrast: more`) |
| Chữ: line-height tiếng Việt, phông | **Cao** | đã đo: render Chrome / Windows, 7 phông × 12–32px × 400 / 600; ảnh `bang-chung/lh-vi-*` | Chưa đo macOS / iOS Safari (render dấu khác); chưa đo phông serif, phông số / mã; ngưỡng thang chữ [app] (14 gốc, ≤ 3 cỡ) vẫn chỉ tài liệu |
| Bố cục, responsive, mật độ | **Khá** | đã chạy thử: `chup-do` 4 khổ × 2 theme trên 3 trang (bắt `cat-mep` 768, tràn thẻ); số thang / mốc từ M3, Carbon, Atlassian (C) | Chưa có số đo mật độ (compact / chuẩn / thoáng) trên trang thật; mốc 600 · 840 · 1200 · 1600 chưa kiểm trên trang dựng theo skill |
| Trợ năng (09) | **Khá** | đã chạy thử: `ban-phim` Tab ×45 trên 3 trang (bắt `khong-ten` SVG Recharts, vòng focus bị cắt); `chup-do` tương phản tính toán; luật từ WCAG 2.2 / APG (A) | Chưa nghe thật NVDA / VoiceOver (ghi "chưa kiểm" ở thử thật); Esc / trả focus của lớp phủ chưa kiểm bằng máy; chưa đo phóng 200% / reflow 320 trên trang thật |
| Form · bảng · thành phần (04, thanh-phan 1–4, 66 thẻ) | **Khá** | chỉ tài liệu cho phần lớn thẻ (Carbon / Polaris / NN/g / Baymard · B–C); đã chạy thử DataTable, KpiCard, ChartCard trên omni-flow (sinh luật `nowrap`, tiền đủ, `accessibilityLayer`) | Dựng ≥ 1 form dài + 1 lớp phủ theo thẻ và chấm bằng thang 2; ảnh lớp phủ đang mở (thiếu ở thử thật → GIẢM CẤP); số modal S / M / L vẫn [nhớ] Atlassian |
| Tương tác liên màn (16: xác nhận, lọc, chọn nhiều, nhập / xuất, phiên) | **Trung bình** | chỉ tài liệu (NN/g · B, Carbon / Cloudscape / PatternFly · C); trạng thái lọc trong URL chưa kiểm bằng máy | Chạy thử một luồng xác nhận + Hoàn tác và một luồng lọc trên trang thật; kiểm URL giữ lọc bằng script |
| Trạng thái (08) | **Khá** | đã chạy thử: `--trang-thai tai\|trong\|loi\|khong-quyen` chặn API qua CDP — K1 đủ 4, K4 được 2 | Giả lập được cho trang không có API riêng; thời gian chờ (1 / 10 s) chưa đo |
| Chuyển động (07) | **Trung bình** | chỉ tài liệu (D); `chup-do` chỉ bắt chữ kẹt khi giảm chuyển động | Đo thời lượng thật (150–250 ms) bằng script — hiện ghi "không kiểm được bằng máy" |
| Icon (17, icon-nghiep-vu) | **Khá** | đã đo tên: 327 lượt tên Lucide 1.82.0 + Material Symbols, 0 sai; quy chuẩn cỡ / nét từ HIG, Carbon (C) | Chưa có script bắt trộn bộ icon / sai cỡ trên trang; chưa chạy thử |
| Chống slop, premium (14, 15) | **Trung bình** | `do-tinh` 62 luật engine, nhưng đo 27/11: trên `.tsx` gần như mù; chế độ URL có dùng được; lớp premium chỉ tài liệu (E) | Fixture slop cho chế độ URL; một lần áp lớp premium đo trước / sau bằng thang 2 |
| Hiệu năng, SEO (10) | **Trung bình** | chỉ tài liệu (web.dev · C) | Chạy Lighthouse / CWV trên một trang [mkt] dựng theo skill |
| Quy trình (12) + chấm điểm (11, thang 2) | **Khá** | đã chạy thử: đủ bước 8 trên 3 trang omni-flow, 3 lượt (A phiên chính, B + C subagent), hiệu chỉnh 6 công thức → Q 78 / 65 / 63 khớp cảm nhận ±5 | Thang 2 bậc E: 3 trang, một người gán tiêu chí, X2 bão hoà; cần ≥ 6 trang + 2 người gán độc lập; chưa có trang nào đi trọn bước 0 → 8 (artifact → duyệt → code) rồi đạt cổng ĐẠT + Q ≥ 80 |
| Gói thương hiệu (13, `goi/viomni.md`) | **Khá** | Viomni rút từ `DESIGN.md` + code omni-flow; đã chạy thử (thử thật 27/11 trên chính sản phẩm này) | 3 câu "Cần chốt" còn mở (nền tối, huy hiệu chuông, phông); chưa có gói thương hiệu thứ hai để kiểm đặc tả `DESIGN.md` |

## Gói ngành

| Gói | Trạng thái | Mức | Bằng chứng | Còn thiếu |
|---|---|---|---|---|
| `ecom` | Thử | **Khá** | Baymard / NN/g · B; đã đo 5 cửa hàng công khai (PLP 4, PDP 3) | Dựng ≥ 3 trang đạt ≥ 80 (→ Ổn định); checkout chưa đo (cần giỏ); quy định giá VN chưa tra |
| `giao-do-dat-cho` | Thử | **Khá** | Baymard travel · B; đã đo 6 site (kết quả 4, chi tiết 3) | Luồng đặt / thanh toán chưa đo (cần đăng nhập); giá tổng gồm phí bị thực tế bác 3/4 — luật giữ, chưa có số đo hiệu quả |
| `xa-hoi-chat` | Thử (A, B) / Nháp (A2, D) | **Khá** (A, B) · **Trung bình** (A2, D) | WCAG · A cho luật chính; đã đo 5 site (sidebar + feed 4/4, thời gian 3/3) | Masonry, kiểm duyệt chưa đo; `role=feed` bác 3/4 |
| `fintech` | Thử | **Trung bình** | luật chính A (WCAG 3.3.4 / 3.3.7 / 3.3.8) + B; chỉ tài liệu | Chụp đo ≥ 3 sản phẩm (cần đăng nhập) |
| `erp-b2b` | Thử | **Trung bình** | A / B cho chứng từ + Fiori đã xác minh qua SAPUI5 (25 luật → C); chỉ tài liệu | Chụp đo ≥ 3 ERP web thật; trang Fiori gốc vẫn 403 |
| `y-te` | Nháp | **Trung bình** | [ATNB] từ NHS CUI / ISMP / NIST (C, Sàn theo qđ 34c); đo 5 site công khai chỉ bài + đặt lịch | Lõi lâm sàng / cổng bệnh nhân chưa đo; chưa có nguồn Bộ Y tế; ngưỡng câu tiếng Việt E |
| `lms` | Nháp | **Trung bình** | WCAG · A cho video / bài kiểm tra; đo 4 site (trang khoá + bài) | Sổ điểm, trình học sau đăng nhập chưa đo; không có nghiên cứu B |
| `du-an-cong-viec` | Nháp | **Trung bình** | Atlassian DnD, PatternFly (C); đo 3 bảng + 1 trang việc | Gantt chưa có nguồn; ≥ 3 sản phẩm sau đăng nhập |
| `crm` | Nháp | **Trung bình** | SLDS đọc repo (C); HubSpot gián tiếp (E); chỉ tài liệu | Chụp đo ≥ 3 CRM; thử StagePath với NVDA / VoiceOver |
| `inbox-cskh` | Nháp | **Trung bình** | WCAG / ARIA (A), Garden (C); chỉ tài liệu | Chụp đo ≥ 3 sản phẩm; Alt+F10 chưa thử với trình đọc màn hình |
| `kho-pos` | Nháp | **Trung bình** | Fiori đã xác minh (C), Cloudscape (C); POS không nguồn chính thức | Nguồn POS; chụp đo |
| `nhan-su` | Nháp | **Trung bình** | Cloudscape, PatternFly (C); tuyển dụng / đánh giá E | Chụp đo; nguồn tuyển dụng, sơ đồ tổ chức |
| `quan-tri-saas` | Nháp | **Trung bình** | Cloudscape (C); chỉ tài liệu | Chụp đo ≥ 3 khu quản trị |

Không gói nào **Cao**: chưa gói nào có ≥ 3 trang dựng theo gói đạt cổng ĐẠT + Q ≥ 80 (điều kiện Ổn định).

## Script

| Script | Mức | Bằng chứng | Còn thiếu |
|---|---|---|---|
| `do-tuong-phan.mjs` | **Cao** | đã chạy 27/11 (soát cuối): `token.md` 332 cặp, 0 trượt; khớp Chrome ≤ 1/255 | Chưa có ca hồi quy trong `chay-kiem` (CSS có cặp trượt → exit 1) |
| `kiem-token.cjs` | **Cao** | `chay-kiem` 13 ca bắt + 0 báo nhầm (đạt); đã chạy trên `omni-flow/src` (11 báo nhầm → 0) | Fixture `.vue` / `.svelte` |
| `chup-do` (+ `lib/*`) | **Khá** | đã chạy thử 3 trang: bỏ sót 7 → 0, báo nhầm 8 → 2; fixture `app-shell.html` (`-Chrome`) | Soát cuối không chạy `-Chrome` (theo yêu cầu); còn 2 báo nhầm WARN; đo trong khung template vẫn tính < 44 ở cửa sổ 390 |
| `ban-phim.mjs` | **Khá** | đã chạy thử 3 trang (Tab ×45) | Không thay được nghe trình đọc màn hình; chưa có fixture |
| `dang-nhap.mjs` · `mo-trang.mjs` | **Khá** | đã chạy thử trên omni-flow cục bộ | Form đăng nhập nhiều bước / SSO chưa thử; chưa có fixture |
| `do-tinh.ps1` | **Trung bình** | `chay-kiem` 12 ca (đạt); đo 27/11: chế độ nguồn `.tsx` gần như mù (0 lỗi ≠ sạch) | Dùng chế độ URL làm mặc định cho SPA; fixture URL |
| `detect-context.mjs` | **Trung bình** | dùng ở bước 1 các phiên trước; không có ca trong `chay-kiem` | Fixture repo mẫu (Tailwind v3 / v4, shadcn, mobile) |
| `tests/chay-kiem.ps1` | **Khá** | 27 / 27 đạt (soát cuối, không Chrome) | Thêm ca cho `do-tuong-phan`, `detect-context`, `ban-phim` |

## Tóm tắt

- **Cao (4)**: màu / token, line-height tiếng Việt, `do-tuong-phan`, `kiem-token` — đều có số đo do skill tự làm.
- **Khá**: phần lớn lõi có chạy thử trên 3 trang omni-flow; quy trình + thang 2 đã chạy đủ một lần nhưng hiệu chỉnh bậc E.
- **Trung bình**: tương tác liên màn, chuyển động, hiệu năng / SEO, chống slop, 10 / 13 gói ngành — chỉ tài liệu hoặc đo một phần.
- Việc đáng làm nhất để lên mức: (1) một trang đi trọn bước 0 → 8 tới cổng ĐẠT + Q ≥ 80; (2) chấm ≥ 6 trang với 2 người gán tiêu chí để hiệu chỉnh lại thang 2; (3) nghe thật NVDA trên một trang [app]; (4) chụp đo sau đăng nhập cho các gói Nháp (cần tài khoản demo).
