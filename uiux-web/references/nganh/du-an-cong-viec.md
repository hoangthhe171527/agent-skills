# Gói ngành: Dự án & công việc

Trạng thái: **Nháp** — luật chính từ Atlassian Pragmatic drag and drop (C), PatternFly (notification drawer, dashboard, bulk selection, filters — C), Cloudscape (saved filter sets, filters — C), Primer (saving — C), Fiori Flexible Column Layout (C, xác minh 2026-11-27 qua SAPUI5 / SAP CAP — `nghien-cuu/xac-minh-fiori-redwood.md`; cấp 4 → cột cuối toàn màn; chỉ Chuẩn), lõi K8 / K9 (WCAG 2.5.7, 2.1.1 · A). **Timeline / Gantt: chưa có nguồn chính thức đọc được — toàn bộ là đề xuất E.** NN/g chưa có bài riêng về kanban. Chụp đo 27/11: 3 bảng Kanban công khai + 1 trang việc công khai (đầu cột tên + số thẻ → D); luật Sàn kéo thả / xoá chưa đo được vì cần đăng nhập — giữ Nháp (`nghien-cuu/do-san-pham-nganh-2711.md`). Khổ 1440.

Đọc khi: dựng trang việc, dự án, bảng Kanban, lịch, timeline, bình luận, duyệt trong việc, thông báo dự án. Ticket CSKH → `inbox-cskh`; pipeline bán hàng → `crm`.

## 1. Nhận diện + nhánh

Dấu hiệu: đối tượng là **việc** (người phụ trách, hạn, trạng thái, ưu tiên, việc con), cùng một tập việc xem bằng nhiều chế độ (danh sách · bảng · lịch · timeline), cộng tác qua bình luận + nhắc tên.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Việc & danh sách** | "Việc của tôi", nhóm theo hạn | K1 + VariantSelect | Hoàn thành một chạm; hạn tương đối + tuyệt đối |
| **B. Bảng Kanban** | Cột trạng thái, kéo thẻ | K8 | Kéo thả có lối thay; WIP |
| **C. Lịch** | Việc theo ngày hạn | K9 | Chế độ Danh sách thay thế |
| **D. Timeline / Gantt** (E) | Thanh thời gian, phụ thuộc | KHUÔN MỚI: Gantt | Kéo giãn thanh có ô ngày bàn phím |
| **E. Chi tiết việc** | Mô tả, việc con, bình luận, lịch sử | K21 / K1 + panel | Hai vùng lưu: mô tả tự lưu, bình luận nút Gửi |
| **F. Tổng quan dự án** | Tiến độ, việc quá hạn, theo người | K4 thẻ · K20 | Thẻ 3–4 cột |

## 2. Người dùng & việc chính

- **Thành viên** (cả ngày): xem "việc của tôi", đổi trạng thái, đánh dấu xong, bình luận. Việc chính trang đầu: **Việc của tôi** (Hôm nay · Quá hạn · Sắp tới).
- **Trưởng nhóm**: sắp ưu tiên (kéo thả), giao việc hàng loạt, duyệt kết quả. **Quản lý**: xem tiến độ, quá hạn, tải theo người. **Khách / người ngoài**: xem + bình luận trong dự án được mời.

## 3. Điều hướng

- Sidebar: Việc của tôi · Hộp thông báo · Dự án (ghim, gần đây) — `01-dieu-huong.md`. Trong dự án: LocalNav **Danh sách · Bảng · Lịch · Timeline · Tổng quan** (link, đổi URL, giữ cùng bộ lọc).
- Chuông → NotificationDrawer; huy hiệu **số** trên "Việc của tôi" chỉ đếm quá hạn (qđ 25).
- Nút tạo "Việc mới" ở đầu trang (≤ 1 nút chính); phím tạo nhanh là lối phụ, tắt / đổi được (16 §10). Ctrl/⌘+K tìm việc theo mã / tên.

## 4. Trang chủ chốt

### Việc của tôi · Danh sách việc · [app] → K1
- VariantSelect (mặc định "Việc của tôi"; có sẵn: Quá hạn · Tuần này · Tôi theo dõi) · tìm · lọc người / nhãn / hạn / trạng thái → danh sách nhóm theo hạn hoặc trạng thái → hàng: nút hoàn thành · mã · tiêu đề (link) · dự án · người phụ trách · hạn · ưu tiên.

### Bảng · [app] → K8
- Cột trạng thái (tên · số thẻ · WIP "5/6"; đo 27/11 · D: tên + số 3/3, WIP 1/3, cột 272–400); thẻ ≤ 4 dữ liệu (đo 27/11: 2/3): tiêu đề · người · hạn · nhãn; "⋯" có "Di chuyển…". Kéo thả theo §DragHandle + DropIndicator. Gom nhóm hàng ngang (swimlane) theo người / ưu tiên là tuỳ chọn (E).

### Chi tiết việc · [app] → K21 (việc → việc con) hoặc K1 + panel
```
▭ [Đầu: mã (chép) · tiêu đề sửa tại chỗ · trạng thái · ⋯]
↓ [Chính: mô tả (tự lưu, nhãn "Đã lưu 09:42") → việc con (checklist + tiến độ "3/5") → tệp
↓          → hoạt động: Bình luận | Lịch sử (tab)  · ô bình luận + Gửi]
  [Cột phụ 320: người phụ trách · người theo dõi · hạn · ưu tiên · nhãn · dự án · ước lượng]
```

### Lịch · [app] → K9
- Việc theo ngày hạn; việc nhiều ngày thành dải; chế độ Danh sách là lối thay thế; kéo đổi ngày có lối "Đổi hạn…" trong menu.

### Timeline / Gantt · [app] → **KHUÔN MỚI: Gantt** (E)
```
▭ [Thang: Ngày | Tuần | Tháng · Hôm nay · ‹ ›]
[Bảng tên việc dính trái 280–360: tên · người · bắt đầu · kết thúc] | [Lưới thời gian: bước ngày 32 (như K9 timeline); vạch Hôm nay;
                                                                     thanh việc (kéo dời / kéo mép giãn); mũi tên phụ thuộc]
```
- Mỗi thanh có ô ngày Bắt đầu / Kết thúc sửa bằng bàn phím trong bảng trái; phụ thuộc liệt kê bằng chữ trong panel việc ("Chờ: Thiết kế API"). < 840: chỉ bảng (không lưới).

### Tổng quan dự án · [app] → K4 (+ K20 "việc theo người")
- Thẻ lưới 3–4 cột bằng nhau, khe 16: tiến độ (xong / tổng) · quá hạn (link lọc) · sắp tới hạn · hoạt động gần đây (≤ ~4 mục + "Xem tất cả"). Tải theo người → K20 (bar theo người, bấm = lọc bảng việc).

### Duyệt trong việc · [app] → K1 Worklist
- Việc có bước duyệt: "Chờ tôi duyệt n" → hàng: việc · người gửi · hạn → Duyệt / Yêu cầu sửa (lý do bắt buộc) — luật duyệt → `erp-b2b` §5.

## 5. Luật kiểm được

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Đổi trạng thái, thứ tự, người phụ trách, hạn luôn làm được không cần kéo (menu "Di chuyển…" / ô chọn) — mọi chế độ xem | 100% | [app] | Sàn | WCAG 2.5.7 · A; Atlassian DnD · C |
| Gantt: dời / giãn thanh làm được bằng ô ngày nhập từ bàn phím; phụ thuộc có dạng chữ | — | [app] | Sàn | WCAG 2.5.7, 1.3.1 · A |
| Xoá dự án (kèm mọi việc) → TypeToConfirmDialog gõ tên dự án; xoá một việc → xoá mềm + Hoàn tác (thùng rác N ngày) | — | [app] | Sàn | WCAG 3.3.4 · A; qđ 21, 21a |
| Một bộ lọc / VariantSelect dùng chung cho Danh sách · Bảng · Lịch · Timeline; đổi chế độ giữ lọc, chế độ nằm trong URL | — | [app] | Chuẩn | lõi K8 · D; Cloudscape · C |
| Lọc nhiều thuộc tính: giữa thuộc tính AND, trong một thuộc tính OR; hiện toán tử khi ≥ 2 bộ lọc | ≥ 2 | [app] | Chuẩn | PatternFly + Cloudscape filters · C |
| Nút "Đánh dấu xong" khác hẳn checkbox chọn hàng (vị trí, hình, nhãn "Đánh dấu xong <tên việc>"); xong → Hoàn tác | — | [app] | Chuẩn | E |
| Hạn ghi tuyệt đối + tương đối ("Hạn 02/12 · còn 3 ngày"); quá hạn có chữ "Quá hạn 2 ngày", không chỉ màu | — | [app] | Chuẩn | qđ 12; E |
| Mô tả việc tự lưu có nhãn trạng thái; bình luận lưu tường minh bằng Gửi; lỗi gửi giữ nguyên chữ (16 §2) | 1 kiểu / form | [app] | Chuẩn | Primer saving · C |
| Nhắc tên `@`: combobox người (APG); người được nhắc chưa có quyền xem việc → báo trước khi gửi, cho mời / bỏ | — | [app] | Chuẩn | APG combobox · A; E |
| Thông báo dự án ≤ 3–4 nhóm (Được giao · Nhắc tên · Bình luận · Duyệt); không thông báo việc chính mình vừa làm | ≤ 3–4 | [app] | Chuẩn | PatternFly notification drawer · C; 16 §14 |
| Lịch sử việc: ai · lúc nào · trường · cũ → mới (trạng thái, hạn, người, mô tả) | — | [app] | Chuẩn | 16 §13 |
| Việc lặp lại: quy tắc ghi bằng chữ ("Thứ Hai hằng tuần, đến 31/12/2026") | — | [app] | Chuẩn | E |
| Thẻ tổng quan 3–4 cột bằng nhau, khe 16; thẻ sự kiện ~4 mục | 3–4 · 16 · 4 | [app] | Hoàn thiện | PatternFly dashboard · C |

Đã ở lõi, không chép: số đo kéo thả (→ §DragHandle + DropIndicator) · chọn nhiều qua trang, giao hàng loạt (→ 16 §6, qđ 9a) · ngăn thông báo (→ §NotificationDrawer) · K21 cột linh hoạt (→ 02).

## 6. Thành phần riêng

Lõi dùng ở đây: DataTable / QueueList · Kanban card · DragHandle + DropIndicator · VariantSelect · NotificationDrawer · Timeline · Combobox · BulkActionBar · TypeToConfirmDialog.

**TaskRow** — hàng việc: nút hoàn thành (vùng bấm ≥ 24, tên riêng) · mã · tiêu đề · meta; checkbox chọn hàng loạt chỉ hiện ở chế độ chọn hoặc cột riêng bên trái nút hoàn thành.

**CommentComposer** — ô soạn (Textarea tự giãn) · `@` nhắc tên · đính kèm · Gửi (Ctrl/⌘+Enter); nháp bình luận giữ khi rời việc (16 §2); bình luận đã gửi sửa được có nhãn "đã sửa".

**SubtaskList** — checklist việc con + tiến độ "3/5"; thêm nhanh bằng Enter; việc con có người / hạn riêng thì là việc đầy đủ (mở được).

**GanttBar** (E) — thanh: tên trong / cạnh thanh · tiến độ phần đặc · mép kéo giãn (vùng ≥ 24) · tay nắm dời; mốc (milestone) hình thoi có chữ; phụ thuộc trễ → mũi tên + chữ `warning-ink`.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): việc `square-check` · dự án `folder-kanban` · bảng `kanban` · lịch `calendar` · timeline `chart-gantt` · việc con `list-checks` · bình luận `message-square` · nhắc tên `at-sign` · hạn `calendar-clock` · ưu tiên `flag` · theo dõi `eye` · đính kèm `paperclip` · duyệt `clipboard-check`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Mỗi trang một cách lưu (K5) | Trang chi tiết việc có hai vùng: mô tả tự lưu + bình luận nút Gửi | Hai form tách biệt, mỗi form một kiểu, có nhãn trạng thái riêng | Primer saving (một kiểu mỗi form) · C |
| ≤ 5 trường → modal (qđ 20) | Tạo nhanh việc inline trong danh sách / cột (chỉ tiêu đề, Enter tạo) | Thao tác lặp nhiều lần mỗi ngày; chi tiết điền sau ở panel | Carbon modal (thao tác lặp trên trang) · C |

## 8. Lỗi hay gặp

- Chỉ đổi trạng thái được bằng kéo; Gantt chỉ dời được bằng chuột.
- Thẻ kéo xoay nghiêng che cột đích; xem trước to bằng thẻ 8 trường.
- Checkbox "xong" giống checkbox chọn hàng → đánh dấu xong nhầm cả loạt.
- Đổi từ Bảng sang Danh sách mất bộ lọc.
- Thông báo "Có cập nhật" không nói việc nào; chuông đếm cả việc mình vừa làm.
- Bình luận đang gõ mất khi bấm sang việc khác.
- Quá hạn chỉ tô đỏ ngày.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Gantt / timeline (phụ thuộc, đường găng, kéo giãn): không hệ nào trong phạm vi có hướng dẫn đọc được | Khuôn Gantt ở §4 (E); chụp đo ≥ 3 sản phẩm trước khi thành luật |
| Kanban: luật hiện dựa một hệ (Atlassian) + lõi | Đo 27/11 (3 bảng công khai): đầu cột tên + số thẻ lên D; 1 / 3 bảng có thẻ 6–12 nhãn (> 4 dữ liệu) — giữ ≤ 4; lối thay kéo thả chưa đo (cần đăng nhập); còn đọc NN/g drag-drop |
| Fiori FCL đã xác minh qua SAPUI5 (2026-11-27); vế "Back đóng cột sâu nhất" vẫn E | Giữ Chuẩn cho vế Back |
| Tải theo người, theo dõi thời gian, ước lượng | K20 + cột số căn phải; chưa có luật |
| Khách / người ngoài trong dự án | Nhãn "Khách" cạnh tên mọi nơi; khách không thấy dự án khác (E) |

## 10. Tham chiếu

- Tài liệu: Atlassian (Pragmatic drag and drop) · PatternFly (notification drawer, dashboard, bulk selection, filters) · Cloudscape (saved filter sets, filter patterns) · Primer (saving) · SAP Fiori (Flexible Column Layout — SAPUI5 [đọc] 2026-11-27) · WAI-ARIA APG (combobox, tree) · WCAG 2.2 (2.5.7, 2.1.1, 3.3.4). URL: `nghien-cuu/tl-ds-doanh-nghiep.md`.
- Đã chụp đo 27/11 (trang công khai — `nghien-cuu/do-san-pham-nganh-2711.md`): GitHub Projects (bảng roadmap công khai), GitLab (issue board công khai), Trello (bảng công khai), Jira (trang việc công khai jira.atlassian.com).
- Sản phẩm để xem mẫu (chưa chụp đo — cần đăng nhập): Linear, Asana, ClickUp, Monday, Base Wework.
