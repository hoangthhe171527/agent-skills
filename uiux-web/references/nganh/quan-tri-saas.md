# Gói ngành: Quản trị SaaS (tổ chức, người dùng, gói cước)

Trạng thái: **Nháp** — luật chính từ Cloudscape (delete 3 mức, table view, filter patterns, density — C), PatternFly (status & severity, notification drawer — C), lõi (WCAG 3.3.4 · A; luật bảo vệ người tiêu dùng · A ở K14), NIST SP 800-63B (thời hạn phiên — [tìm]). **Ma trận quyền, gói cước & hoá đơn, khoá API: chưa có nguồn chính thức đọc được — đề xuất E** (khoá API dựa quan sát [nhớ]). Chưa chụp đo sản phẩm thật. Chụp đo 27/11: phần lõi chưa đo được vì cần đăng nhập — giữ trạng thái (`nghien-cuu/do-san-pham-nganh-2711.md` §7). Khổ 1440.

Đọc khi: dựng khu quản trị của một sản phẩm nhiều người dùng: thành viên, vai trò / quyền, gói cước & thanh toán, nhật ký kiểm toán, tích hợp / khoá API, cài đặt thông báo, cài đặt tổ chức / bảo mật, xoá tổ chức. Đổi tổ chức → 16 §15; trang giá công khai → K14.

## 1. Nhận diện + nhánh

Dấu hiệu: người dùng là **quản trị viên** của một tổ chức trong sản phẩm; việc ít nhưng hệ quả lớn (mất quyền truy cập, mất dữ liệu, mất tiền); nằm sau "Cài đặt" / menu tài khoản.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Người dùng & phân quyền** | Thành viên, lời mời, vai trò, nhóm | K1 thành viên · Ma trận quyền | Không để tổ chức mất quản trị viên cuối |
| **B. Gói cước & thanh toán** | Gói, chỗ, mức dùng, hoá đơn | K5 Thanh toán | Tiền: Xem lại khi đổi gói; luật người tiêu dùng |
| **C. Nhật ký kiểm toán** | Ai làm gì lúc nào | K1 chỉ đọc | Lọc thuộc tính + bộ lọc lưu; không sửa |
| **D. Tích hợp & khoá API** | Ứng dụng kết nối, webhook, khoá | K1 + K3 modal | Bí mật hiện một lần |
| **E. Cài đặt tổ chức & bảo mật** | Tên, miền, SSO, MFA, phiên | K5 | Đổi chính sách ảnh hưởng mọi người |
| **F. Xoá & dữ liệu** | Xoá tổ chức, xuất dữ liệu | K5 DangerZone | Xoá 3 mức; gõ để xác nhận |

## 2. Người dùng & việc chính

- **Quản trị tổ chức** (ít, theo đợt): mời / gỡ người, đổi vai trò, xem nhật ký khi có sự cố, tạo / thu hồi khoá.
- **Chủ sở hữu / người trả tiền**: đổi gói, thêm chỗ, cập nhật thẻ, tải hoá đơn, huỷ gói.
- **Quản trị bảo mật**: bật SSO / MFA, đặt thời hạn phiên, rà nhật ký đăng nhập thất bại.
- Việc chính trang đầu khu quản trị: **Thành viên** (mời người là việc đầu tiên của tổ chức mới).

## 3. Điều hướng

- Theo K5: LocalNav trái — Tổ chức · Thành viên · Vai trò · Thanh toán · Tích hợp · Nhật ký · Bảo mật · Thông báo; mỗi mục một trang, một URL. Vào từ menu tài khoản / "Cài đặt" (`01-dieu-huong.md`; thứ tự topbar, "Đăng xuất" cuối menu đã ở 01).
- Ngữ cảnh tổ chức luôn hiện (16 §15); khu quản trị ẩn với người không có quyền (qđ 4).
- Việc khẩn của quản trị (thẻ sắp hết hạn, vượt hạn mức, tích hợp lỗi) → Banner trên khu quản trị, không chỉ trong NotificationDrawer.

## 4. Trang chủ chốt

### Thành viên · [app] → K1
- PageHeader "Thành viên · 48" + nút "Mời thành viên" → VariantSelect / chip (Hoạt động · Đã mời · Bị khoá) → bảng: tên + email · vai trò · nhóm · trạng thái · đăng nhập cuối · "⋯" (Đổi vai trò · Gửi lại lời mời · Khoá · Gỡ khỏi tổ chức).
- Mời → Modal M (qđ 20): ô email nhiều giá trị (dán danh sách được, kiểm từng email, báo email đã là thành viên) · vai trò · (nhóm) · Gửi lời mời (n).

### Chi tiết thành viên · [app] → K2
- RecordHeader (tên, email, vai trò, trạng thái) → tab Quyền · Phiên & thiết bị · Nhật ký của người này. Hành động: Đổi vai trò · Đặt lại MFA · Đăng xuất mọi phiên · Khoá · Gỡ (cuối, `danger`).

### Vai trò & quyền · [app] → **KHUÔN MỚI: Ma trận quyền** (E)
- Bảng quyền (hàng, nhóm theo miền) × vai trò (cột), ô checkbox có nhãn "Vai trò Kế toán: Xem hoá đơn"; vai trò có sẵn chỉ đọc → "Nhân bản để sửa"; cột tên quyền dính trái; mô tả quyền một dòng. Lưu thay đổi → Xem lại: quyền thêm / mất + số người bị ảnh hưởng.

### Thanh toán & gói cước · [app] → K5 (+ K14 cho so sánh gói)
- Gói hiện tại: tên · giá đủ / kỳ · đã / chưa gồm VAT · ngày gia hạn + số tiền kỳ tới → UsageMeter (chỗ "8/10", dung lượng, lượt API) → phương thức thanh toán → hoá đơn (K1: kỳ · số · số tiền · trạng thái · tải PDF) → Huỷ gói (cuối).
- Đổi gói: so sánh (K14) → **Xem lại**: giá mới, chênh tính theo ngày, ngày hiệu lực, mất tính năng gì → Xác nhận "<Việc> · <số tiền>".

### Nhật ký kiểm toán · [app] → K1 (chỉ đọc)
- Thời điểm tuyệt đối + múi giờ · người · hành động · đối tượng (link) · IP / thiết bị · kết quả · mức nghiêm trọng (chữ) → panel chi tiết sự kiện (trước → sau). Lọc thuộc tính (người, hành động, đối tượng, kết quả, thời gian; AND / OR / NOT) + VariantSelect ("Đăng nhập thất bại 7 ngày"); xuất theo bộ lọc.

### Khoá API & tích hợp · [app] → K1 + K3 modal
- Khoá: tên · phạm vi · 4 ký tự cuối · tạo bởi · dùng lần cuối · hạn → "Tạo khoá" (modal: tên, phạm vi, hạn) → **SecretRevealOnce**. Thu hồi = xác nhận đơn; thu hồi nhiều khoá đang dùng = TypeToConfirmDialog.
- Tích hợp: lưới thẻ (logo là thông tin chính) → trang kết nối: trạng thái · quyền đã cấp · đồng bộ lần cuối · lỗi + Thử lại · Ngắt kết nối.

### Cài đặt tổ chức & bảo mật · [app] → K5
- Tên, miền email, SSO, MFA bắt buộc, thời hạn phiên (không hoạt động · tuyệt đối), mặc định ngôn ngữ / múi giờ → **DangerZone** cuối: Chuyển chủ sở hữu · Xuất toàn bộ dữ liệu · Xoá tổ chức.

### Cài đặt thông báo · [app] → K5
- Bảng loại × kênh (trong app · email · đẩy) + "Không làm phiền" — luật → 16 §14.

## 5. Luật kiểm được

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Xếp mọi thao tác gỡ / xoá vào 3 mức (bảng dưới) trước khi vẽ; mức cao dùng TypeToConfirmDialog | 3 mức | [app] | Sàn (mức cao) / Chuẩn | Cloudscape delete · C; WCAG 3.3.4 · A; qđ 21a |
| Không gỡ / hạ quyền / khoá được chủ sở hữu hoặc quản trị viên cuối cùng; chặn tại chỗ + lý do + lối "Chuyển chủ sở hữu" | 0 tổ chức mồ côi | [app] | Sàn | an toàn dữ liệu · E |
| Đổi gói / thêm chỗ / đổi chu kỳ → Xem lại số tiền (chênh tính theo ngày), ngày hiệu lực trước khi xác nhận | — | [app] | Sàn | WCAG 3.3.4 · A |
| Giá trong khu thanh toán đủ kỳ + thuế; gia hạn tự động ghi ngày + số tiền kỳ tới (→ K14) | — | [app] | Sàn | luật bảo vệ người tiêu dùng · A |
| Huỷ gói tự làm được trong sản phẩm, không bắt liên hệ; Xem lại nói rõ mất gì, đến ngày nào, dữ liệu giữ bao lâu | — | [app] | Chuẩn | E |
| Xoá có tiền đề (tích hợp đang chạy, hoá đơn chưa trả, còn thành viên) → liệt kê và chặn trước khi cho gõ xác nhận | — | [app] | Chuẩn | Cloudscape delete · C |
| Đổi vai trò / quyền: Xem lại quyền thêm / mất + số người bị ảnh hưởng; tự hạ quyền mình → cảnh báo "Bạn sẽ mất quyền vào trang này" | — | [app] | Chuẩn | E |
| Bí mật (khoá API, webhook secret) hiện đủ **một lần** khi tạo + CopyButton + "Không xem lại được"; sau đó chỉ 4 ký tự cuối | 1 lần | [app] | Chuẩn | quan sát GitHub / Stripe [nhớ] · E |
| Xoay vòng khoá: tạo khoá mới trước, thu hồi khoá cũ sau (hai bước, không mất kết nối) | — | [app] | Chuẩn | E |
| Nhật ký kiểm toán chỉ đọc (không sửa / xoá từ giao diện); thời điểm tuyệt đối kèm múi giờ; lọc thuộc tính AND / OR / NOT + bộ lọc lưu | — | [app] | Chuẩn | Cloudscape filter patterns · C |
| Sự kiện bảo mật dùng thang *mức nghiêm trọng* 4–6 bậc, có chữ, tách khỏi thang trạng thái | 4–6 | [app] | Chuẩn | PatternFly status & severity · C |
| Bảng quản trị: phân trang hiện cả khi vừa một trang; không trộn phân trang với tải luỹ tiến; tuỳ chọn bảng: số dòng, cột hiện, thứ tự cột, cột dính | 4 tuỳ chọn | [app] | Chuẩn | Cloudscape table view · C |
| Thời hạn phiên cấu hình tách "không hoạt động" và "tuyệt đối"; người dùng cuối vẫn được cảnh báo + gia hạn (→ 16 §12) | 2 mốc | [app] | Chuẩn | NIST SP 800-63B [tìm] · C |
| Bật MFA bắt buộc / SSO / đổi thời hạn phiên: nói trước số người bị ảnh hưởng, ai bị đăng xuất, thời gian ân hạn | — | [app] | Chuẩn | E |
| Lời mời có hạn, trạng thái "Đã mời", Gửi lại · Thu hồi; email đã là thành viên báo tại ô | — | [app] | Chuẩn | E |
| Xoá tổ chức: lối "Xuất toàn bộ dữ liệu" đặt ngay trong hộp / trước bước xoá; nói rõ thời gian giữ dữ liệu sau xoá | — | [app] | Chuẩn | E |

**Ba mức gỡ / xoá** (Cloudscape · C; áp 16 §1):

| Mức | Tiêu chí | Ví dụ | Làm |
|---|---|---|---|
| Một chạm | Dễ tạo lại, không ảnh hưởng thứ đang chạy | Gỡ nhãn, gỡ thành viên khỏi nhóm, bỏ một thông báo | Làm ngay + Hoàn tác |
| Xác nhận đơn | Đang dùng nhưng không dây chuyền; khó tạo lại | Gỡ thành viên khỏi tổ chức, thu hồi một khoá, ngắt một tích hợp | Alert dialog nêu đối tượng + hệ quả |
| Gõ để xác nhận | Không đảo được, dây chuyền, trọng yếu | Xoá tổ chức, thu hồi nhiều khoá đang dùng, xoá toàn bộ dữ liệu | TypeToConfirmDialog (qđ 21a) |

## 6. Thành phần riêng

Lõi dùng ở đây: DataTable · VariantSelect · LocalNav · SettingRow · DangerZone · TypeToConfirmDialog · CopyButton · NotificationDrawer · ReviewSummary · StatusBadge.

**PermissionMatrix** (E) — bảng quyền × vai trò; checkbox có nhãn đầy đủ; cột vai trò có sẵn khoá + "Nhân bản để sửa"; đầu nhóm quyền thu / mở; đếm "12 / 40 quyền" mỗi vai trò.

**UsageMeter** — "8 / 10 chỗ" (số trước, tabular) + thanh mảnh; ≥ 80% → chữ `warning-ink` "Sắp hết chỗ" + lối Thêm chỗ; vượt → `danger-ink` + nói hệ quả (E cho ngưỡng 80%).

**SecretRevealOnce** — khối sau khi tạo khoá: giá trị đầy đủ (chữ đơn cách theo gói, chọn được cả chuỗi) · CopyButton · cảnh báo "Lưu ngay — bạn sẽ không xem lại được" · nút "Tôi đã lưu" đóng khối; đóng mà chưa chép → hỏi lại.

**AuditEventRow** — thời điểm tuyệt đối · người (avatar 24) · câu hành động "Lan đổi vai trò của Minh: Thành viên → Quản trị" · kết quả · mức (chữ); mở → panel trước → sau.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): thành viên `users` · mời `user-plus` · vai trò / quyền `shield-check` · gói cước / thẻ `credit-card` · hoá đơn `receipt` · nhật ký `scroll-text` · khoá API `key-round` · tích hợp `plug` · webhook `webhook` · bảo mật `lock-keyhole` · thông báo `bell` · cài đặt `settings` · xoá `trash` (`trash-2`).

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Chép giá trị: CopyButton, chữ hiển thị = chữ chép (thẻ CopyButton) | Bí mật hiện đủ chỉ một lần; sau đó hiển thị 4 ký tự cuối và **không** có nút chép | Khoá API, webhook secret, mã khôi phục | E (an toàn) |
| Lưới thẻ chỉ khi ảnh là thông tin chính (K1) | Danh mục tích hợp dạng lưới thẻ | Logo nhà cung cấp là dấu nhận chính, ≤ ~60 mục, có ô tìm | K1 (đúng điều kiện) |

## 8. Lỗi hay gặp

- Thu hồi khoá API đang dùng chỉ bằng "OK"; xoá tổ chức nằm giữa trang cài đặt.
- Gỡ được quản trị viên cuối cùng → tổ chức không ai quản lý.
- Đổi gói trừ tiền ngay không qua Xem lại; huỷ gói phải gửi email hỗ trợ.
- Nhật ký chỉ lọc theo ngày; thời điểm chỉ tương đối, không múi giờ.
- Khoá API hiện lại đầy đủ mỗi lần mở trang.
- Bật MFA bắt buộc làm cả tổ chức bị đăng xuất không báo trước.
- Ma trận quyền checkbox không nhãn (trình đọc chỉ nghe "checkbox, checked").

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Ma trận quyền, gói cước & hoá đơn SaaS, khoá API: không nguồn chính thức đọc được | Khuôn / thành phần ở §4, §6 (E); chụp đo ≥ 3 sản phẩm trước khi lên Thử |
| Luật VN về huỷ dịch vụ trực tuyến, hoá đơn điện tử SaaS | Huỷ tự làm được (an toàn hơn); hoá đơn theo mẫu hoá đơn điện tử hiện hành — đối chiếu văn bản trước khi thành luật |
| Quản trị viên cuối cùng (chỉ một nguồn E) | Giữ Sàn vì an toàn dữ liệu; tìm nguồn C |
| Ngưỡng cảnh báo mức dùng (80%) | E; gói thương hiệu / sản phẩm chỉnh |
| NIST 800-63B chỉ đọc qua tìm kiếm | Giữ Chuẩn; số phút do sản phẩm quyết |

## 10. Tham chiếu

- Tài liệu: Cloudscape (delete, delete with additional confirmation, table view, filter patterns, saved filter sets, content density) · PatternFly (status & severity, notification drawer, masthead) · Primer (saving) · NIST SP 800-63B (session — [tìm]) · WCAG 2.2 (3.3.4) · lõi K14 (giá). URL: `nghien-cuu/tl-ds-doanh-nghiep.md`.
- Sản phẩm để xem mẫu (chưa chụp đo): GitHub (organization settings), Stripe Dashboard, Google Workspace Admin, Slack admin, Atlassian admin, Vercel.
