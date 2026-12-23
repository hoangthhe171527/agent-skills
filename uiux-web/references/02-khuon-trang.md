# 02 · Khuôn trang — mục lục

Mục đích: mỗi trang thuộc một khuôn có số hiệu (K1…K22) để chương khác, gói ngành và artifact trỏ tới; chọn khuôn **trước** khi vẽ.
Đọc khi: dựng trang / màn mới, chọn bố cục cho artifact, rà soát một trang có sẵn, gói ngành cần kế thừa khuôn — tra K-số ở bảng dưới rồi mở đúng file.

Khuôn là **dàn gợi ý**: khối `( )` bỏ được, thứ tự đổi được khi việc chính của màn khác (ghi lý do ở `bo-cuc:`). Trang không khớp khuôn nào: xem có phải hai trang dính nhau không; không phải thì dựng bố cục riêng theo việc chính, vẫn giữ 5 trạng thái và luật Sàn.

Ký hiệu (dùng trong 02a, 02b): `[ ]` bắt buộc · `( )` tuỳ chọn · `▭` dính / cố định · `↓` cuộn. Số đo theo mật độ chuẩn (qđ 8). Tên thành phần → `thanh-phan.md`. Năm trạng thái nền (tải · trống · lỗi · không quyền · đủ) → `08-trang-thai.md`; khuôn chỉ ghi trạng thái **riêng**.

Cách trỏ: chương khác và gói ngành viết "02 K<n>" — tra bảng này; mục của khuôn trong file là `### K<n> · Tên`.

## Bảng khuôn

| K | Tên | Nhánh | File | Dùng khi |
|---|---|---|---|---|
| K1 | Danh sách + bảng | [app] | `02a-khuon-app.md` | Tập bản ghi cùng loại cần quét, lọc, so sánh, làm hàng loạt |
| K2 | Chi tiết bản ghi | [app] | `02a-khuon-app.md` | Một đối tượng có nhiều mặt (khách, đơn, hợp đồng, phiếu) |
| K3 | Tạo / sửa | [app] | `02a-khuon-app.md` | Tạo / sửa một đối tượng; modal / panel / trang theo số trường (qđ 20) |
| K4 | Dashboard | [app] | `02a-khuon-app.md` | Theo dõi / điều hành, một mục đích mỗi dashboard |
| K5 | Cài đặt | [app] | `02a-khuon-app.md` | Cấu hình tài khoản, tổ chức, ứng dụng |
| K6 | Wizard nhiều bước | [app] (+ [mkt]) | `02a-khuon-app.md` | Việc dài có thứ tự tự nhiên, ≤ 5 bước |
| K7 | Hộp thư 3 khung | [app] | `02a-khuon-app.md` | Hàng đợi hội thoại / phiếu xử lý lần lượt |
| K8 | Kanban | [app] | `02a-khuon-app.md` | Việc qua các trạng thái, cần thấy dòng chảy |
| K9 | Lịch | [app] | `02a-khuon-app.md` | Sự kiện / lịch hẹn / ca theo thời gian |
| K10 | Trống lần đầu / onboarding | [app] | `02a-khuon-app.md` | Khu vực chưa có dữ liệu; người dùng mới |
| K11 | Đăng nhập / đăng ký / quên mật khẩu | [app] + [mkt] | `02a-khuon-app.md` | Mọi luồng xác thực |
| K12 | Lỗi 403 / 404 / 500 | [app] + [mkt] | `02a-khuon-app.md` | Không quyền, không tồn tại, lỗi máy chủ |
| K13 | Landing | [mkt] | `02b-khuon-mkt-nd.md` | Trang có một việc chuyển đổi |
| K14 | Trang giá | [mkt] | `02b-khuon-mkt-nd.md` | Bảng gói, so sánh tính năng |
| K15 | Giới thiệu / công ty | [mkt] | `02b-khuon-mkt-nd.md` | Sứ mệnh, con người, liên hệ |
| K16 | Blog / danh sách bài | [mkt] | `02b-khuon-mkt-nd.md` | Danh sách bài viết công khai |
| K17 | Bài viết / tài liệu / bài học | [nd] | `02b-khuon-mkt-nd.md` | Đọc dài, có mục lục |
| K18 | Chi tiết sản phẩm (sản phẩm, lưu trú, tour) | [mkt] | `02b-khuon-mkt-nd.md` | Khách xem một món có giá rồi mua / đặt |
| K19 | Nhập mã | [app] | `02a-khuon-app.md` | Người dùng biết mã hoặc cầm máy quét — danh sách là thừa |
| K20 | Danh sách phân tích | [app] | `02a-khuon-app.md` | Cần thấy bộ lọc đổi phân bố trước khi xuống từng dòng |
| K21 | Cột linh hoạt | [app] | `02a-khuon-app.md` | Danh sách → bản ghi → bản ghi con liên tục, giữ ngữ cảnh |
| K22 | Lưới sửa | [app] | `02a-khuon-app.md` | Nhập / sửa nhiều ô một lượt trên lưới hàng × cột |

Khuôn riêng gói (chưa lên lõi; dùng ở ≥ 2 gói thì đề xuất đưa lên đây): Bản ghi CRM (biến thể K2) — `crm` · Feed, Lưới masonry — `xa-hoi-chat` · Danh sách ↔ bản đồ — `giao-do-dat-cho` · Hội thoại một cột — `inbox-cskh` · Làm bài có giờ — `lms` · Bán quầy — `kho-pos` · Sơ đồ tổ chức — `nhan-su` · Ma trận quyền — `quan-tri-saas` · Gantt — `du-an-cong-viec` · PatientBanner, Kết quả có khoảng tham chiếu, Đặt lịch theo lịch trống — `y-te`.

## Luật chung mọi khuôn

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi trang trả lời **một câu hỏi** trước; khối lớn nhất mang câu trả lời | 1 | [app] | Chuẩn | số đo 23 màn · B; qđ 11 |
| Mỗi trang đúng một `h1`; tiêu đề [app] là danh từ (không chào hỏi, không "Quản lý …") | 1 h1 · `text-xl`–`text-2xl` | [chung] | Sàn (1 h1) / Chuẩn | WCAG 1.3.1, 2.4.6 · A; số đo 23 màn |
| Đầu trang [app]: tiêu đề trái + ≤ 1 nút chính phải; dòng phụ (nếu có) nói về dữ liệu, không nói về giao diện | ≤ 1 nút chính | [app] | Chuẩn | qđ 5; số đo 23 màn |
| Việc làm nhiều nhất cách màn đầu một cú bấm | 1 click | [app] | Chuẩn | số đo 23 màn · B |
| Vùng nội dung có bề rộng tối đa + lề; chỉ khuôn chia khung (K7, K8, K9, bảng rộng) tràn toàn khung | max ~1440–1680 · lề `space-16`/`space-24` | [app] | Chuẩn | D |
| Lỗi một khối / một trang không làm sập vỏ (sidebar, topbar còn dùng được) → 08 §1 | — | [app] | Chuẩn | D · qđ 23 |
| Khối toàn màn dùng `dvh`, không `100vh` | — | [chung] | Chuẩn | qđ 17 |

## Soát nhanh
- [ ] Trang ghi rõ K-số (hoặc khuôn riêng gói); không khớp khuôn → tách trang.
- [ ] Một h1 danh từ, ≤ 1 nút chính ở đầu trang, câu hỏi chính nằm ở khối lớn nhất.
- [ ] Bề rộng tối đa + lề, trừ khuôn chia khung; khối toàn màn dùng `dvh`.
- [ ] Lỗi một khối không làm sập vỏ app.
- [ ] Soát riêng từng khuôn: cuối `02a-khuon-app.md` ([app]) và `02b-khuon-mkt-nd.md` ([mkt] / [nd]).
