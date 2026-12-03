# Gói ngành (web)

Gói ngành là **tầng giữa** của chuẩn: nằm giữa **lõi** (`01`–`17`, `thanh-phan.md`, `token.md` — đúng cho mọi web) và **gói thương hiệu** (`13-goi-thuong-hieu.md`, `goi/<ten>.md` hoặc `DESIGN.md` của dự án — các quyết định sắc thái). Gói ngành nói một ngành **dựng trang thế nào**: điều hướng gì, trang chủ chốt nào, luật nghiệp vụ nào kiểm được, thành phần riêng nào, và chỗ nào ngành được lệch lõi — chỉ qua **ngoại lệ có điều kiện**, có căn cứ.

Đọc khi: đã phân loại việc ở bước 4 của quy trình (`12-quy-trinh.md`: chọn nhánh + khuôn + gói ngành), trước khi dựng artifact.

Gói ngành không chứa màu, phông, bo góc, tên thương hiệu (tên sản phẩm thật chỉ ở mục Tham chiếu). Chỉ dùng tên token lõi (`token.md`). Cùng slug với `uiux-app-mobile/references/nganh/` để sản phẩm đa nền tảng nạp cặp gói cùng tên.

## Chọn gói

| Dấu hiệu nhận ra sản phẩm | Gói | Nhánh lõi chính |
|---|---|---|
| Làm việc cho một tổ chức trên chứng từ có số hiệu: báo giá, đơn, hoá đơn, phiếu thu / chi, đơn mua, lệnh sản xuất, phiếu duyệt; sổ, kỳ, ghi sổ; đổi công ty / chi nhánh | `erp-b2b.md` (chứng từ, kế toán / sổ quỹ, mua hàng, sản xuất, duyệt) | [app] |
| Lead, liên hệ, công ty, deal / cơ hội đi qua giai đoạn; pipeline bán hàng; hoạt động (gọi, email, lịch hẹn) với khách; chiến dịch | `crm.md` (bản ghi K2 + StagePath, pipeline K8, console) | [app] |
| Mặt hàng có SKU / mã vạch, tồn, vị trí, lô / HSD / serial, máy quét; nhập / xuất / chuyển / kiểm kê / nhặt / đóng gói; bán tại quầy | `kho-pos.md` (POS: Nháp, chưa có nguồn) | [app] (+ cảm ứng) |
| Đối tượng là người của tổ chức: hồ sơ, tuyển dụng, chấm công / ca, nghỉ phép, lương, đánh giá, sơ đồ tổ chức, khu "Của tôi" | `nhan-su.md` | [app] |
| Việc có người phụ trách + hạn + trạng thái; cùng tập việc xem bằng danh sách / bảng Kanban / lịch / timeline; bình luận, nhắc tên | `du-an-cong-viec.md` | [app] |
| Khu quản trị của chính sản phẩm: thành viên, vai trò / quyền, gói cước & thanh toán, nhật ký kiểm toán, khoá API / tích hợp, cài đặt tổ chức, xoá tổ chức | `quan-tri-saas.md` | [app] |
| Người bệnh / hồ sơ bệnh, y lệnh, thuốc, dị ứng, xét nghiệm, lịch khám, cổng bệnh nhân, khám từ xa | `y-te.md` (luật [ATNB] = Sàn) | [app] (+ [nd] bài sức khoẻ) |
| Nhân viên trả lời khách qua nhiều kênh; danh sách hội thoại / phiếu hỗ trợ + luồng tin + hồ sơ khách; hoặc ô hỏi trợ lý AI là việc chính | `inbox-cskh.md` | [app] |
| Khách chọn hàng rồi trả tiền: danh mục, bộ lọc, trang sản phẩm, giỏ, thanh toán | `ecom.md` (+ mục phụ Admin người bán; chứng từ / sổ → `erp-b2b`) | [mkt] duyệt + [app] giỏ / checkout |
| Học có tiến độ: khoá, bài, bài tập, kiểm tra, sổ điểm; vai học viên / giảng viên | `lms.md` | [app] + [nd] trình học |
| Tiền của chính người dùng: số dư, chuyển / nhận, thanh toán, đầu tư, sao kê | `fintech.md` | [app] (+ [mkt] trang công khai) |
| Đặt dịch vụ gắn nơi chốn + thời điểm: lưu trú, tour, vé, bàn, lịch hẹn, giao đồ | `giao-do-dat-cho.md` | [mkt] tìm / chi tiết + [app] đặt / quản lý |
| Bảng tin, lưới ảnh (masonry), bình luận, theo dõi, thông báo, cộng đồng / diễn đàn, kiểm duyệt | `xa-hoi-chat.md` | [app] |
| Landing, trang công ty, trang giá, blog | **Không phải gói ngành** — nhánh [mkt] / [nd] của lõi (qđ 34) | [mkt] / [nd] |
| Không khớp dòng nào | Chỉ lõi; ghi "chưa có gói ngành" trong artifact và xem §Gói còn thiếu | — |

### Sản phẩm lai (nhiều gói)

1. **Điều hướng toàn sản phẩm** (sidebar, mục đầu, ô tìm / Ctrl+K, chỗ đặt nút tạo, ngữ cảnh công ty) theo **gói chính** — gói của nơi người dùng quay lại hằng ngày (mục đầu sidebar / trang mặc định sau đăng nhập).
2. **Mỗi trang** theo gói của **đối tượng chính trên trang đó**. Ví dụ CRM / ERP có bán hàng: trang đơn hàng, sổ quỹ, duyệt → `erp-b2b`; tồn kho, phiếu nhập → `kho-pos`; khách, cơ hội → `crm`; chấm công, lương → `nhan-su`; thành viên, gói cước → `quan-tri-saas`; hộp thư khách → `inbox-cskh`; trang chuyển tiền / ví của chính người dùng → `fintech`; đào tạo nhân viên → `lms`; danh mục cho khách tự đặt → `ecom`; trang bình luận nội bộ dạng bảng tin → `xa-hoi-chat`.
3. **Ngoại lệ của một gói chỉ sống trong trang thuộc gói đó** — không lan (huy hiệu số + tạm tính của giỏ không biến chuông thành huy hiệu số; cuộn vô tận của bảng tin không áp vào danh sách đơn).
4. Hai gói đặt luật khác nhau trên **cùng một trang**: luật **an toàn hơn** thắng (xác nhận chặt hơn theo `16-mau.md` §Xác nhận theo hệ quả, tiền đủ hơn, ít tự động hơn, ít khẩn hơn). Về bố cục: gói của đối tượng chính.
5. Gói có quan hệ nền: `giao-do-dat-cho` dùng giỏ + thanh toán của `ecom` rồi thêm luật ngành; sổ quỹ ERP dùng `fintech` cho cách ghi tiền, `erp-b2b` cho chứng từ và duyệt; inbox gắn bản ghi CRM dùng `crm` cho cột ngữ cảnh.
6. **Cụm doanh nghiệp** — `erp-b2b` là nền chứng từ / ghi sổ / duyệt, các gói khác mượn chứ không chép:
   - `kho-pos` → phiếu kho, kiểm kê, POS; **ghi sổ, duyệt, in chứng từ** theo `erp-b2b`; nhận hàng của đơn mua (`erp-b2b` nhánh C) diễn ra trong `kho-pos`.
   - `nhan-su` → hồ sơ, công, lương; **duyệt nhiều cấp, từ chối có lý do, nháp-khoá** theo `erp-b2b`; chốt lương ghi sổ chi phí qua `erp-b2b`.
   - `crm` → khách, cơ hội; báo giá / đơn sinh ra từ cơ hội là chứng từ `erp-b2b`; hội thoại → `inbox-cskh`.
   - `quan-tri-saas` → khu quản trị chung cho mọi gói trên (thành viên, vai trò, gói cước); quyền của từng miền (kho, nhân sự…) khai trong ma trận quyền của gói này.
   - `du-an-cong-viec` → việc nội bộ; duyệt trong việc theo luật duyệt `erp-b2b`; ticket khách → `inbox-cskh`.
   - `y-te` nhánh quản trị → viện phí theo `erp-b2b` + `fintech`, lịch theo `giao-do-dat-cho`; luật [ATNB] thắng mọi gói khác trên cùng trang.
7. **Cụm khách hàng** — `crm` là nền hồ sơ khách; các gói còn lại là nơi khách chạm sản phẩm, mượn chứ không chép. Thành phần chung đã lên lõi (qđ 34d): StagePath, TaskList, Avatar theo loại (tròn = người, vuông bo = tổ chức), lọc áp ngay / áp bằng nút + chip "Nhóm: giá trị" (`16-mau.md` §4).
   - `crm` ↔ `inbox-cskh` → cột ngữ cảnh hội thoại và trang phiếu (nhánh A2) mở bản ghi `crm`; ghi hoạt động từ hội thoại vào timeline `crm`.
   - `crm` ↔ `ecom` → khách của cửa hàng là liên hệ `crm`; admin người bán (`ecom` §Admin) cho sản phẩm / đơn, chứng từ → `erp-b2b`.
   - `giao-do-dat-cho` → giỏ + thanh toán `ecom`; trang khách trong khu quản trị → `crm`.
   - `xa-hoi-chat` ↔ `ecom` → lưới ảnh: masonry (`xa-hoi-chat`) khi tỉ lệ ảnh là nội dung, lưới đều (`ecom`) khi so sánh món.
   - `lms` → hồ sơ ghi danh dùng TaskList; học viên doanh nghiệp là liên hệ `crm` hoặc nhân viên `nhan-su`.

## Thứ tự áp dụng

**An toàn + trợ năng (WCAG 2.2 AA) + luật bắt buộc** (bảo vệ người tiêu dùng, luật thị trường nơi phục vụ) **>** **gói ngành** (chỉ qua ngoại lệ có điều kiện, mục 7 của gói) **>** **lõi** **>** **gói thương hiệu** (chỉ trong phần được quyết — `nghien-cuu/_quyet-dinh-gop.md` §Ba tầng).

Khi hai nguồn nói ngược: A (WCAG / APG / luật bắt buộc) > B (nghiên cứu có đo: NN/g, Baymard, WebAIM) > C (hướng dẫn chính thức: design system lớn, tài liệu nền tảng ngành như Moodle) > D (quy ước ≥ 3 nguồn) > E (một nguồn, ý kiến). Luật bậc E chỉ được mức Chuẩn / Hoàn thiện, không Sàn — trừ luật an toàn dữ liệu / không bịa nội dung, hoặc cổng quy trình do người dùng quy định (dừng ở cổng thương hiệu, không sửa code trước duyệt).

Ngoài mục 7, gói ngành **không** được đổi lõi. Quan sát chưa đủ bậc → ghi ở "Lỗi hay gặp" hoặc "Chưa kiểm", không thành ngoại lệ.

## Template gói ngành (đúng 10 mục, ≤ ~15 KB)

Cỡ: đích ≤ ~15 KB. Gói có luật Sàn / an toàn dày (`y-te`, `ecom`, `giao-do-dat-cho`, `erp-b2b`, `lms`, `xa-hoi-chat`, `inbox-cskh`, `crm`) được tới **~20 KB** — với điều kiện hàng lặp lõi đã đổi thành trỏ "→" (một dòng "Đã ở lõi, không chép: … (→ …)" đầu mục 5, soát 2.0.0). Không cắt luật riêng ngành để đạt cỡ; vượt 20 KB → tách mục phụ ra file riêng.

Dòng đầu: `Trạng thái: Nháp | Thử | Ổn định | Ngưng dùng` + nguồn (tài liệu / số trang / số sản phẩm) + "Khổ 1440".

1. **Nhận diện + nhánh** — sản phẩm thế nào dùng gói; bảng nhánh con có ngữ pháp khác (dấu hiệu · trang trung tâm · khác biệt).
2. **Người dùng & việc chính** — vai + 3–5 việc theo tần suất; việc nào là việc chính của trang đầu.
3. **Điều hướng** — sidebar / header (theo `01-dieu-huong.md`), mục đầu, ô tìm, nút tạo, ngữ cảnh (công ty, địa điểm, khoá), huy hiệu.
4. **Trang chủ chốt** — mỗi trang: `### Tên · [nhánh] → khuôn lõi` (mã K1–K22 — tra mục lục `02-khuon-trang.md` → `02a` / `02b`, hoặc **KHUÔN MỚI: tên**); thứ tự khối trên → dưới ở khổ 1440 kèm số đo chính; thành phần; trạng thái đặc thù; cách co ở 768 / 390.
5. **Luật kiểm được** — bảng đúng định dạng lõi: Luật · Số · Nhánh · Mức · Căn cứ. Không chép luật đã có nhà ở lõi — trỏ "→ thanh-phan §DataTable".
6. **Thành phần riêng** — giải phẫu, số đo, trạng thái, phím / ARIA, khi dùng / không. Thành phần dùng ≥ 2 ngành → đề xuất đưa lên `thanh-phan.md`, ở đây chỉ trỏ tên. Dòng cuối: **Icon nghiệp vụ** — vài khái niệm chính + tên icon Lucide (quy tắc dùng icon → 17).
7. **Ngoại lệ có điều kiện với lõi** — bảng: luật lõi · ngoại lệ · điều kiện quan sát được · căn cứ.
8. **Lỗi hay gặp** — mẫu + vì sao (không tên sản phẩm).
9. **Chưa kiểm** — chỗ thiếu bằng chứng + **đề xuất tạm** (ghi rõ dựa trên quyết định / tài liệu nào).
10. **Tham chiếu** — tài liệu nguồn (tên tổ chức + bài), sản phẩm thật để xem mẫu (tên chỉ ở đây). URL đầy đủ nằm trong `nghien-cuu/tl-goi-nganh.md`.

Mục phụ (tuỳ chọn, sau mục 10): áp cho một loại sản phẩm cụ thể, chỉ điều có căn cứ.

Ngoại lệ khuôn chương: gói ngành giữ đúng 10 mục, **không** có mục "Soát nhanh" (mục 5 Luật kiểm được + 8 Lỗi hay gặp làm vai trò soát).

**Số khuôn:** trang chủ chốt trỏ mã K-n của `02-khuon-trang.md`; trang chưa có khuôn ở 02 ghi **KHUÔN MỚI: tên** (thêm tên vào dòng "Khuôn riêng gói" của 02) — dùng ở ≥ 2 gói thì đề xuất đưa lên 02.

## Làm gói mới

1. Nghiên cứu → ghi thô `nghien-cuu/<slug>.md` theo đúng 9 phần của `tl-goi-nganh.md` (người dùng & việc · trang chủ chốt · luật có bậc + URL · thành phần · ngoại lệ · lỗi · chỗ chưa chắc).
2. Nguồn theo thứ tự: WCAG / luật ngành bắt buộc → nghiên cứu có đo (NN/g, Baymard) → tài liệu chính thức của nền tảng ngành → sản phẩm thật (chụp 1440 / 390 bằng Chrome thật, đo bằng công cụ của chương 12). Số đo không lấy từ trang thật → ghi **"chưa kiểm"**.
3. Làm sạch thành `references/nganh/<slug>.md` theo template: bỏ tên sản phẩm khỏi công thức, đổi màu thành token, gộp trang trùng, chuyển thành phần ≥ 2 ngành lên lõi.
4. Trạng thái: **Nháp** khi bằng chứng chủ yếu C / E hoặc chưa có trang thật; **Thử** khi luật chính có bậc A / B; **Ổn định** sau khi dựng ≥ 3 trang thật đạt ≥ 80 điểm (`11-cham-diem.md`). Ghi `CHANGELOG.md`.

## Gói còn thiếu

| Gói | Dấu hiệu | Tạm dùng |
|---|---|---|
| **Marketing automation** (email hàng loạt, hành trình khách, chấm điểm lead) | Trình dựng chiến dịch / luồng, phân khúc, gửi hàng loạt | `crm` nhánh C (K4 + K1) + hàng loạt `16-mau.md` §6; luồng → K6; chưa có nguồn C công khai |
| **Ghi chú / tài liệu cộng tác** (wiki, trình soạn) | Trình soạn khối, cây trang, cộng tác thời gian thực | Nhánh [nd] lõi (K17) + tự lưu / phiên bản (`16-mau.md` §13); việc → `du-an-cong-viec` |
| **Nội dung / media** (đọc, nghe, xem, tin tức) | Thư viện, trình phát, bài viết dài, đăng ký | Nhánh [nd] của lõi; trình phát + phụ đề theo `lms.md` §Trình học; feed theo `xa-hoi-chat.md` |
| **Dược / nhà thuốc bán lẻ** | Bán thuốc theo đơn, lô / HSD, tư vấn | `kho-pos` (POS, lô / HSD) + luật [ATNB] về thuốc của `y-te` |
| **Bất động sản / tuyển dụng công khai / chính phủ số** | Tin đăng + bộ lọc, hồ sơ nộp trực tuyến | Lõi [mkt] + K18; hồ sơ nộp → K6 + `16-mau.md`; chưa nghiên cứu |
| SaaS pricing / trang giá | Bảng gói, so sánh tính năng | Không làm gói — nhánh [mkt] lõi (K14); trang thanh toán trong app → `quan-tri-saas` |

## Soát nhanh
- Đã chọn gói theo bảng trên, ghi tên gói (hoặc "chưa có gói ngành") trong artifact.
- Sản phẩm lai: điều hướng theo gói chính, trang theo đối tượng chính, ngoại lệ không lan.
- Mọi lệch lõi đều nằm trong mục 7 của gói, kèm điều kiện kiểm được.
- Luật an toàn hơn thắng khi hai gói chồng nhau trên một trang.
