# 00 · Đường đọc theo việc

Đọc bằng một lệnh, không mở từng chương: `node scripts/doc-muc.mjs <đường> --nganh=crm --khuon=K1 --the=18,20`. Script in đúng các mục ở bảng dưới, chia phần ≤ 28 KB; cuối mỗi phần có sẵn lệnh cho phần sau.

- `--nganh`: gói ngành của **đối tượng chính trên trang** (13 gói; phân vân thì `--them="nganh/README:Chọn gói"`). `--khuon`: khuôn trang K1–K22. `--the`: số thẻ thành phần có trên màn. Bỏ trống khuôn hoặc ngành thì script chỉ in lựa chọn; không cái nào hợp: `=khong`.
- Thiếu một mục lẻ (chương khác nhắc "`16-mau.md` §4"): `node scripts/doc-muc.mjs --them="16:4;08:5"`. Xem tiêu đề mục của một chương: `--muc-luc=16`.
- Không chạy được `node`: mở đúng file + mục trong bảng (`grep -n "^##"` rồi đọc theo khoảng dòng).
- Mỗi đường cộng `SKILL.md` ≤ 60 KB, chưa gồm gói thương hiệu (`DESIGN.md` của dự án; Viomni: `goi/viomni.md`). Việc thuộc hai đường: chạy đường chính, rồi `--them` mục còn thiếu của đường kia.
- Mục ghi theo đầu tiêu đề (`3` = "## 3. …"); `*` = cả file; `<the=18,20>` = mặc định khi không truyền.

## `man-app` · Màn [app] mới hoặc làm lại bố cục (danh sách, chi tiết, cài đặt, kanban, lịch…)

| File | Mục |
|---|---|
| `so-do-nhanh.md` | * |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |
| `02a-khuon-app.md,02b-khuon-mkt-nd.md` | <khuon> |
| `nganh/<nganh>.md` | 4 · 5 · 7 |
| `03-bo-cuc.md` | Soát nhanh |
| `04-thanh-phan.md` | 2 · 4 |
| `08-trang-thai.md` | 4 · Soát nhanh |
| `05-noi-dung.md` | Soát nhanh |
| `01-dieu-huong.md` | Soát nhanh |
| `09-tro-nang.md` | Soát nhanh |
| `14-chong-slop.md` | 3 |
| `thanh-phan-*.md` | <the=18,20,45> |

## `form` · Form, modal, panel, wizard, đăng nhập

| File | Mục |
|---|---|
| `so-do-nhanh.md` | * |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |
| `02a-khuon-app.md,02b-khuon-mkt-nd.md` | <khuon=K3> |
| `nganh/<nganh>.md` | 5 · 7 |
| `04-thanh-phan.md` | 2 · 4 |
| `16-mau.md` | 1 · 2 |
| `05-noi-dung.md` | 7 · Soát nhanh |
| `09-tro-nang.md` | 9 · Soát nhanh |
| `08-trang-thai.md` | Soát nhanh |
| `thanh-phan-*.md` | <the=5,6,17,25,27> |

## `hop-thu` · Hộp thư, chat, CSKH, hàng đợi phiếu

| File | Mục |
|---|---|
| `so-do-nhanh.md` | * |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |
| `02a-khuon-app.md` | K7 |
| `nganh/inbox-cskh.md` | 3 · 4 · 5 · 6 · 7 · 8 |
| `03-bo-cuc.md` | 4 · Soát nhanh |
| `01-dieu-huong.md` | 7 |
| `16-mau.md` | 2 · 6 |
| `08-trang-thai.md` | 1 · 8 · Soát nhanh |
| `09-tro-nang.md` | 7 · Soát nhanh |
| `thanh-phan-*.md` | <the=32,33,35,54> |

## `dashboard` · Dashboard, báo cáo, biểu đồ, KPI

| File | Mục |
|---|---|
| `so-do-nhanh.md` | * |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |
| `02a-khuon-app.md,02b-khuon-mkt-nd.md` | <khuon=K4> |
| `nganh/<nganh>.md` | 4 · 5 |
| `04-thanh-phan.md` | 7 |
| `06-mau-token.md` | 2 · 5 |
| `03-bo-cuc.md` | 7 · Soát nhanh |
| `05-noi-dung.md` | 5 · Soát nhanh |
| `08-trang-thai.md` | 1 · 8 · Soát nhanh |
| `14-chong-slop.md` | 3 · 5 |
| `15-lop-premium.md` | 3 |
| `thanh-phan-*.md` | <the=40,41,52,53> |

## `landing` · Landing, trang giá, công ty, blog, bài viết

| File | Mục |
|---|---|
| `so-do-nhanh.md` | * |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |
| `02b-khuon-mkt-nd.md,02a-khuon-app.md` | <khuon=K13> |
| `14-chong-slop.md` | 2 · 4 · 5 · 6 |
| `13-goi-thuong-hieu.md` | Biến thể phong cách |
| `03-bo-cuc.md` | 5 · 6 · Soát nhanh |
| `05-noi-dung.md` | 1 · 2 · Soát nhanh |
| `06-mau-token.md` | 2 |
| `07-chuyen-dong.md` | 1 · 5 |
| `10-hieu-nang-seo.md` | 2 · 8 |
| `11-cham-diem.md` | 9 |

## `danh-bong` · Làm đẹp, đánh bóng màn có sẵn, giữ bố cục

| File | Mục |
|---|---|
| `so-do-nhanh.md` | * |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |
| `11-cham-diem.md` | 1 |
| `14-chong-slop.md` | 2 · 3 |
| `15-lop-premium.md` | * |
| `03-bo-cuc.md` | 1 · 2 · 7 |
| `06-mau-token.md` | 2 · Soát nhanh |
| `07-chuyen-dong.md` | 3 · 5 |
| `nganh/<nganh>.md` | 8 |

## `ra-soat` · Rà soát, chấm điểm màn đang chạy

| File | Mục |
|---|---|
| `11-cham-diem.md` | * |
| `09-tro-nang.md` | 14 |
| `14-chong-slop.md` | 5 |
| `08-trang-thai.md` | Soát nhanh |
| `16-mau.md` | Soát nhanh |
| `12-quy-trinh.md` | Vòng sửa sau rà soát |
| `nganh/<nganh>.md` | 5 · 8 |

## `nghiem-thu` · Code theo artifact đã duyệt, kiểm máy, chấm trước khi giao

| File | Mục |
|---|---|
| `12-quy-trinh.md` | Bước 7 · Bước 8 · Vòng sửa sau rà soát |
| `11-cham-diem.md` | 2 · 3 · 6 · 7 |
| `scripts/README.md` | * |

Subagent chấm điểm chạy đường `ra-soat`.

## `thanh-phan` · Một thành phần dùng chung

| File | Mục |
|---|---|
| `04-thanh-phan.md` | 1 · 2 · 3 · 6 |
| `06-mau-token.md` | 9 |
| `03-bo-cuc.md` | 9 |
| `07-chuyen-dong.md` | 2 · 3 |
| `09-tro-nang.md` | 4 · 5 · 6 |
| `thanh-phan-*.md` | <the> |

## `luong` · Mẫu nhiều bước: xác nhận, lọc, nhập / xuất, quyền, hết phiên, thông báo

| File | Mục |
|---|---|
| `16-mau.md` | * |
| `08-trang-thai.md` | 5 · 6 · 10 |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |

## `dieu-huong` · Sidebar, topbar, menu, tab, breadcrumb, Ctrl+K

| File | Mục |
|---|---|
| `01-dieu-huong.md` | * |
| `03-bo-cuc.md` | 4 · 10 |
| `nganh/<nganh>.md` | 3 |
| `09-tro-nang.md` | 2 · 6 |
| `12-quy-trinh.md` | Bước 5 |
| `so-do-kit.md` | * |
| `thanh-phan-*.md` | <the=21,23,24,39> |

## `mau-chu` · Màu, token, nền tối, tương phản, phông, thang chữ

| File | Mục |
|---|---|
| `06-mau-token.md` | 1 · 3 · 4 · 6 · 7 · 8 · 8b |
| `token.md` | Màu · Chữ |
| `05-noi-dung.md` | 1 · 3 · 4 |

Kính (Liquid Glass): `--them="06:8c"`; khung điện thoại (`so-do-may.md`): `--them="so-do-may:*"`. Bảng đối chiếu hệ màu, file token DTCG, shadcn / Tailwind: `phu-luc-he-mau.md`, `phu-luc-token-dtcg.md`, `phu-luc-shadcn-tailwind.md`.

## `thuong-hieu` · Gói thương hiệu mới, DESIGN.md

| File | Mục |
|---|---|
| `13-goi-thuong-hieu.md` | * |
| `06-mau-token.md` | 2 · 7 |
| `05-noi-dung.md` | 4 |
| `17-icon.md` | 1 |

## `icon` · Chọn bộ icon, cỡ, icon theo nghiệp vụ

| File | Mục |
|---|---|
| `17-icon.md` | * |
| `icon-nghiep-vu.md` | * |

## `toc-do-seo` · Hiệu năng, SEO, metadata, chuyển động nặng

| File | Mục |
|---|---|
| `10-hieu-nang-seo.md` | * |
| `07-chuyen-dong.md` | 2 · 6 · 7 · 8 |

## Chỉ mở khi cần tra

`phu-luc-nen-tang-web-hien-dai.md` (API web mới, Baseline, bẫy trình duyệt, React / SSR, Tauri / Electron, Apple Pay WebView) · `phu-luc-shadcn-tailwind.md` (dự án shadcn / Tailwind) · `nganh/README.md` (chọn gói, sản phẩm lai nhiều gói) · `nghien-cuu/_quyet-dinh-gop.md` (hồ sơ "qđ n", đọc trước khi đảo một luật).
