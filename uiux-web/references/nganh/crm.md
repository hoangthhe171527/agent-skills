# Gói ngành: CRM (khách hàng · bán hàng · chiến dịch)

Trạng thái: **Nháp** (lên Thử khi có nghiên cứu có đo hoặc chụp đo ≥ 3 CRM thật) — SLDS (Layout v1 / Spring '20, Path, Page headers, Activity timeline, Split view, Global navigation — C, đọc trực tiếp repo `salesforce-ux/design-system`) + Trailhead Path & Kanban (C); luật Sàn có bậc A (WCAG 1.4.1, 2.1.1, 4.1.2). HubSpot: tài liệu sản phẩm đọc gián tiếp → E (Canvas không công khai). Chưa chụp đo CRM thật; SLDS 2 (Cosmos) chưa đối chiếu. Chụp đo 27/11: phần lõi chưa đo được vì cần đăng nhập — giữ trạng thái (`nghien-cuu/do-san-pham-nganh-2711.md` §7). Khổ 1440.

Đọc khi: đối tượng chính của trang là lead, liên hệ, công ty, deal / cơ hội, hoạt động với khách hoặc chiến dịch. Báo giá / đơn sinh từ deal → `erp-b2b`; hội thoại với khách → `inbox-cskh` (cột ngữ cảnh dùng bản ghi của gói này); việc nội bộ → `du-an-cong-viec`.

## 1. Nhận diện + nhánh

Dấu hiệu: object khách (lead · liên hệ · công ty · deal), giai đoạn bán hàng có thứ tự, ghi hoạt động (gọi, email, họp), chủ sở hữu bản ghi, chế độ xem đã lưu.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Bán hàng** (lead → deal) | Giai đoạn, giá trị, ngày đóng dự kiến | Danh sách / Kanban deal + bản ghi deal | StagePath; kết cục Thắng / Thua; tổng theo cột |
| **B. Quan hệ khách** (liên hệ, công ty) | Nhiều liên kết, lịch sử dài | Bản ghi công ty / liên hệ | Biến thể reference: danh sách liên quan ở vùng chính |
| **C. Chiến dịch / marketing** | Phân khúc, thành viên, hiệu quả | K4 + K1 thành viên | Chưa có nguồn C riêng (§9) |
| **D. Console** (nhiều bản ghi song song) | Tab bản ghi + subtab | K7 biến thể danh sách \| bản ghi | Live region trạng thái tab; danh sách là listbox |

## 2. Người dùng & việc chính

- **Nhân viên kinh doanh** (cao → thấp): 1) mở view đã lưu của lead / deal, làm việc tới hạn; 2) ghi hoạt động lên bản ghi; 3) đẩy deal qua giai đoạn + điền trường chính của giai đoạn; 4) chuyển lead → liên hệ + công ty + deal; 5) xem liên kết công ty ↔ liên hệ ↔ deal ↔ phiếu.
- **Quản lý bán hàng**: pipeline theo giai đoạn + tổng giá trị; deal quá hạn / không hoạt động; dự báo; theo người.
- **Marketing**: chiến dịch, phân khúc, thành viên, hiệu quả.
- Trang đầu: việc hôm nay + deal của tôi (vận hành), không dashboard phân tích (qđ 11).

## 3. Điều hướng

- Sidebar [app] theo object (`01-dieu-huong.md`): Việc của tôi · Lead · Liên hệ · Công ty · Deal · Chiến dịch · Báo cáo. Context bar ngang (SLDS) là lựa chọn của gói thương hiệu; nếu dùng: thứ tự DOM = App Launcher → tên app → mục object.
- Object home = danh sách; tiêu đề trang là **ListViewSwitcher** (tên view + ▾).
- "Mới" ở đầu danh sách object; ghi hoạt động nằm ở ô ghi trên bản ghi, không thêm nút toàn cục trùng việc (utility bar: §9).
- Split view chỉ khi khung ≥ 1024; hẹp hơn là hai trang. Huy hiệu số: việc quá hạn của tôi (qđ 25).

## 4. Trang chủ chốt

### Danh sách object (lead, liên hệ, công ty, deal) · [app] → K1
- ListViewSwitcher · số bản ghi · "Cập nhật 5 phút trước" | "Mới" → thanh công cụ (tìm trong view · lọc · Bảng | Kanban | Split) → chip "Nhóm: giá trị" (16 §4) → bảng → **phân trang** (giữ lõi dù SLDS tải khi cuộn — qđ 34d).
- Cột: tên (link bản ghi) · chủ sở hữu (avatar tròn) · công ty (avatar vuông bo) · giai đoạn (StatusBadge) · giá trị (tiền đủ, phải) · ngày đóng / hoạt động kế.

### Pipeline Kanban · [app] → K8
- Cột = giai đoạn; đầu cột **PipelineColumnHeader**: tên · số thẻ · "Tổng Giá trị `1.250.000.000 ₫`" (ghi tên trường đang cộng); đổi trường tổng / trường nhóm ở menu đầu bảng.
- Cột 192–400 (K8 272–320 nằm trong khoảng); tràn → cuộn ngang.
- Thẻ: tên deal · công ty · giá trị · ngày đóng dự kiến · avatar chủ sở hữu; "⋯": Sửa · Đổi chủ sở hữu · Chuyển sang giai đoạn… · Xoá.
- Thắng và Thua là hai cột riêng ở cuối; thả vào Thua → hỏi lý do (E). Cùng bộ lọc với danh sách.

### Bản ghi CRM (deal / lead / liên hệ / công ty) · [app] → **KHUÔN MỚI: Bản ghi CRM** (biến thể K2)
```
▭ [RecordHeader dính, thu nhỏ khi cuộn: icon loại · loại (dòng trên) · h1 tên · Theo dõi | ≤ 1 nút chính · phụ · "⋯"]
    [Highlights ≤ 4 trường ngang: giá trị · ngày đóng · chủ sở hữu · công ty]
▭ [StagePath ········ "Đánh dấu hoàn thành giai đoạn"]   (▾ trường chính ≤ 5 + hướng dẫn)
↓ [Chính 2/3: tab Hoạt động · Chi tiết · (Liên quan)] | [Cột phụ 1/3, ≥ 400: RelatedListCard]
```
- Biến thể theo việc chính: **workspace** — hoạt động ở vùng chính, liên quan ở cột phụ (deal, lead); **reference** — liên quan ở vùng chính, hoạt động ở cột phụ (công ty → danh sách deal).
- Tab Hoạt động: **ActivityComposer** trên **ActivityTimeline**.
- Lead: nút chính "Chuyển đổi" → hộp thoại tạo hoặc gắn vào liên hệ + công ty có sẵn + deal; hiện bản ghi trùng trước khi tạo.
- Biến thể 3 vùng (trái thuộc tính · giữa tab · phải thẻ liên kết theo loại) — HubSpot, E; chỉ dùng sau khi chụp đo.
- Trong split view: cột phụ thu thành tab trong vùng chính. 768: cột phụ xuống dưới, StagePath co theo vùng chứa. 390: highlights dọc (≤ 7), Path cuộn ngang.

### Danh sách liên quan · [app] → K1
- Breadcrumb "Công ty A › Deal" + header như object home.

### Console / split view · [app] → K7 (biến thể danh sách | bản ghi)
- Trái **SplitViewList**: tên · 2–3 trường · chấm chưa đọc; thu panel được. Phải: Bản ghi CRM không cột phụ.

### Chiến dịch · phân tích · [app] → K4 (+ K1 thành viên, K20 phân tích pipeline)
- K4 một mục đích; số bấm được → K1 đã lọc. Pipeline theo giai đoạn / người → K20.

## 5. Luật kiểm được

Luật StagePath (✓ + chữ, ARIA, ←/→) đã ở lõi → `thanh-phan §StagePath`; avatar theo loại → `thanh-phan §Avatar`; lọc → `16-mau.md` §4.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Trường chính bắt buộc của giai đoạn hiện ngay nơi đổi giai đoạn (panel StagePath), sửa tại chỗ; hướng dẫn giai đoạn ngắn | ≤ 5 trường · ≤ 1.000 ký tự | [app] | Chuẩn | Trailhead Path · C |
| Kết cục cuối là **một** lựa chọn Thắng / Thua, hai kiểu khác nhau; trên Kanban là hai cột riêng | 2 | [app] | Chuẩn | SLDS Path · C |
| Highlights: ≤ 4 trường ngang (dọc ≤ 7); kiểu dữ liệu giống nhau gộp một trường; giá trị dài cắt 1 dòng + tooltip đủ | ≤ 4 / ≤ 7 | [app] | Chuẩn | SLDS page headers · C |
| Email / web trong header tự thành link; hiển thị đúng chuỗi người dùng nhập, không tự sửa | — | [app] | Chuẩn | SLDS page headers · C |
| Địa chỉ 2 dòng (số nhà + đường / phường, quận, thành phố), mỗi dòng cắt riêng + tooltip | 2 dòng | [app] | Hoàn thiện | SLDS page headers · C |
| Icon loại bản ghi trái tiêu đề + chữ loại trên tiêu đề; "Theo dõi" bên phải tiêu đề | — | [app] | Hoàn thiện | SLDS page headers · C |
| Chọn biến thể workspace / reference theo việc chính; không dồn cả hoạt động lẫn liên quan vào cột phụ | — | [app] | Chuẩn | SLDS layout · C |
| Kanban: tổng đầu cột ghi tên trường đang cộng; người dùng đổi được trường tổng / trường nhóm | — | [app] | Chuẩn | Trailhead Kanban · C |
| Kanban: cột giãn trong khoảng, tràn → cuộn ngang | 192–400 | [app] | Chuẩn | SLDS layout · C |
| Split view chỉ khi khung đủ rộng; hẹp → hai trang | ≥ 1024 | [app] | Chuẩn | SLDS layout · C |
| Split view: danh sách là listbox, mỗi option **một** phần tử bấm được, không nút con; option của bản ghi đang mở `aria-selected="true"`; phím theo APG listbox | 1 | [app] | Sàn | WCAG 4.1.2 · A; SLDS split view · C |
| ActivityTimeline: tiêu đề mục là `button` mở chi tiết (`aria-controls` + `aria-expanded`), Tab tới được, Enter / Space; hành động mục là nút riêng, không cả mục là vùng bấm, không chỉ hiện khi hover | — | [app] | Sàn | WCAG 2.1.1, 4.1.2 · A; SLDS + Garden timeline · C |
| ActivityTimeline chia Sắp tới & quá hạn (trên) / Đã qua; mỗi mục có chữ loại cho trình đọc, icon không mang nghĩa một mình | — | [app] | Chuẩn | SLDS activity timeline · C |
| Ô ghi hoạt động đặt trên timeline, cùng tab Hoạt động | — | [app] | Chuẩn | SLDS · C |
| Console: trạng thái tab (chưa lưu, chưa đọc) báo qua **một** live region ẩn chung, xoá thông điệp khi trạng thái hết | 1 | [app] | Chuẩn | WCAG 4.1.3 · A; SLDS global nav · C |
| Chuyển lead: hiện liên hệ / công ty trùng (email, SĐT, mã số thuế) để chọn gắn hay tạo mới; không tự gộp | — | [app] | Chuẩn | qđ 21 · E |
| Thẻ liên kết nhóm theo loại: "Deal (3)" + "Mới" + ≤ 5 dòng + "Xem tất cả" | ≤ 5 | [app] | Chuẩn | HubSpot (gián tiếp) · E; lõi K2 |

## 6. Thành phần riêng

Lõi dùng ở đây: StagePath · VariantSelect · RecordHeader · Timeline · Kanban card · DataTable · FilterChip · Avatar · TaskList (thiết lập tài khoản) (`thanh-phan.md`).

**ListViewSwitcher** — VariantSelect đặt làm tiêu đề trang: popover Gần đây · Của tôi · Chia sẻ · Tất cả + ô tìm view; view "Tất cả" khoá; sửa lọc → "Lưu" (view sửa được) hoặc "Lưu thành view mới"; tên view dài xuống dòng hoặc cắt + tooltip.

**HighlightsPanel** — hàng ≤ 4 trường dưới tên trong RecordHeader; nhãn `text-xs` `ink-muted` trên giá trị; dọc ≤ 7 ở vùng hẹp.

**PipelineColumnHeader** — tên giai đoạn · số thẻ · tổng theo trường (`tabular-nums`, tiền đủ); tổng có trọng số / xác suất chỉ khi sản phẩm có (E).

**ActivityComposer** — phân đoạn Cuộc gọi · Email · Việc · Sự kiện · Ghi chú → ô theo loại → Lưu; ghi xong mục hiện ngay trong timeline, báo qua `role="status"`.

**ActivityTimeline** — biến thể Timeline lõi: nhóm Sắp tới & quá hạn → Đã qua (gộp theo tháng: E); mục: icon loại + chữ loại ẩn · tiêu đề (button) · ngày giờ · ▾ hành động; mở nhiều mục cùng lúc được; có trạng thái lỗi; lấy bề rộng từ vùng cha (vùng chính hoặc cột phụ).

**RelatedListCard** — thẻ trong cột phụ: tiêu đề + số + "Mới" · ≤ 5 dòng tóm tắt · "Xem tất cả" → Danh sách liên quan. Không bảng nhiều cột trong cột phụ.

**SplitViewList** — §4, §5.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): liên hệ `contact-round` · lead `target` · công ty `building-complex` (`building-2`) · deal `handshake` · pipeline `kanban` · gọi `phone` · email `mail` · cuộc hẹn `calendar-check` · ghi chú `sticky-note` · việc `square-check` · nhật ký hoạt động `rotate-ccw-clock` (`history`) · chiến dịch `megaphone` · báo cáo `chart-column` · lọc `list-filter` (phễu bán hàng giữ `funnel` — `icon-nghiep-vu.md` §Trùng).

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| K2 cột phụ 1/3, ≥ 320 (qđ 34d) | Cột phụ ≥ 400 | Cột phụ chứa danh sách liên quan / activity timeline, khổ ≥ 1200 | SLDS layout · C |
| ≤ 1 nút chính ở đầu bản ghi (qđ 5) | Thêm một nút chính trong vùng StagePath ("Đánh dấu hoàn thành giai đoạn") | StagePath là vùng riêng dưới header; header vẫn ≤ 1 nút chính | qđ 5 (một nút chính mỗi vùng) + SLDS · C |

Không thành ngoại lệ: tải khi cuộn thay phân trang (SLDS 2020 ngược Polaris → giữ lõi, qđ 34d); cắt h1 một dòng (giữ lõi; chỉ bản header dính thu gọn được cắt).

## 8. Lỗi hay gặp

- StagePath chỉ khác màu giữa bước xong / hiện tại / chưa → người mù màu không biết đang ở đâu.
- Đổi giai đoạn **chỉ** bằng kéo thẻ Kanban; bản ghi không có nút đổi giai đoạn.
- "Thắng → Thua" là hai bước nối nhau trên Path.
- Highlights nhồi 8–10 trường ngang, cắt hết, không tooltip.
- Cột phụ ~300 chứa bảng liên quan nhiều cột → cuộn ngang trong thẻ.
- Tổng đầu cột Kanban không ghi đang cộng trường nào.
- Timeline trộn việc sắp tới với lịch sử, sắp theo ngày tạo; việc quá hạn chìm.
- Dòng split view có nút con (gọi, email) → vỡ listbox, phím không tới.
- Trường chính của giai đoạn không hiện nơi đổi giai đoạn → điền thiếu.
- Chuyển lead tự tạo công ty trùng tên với công ty có sẵn.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| SLDS 2 (Cosmos) khác bản v1 / Spring '20 | Giữ số v1; đối chiếu trước khi lên Ổn định |
| Utility bar / hành động toàn cục (trang 404) | Ghi hoạt động ở ActivityComposer của bản ghi; lối tắt Ctrl+K (01) |
| Biến thể bản ghi 3 vùng (HubSpot, gián tiếp) | Chỉ dùng biến thể 2 vùng tới khi chụp đo ≥ 3 CRM |
| `listbox` cho dải bước | Theo SLDS; thử NVDA / VoiceOver, nếu lạ đổi sang `ol` + `aria-current="step"` (APG) |
| Hỏi lý do khi Thua, dự báo (forecast), điểm lead | E — hộp thoại lý do một danh sách + "Khác"; dự báo theo K20 |
| Chiến dịch, phân khúc, email hàng loạt | Không có nguồn C công khai; K4 + K1 + luật hàng loạt 16 §6 |
| Gộp bản ghi trùng | Xem lại hai hồ sơ cạnh nhau, chọn trường giữ — qđ 21 mức vừa |

## 10. Tham chiếu

- Tài liệu: SLDS (Layout guidelines v1, Path, Page headers, Activity timeline, Split view, Global navigation) · Trailhead (Visualize success with Path and Kanban; LEX layouts — gián tiếp) · Salesforce Help Path overview (gián tiếp) · HubSpot KB Work with records + developer App cards (gián tiếp) · Zendesk Garden (Timeline, Avatar). URL: `nghien-cuu/tl-ds-nganh-khach-hang.md` §1.
- Sản phẩm để xem mẫu (chưa chụp đo): Salesforce Sales Cloud, HubSpot CRM, Pipedrive, Zoho CRM, Odoo CRM.
