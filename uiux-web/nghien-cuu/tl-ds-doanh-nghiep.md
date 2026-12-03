# Tài liệu: design system doanh nghiệp / quản trị

> Phạm vi: SAP Fiori, Oracle Redwood / Alta / JET, PatternFly, AWS Cloudscape, GitHub Primer, Atlassian (kéo thả) — phục vụ các gói `erp-b2b`, `kho-pos`, `nhan-su`, `du-an-cong-viec`, `quan-tri-saas`. Ngày: 2026-11-27.
> Bậc: A = WCAG / luật · B = nghiên cứu có đo · C = hướng dẫn chính thức một hệ · D = quy ước ≥ 3 hệ · E = ý kiến / một nguồn thứ cấp.
> Cách đọc nguồn:
> - **[đọc]** = đã mở trang gốc bằng WebFetch (Cloudscape, PatternFly, Primer, Atlassian).
> - **[tìm]** = chỉ đọc qua đoạn trích của kết quả tìm kiếm, **trang gốc trả 403 với công cụ** (toàn bộ sap.com / experience.sap.com chuyển về sap.com rồi 403; oracle.com và blogs.oracle.com cũng 403). Số liệu [tìm] trích đúng câu trong đoạn trích, nhưng chưa thấy ngữ cảnh đầy đủ → trước khi đưa vào lõi ở bậc C phải mở lại bằng Chrome thật.
> - **Xác minh 2026-11-27** (`xac-minh-fiori-redwood.md`): luật Fiori / Redwood đã đối chiếu lại bằng nguồn công khai đọc được — tài liệu SAPUI5 (`ui5.sap.com/docs/topics/…`), mã nguồn `SAP/openui5`, `@sap-theming/theming-base-content`, tài liệu CAP (`cap.cloud.sap`), `docs.oracle.com` (ACR Redwood, ghi chú phát hành HCM). Dòng đã xác nhận ghi **[đọc-ui5]** / **[đọc-oracle]**; dòng không tìm thấy ở nguồn đọc được hạ **E** (ghi "chỉ đoạn trích"). sap.com / experience.sap.com / oracle.com / blogs.oracle.com vẫn 403.
> - **[nhớ]** = hiểu biết sẵn có, chưa kiểm trong đợt này.
> Fiori có nhiều phiên bản tài liệu (v1-38 … v1-151); URL dưới ghi đúng phiên bản mà đoạn trích lấy từ đó.
> Không lặp những gì đã có ở `tl-design-system-enterprise.md` (Carbon, Atlassian component, Fluent, Polaris, USWDS, NN/g bảng / dashboard / complex apps).

## Tóm tắt (cái gì MỚI so với tl-design-system-enterprise.md)

1. **Phân loại khuôn trang theo VIỆC, không theo hình** (Fiori floorplan): lọc để dựng danh sách (List Report) ≠ xử lý từng mục của hàng đợi nhỏ (Worklist) ≠ xem tác động bộ lọc lên biểu đồ (Analytical List Page) ≠ tổng quan theo vai trò (Overview Page) ≠ mở một đối tượng theo mã (Initial Page). Lõi 02 mới có K1 / K4 / K7 — thiếu **Initial Page** và **Analytical List Page**, và **Flexible Column Layout** (2–3 cột list | chi tiết | chi tiết con) chỉ có một phần qua "panel nonmodal" của K1. → 3 khuôn mới đề xuất (§Bảng floorplan).
2. **Draft nghiệp vụ có khoá** (Fiori): bản nháp là *khoá sửa độc quyền* trên đối tượng; người khác thấy "Đang sửa bởi …"; khoá hết hạn sau thời gian không hoạt động (30 phút ở bản v1-108); danh sách lọc được theo trạng thái sửa; thoát khỏi nháp hỏi 3 lựa chọn **Lưu · Giữ nháp · Bỏ nháp**. Lõi 16 §2/§13 chỉ có tự lưu + xung đột phiên bản, chưa có *nháp-khoá cấp đối tượng*.
3. **Chỗ đặt hành động theo vai** (Fiori): đầu trang = hành động toàn đối tượng (Sửa, Xoá); **thanh chân dính = hành động chốt** (Lưu, Gửi, Duyệt, Bỏ nháp) và chỉ hiện ở chế độ tạo / sửa; nút **thông báo lỗi (message button)** nằm ở thanh chân của cả trang, gom mọi lỗi nghiệp vụ nhiều dòng, bấm một lỗi nhảy tới ô.
4. **Ngưỡng chọn bề mặt tạo** (Cloudscape): 1 trường → modal · 2–15 trường chính hoặc ≤ 5 nhóm → một trang · > 16 trường hoặc > 5 nhóm → wizard **3–5 trang (tối đa 7)**; vùng chính chỉ chứa trường bắt buộc không có mặc định tốt hoặc trường **≥ 80 %** người dùng muốn thấy, còn lại vào "Cài đặt thêm" thu gọn. Khác lõi qđ 20 (≤ 5 trường → modal).
5. **Xoá 3 mức có tiêu chí** (Cloudscape): một chạm (dễ tạo lại, không ảnh hưởng hạ tầng) · xác nhận đơn (đang chạy, khó tạo lại, cả xoá hàng loạt không trọng yếu) · **gõ "confirm" không phân biệt hoa thường, dịch theo ngôn ngữ** (trọng yếu, dây chuyền, không đảo được). Lõi 16 §1 đã có 4 mức nhưng dùng *gõ tên đối tượng* → khác biệt cần chốt.
6. **Bộ lọc lưu sẵn có vòng đời** (Cloudscape saved filter sets + Fiori variant management): lưu / cập nhật / xoá / đặt mặc định; tên + nhãn **"[chưa lưu]"** (Fiori: dấu `*`) khi đã sửa; mặc định chỉ áp khi URL không có tham số lọc; chỉ sửa được view của mình, view công khai / có sẵn thì "Lưu thành…". Lõi K1 chỉ nhắc "Chế độ xem đã lưu" trong toolbar, chưa có luật.
7. **Chọn hàng loạt có menu 3 mục** (PatternFly): checkbox tách "Bỏ chọn (0) · Chọn trang (n) · Chọn tất cả (N)", đứng **đầu** toolbar, đếm vượt trang. Cloudscape ngược lại: checkbox đầu cột chỉ chọn hàng đang thấy, **sắp xếp / đổi trang / đổi tuỳ chọn là xoá lựa chọn**. Lõi 16 §6 đang theo PatternFly ("giữ lựa chọn khi đổi trang").
8. **Trạng thái ≠ mức nghiêm trọng** (PatternFly): 5 trạng thái (danger, warning, success, info, custom) và 6 mức nghiêm trọng (critical, important, moderate, minor, none, undefined), **không dùng lẫn icon**; dải mức dùng 3–6 bậc, xếp nặng → nhẹ, mỗi icon kèm số đếm. Fiori: 5 value state; **chữ xanh dương dành cho link** nên "thông tin" không tô chữ xanh; hoàn tất đơn giản dùng toast chứ không tô màu tích cực.
9. **Mật độ theo thiết bị nhập** (Fiori): cozy (vùng chạm 44 px) cho cảm ứng, compact (hàng / thanh 32 px) cho chuột + phím; **không trộn hai mật độ trong một trang**. Cloudscape: comfortable mặc định, compact do người dùng chọn, chỉ cho view toàn trang dày dữ liệu; **thông báo (alert, flashbar, lỗi form) và dropdown / date picker giữ comfortable** ngay cả khi compact.
10. **Lưu** (Primer): một nút lưu mỗi form và mỗi trang, **không trộn lưu tường minh với tự lưu**, không disable / ẩn nút lưu kể cả form chưa hợp lệ hay chưa đổi; tránh toast (vấn đề trợ năng) → InlineMessage nếu không chuyển trang, Banner nếu chuyển trang.
11. **Thông báo** — Fiori: toast **chỉ cho thành công**, đáy-giữa, ≥ 3.000 ms (bản cũ); PatternFly: ngăn kéo thông báo phải màn hình, ≤ 3–4 nhóm, thời gian tương đối < 1 giờ rồi tuyệt đối, "Xoá" ≠ xoá khỏi hệ thống, việc cần làm ngay không chỉ để trong ngăn kéo → modal.
12. **Kéo thả có số đo** (Atlassian Pragmatic DnD): vạch thả 2 px + đầu tròn 8 px; xem trước ≤ 280×280, ≤ 3 thông tin, không xoay; bản gốc mờ 0,4; tay nắm ≥ 24×24 khi là phần kéo duy nhất; nhấp nháy sau thả 700 ms; lối thay thế = menu "Di chuyển" trong "⋯" hoặc biến tay nắm thành nút menu.
13. **Wizard hoàn chỉnh** (PatternFly + Cloudscape): bước cuối luôn là **Xem lại**; trang Xem lại chia theo bước, cùng thứ tự, mỗi phần một nút Sửa, ≥ 3 cặp nhãn-giá trị → 2 cột, không sửa tại chỗ trên trang Xem lại; sau Gửi **ẩn dải bước**; xử lý > vài giây → màn tiến độ; kết thúc → màn hoàn tất có lối tới kết quả.
14. **Dashboard thẻ** (PatternFly): 5 loại thẻ (tổng trạng thái, xu hướng, sử dụng, chi tiết, sự kiện); lưới 3–4 cột bằng nhau, khe 16; thẻ sự kiện giới hạn chiều cao (~4 mục); thẻ động không đẩy thẻ bên cạnh tạo khoảng trống.
15. **Filter bar** (Fiori): ưu tiên áp ngay (live); chế độ "Áp dụng / Go" chỉ khi dữ liệu chưa lọc quá lớn — khi đó **làm xám vùng kết quả tới khi bấm**; nút "Bộ lọc (n)" đếm số lọc đang bật; lọc bắt buộc phải điền sẵn để không hiện lỗi lúc mở.
16. **Value help** (Fiori): hộp chọn giá trị có 2 tab "Tìm & chọn" + "Đặt điều kiện", tiêu đề tab có đếm; luôn bắt đầu bằng control đơn giản nhất (select cho danh sách ngắn); trên điện thoại dùng bản rút gọn (select dialog).

## Bảng floorplan / khuôn trang đối chiếu

| Việc của trang | Fiori | Cloudscape | PatternFly | Redwood [đọc-oracle: tên template] | Lõi 02 |
|---|---|---|---|---|---|
| Lọc tập lớn rồi thao tác | List Report (filter bar + variant + bảng) | View resources — table view / card view | Table + Toolbar (filters, bulk select) | Smart Search page | **K1** |
| Xử lý lần lượt một hàng đợi nhỏ | Worklist (tab trạng thái, ít lọc) | — | — | — | **K1** biến thể (tab trạng thái có đếm + hành động trên hàng); đọc dài → **K7** |
| Xem tác động bộ lọc lên biểu đồ, rồi xuống bảng | Analytical List Page (chart + table lai) | — | — | — | **KHUÔN MỚI: Danh sách phân tích** |
| Tổng quan theo vai trò, nhiều nguồn | Overview Page (thẻ) | (service dashboard [nhớ]) | Dashboard (5 loại thẻ) | Welcome page | **K4** |
| Một đối tượng nhiều mặt | Object Page (header thu gọn + anchor bar + section) | Details page · with tabs · as hub | (Primary-detail [nhớ]) | Item overview / Foldout layout | **K2** |
| Tạo / sửa | Object Page chế độ sửa + draft | Modal (1 trường) · Single page create · Page edit · Inline edit | Form / Modal | Simple create & edit | **K3** |
| Việc dài nhiều bước | Wizard (toàn màn hoặc chia màn; sap.m.Wizard 3–8 bước) | Multipage create (3–5, ≤ 7 trang) | Wizard (modal hoặc trong trang) | Guided process | **K6** |
| Mở một đối tượng theo mã / quét | Initial Page (chỉ đoạn trích, E) | — | — | — | **KHUÔN MỚI: Nhập mã** |
| Danh sách + chi tiết + chi tiết con cạnh nhau | Flexible Column Layout (2–3 cột) | (split panel [nhớ]) | (Primary-detail [nhớ]) | Foldout (≤ 6 ô panel — chỉ đoạn trích PDF, E) | K1 + panel một phần → **KHUÔN MỚI: Cột linh hoạt** |
| Cài đặt | — | — | — | — | **K5** |

Nguồn bảng: Fiori when-to-use [tìm] https://www.sap.com/design-system/fiori-design-web/v1-148/page-types/floorplans/when-to-use-which-floorplan · xác minh [đọc-ui5]: Worklist https://ui5.sap.com/docs/topics/d1d588f1061b4bac96a1facb80d3f3a2.html · ALP https://ui5.sap.com/docs/topics/3d33684b08ca4490b26a844b6ce19b83.html · Overview Page https://ui5.sap.com/docs/topics/c64ef8c6c65d4effbfd512e9c9aa5044.html · FCL https://ui5.sap.com/docs/topics/e762257125b34513b0859faa1610b09e.html · Wizard https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/Wizard.js · Cloudscape [đọc] https://cloudscape.design/patterns/resource-management/create/ · https://cloudscape.design/patterns/resource-management/details/ · https://cloudscape.design/patterns/resource-management/view/table-view/ · PatternFly [đọc] https://www.patternfly.org/patterns/dashboard/design-guidelines · https://www.patternfly.org/components/wizard/design-guidelines · Redwood: tên template [đọc-oracle] https://docs.oracle.com/en/corporate/accessibility/templates/t2-13170.html (oj-sp-welcome-page, oj-sp-smart-search-page, oj-sp-simple-create-edit, oj-sp-guided-process, oj-sp-foldout-layout, oj-sp-item-overview-page); mô tả chi tiết [tìm] https://blogs.oracle.com/vbcs/guided-process · https://www.oracle.com/webfolder/technetwork/redwood/foldout-layout-page-template.pdf · https://blogs.oracle.com/vbcs/working-with-the-redwood-smart-search-component

Luật chọn khuôn (Fiori [tìm], cùng URL when-to-use; phần Worklist / List Report / ALP đã xác nhận [đọc-ui5]: Worklist = "a simplified list report page without a filter bar", để "display a collection of items that the user must process"; ALP = "combination of transactional and analytical data using chart and table"): "Users work through a small set of items one by one" → Worklist; "focus of the worklist lies on processing items … list report focuses on filtering" → List Report; "need to see the result and the impact of filter settings directly in a chart" → ALP; tránh List Report khi "drilldown is rarely used, and users work on different kinds of items". ALP chỉ hỗ trợ đầy đủ trong FCL khi không có KPI toàn cục (https://www.sap.com/design-system/fiori-design-web/v1-148/page-types/floorplans/analytical-list-page/usage [tìm]).

### KHUÔN MỚI 1 · Nhập mã (Initial Page)
Khi nào: người dùng **biết mã** của thứ cần làm (số phiếu, mã hàng, mã nhân viên, mã lô) hoặc cầm máy quét; danh sách là thừa. Gói: `kho-pos` (nhận / xuất / kiểm theo phiếu), `erp-b2b` (mở chứng từ theo số), `nhan-su` (tra hồ sơ). Căn cứ: Fiori Initial Page — chỉ đoạn trích, không có trong tài liệu SAPUI5 / Fiori elements đọc được → **E** + luật ô quét của `erp-b2b` §5 (E).
```
▭ [h1 việc: "Nhận hàng" · (ngữ cảnh: kho / ca)]
↓ [Ô mã lớn, focus sẵn: nhãn "Số phiếu hoặc quét mã" · nút value help (tìm theo tên / ngày) · Enter = mở]
↓ (Dòng trạng thái role="status": "Không tìm thấy PN-0012" / "Đã mở PN-0012")
↓ [Gần đây: 5–10 mã vừa mở, link]          (Việc chờ tôi: n — dẫn tới K1 đã lọc)
→ kết quả mở K2 / màn xử lý; xong quay về ô mã, focus lại ô
```
Lỗi hay gặp: ô quét mất focus sau khi báo lỗi; báo "không tìm thấy" bằng hộp thoại chặn (máy quét bắn tiếp vào hộp thoại).

### KHUÔN MỚI 2 · Danh sách phân tích (Analytical List Page)
Khi nào: người dùng cần **thấy bộ lọc làm thay đổi phân bố thế nào** trước khi xuống từng dòng (báo cáo công nợ theo tuổi nợ, tồn kho theo nhóm, nghỉ phép theo phòng). Gói: `erp-b2b`, `nhan-su`, `kho-pos` (báo cáo). Căn cứ: Fiori ALP [đọc-ui5] (C) https://ui5.sap.com/docs/topics/3d33684b08ca4490b26a844b6ce19b83.html — biểu đồ + bảng lai, visual filter; "bấm biểu đồ = chip lọc" chưa thấy ở nguồn đọc được (E).
```
▭ [h1 + biến thể lưu sẵn (tên + "[chưa lưu]") | Xuất]
▭ [Thanh lọc: chip / ô lọc · "Bộ lọc (n)" · (Biểu đồ lọc nhỏ: mỗi chiều một bar, bấm thanh = thêm lọc)]
↓ [Biểu đồ chính (bar / line) — bấm phần tử = lọc bảng bên dưới, hiện thành chip]
↓ [Chuyển: Biểu đồ + Bảng | Chỉ bảng | Chỉ biểu đồ]
↓ [Bảng K1 (tổng nhóm, số căn phải) + phân trang]
```
Luật: mọi lọc từ biểu đồ hiện thành chip gỡ được (lõi 16 §4); bảng thay thế cho biểu đồ (lõi ChartTable).

### KHUÔN MỚI 3 · Cột linh hoạt (Flexible Column Layout)
Khi nào: người dùng đi **danh sách → bản ghi → bản ghi con** liên tục và cần giữ ngữ cảnh (việc → việc con; đơn → dòng hàng → lô; phòng ban → nhân viên). Gói: `du-an-cong-viec`, `erp-b2b`, `nhan-su`. Căn cứ: Fiori FCL [đọc-ui5] (C) — "show two or three columns on a single page" https://ui5.sap.com/docs/topics/e762257125b34513b0859faa1610b09e.html; cấp 4 trở đi mở ở cột cuối toàn màn https://ui5.sap.com/docs/topics/623b01e57b2349e0888d9dc16020b135.html; đoạn trích cũ [tìm] ("can show two or even three floorplans next to each other … successor of the split-screen layout"; list report "usually displayed in the first column").
```
[Cột 1: K1 rút gọn (tìm + danh sách)] | [Cột 2: K2 bản ghi] | (Cột 3: bản ghi con)
 nút "Mở rộng / Toàn màn" trên đầu cột 2–3 · ✕ đóng cột · cột cuối đang mở nằm trong URL
```
Đề xuất co giãn (E): ≥ 1440 ba cột (≈ 25/50/25) · 1024–1439 hai cột, cột 1 thu khi mở cột 3 · < 1024 một cột, Back theo cột. Khác K1 + panel: panel là phụ, FCL là các trang ngang hàng có URL riêng.

### Khuôn đã đề xuất ở gói, nay có thêm căn cứ
- **Lưới sửa** (`erp-b2b` §4): Cloudscape inline edit [đọc] cho bảng — mỗi ô có icon sửa, xác nhận / huỷ theo ô, lỗi tại ô, thành công hiện icon tới lần sửa kế; dùng ở ≥ 3 gói (`erp-b2b` bảng lương, `nhan-su` chấm công, `kho-pos` kiểm kê) → đủ điều kiện đưa lên 02.
- **Gantt / timeline dự án**: không hệ nào trong phạm vi có hướng dẫn công khai đọc được → xem §Chỗ chưa chắc.

## Mẫu tương tác doanh nghiệp

Cột "Lõi" cho biết `16-mau.md` / chương khác đã có chưa: **có** = đã đủ, chỉ thêm số · **một phần** · **chưa**.

### 1. Draft / lưu nháp cấp đối tượng — Lõi: **một phần** (16 §2, §13 có tự lưu nháp, xung đột phiên bản; chưa có nháp-khoá)

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Fiori [đọc-ui5] | Draft = phiên bản tạm chưa lưu thành bản chính; hoạt động như **khoá sửa độc quyền** — người khác phải sửa lần lượt; một thực thể không thể có hai nháp | "locking mechanism to prevent multiple users from editing the same object" | https://ui5.sap.com/docs/topics/ed9aa41c563a44b18701529c8327db4d.html · https://cap.cloud.sap/docs/node.js/fiori |
| SAP CAP [đọc-ui5] (SỬA) | Khoá nháp tự hết hạn sau thời gian không hoạt động (cấu hình được); hết hạn → người khác được xoá nháp của người cũ để tạo nháp mình | **15 phút** mặc định (`cds.fiori.draft_lock_timeout`); số 30 phút của guideline v1-108 cũ chỉ là đoạn trích | https://cap.cloud.sap/docs/node.js/fiori |
| Fiori [tìm] · E | Khoá hết hạn mà nháp còn → trạng thái riêng "Unsaved Changes" (khác "Locked"); người cũ lưu khi người khác đã bắt đầu sửa → báo lỗi; chưa ai sửa → khoá được gia hạn. Đọc được chỉ: nháp báo "unsaved changes by another user" (V2) | 2 trạng thái (chỉ đoạn trích) | https://experience.sap.com/fiori-design-web/v1-30/locking · https://ui5.sap.com/docs/topics/b0eb3cc0e69a46ef99735c58566a7bf8.html |
| Fiori [tìm] · E | Rời trang chính đang ở nháp → hỏi: **Lưu** (vào bản chính) · **Giữ nháp** · **Bỏ nháp** · Huỷ điều hướng; OData V4 không tắt được — không thấy trong tài liệu SAPUI5 đọc được (chỉ thấy: `hideDraft` → chỉ Save + Cancel) | 3 + huỷ (chỉ đoạn trích) | URL draft-handling v1-148 như trên |
| Fiori [tìm] · E | Bấm "Bỏ nháp" → popover xác nhận xoá nháp — không thấy ở nguồn đọc được | 1 bước (chỉ đoạn trích) | như trên |
| Fiori [đọc-ui5] một phần | Không nháp (`hideDraft`): **Lưu** + **Huỷ** (C); trang con: thanh chân có **Áp dụng** ở chế độ tạo / sửa (C). "Có nháp → Lưu + Bỏ nháp" chỉ đoạn trích (E) | — | https://ui5.sap.com/docs/topics/ed9aa41c563a44b18701529c8327db4d.html · https://www.sap.com/design-system/fiori-design-web/v1-139/discover/frameworks/sap-fiori-elements/object-page/object-page-footer-bar-sap-fiori-elements [tìm] |
| PatternFly [đọc] | Wizard trong trang rời được → cảnh báo mất dữ liệu; có thể thêm "Lưu nháp" | — | https://www.patternfly.org/components/wizard/design-guidelines |

Đề xuất cho lõi (16 §13 thêm mục "Nháp có khoá", bậc C): đối tượng nghiệp vụ nhiều người sửa → nháp gắn người; đầu bản ghi + dòng danh sách hiện "Đang sửa bởi <tên> · từ 09:42"; lọc "Trạng thái sửa: Tất cả · Nháp của tôi · Đang bị khoá · Chưa lưu"; khoá hết hạn sau N phút không hoạt động (N do gói, gợi ý **15** — mặc định SAP CAP; sửa từ 30 ngày 2026-11-27).

### 2. Thay đổi chưa lưu — Lõi: **có** (16 §2); thêm số / nhãn

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Cloudscape [đọc] | Có thay đổi chưa lưu + rời hoặc thao tác bỏ dữ liệu → modal xác nhận **bất kể lượng dữ liệu**; không hiện khi mọi thay đổi đã lưu vào CSDL, khi là control mở-rộng-thêm; **không có tuỳ chọn "đừng hỏi lại"** | ví dụ: tiêu đề "Rời trang", nút "Huỷ" (link) + "Rời trang" (chính), thân dạng cảnh báo | https://cloudscape.design/patterns/general/unsaved-changes/ |
| Cloudscape [đọc] | Form tạo chưa nhập gì → thoát không hỏi | 0 ô → 0 hộp | https://cloudscape.design/patterns/resource-management/create/single-page-create/ |
| Primer [đọc] | `beforeunload` cho cảnh báo chung, không tuỳ biến chữ; lỗi lưu giữ nguyên dữ liệu trong form | — | https://primer.style/product/ui-patterns/saving/ |
| PatternFly [đọc] | Huỷ / ✕ wizard bỏ dữ liệu → xác nhận trước khi đóng (cả nút ✕ ở đầu) | — | https://www.patternfly.org/components/wizard/design-guidelines |

Khác biệt với lõi: lõi để "Tiếp tục sửa" làm mặc định, Cloudscape để nút "Rời trang" là primary → lõi an toàn hơn, giữ lõi.

### 3. Xoá có gõ xác nhận — Lõi: **có** (16 §1 bốn mức); khác ở chữ phải gõ

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Cloudscape [đọc] | **Một chạm**: rủi ro thấp, dễ tạo lại, không ảnh hưởng hạ tầng đang chạy; xoá ngay, gỡ khỏi trang, không thông báo | 1 tài nguyên | https://cloudscape.design/patterns/resource-management/delete/ |
| Cloudscape [đọc] | **Xác nhận đơn**: đang chạy nhưng không làm hỏng thứ khác, khó tạo lại; cả xoá hàng loạt không trọng yếu; phản hồi bằng flashbar / spinner | 1 hoặc nhiều | như trên |
| Cloudscape [đọc + tìm] | **Xác nhận bổ sung**: hậu quả nghiêm trọng / không đảo / dây chuyền; buộc gõ chữ trước khi nút chạy; có thể bắt tắt tài nguyên liên quan trước | gõ **"confirm"**, không phân biệt hoa thường, **dịch theo ngôn ngữ giao diện** | https://cloudscape.design/patterns/resource-management/delete/delete-with-additional-confirmation/ |

Đề xuất: giữ lõi *gõ tên đối tượng* cho xoá **một** đối tượng cấp cao (an toàn hơn, chống xoá nhầm đối tượng) — luật an toàn hơn thắng (README §4). Xoá **nhiều** đối tượng trọng yếu → gõ từ cố định đã dịch ("xoá"), không bắt gõ n tên. Hai luật này là bậc C, chưa có B.

### 4. Message handling — lỗi nhiều dòng — Lõi: **một phần** (ErrorSummary trong form, 08 §5); chưa có nút thông báo cấp trang

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Fiori [đọc-ui5] (vế "không đặt trong hộp thoại…" chỉ đoạn trích, E) | Message popover gom nhiều thông báo khác loại (lỗi, cảnh báo, thông tin, thành công); **mở từ nút thông báo ở thanh chân**; không đặt trong thanh chân hộp thoại, popover, vùng sửa một phần (ở đó dùng message box) | 1 nút / trang | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessagePopover.js ("triggered from a messaging button in the footer toolbar") · https://www.sap.com/design-system/fiori-design-web/v1-139/foundations/best-practices/global-patterns/messaging/messaging |
| Fiori [đọc-ui5] (SỬA) | Message toast cho **thành công / thông tin ngắn**; không dùng cho lỗi / cảnh báo; mặc định **giữa-đáy** (`CenterBottom`); một toast một lúc ở cùng chỗ; di chuột / chạm thì không tự tắt | **3.000 ms mặc định** (`duration=3000`); "không ngắn hơn" chỉ đoạn trích v1-108 (E) | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessageToast.js · https://www.sap.com/design-system/fiori-design-web/v1-108/ui-elements/message-toast/usage · https://www.sap.com/design-system/fiori-design-web/v1-120/ui-elements/message-toast/usage |
| Fiori [đọc-ui5] | Nút thông báo: **màu theo mức nặng nhất + số lỗi**; chỉ hiện khi có thông báo gắn ô; bấm một dòng → focus tới ô gây lỗi; đúng một thông báo thành công → toast | — | https://ui5.sap.com/docs/topics/239b1922758645e7b451e01ded7f56bc.html · https://ui5.sap.com/docs/topics/b365f2af2e59456e831c7ee98a896d0e.html |
| Primer [đọc] | Lỗi từng ô = InlineMessage; nhiều ô lỗi → thêm Banner; lỗi trong dialog hiện **trong dialog**, không đóng dialog | — | https://primer.style/product/ui-patterns/notification-messaging/ |
| Cloudscape [đọc] | Lỗi tạo: một trang → báo trên trang tạo; wizard → báo ở **từng bước và ở bước tóm tắt**; lỗi máy chủ cấp trang = alert có hướng dẫn khắc phục | — | https://cloudscape.design/patterns/resource-management/create/ · https://cloudscape.design/patterns/resource-management/create/multi-page-create/ |

Đề xuất cho lõi (08 / thanh-phan, bậc C → D khi có ≥ 3): **MessageButton** cho form / chứng từ dài có kiểm tra nghiệp vụ phía máy chủ: ở thanh chân dính, icon mức nặng nhất + số ("⚠ 3"), mở popover danh sách nhóm theo mức, mỗi dòng: ô / dòng hàng + nội dung + link nhảy tới ô; tự cập nhật khi sửa xong lỗi. Lỗi phía trình duyệt vẫn theo ErrorSummary của lõi.

### 5. Variant / bộ lọc lưu sẵn — Lõi: **chưa** (K1 chỉ nhắc tên)

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Cloudscape [đọc] | Lưu từ menu hành động của bộ lọc: tên (bắt buộc, kiểm trùng phía trình duyệt), mô tả (tuỳ), "Đặt làm mặc định"; kết quả báo bằng flashbar | — | https://cloudscape.design/patterns/general/filter-patterns/saved-filter-sets/ |
| Cloudscape [đọc] | Đã sửa bộ lọc của một set → nhãn **"<tên> [chưa lưu]"**; "Cập nhật bộ lọc hiện tại" mở modal so **token cũ ↔ mới**; xoá / cập nhật luôn xác nhận | — | như trên |
| Cloudscape [đọc] | Set mặc định có nhãn "Mặc định"; áp khi vào trang **trừ khi URL có tham số lọc**; "Đặt làm mặc định" tắt khi chưa chọn set hoặc set đang có thay đổi chưa lưu | — | như trên |
| Cloudscape [đọc] | Ô chọn set nằm **trong** thanh lọc thuộc tính, nhãn "Bộ lọc đã lưu", placeholder "Chọn bộ lọc"; nhiều set → ô chọn có tìm | — | như trên |
| Fiori [đọc-ui5] (vế "chỉ khi áp thủ công" chỉ đoạn trích, E) | Variant cấp trang **hoặc** cấp control — không dùng chung; variant cấp trang List Report gom lọc + bảng | 1 / trang | https://ui5.sap.com/docs/topics/8ce658e05498466d9a74823b94e840ac.html · https://www.sap.com/design-system/fiori-design-web/v1-96/page-types/floorplans/list-report-floorplan-sap-fiori-element/usage [tìm] |
| Fiori [đọc-ui5] (vế "Lưu bị tắt với view người khác" chỉ đoạn trích, E) | Tên view kèm `*` khi chưa sạch ("Standard*"); có "Lưu thành…", hộp "Quản lý view", view công khai / riêng, tác giả, mặc định; view không `changeable` thì không sửa được | — | https://ui5.sap.com/docs/topics/8ce658e05498466d9a74823b94e840ac.html · https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/VariantManagement.js · https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/VariantItem.js · https://www.sap.com/design-system/fiori-design-web/v1-139/ui-elements/variant-management/usage |

### 6. Value help (chọn giá trị từ tập lớn) — Lõi: **một phần** (Combobox)

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Fiori [đọc-ui5] | Value help dialog cho tập lớn (ví dụ > 1.000 mục) hoặc tìm theo nhiều thuộc tính; cột lấy từ value list; "bắt đầu bằng control ít phức tạp nhất" chỉ đoạn trích (E) | > 1.000 (ví dụ SAP) | https://ui5.sap.com/docs/topics/2b70be237a2a411b9496aa5f6a009992.html · https://ui5.sap.com/docs/topics/3faed838512648b099e14dfec458d847.html · https://www.sap.com/design-system/fiori-design-web/v1-142/ui-elements/value-help-dialog/usage |
| Fiori [đọc-ui5] một phần | Tab **Đặt điều kiện** (bằng, khoảng, chứa, bắt đầu / kết thúc bằng, loại trừ) cho ô dùng để lọc; ẩn khi chỉ cho một / nhiều giá trị đơn (C). Tab "Tìm & chọn" + số đếm trên tab chỉ đoạn trích (E) | 2 tab + đếm (đếm: E) | như trên |
| Fiori [tìm] · E | Điện thoại không dùng dialog đầy đủ → select dialog rút gọn — không thấy ở nguồn đọc được | — | https://www.sap.com/design-system/fiori-design-web/v1-142/ui-elements/value-help-dialog/usage |
| PatternFly [đọc] | Select đơn > 10 mục → có typeahead | > 10 | https://www.patternfly.org/patterns/filters/design-guidelines |

Đề xuất (E): Combobox (lõi) cho ≤ ~200 mục tìm được; **ValueHelpDialog** khi cần xem nhiều cột để phân biệt (mã · tên · nhóm · tồn), lọc theo cột hoặc chọn nhiều — nút "🔍" cuối ô mở hộp M/L có bảng + ô tìm + chip đã chọn; gõ thẳng mã vào ô vẫn được.

### 7. Chọn hàng loạt — Lõi: **có** (16 §6, qđ 9); thêm menu + mâu thuẫn

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| PatternFly [đọc] | Bộ chọn = checkbox tách + mũi tên: **Bỏ chọn** (tắt khi 0) · **Chọn trang** · **Chọn tất cả** (bỏ được nếu không hỗ trợ) · (lọc nhanh "Đang lỗi") | 3 mục | https://www.patternfly.org/patterns/bulk-selection |
| PatternFly [đọc] | Bộ chọn là mục **đầu tiên** của toolbar; nhãn đếm tổng đã chọn **qua mọi trang**; checkbox đầu bảng chỉ chọn trang hiện tại; sau hành động toàn cục, lựa chọn **giữ nguyên** | — | như trên |
| Cloudscape [đọc] | Checkbox đầu cột chọn **chỉ hàng đang thấy**; hành động chỉ áp hàng đã chọn đang thấy; **sắp xếp, đổi trang, đổi tuỳ chọn, hàng biến mất → xoá lựa chọn** | — | https://cloudscape.design/patterns/resource-management/view/table-view/ |
| Primer [đọc] | Hành động hàng ở cột cuối, không cần tiêu đề cột; nhiều hành động → menu, **kéo ra ngoài tối đa 1** | ≤ 1 nút lộ | https://primer.style/product/components/data-table/ |

Mâu thuẫn: lõi (giữ qua trang, theo PatternFly + NN/g) vs Cloudscape (xoá khi đổi trang). Đề xuất giữ lõi nhưng **bắt buộc nhãn đếm "n đã chọn (cả trang khác)"** khi giữ qua trang; nếu sản phẩm không giữ được thì phải xoá rõ ràng như Cloudscape, không giữ nửa vời.

### 8. Thông báo flashbar / toast / ngăn kéo — Lõi: **có** (08, 16 §14); thêm số

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Cloudscape [đọc, trang cắt] | Flashbar = một hoặc nhiều thông báo trạng thái thao tác quan trọng (lỗi, thành công, đang chạy, thông tin), đặt **trên cùng vùng nội dung** của trang bảng (khối A) | 4 loại + in-progress | https://cloudscape.design/components/flashbar/ · https://cloudscape.design/patterns/resource-management/view/table-view/ |
| Cloudscape [nhớ] | Flashbar không tự tắt với lỗi; nhiều tin gộp thành chồng thu gọn có đếm | — | (chưa kiểm, trang bị cắt) |
| Primer [đọc] | Tránh toast trên github.com (trợ năng); thành công "dùng tiết kiệm", bỏ khi kết quả đã thấy; tin hệ thống không đóng được tới khi xử lý xong | — | https://primer.style/product/ui-patterns/notification-messaging/ · https://primer.style/product/ui-patterns/saving/ |
| PatternFly [đọc] | Ngăn kéo thông báo: phủ nội dung, neo **mép phải**, mở từ chuông ở masthead; mới nhất trên; chưa đọc **in đậm**; hành động toàn cục: Đánh dấu tất cả đã đọc · Xoá tất cả · Cài đặt | — | https://www.patternfly.org/components/notification-drawer/design-guidelines |
| PatternFly [đọc] | Nhóm theo loại dạng accordion, mở **một** nhóm, nhớ nhóm đang mở; **≤ 3–4 nhóm**; huy hiệu nhóm ẩn khi 0 | ≤ 3–4 | như trên |
| PatternFly [đọc] | Thời gian tương đối cho sự kiện **< 1 giờ**, sau đó giờ tuyệt đối; "Xoá" chỉ gỡ khỏi ngăn kéo, không xoá khỏi hệ thống; việc cần làm ngay → modal, không chỉ ngăn kéo | 1 giờ | như trên |

### 9. Timeout — Lõi: **có** (16 §12, WCAG 2.2.1)
Không hệ nào trong phạm vi có trang timeout đọc được (tìm Cloudscape không ra). Fiori dùng *hết hạn khoá* (15 phút mặc định SAP CAP, mục 1) — khác hết phiên. Nguồn ngoài phạm vi chỉ để tham khảo: NIST SP 800-63B phân biệt **timeout không hoạt động** và **thời hạn phiên tuyệt đối** [tìm] https://pages.nist.gov/800-63-4/sp800-63b/session. Đề xuất: lõi giữ nguyên; gói `quan-tri-saas` thêm trang cài đặt thời hạn phiên cho quản trị (E).

### 10. Wizard / tạo nhiều bước — Lõi: **có** (K6 ≤ 5 bước); thêm luật

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Cloudscape [đọc] | Ngưỡng bề mặt: 1 trường → modal; 2–15 trường chính hoặc ≤ 5 nhóm → một trang; > 16 trường hoặc > 5 nhóm → nhiều trang | 1 / 2–15 / > 16 | https://cloudscape.design/patterns/resource-management/create/ |
| Cloudscape [đọc] | Vùng chính: trường bắt buộc không có mặc định tốt + trường ≥ 80 % người dùng muốn thấy; còn lại vào khối "Cài đặt thêm" thu gọn, nhãn là danh từ | 80 % | như trên + https://cloudscape.design/patterns/resource-management/create/single-page-create/ |
| Cloudscape [đọc] | Tiêu đề h1 bắt đầu bằng động từ "Tạo <đối tượng>"; mục breadcrumb cuối = đúng tiêu đề; **không disable nút chính** dù chưa đủ trường; sidebar đóng mặc định ở form | — | single-page-create |
| Cloudscape [đọc] | Wizard **3–5 trang**, tối đa 7; quay lại sửa được; trang Xem lại chia theo bước, cùng thứ tự, tiêu đề bước bỏ động từ đầu, mỗi phần một nút Sửa; ≥ 3 cặp nhãn-giá trị → 2 cột; không sửa tại chỗ / modal sửa trên Xem lại | 3–5 (≤ 7) | https://cloudscape.design/patterns/resource-management/create/multi-page-create/ |
| PatternFly [đọc] | Một nút chính (thường "Tiếp"); bước 1 tắt "Quay lại"; bước cuối nhãn động từ cụ thể ("Tạo"); **luôn kết bằng bước Xem lại**; có bước tuỳ chọn → nút cấp 3 "Tới Xem lại" khi bắt buộc đã xong | 1 nút chính | https://www.patternfly.org/components/wizard/design-guidelines |
| PatternFly [đọc] | Sau Gửi: **ẩn dải bước**; > vài giây → màn tiến độ (Huỷ chỉ khi dừng được và Huỷ phải hoàn nguyên); màn hoàn tất: nút chính đưa tới kết quả, không có đích → "Đóng" là chính; việc nền → link theo dõi | — | như trên |
| PatternFly [đọc] | Điện thoại: dải bước thu thành dropdown; bước con ẩn tới khi tới bước cha, cha tự thu khi xong | — | như trên |
| Fiori [đọc-ui5] | Wizard cho việc dài hoặc lạ; không dùng cho việc quen thuộc hoặc ≤ 2 bước; điện thoại: dải bước gộp, chạm mở popover chọn bước | **3–8 bước** | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/Wizard.js · when-to-use [tìm] |

Mâu thuẫn: Cloudscape modal chỉ cho **1** trường; lõi qđ 20 cho **≤ 5**. Cả hai bậc C → giữ lõi, ghi ở Chỗ chưa chắc.

### 11. Chỗ đặt hành động — Lõi: **một phần** (K2 ≤ 1 nút chính đầu; K3 thanh chứng từ dính trên; qđ 6)

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Fiori [đọc-ui5] | Tiêu đề trang = hành động toàn đối tượng (Sửa, Xoá, Sao chép, Thêm; chia sẻ trong menu); **thanh chân = hành động chốt** (mặc định Lưu; tích cực / tiêu cực mặc định Chấp nhận / Từ chối). Vế "đổi trạng thái vĩnh viễn, có thể rời trang" chỉ đoạn trích (E) | — | https://github.com/SAP/openui5/blob/master/src/sap.f/src/sap/f/semantic/SemanticPage.js · https://www.sap.com/design-system/fiori-design-web/v1-96/foundations/best-practices/global-patterns/action-placement [tìm] |
| Fiori [đọc-ui5] một phần | Thanh chân có nút ở chế độ tạo / sửa (trang con: Áp dụng); bản Fiori elements đầy đủ chỉ đoạn trích | — | https://ui5.sap.com/docs/topics/ed9aa41c563a44b18701529c8327db4d.html · footer-bar URL [tìm] |
| Primer [đọc] | Nút lưu trang: **trái-dưới**, Huỷ bên phải nút lưu; trong dialog: **phải-dưới**, Huỷ bên trái; sửa tại chỗ: nút lưu sát ô | — | https://primer.style/product/ui-patterns/saving/ |
| Primer [đọc] | Lưu áp cho cả trang → nút primary; áp cho một nhóm control → secondary | — | như trên |
| Cloudscape [đọc] | Hành động đầu bảng = toàn cục; hành động trong ô = theo ngữ cảnh | — | table-view URL |

Mâu thuẫn với lõi K3 "thanh hành động dính **trên**" của trang chứng từ: Fiori đặt hành động chốt ở **chân dính**. Đề xuất (E): giữ một chỗ duy nhất mỗi sản phẩm; chứng từ dài (cuộn > 2 màn) ưu tiên chân dính vì nút chốt gần chỗ kết thúc đọc, và MessageButton ở cùng thanh.

### 12. Lưu tường minh vs tự lưu — Lõi: **có** (K5 "mỗi trang một cách lưu", 16 §13)

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Primer [đọc] | Không bao giờ trộn hai kiểu lưu trong một form; tránh trộn trên một trang nhiều form; mặc định bắt đầu bằng lưu tường minh | 1 kiểu / form | https://primer.style/product/ui-patterns/saving/ |
| Primer [đọc] | Tường minh cho control khai báo (ô chữ, nhóm checkbox / radio, select gốc, multi-select); tự lưu cho control mệnh lệnh (switch, segmented, dropdown chọn một không phải select gốc) | — | như trên |
| Primer [đọc] | **Một nút lưu mỗi form và mỗi trang**; không mỗi section một nút lưu; tất cả tự lưu → không có nút lưu | 1 | như trên |
| Primer [đọc] | Không disable / ẩn nút lưu kể cả form chưa hợp lệ hay chưa đổi (không Tab tới được, tương phản thấp) | — | như trên |

Khác lõi K5 (cho phép "nút Lưu cuối mỗi nhóm"): Primer cấm nhiều nút lưu một trang. Đề xuất: K5 trang cài đặt nhiều nhóm độc lập (mỗi nhóm là một form riêng có h2) vẫn được một nút mỗi nhóm; nhóm phụ thuộc nhau → một nút.

### 13. Bộ lọc — Lõi: **có** (16 §4); thêm loại và chế độ áp

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Cloudscape [đọc] | Text filter: tài nguyên đơn giản, biết đúng từ cần tìm, không toán tử · Collection select: lọc 1–2 thuộc tính (trạng thái, loại), luôn AND · Property filter: nhiều thuộc tính, AND / OR / NOT, nhiều giá trị một thuộc tính, gỡ từng giá trị | 1–2 thuộc tính | https://cloudscape.design/patterns/general/filter-patterns/ |
| Cloudscape [đọc] | Hiện toán tử khi ≥ 2 bộ lọc; lọc áp lên **toàn tập**, không chỉ hàng đang thấy; không đổi tiêu đề cột sau khi lọc | ≥ 2 | như trên + table-view |
| PatternFly [đọc] | Giữa các thuộc tính AND, trong một thuộc tính OR; "Xoá bộ lọc" đặt sau nhãn cuối; placeholder "Lọc theo <thuộc tính>" | — | https://www.patternfly.org/patterns/filters/design-guidelines |
| PatternFly [đọc] | Lỗi giới hạn lọc (vượt số lọc / số chọn) hiện trên nút lọc + tooltip giải thích; di động: thu bộ lọc sau icon, gộp thành một lọc nhiều mặt | — | như trên |
| Fiori elements [đọc-ui5] (SỬA) | **Mặc định nút Go** (áp thủ công; Enter = Go); áp ngay (live) chỉ cho ứng dụng ít dữ liệu, dữ liệu lớn dễ chậm. Guideline cũ "ưu tiên áp ngay" + "làm xám vùng kết quả tới khi Go" chỉ đoạn trích (E) | — | https://ui5.sap.com/docs/topics/4bd7590569c74c61a0124c6e370030f6.html · https://github.com/SAP/openui5/blob/master/src/sap.ui.mdc/src/sap/ui/mdc/filterbar/FilterBarBase.js · https://www.sap.com/design-system/fiori-design-web/v1-148/ui-elements/filter-bar/usage [tìm] |
| Fiori [đọc-ui5] | Nút "Adapt Filters ({0})" hiện số lọc đang bật; lọc bắt buộc phải có giá trị trước khi tìm. "Điền sẵn để mở trang không báo lỗi" chỉ đoạn trích (E) | (n) | https://github.com/SAP/openui5/blob/master/src/sap.ui.mdc/src/sap/ui/mdc/messagebundle.properties · https://ui5.sap.com/docs/topics/4bd7590569c74c61a0124c6e370030f6.html |

### 14. Kéo thả — Lõi: **có** (K8, 04 §6 lối thay thế); thêm số đo

| Hệ | Luật | Số đo | URL |
|---|---|---|---|
| Atlassian [đọc] | Tay nắm: kéo là hành động chính → luôn hiện, `cursor: grab`; kéo là phụ → hiện khi hover / `focus-within`, trễ `grab` 800 ms; tay nắm là phần kéo duy nhất → vùng chạm ≥ 24×24 | 800 ms · 24×24 | https://atlassian.design/components/pragmatic-drag-and-drop/design-guidelines |
| Atlassian [đọc] | Vạch thả 2 px màu `border.selected`, đầu tròn 8 px; nằm giữa khe hai mục; danh sách rỗng không vẽ vạch; vùng nhận đổi nền, chuyển 350 ms; sắp xếp trong một vùng thì không đổi nền | 2 / 8 / 350 ms | như trên |
| Atlassian [đọc] | Xem trước lệch (16, 8), không xoay; thẻ không lệch; **≤ 280×280, ≤ 3 thông tin**; bản gốc mờ `opacity: 0.4`; nhiều mục → chồng + huy hiệu đếm | 280 · 3 · 0,4 | như trên |
| Atlassian [đọc] | Cập nhật lạc quan rồi lưu nền; mục vừa thả nhấp nháy `background.selected` **700 ms**; hover lên mục thu gọn 500 ms → mở | 700 / 500 ms | như trên |
| Atlassian [đọc] | Mọi mục kéo được phải có control trợ năng cho cùng kết quả: thêm "Di chuyển…" vào menu "⋯", không có menu → tay nắm thành nút menu; cây → "Di chuyển" mở modal form | — | như trên |

### 15. Mật độ — xem mục riêng phía dưới.

## Theo gói

### erp-b2b (chứng từ, kế toán, mua hàng, sản xuất, duyệt)
**Người dùng & việc**: kế toán / mua hàng lọc tập lớn và thao tác hàng loạt (List Report); quản lý duyệt hàng đợi nhỏ từng phiếu (Worklist); điều hành xem tác động bộ lọc (ALP); người lập chứng từ sửa đối tượng nhiều người cùng chạm (draft + khoá).
**Trang chủ chốt**: danh sách chứng từ → K1 · hộp việc duyệt → K1 biến thể Worklist / K7 · báo cáo công nợ, mua hàng theo nhà cung cấp → **KHUÔN MỚI: Danh sách phân tích** · chứng từ → K2 + chế độ sửa K3 có nháp · mở chứng từ theo số → **KHUÔN MỚI: Nhập mã** · đơn → dòng hàng → lô → **KHUÔN MỚI: Cột linh hoạt** (tuỳ chọn).

| Luật | Số | Mức đề xuất | Bậc | URL |
|---|---|---|---|---|
| Chứng từ nhiều người sửa: nháp là khoá; người khác thấy "Đang sửa bởi <tên> · <giờ>" ở đầu bản ghi và dòng danh sách | — | Chuẩn | C (khoá) [đọc-ui5]; nhãn "Đang sửa bởi" E | https://ui5.sap.com/docs/topics/ed9aa41c563a44b18701529c8327db4d.html |
| Khoá nháp tự hết hạn sau thời gian không hoạt động (cấu hình được); hết hạn → người khác được bỏ nháp cũ để sửa, sau khi xác nhận; trạng thái "Có thay đổi chưa lưu của <tên>" (E) | **15 phút** mặc định (SỬA từ 30) | Chuẩn | C [đọc-ui5] | https://cap.cloud.sap/docs/node.js/fiori |
| Rời chứng từ đang nháp: Lưu · Giữ nháp · Bỏ nháp (+ Huỷ); Bỏ nháp có xác nhận | 3 lựa chọn | Chuẩn | E (chỉ đoạn trích Fiori v1-148; không thấy ở SAPUI5) | https://www.sap.com/design-system/fiori-design-web/v1-148/foundations/best-practices/global-patterns/object-handling/draft-handling |
| Danh sách lọc được theo trạng thái sửa (Tất cả · Nháp của tôi · Đang bị khoá · Chưa lưu) | 4 giá trị | Hoàn thiện | E (Fiori [nhớ]) | https://www.sap.com/design-system/fiori-design-web/v1-148/page-types/floorplans/list-report-floorplan-sap-fiori-element/usage |
| Hành động chốt (Lưu, Gửi duyệt, Ghi sổ, Duyệt / Từ chối) ở **một** thanh dính; hành động toàn đối tượng (Sửa, Xoá, Nhân bản) ở đầu bản ghi | — | Chuẩn | C [đọc-ui5] | https://github.com/SAP/openui5/blob/master/src/sap.f/src/sap/f/semantic/SemanticPage.js |
| Kiểm tra nghiệp vụ trả nhiều lỗi → nút thông báo ở thanh hành động (màu mức nặng nhất + số), danh sách nhảy tới ô / dòng hàng | 1 nút / trang | Chuẩn | C [đọc-ui5] | https://ui5.sap.com/docs/topics/239b1922758645e7b451e01ded7f56bc.html · https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessagePopover.js |
| Toast chỉ cho thành công (hoặc thông tin ngắn); lỗi / cảnh báo không bao giờ bằng toast | 0 lỗi qua toast | Chuẩn | C [đọc-ui5] + D (lõi) | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessageToast.js |
| Một chế độ xem lưu sẵn cho cả trang; view có sẵn / công khai không ghi đè được, chỉ "Lưu thành…"; tên kèm "[chưa lưu]" khi đã đổi | 1 / trang | Chuẩn | C | https://cloudscape.design/patterns/general/filter-patterns/saved-filter-sets/ · https://www.sap.com/design-system/fiori-design-web/v1-139/ui-elements/variant-management/usage |
| Báo cáo dữ liệu lớn: lọc thủ công (nút Áp dụng / Enter) là mặc định — C [đọc-ui5]; vùng kết quả xám + "Bấm Áp dụng để cập nhật" cho tới khi áp — E (chỉ đoạn trích) | — | Chuẩn (thủ công) · Hoàn thiện (làm xám) | C / E | https://ui5.sap.com/docs/topics/4bd7590569c74c61a0124c6e370030f6.html |
| Chọn đối tác / mặt hàng / tài khoản từ tập lớn: gõ mã trực tiếp **và** hộp value help có bảng nhiều cột + đặt điều kiện | — | Chuẩn | C [đọc-ui5] | https://ui5.sap.com/docs/topics/2b70be237a2a411b9496aa5f6a009992.html |
| Trạng thái chứng từ dùng thang *trạng thái*; rủi ro / ngoại lệ (quá hạn mức, sai lệch đối soát) dùng thang *mức nghiêm trọng*, không lẫn icon | 5 + 6 | Chuẩn | C | https://www.patternfly.org/patterns/status-and-severity |

**Thành phần riêng (mới)**: MessageButton (thanh dính) · DraftLockBadge ("Đang sửa bởi …") · ValueHelpDialog · VariantSelect (tên + [chưa lưu] + Lưu / Lưu thành / Quản lý).
**Ngoại lệ có điều kiện**: thanh hành động chốt đặt **chân dính** thay vì đầu (K3) khi chứng từ cuộn > 2 màn và có MessageButton (thanh chân Fiori · C [đọc-ui5]; ngưỡng "> 2 màn" · E).
**Lỗi hay gặp**: hai người cùng sửa chứng từ, người lưu sau ghi đè im lặng · nháp mồ côi khoá đối tượng vô hạn · lỗi ghi sổ hiện bằng toast tự tắt · view chung bị một người sửa làm mất cho cả phòng.

### kho-pos (WMS: nhập / xuất / chuyển / picking / packing / quét; POS)
**Người dùng & việc**: thủ kho cầm máy quét / tablet (cảm ứng, một tay) nhận, nhặt, đóng gói theo phiếu; giám sát kho theo dõi hàng đợi phiếu; thu ngân bán tại quầy.
**Trang chủ chốt**: nhận / xuất / kiểm theo số phiếu → **KHUÔN MỚI: Nhập mã** · danh sách phiếu chờ xử lý → K1 biến thể Worklist (tab trạng thái có đếm) · màn xử lý phiếu (quét từng dòng) → K2 / K3 chứng từ · kiểm kê → **Lưới sửa** · báo cáo tồn theo nhóm → **KHUÔN MỚI: Danh sách phân tích** · POS → chưa có khuôn (§Chỗ chưa chắc).

| Luật | Số | Mức đề xuất | Bậc | URL |
|---|---|---|---|---|
| Thiết bị cảm ứng (máy quét, tablet kho, POS) dùng mật độ thoáng: vùng chạm ≥ 44 px; máy bàn chuột + phím mới dùng dày (hàng / thanh 32) | 44 / 32 | Chuẩn | C [đọc-ui5] + A (WCAG 2.5.8 sàn 24) | https://ui5.sap.com/docs/topics/e54f729da8e3405fae5e4fe8ae7784c1.html · https://cdn.jsdelivr.net/npm/@sap-theming/theming-base-content/content/Base/baseLib/sap_horizon/variables.json (`sapElement_LineHeight` 2.75rem, `sapElement_Compact_LineHeight` 2rem) |
| Không trộn hai mật độ trong một trang / một cây giao diện; đặt mật độ ở cấp ứng dụng (gốc view), người dùng máy bàn chọn được; "nhớ lựa chọn" chưa thấy (E) | 1 / trang | Chuẩn | C [đọc-ui5] | https://ui5.sap.com/docs/topics/e54f729da8e3405fae5e4fe8ae7784c1.html · https://ui5.sap.com/docs/topics/13e6f3bfc54c4bd7952403e20ff447e7.html |
| Trang Nhập mã: ô mã focus sẵn, Enter mở; không tìm thấy → báo tại chỗ (`role="status"`), không hộp thoại chặn, focus giữ ở ô | 0 hộp thoại | Chuẩn | E (Initial Page chỉ đoạn trích, không có trong SAPUI5) + A (WCAG 4.1.3 cho status) | https://www.sap.com/design-system/fiori-design-web/v1-148/page-types/floorplans/when-to-use-which-floorplan [tìm] |
| Hàng đợi phiếu nhỏ xử lý lần lượt → Worklist (tab trạng thái + hành động trên hàng), không dựng filter bar nặng | — | Chuẩn | C [đọc-ui5] (Worklist = List Report không thanh lọc; tab đếm · E) | https://ui5.sap.com/docs/topics/d1d588f1061b4bac96a1facb80d3f3a2.html |
| Gỡ một dòng vừa quét nhầm: một chạm + Hoàn tác (rủi ro thấp, tạo lại được); xoá phiếu đã xác nhận xuất kho: xác nhận nêu số dòng / số lượng | — | Chuẩn | C | https://cloudscape.design/patterns/resource-management/delete/ |
| Sửa số lượng trên lưới kiểm kê: icon sửa luôn hiện ở cột sửa được, xác nhận / huỷ theo ô, lỗi tại ô, ô đã lưu có dấu thành công tới lần sửa kế | — | Chuẩn | C | https://cloudscape.design/patterns/resource-management/edit/inline-edit/ |
| Đang sắp theo cột vừa sửa → cột chuyển "không sắp" để hàng không nhảy khỏi tầm mắt; có nút làm mới ở đầu bảng | — | Chuẩn | C | như trên |
| Chọn nhiều phiếu để in / gán người nhặt: bộ chọn đầu toolbar có Bỏ chọn · Chọn trang · Chọn tất cả + đếm qua trang | 3 mục | Chuẩn | C | https://www.patternfly.org/patterns/bulk-selection |
| Cảnh báo tồn (hết, dưới mức tối thiểu, sắp hết hạn) = thang mức nghiêm trọng có đếm, xếp nặng → nhẹ, đếm là link tới danh sách đã lọc | 3–6 bậc | Chuẩn | C | https://www.patternfly.org/patterns/status-and-severity |
| Toast thành công khi quét (POS / kho) nằm giữa-đáy, 3 s, không dùng cho lỗi quét | 3.000 ms (mặc định SAPUI5; SỬA từ "≥") | Hoàn thiện | C [đọc-ui5] | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessageToast.js |

**Thành phần riêng**: ScanField (đã có ở erp-b2b §5 → dời về đây) · SeverityCountGroup (icon + số, link) · Lưới sửa.
**Ngoại lệ có điều kiện**: mật độ thoáng trên bảng [app] dày dữ liệu khi `pointer: coarse` hoặc thiết bị kho được khai báo cảm ứng (Fiori cozy · C [đọc-ui5]: "use cozy on touch devices"); trái mặc định "compact cho kho" của `erp-b2b` §9.
**Lỗi hay gặp**: bảng compact 32 px trên tablet kho → bấm nhầm hàng · hộp thoại lỗi cướp focus làm máy quét bắn mã vào nút · sửa số lượng làm hàng nhảy vị trí vì đang sắp theo cột đó · cảnh báo tồn chỉ bằng màu.

### nhan-su (hồ sơ, tuyển dụng, chấm công, nghỉ phép, lương, đánh giá, sơ đồ tổ chức, tự phục vụ)
**Người dùng & việc**: HR quản lý hồ sơ, chốt công / lương (lưới, nhiều lỗi kiểm tra); quản lý duyệt nghỉ phép / OT (hàng đợi nhỏ); nhân viên tự phục vụ (xin nghỉ, xem phiếu lương — dùng ít, trên điện thoại).
**Trang chủ chốt**: danh sách nhân viên → K1 · hồ sơ → K2 (details page with tabs: Thông tin · Hợp đồng · Công · Lương · Lịch sử) · thêm nhân viên / onboarding → K6 · duyệt nghỉ phép → K1 Worklist / K7 · bảng công tháng → **Lưới sửa** · báo cáo nhân sự theo phòng → **KHUÔN MỚI: Danh sách phân tích** · phòng ban → nhân viên → **KHUÔN MỚI: Cột linh hoạt** · tự phục vụ → K3 (form một trang ngắn).

| Luật | Số | Mức đề xuất | Bậc | URL |
|---|---|---|---|---|
| Thêm nhân viên: ≤ 15 trường chính → một trang; nhiều nhóm (> 5: cá nhân, hợp đồng, lương, tài khoản, thiết bị…) → wizard 3–5 trang, ≤ 7 | 15 · 3–5 (≤ 7) | Chuẩn | C | https://cloudscape.design/patterns/resource-management/create/ · https://cloudscape.design/patterns/resource-management/create/multi-page-create/ |
| Trường chính chỉ gồm bắt buộc không có mặc định tốt + trường ≥ 80 % HR cần; còn lại trong "Thông tin thêm" thu gọn | 80 % | Chuẩn | C | https://cloudscape.design/patterns/resource-management/create/single-page-create/ |
| Onboarding kết bằng Xem lại chia theo bước, mỗi phần nút Sửa; sau Gửi ẩn dải bước; tạo tài khoản / gửi lời mời chạy nền → màn tiến độ rồi màn hoàn tất có link tới hồ sơ | — | Chuẩn | C | https://www.patternfly.org/components/wizard/design-guidelines |
| Hồ sơ nhiều việc độc lập → details page có tab; hồ sơ là cửa vào tài nguyên liên quan (đơn nghỉ, phiếu lương) → dạng hub có xem trước + link "Xem tất cả" | — | Chuẩn | C | https://cloudscape.design/patterns/resource-management/details/ |
| Hồ sơ HR nhiều người sửa: nháp-khoá + "Đang sửa bởi" (như erp-b2b) | — | Chuẩn | C [đọc-ui5] | https://ui5.sap.com/docs/topics/ed9aa41c563a44b18701529c8327db4d.html |
| Chốt công / lương trả nhiều lỗi theo người: nút thông báo cấp trang (mức nặng nhất + số), danh sách nhóm theo người, bấm → nhảy tới ô | — | Chuẩn | C [đọc-ui5] (MessagePopover `groupItems`) | https://ui5.sap.com/docs/topics/239b1922758645e7b451e01ded7f56bc.html · https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessagePopover.js |
| Chọn nhân viên / phòng ban từ tập lớn: value help có cột mã · tên · phòng · chức danh; danh sách ngắn (≤ 10) → select thường | > 10 → typeahead | Chuẩn | C | https://www.sap.com/design-system/fiori-design-web/v1-142/ui-elements/value-help-dialog/usage · https://www.patternfly.org/patterns/filters/design-guidelines |
| Trang tự phục vụ: một kiểu lưu, một nút gửi, không disable nút gửi; báo thành công tại chỗ (InlineMessage) hoặc Banner sau chuyển trang, không toast | 1 | Chuẩn | C | https://primer.style/product/ui-patterns/saving/ |

**Thành phần riêng**: ValueHelpDialog (người) · MessageButton · OrgChart (chưa có nguồn — §Chỗ chưa chắc).
**Ngoại lệ có điều kiện**: không thêm ngoại lệ mới; Lưới sửa đã có ở `erp-b2b` §7.
**Lỗi hay gặp**: form thêm nhân viên 40 trường một trang · chốt lương báo lỗi bằng toast "Có 12 lỗi" không chỉ chỗ · HR mở hồ sơ đang được người khác sửa, cả hai lưu.

### du-an-cong-viec (task, kanban, lịch, timeline / Gantt, bình luận, duyệt, lịch sử)
**Người dùng & việc**: thành viên xem "việc của tôi", đổi trạng thái, bình luận; trưởng nhóm sắp xếp ưu tiên (kéo thả), giao việc hàng loạt; quản lý xem tiến độ.
**Trang chủ chốt**: việc của tôi → K1 với bộ lọc lưu sẵn mặc định · bảng Kanban → K8 · việc → việc con → **KHUÔN MỚI: Cột linh hoạt** (hoặc K1 + panel) · lịch → K9 · timeline / Gantt → chưa có khuôn (§Chỗ chưa chắc) · tổng quan dự án → K4 thẻ.

| Luật | Số | Mức đề xuất | Bậc | URL |
|---|---|---|---|---|
| Kéo thả: vạch thả 2 px giữa khe, xem trước ≤ 280×280 và ≤ 3 thông tin, bản gốc mờ 0,4, thẻ không xoay, nhấp nháy 700 ms sau khi thả | 2 · 280 · 3 · 0,4 · 700 ms | Chuẩn | C | https://atlassian.design/components/pragmatic-drag-and-drop/design-guidelines |
| Mọi thẻ kéo được có "Di chuyển…" trong menu "⋯" (hoặc tay nắm là nút menu) cho cùng kết quả | 100 % | Sàn | A (WCAG 2.5.7) + C | như trên |
| Tay nắm là phần kéo duy nhất → ≥ 24×24; tay nắm hiện khi hover thì cũng hiện khi `focus-within` | 24×24 | Sàn | A (2.5.8) + C | như trên |
| Thả lưu lạc quan, lưu nền; lỗi → về chỗ cũ + báo tại thẻ (lõi K8) | — | Chuẩn | C | như trên |
| Bộ lọc lưu sẵn ("Việc của tôi", "Quá hạn") có mặc định; mặc định không đè tham số lọc trong URL; set đã sửa hiện "[chưa lưu]" | — | Chuẩn | C | https://cloudscape.design/patterns/general/filter-patterns/saved-filter-sets/ |
| Lọc nhiều thuộc tính (người, nhãn, hạn, trạng thái): giữa thuộc tính AND, trong thuộc tính OR; hiện toán tử khi ≥ 2 lọc | ≥ 2 | Chuẩn | C (2 hệ) | https://www.patternfly.org/patterns/filters/design-guidelines · https://cloudscape.design/patterns/general/filter-patterns/ |
| Thông báo dự án trong ngăn kéo phải: chưa đọc in đậm, ≤ 3–4 nhóm (Được giao · Nhắc tên · Bình luận · Duyệt), thời gian tương đối < 1 giờ rồi tuyệt đối | ≤ 3–4 · 1 giờ | Chuẩn | C | https://www.patternfly.org/components/notification-drawer/design-guidelines |
| Bình luận: lưu tường minh (nút Gửi), không trộn với tự lưu của mô tả việc trong cùng form; lỗi gửi giữ nguyên chữ | 1 kiểu / form | Chuẩn | C | https://primer.style/product/ui-patterns/saving/ |
| Giao / đổi trạng thái hàng loạt: chọn đầu toolbar + đếm qua trang; lựa chọn giữ sau hành động | — | Chuẩn | C | https://www.patternfly.org/patterns/bulk-selection |
| Thẻ tổng quan dự án: 3–4 cột bằng nhau, khe 16; thẻ sự kiện giới hạn chiều cao (~4 mục) | 3–4 · 16 · 4 | Hoàn thiện | C | https://www.patternfly.org/patterns/dashboard/design-guidelines |

**Thành phần riêng**: DragHandle + DropIndicator (đưa lên lõi — dùng ở `erp-b2b` K8, `du-an`) · NotificationDrawer (đưa lên lõi 16 §14 — dùng ở mọi gói [app]).
**Ngoại lệ có điều kiện**: không.
**Lỗi hay gặp**: chỉ đổi trạng thái được bằng kéo · thẻ kéo xoay nghiêng che cột đích · xem trước to bằng thẻ 8 trường · thông báo "Có cập nhật" không nói việc nào.

### quan-tri-saas (người dùng & phân quyền, gói cước & thanh toán, nhật ký kiểm toán, tích hợp / API key, thông báo, cài đặt tổ chức)
**Người dùng & việc**: quản trị tổ chức mời / gỡ người, đổi vai trò, xem nhật ký, tạo / thu hồi khoá, đổi gói; làm ít nhưng hệ quả lớn.
**Trang chủ chốt**: thành viên → K1 · thành viên chi tiết → K2 · mời người → K3 modal (1–2 trường) · cài đặt tổ chức → K5 · nhật ký kiểm toán → K1 (chỉ đọc, bộ lọc thuộc tính + bộ lọc lưu) · khoá API / tích hợp → K1 + K3 · xoá tổ chức → K5 vùng nguy hiểm.

| Luật | Số | Mức đề xuất | Bậc | URL |
|---|---|---|---|---|
| Phân 3 mức xoá theo tiêu chí tạo-lại / ảnh hưởng: gỡ nhãn → một chạm; gỡ thành viên, thu hồi một khoá → xác nhận đơn; xoá tổ chức, xoá hàng loạt khoá đang dùng → gõ xác nhận | 3 mức | Sàn (mức cao) / Chuẩn | C + A (WCAG 3.3.4) | https://cloudscape.design/patterns/resource-management/delete/ |
| Gõ xác nhận: một đối tượng → gõ tên (lõi); nhiều đối tượng → từ cố định đã dịch, không phân biệt hoa thường | — | Sàn | C | https://cloudscape.design/patterns/resource-management/delete/delete-with-additional-confirmation/ |
| Xoá có tiền đề (tắt tích hợp, chuyển chủ sở hữu) → nói rõ và chặn trước khi cho gõ | — | Chuẩn | C | https://cloudscape.design/patterns/resource-management/delete/ |
| Masthead: chuông là mục tiện ích **trái nhất**, menu người dùng **phải nhất** có "Đăng xuất" cuối danh sách; mục tiện ích có mặt ở mọi trang; app launcher chỉ khi đổi được ứng dụng | — | Chuẩn | C | https://www.patternfly.org/components/masthead/design-guidelines |
| Trang cài đặt: một kiểu lưu mỗi form; switch tự lưu (control mệnh lệnh), ô chữ lưu tường minh; không disable nút Lưu | — | Chuẩn | C | https://primer.style/product/ui-patterns/saving/ |
| Nhật ký kiểm toán: lọc thuộc tính (người, hành động, đối tượng, thời gian) có AND / OR / NOT; lưu bộ lọc ("Đăng nhập thất bại 7 ngày") | — | Chuẩn | C | https://cloudscape.design/patterns/general/filter-patterns/ |
| Mức nghiêm trọng sự kiện bảo mật theo thang 4–6 bậc (critical → minor), icon đúng màu, có chữ | 3–6 | Chuẩn | C | https://www.patternfly.org/patterns/status-and-severity |
| Bảng quản trị: phân trang hiện cả khi vừa một trang; không trộn phân trang với tải luỹ tiến; tuỳ chọn bảng: số dòng, cột hiện, thứ tự cột, cột dính, bảng / thẻ | 5 tuỳ chọn | Chuẩn | C | https://cloudscape.design/patterns/resource-management/view/table-view/ |
| Mật độ do người dùng chọn và luôn đổi lại được; thoáng là mặc định | — | Chuẩn | C | https://cloudscape.design/foundation/visual-foundation/content-density/ |
| Thông báo quản trị cần làm ngay (sắp hết hạn thẻ, vượt hạn mức) không chỉ để trong ngăn kéo → banner / modal | — | Chuẩn | C | https://www.patternfly.org/components/notification-drawer/design-guidelines |

**Thành phần riêng**: TypeToConfirmDialog (đã có ý ở lõi 16 §1 → đưa giải phẫu lên thanh-phan) · Masthead utility order.
**Ngoại lệ có điều kiện**: không.
**Lỗi hay gặp**: thu hồi khoá API đang dùng chỉ bằng "OK" · nút xoá tổ chức giữa trang cài đặt · nhật ký chỉ lọc theo ngày · gỡ quản trị viên cuối cùng không bị chặn (chưa có nguồn — E).

## Mật độ & màu ngữ nghĩa doanh nghiệp (chỉ phần mới)

Lõi đã có (03 §mật độ, qđ 8): ba mức Thoáng / Chuẩn / Dày; đổi control, hàng, đệm; không đổi chữ và khoảng bố cục; người dùng chọn lại được; date picker + hộp xác nhận không dày; không trộn trong một bảng.

**Mới:**

| Hệ | Luật | Số | Bậc | URL |
|---|---|---|---|---|
| Fiori [đọc-ui5] | Chọn mật độ **theo thiết bị nhập**: cảm ứng → cozy, chuột + phím → compact; máy bàn người dùng đổi được (FLP). "Thiết bị lai mặc định cozy, lưu lại" chỉ đoạn trích (E) | cozy 2.75rem = **44 px** (`sapElement_LineHeight`); compact **2rem = 32 px** (`sapElement_Compact_LineHeight`); condensed 1.5rem | C | https://ui5.sap.com/docs/topics/e54f729da8e3405fae5e4fe8ae7784c1.html · https://ui5.sap.com/docs/topics/13e6f3bfc54c4bd7952403e20ff447e7.html · https://cdn.jsdelivr.net/npm/@sap-theming/theming-base-content/content/Base/baseLib/sap_horizon/variables.json |
| Fiori [đọc-ui5] | Không bao giờ trộn cozy và compact trong cùng cây giao diện ("must not combine Cozy and Compact … within the same hierarchy"); đặt ở gốc view ứng dụng | — | C | https://ui5.sap.com/docs/topics/e54f729da8e3405fae5e4fe8ae7784c1.html |
| Cloudscape [đọc] | Comfortable là mặc định và không bị compact thay; compact cho view toàn trang dày dữ liệu (dashboard, danh sách, chi tiết); không áp compact cho trang lẻ / thành phần lẻ (trừ bảng có thuộc tính riêng) | 2 mức | C | https://cloudscape.design/foundation/visual-foundation/content-density/ |
| Cloudscape [đọc] | Khi compact, **giữ comfortable** cho: help panel, alert, flashbar, thông báo lỗi form (đọc) và dropdown của select / multiselect / autosuggest, date picker, biểu đồ (vùng chạm hẹp) | — | C | như trên |
| Primer [đọc] | DataTable 3 mức đệm ô: condensed · normal (mặc định) · spacious; cột chữ căn trái, số căn phải; bảng sắp được thì **một cột phải sắp sẵn** | 3 | C | https://primer.style/product/components/data-table/ |

Đề xuất cho lõi (03, Chuẩn): thêm (a) "Thông báo, lỗi form, dropdown chọn không theo mật độ Dày" (Cloudscape + Angular Material đã có → D khi tính cả lõi); (b) "Mặc định mật độ theo thiết bị nhập khi gói không chỉ định" (Fiori, C).

**Màu ngữ nghĩa — mới:**

| Hệ | Luật | Bậc | URL |
|---|---|---|---|
| Fiori [đọc-ui5] (5 nhóm) + [tìm] · E (vế "một nghĩa mọi ngữ cảnh") | 5 nhóm màu ngữ nghĩa: Positive · Critical · Negative · Neutral · Information (token `sapPositiveColor` … `sapNeutralColor`); mỗi trạng thái **một nghĩa ở mọi ngữ cảnh**; chỉ dùng màu ngữ nghĩa khi cần truyền đúng nghĩa đó | C / E | https://cdn.jsdelivr.net/npm/@sap-theming/theming-base-content/content/Base/baseLib/sap_horizon/variables.json · https://www.sap.com/design-system/fiori-design-web/v1-142/foundations/best-practices/ui-elements/how-to-use-semantic-colors |
| Fiori [tìm] · **BỎ** (mâu thuẫn bản hiện hành) | ~~Chữ xanh dương dành cho link → "Information" không tô chữ xanh dương~~ — theme Horizon đặt `sapInformativeTextColor` = `sapLinkColor` = #0064d9 (chữ Information chính là xanh link) | E | https://cdn.jsdelivr.net/npm/@sap-theming/theming-base-content/content/Base/baseLib/sap_horizon/variables.json |
| Fiori [đọc-ui5] (toast) + [tìm] · E (vế "không tô Positive") | Xác nhận một tiến trình xong → toast ("You want to confirm a successful action"), không tô màu Positive lên nội dung | C / E | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessageToast.js |
| Fiori [tìm] · E | Ví dụ đối tượng: hư hỏng → Negative; tồn thấp → Critical; đã lên kế hoạch → Neutral — chỉ đoạn trích | E | https://www.sap.com/design-system/fiori-design-web/v1-142/foundations/best-practices/ui-elements/how-to-use-semantic-colors |
| Fiori [đọc-ui5] (nhóm riêng) + [tìm] · E (điều kiện dùng) | Màu ngành / chỉ báo là nhóm riêng (`sapIndicationColor_1…10`, `sapLegendColor1…20`), chỉ dùng khi ngành có quy ước màu khác nghĩa chuẩn | C / E | https://cdn.jsdelivr.net/npm/@sap-theming/theming-base-content/content/Base/baseLib/sap_horizon/variables.json |
| PatternFly [đọc] | Trạng thái 5 loại (danger, warning, success, info, custom) ≠ mức nghiêm trọng 6 bậc (critical, important, moderate, minor, none, undefined); không đổi chỗ icon / màu; icon trạng thái luôn kèm nhãn hoặc ngữ cảnh | C | https://www.patternfly.org/patterns/status-and-severity |
| PatternFly [đọc] | Dải mức dùng thang 3 / 4 / 5 / 6 bậc; xếp nặng → nhẹ; mỗi icon có số đếm, số là link | C | như trên |
| Primer [đọc] | 6 trạng thái thông báo: info, warning, success, **unavailable** (suy giảm hệ thống / thiếu quyền), critical, **upsell** (tính năng gói cao) | C | https://primer.style/product/ui-patterns/notification-messaging/ |

Đề xuất token (06-mau-token): thêm nhóm `severity.{critical|important|moderate|minor|none|undefined}` tách khỏi `status.*`; trạng thái "unavailable" và "upsell" là biến thể nội dung của `info` / `neutral`, không thêm màu (E).

## Chỗ chưa chắc

1. **Fiori và Redwood — đã xác minh lại 2026-11-27** (`xac-minh-fiori-redwood.md`): sap.com, experience.sap.com, oracle.com, blogs.oracle.com vẫn 403; đối chiếu thay bằng tài liệu SAPUI5 (`ui5.sap.com/docs/topics`), mã nguồn `SAP/openui5`, theming-base-content, SAP CAP, `docs.oracle.com`. Luật xác nhận → [đọc-ui5] / [đọc-oracle] bậc C; luật chỉ có trong design guideline (Initial Page, ba lựa chọn rời nháp, làm xám kết quả, ví dụ màu…) → E.
2. **Số liệu Fiori đổi theo phiên bản**: khoá nháp 30 phút chỉ ở v1-108 (bản mới "fixed period") — **thay bằng 15 phút** mặc định SAP CAP (`cds.fiori.draft_lock_timeout`, cấu hình được); toast **3.000 ms** = mặc định `sap.m.MessageToast` (xác nhận), "không ngắn hơn" chỉ đoạn trích. Thanh chân: bản v1-38 nói ẩn hành động chốt khi sửa, bản Fiori elements mới hiện Lưu / Huỷ ở chế độ sửa — dùng bản mới.
3. **Nút thông báo hiện số + mức nặng nhất, bấm nhảy tới ô**: đã xác nhận [đọc-ui5] (Fiori elements V4 "Using Messages": màu nút = mức nặng nhất, hiện số lỗi; bấm dòng → tới ô).
4. **Redwood**: tên template đã xác nhận [đọc-oracle] qua ACR trên docs.oracle.com (oj-sp-welcome-page, oj-sp-smart-search-page, oj-sp-simple-create-edit, oj-sp-guided-process, oj-sp-foldout-layout, oj-sp-item-overview-page, oj-sp-collection-container…); "Foldout ≤ 6 ô panel" chỉ đoạn trích PDF (E); không có luật số. Guided process thật trong HCM 26B có Huỷ · Lưu · Tiếp tục ("Validates and saves changes, then moves to the next step") [đọc-oracle]. Guided process: trang tổng quan liệt kê bước → bước, vị trí bước ở bên phải, Tiếp tục / Huỷ, có thể "Lưu để làm tiếp". Cần đọc redwood.oracle.com bằng trình duyệt thật.
5. **Modal cho tạo**: Cloudscape 1 trường vs lõi qđ 20 ≤ 5 trường (Carbon). Chưa có nghiên cứu B phân xử.
6. **Lựa chọn qua trang**: PatternFly giữ + đếm, Cloudscape xoá khi đổi trang / sắp xếp. Lõi giữ; cần quyết định có thêm luật "nếu không giữ thì phải xoá rõ".
7. **Gõ xác nhận**: Cloudscape "confirm" (từ cố định, dịch) vs lõi "gõ tên". Đề xuất tách theo số đối tượng — chưa có nguồn thứ hai.
8. **Vị trí nút lưu trang**: Primer trái-dưới (khớp lõi L-BTN-3 form trang); Fiori thanh chân hành động chốt (SemanticPage: footer trái / phải, mặc định Lưu) [đọc-ui5]. Hai bố cục cho hai loại trang (form cài đặt vs chứng từ) — cần gói chốt.
9. **Flashbar Cloudscape**: trang thành phần bị cắt; luật không tự tắt với lỗi và gộp chồng có đếm là [nhớ].
10. **Timeout**: không hệ nào trong phạm vi có trang; giữ lõi 16 §12.
11. **Không có nguồn chính thức đọc được** cho: Gantt / timeline (phụ thuộc, đường găng, kéo giãn thanh), sơ đồ tổ chức, màn POS (giỏ + bàn phím số + thanh toán), gói cước & hoá đơn SaaS, khoá API (hiện một lần, che, xoay vòng). Đề xuất tạm (E):
    - Gantt: cột trái = bảng tên việc (K1 thu gọn, cột dính) | phải = lưới thời gian (bước ngày 32 như K9 timeline nhân sự); kéo thanh luôn có ô ngày bắt đầu / kết thúc sửa bằng bàn phím (WCAG 2.5.7); phụ thuộc vẽ mũi tên + liệt kê dạng chữ trong panel.
    - POS: KHUÔN MỚI "Bán quầy" — trái: ô quét / tìm + lưới hàng nhanh; phải dính: giỏ (dòng · SL · thành tiền) + tổng đậm + nút "Thanh toán · <tổng>"; cozy 44; cần nghiên cứu riêng (Square / Shopify POS / Odoo POS).
    - Khoá API: hiện đủ **một lần** khi tạo + nút chép + cảnh báo "không xem lại được"; danh sách chỉ hiện 4 ký tự cuối + lần dùng cuối; thu hồi = xác nhận đơn, xoay vòng = tạo mới trước rồi thu hồi cũ (quan sát GitHub / Stripe [nhớ]).
    - Sơ đồ tổ chức: cây dọc có thu / mở + chế độ danh sách thay thế (WCAG 1.3.1); tìm người nhảy tới nút.
12. **Asana / NN/g kanban**: asana.design không công khai hướng dẫn tương tác; NN/g không có bài riêng về kanban (chỉ bài drag-drop https://www.nngroup.com/articles/drag-drop/ — chưa mở). Luật kéo thả hiện dựa một hệ (Atlassian, C).

### URL đã đọc / tìm trong đợt này
- Cloudscape [đọc]: patterns/resource-management/delete/ · …/delete/delete-with-additional-confirmation/ [tìm] · patterns/general/unsaved-changes/ · patterns/resource-management/create/ · …/create/single-page-create/ · …/create/multi-page-create/ · patterns/resource-management/details/ · patterns/resource-management/view/table-view/ · patterns/resource-management/edit/inline-edit/ · components/flashbar/ (cắt) · foundation/visual-foundation/content-density/ · patterns/general/filter-patterns/ · …/filter-patterns/saved-filter-sets/ (dưới https://cloudscape.design/)
- PatternFly [đọc]: patterns/bulk-selection · patterns/filters/design-guidelines · patterns/status-and-severity · patterns/dashboard/design-guidelines · components/wizard/design-guidelines · components/masthead/design-guidelines · components/notification-drawer/design-guidelines (dưới https://www.patternfly.org/)
- Primer [đọc]: product/ui-patterns/saving/ · product/ui-patterns/notification-messaging/ · product/components/data-table/ · product/components/dialog/ (cắt phần hướng dẫn; kích thước 296 / 320 / 480 / 640) (dưới https://primer.style/)
- Atlassian [đọc]: https://atlassian.design/components/pragmatic-drag-and-drop/design-guidelines
- Fiori [tìm, 403]: when-to-use-which-floorplan (v1-148) · list-report usage (v1-96, v1-148) · analytical-list-page usage (v1-148) · draft-handling (v1-108, v1-148) · locking (experience v1-30) · messaging (v1-139) · message-toast (v1-108, v1-120) · object-page footer bar (v1-139) · action-placement (v1-96) · cozy-compact (v1-151) · variant-management (v1-139) · filter-bar (v1-148) · value-help-dialog (v1-142) · how-to-use-semantic-colors (v1-142)
- Xác minh 2026-11-27 [đọc-ui5]: https://ui5.sap.com/docs/topics/ (ed9aa41c… draft V4, b0eb3cc0… draft V2, 239b1922… messages V4, 99cdc0c5… messages V2, b365f2af… MessageButton, 6393d1d6… messaging patterns, 3faed838… / 2b70be23… value help dialog, 8ce658e0… variants, 4bd75905… / 76066e59… filter bar, e7622571… FCL, 623b01e5… FCL helper, 2abdefbe… FCL control, d1d588f1… worklist, 3d33684b… ALP, c64ef8c6… OVP, e54f729d… densities, 13e6f3bf… compact) · https://github.com/SAP/openui5 (MessageToast.js, MessagePopover.js, VariantManagement.js, VariantItem.js, Wizard.js, sap.f semantic/SemanticPage.js, sap.ui.mdc filterbar/FilterBarBase.js + messagebundle.properties) · @sap-theming/theming-base-content sap_horizon variables.json · https://cap.cloud.sap/docs/node.js/fiori
- Xác minh 2026-11-27 [đọc-oracle]: https://docs.oracle.com/en/corporate/accessibility/templates/t2-13170.html · https://docs.oracle.com/en/cloud/saas/readiness/hcm/26b/hcom-26b/26B-hcm-common-wn-f43911.htm
- Oracle [tìm, 403]: https://blogs.oracle.com/vbcs/guided-process · https://www.oracle.com/webfolder/technetwork/redwood/foldout-layout-page-template.pdf · https://blogs.oracle.com/vbcs/working-with-the-redwood-smart-search-component
- Khác [tìm]: https://pages.nist.gov/800-63-4/sp800-63b/session
