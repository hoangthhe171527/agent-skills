# Biên bản xác minh luật SAP Fiori / Oracle Redwood

> Ngày: 2026-11-27. Phạm vi: mọi luật Fiori / Redwood ghi **[tìm]** trong `nghien-cuu/tl-ds-doanh-nghiep.md` và `references/` (02a K19–K21, 03, thanh-phan-1/2/4, nganh/erp-b2b, kho-pos, nhan-su, du-an-cong-viec). `quan-tri-saas` không có luật Fiori / Redwood (chỉ NIST [tìm] — ngoài phạm vi, giữ nguyên).
> Cách làm: WebFetch / WebSearch thông thường, không giả user-agent, không điều khiển trình duyệt, không đăng nhập.
> Nhãn mới trong file: **[đọc-ui5]** = đã đọc nguồn SAP công khai (tài liệu SAPUI5, mã nguồn OpenUI5, theming-base-content, SAP CAP) · **[đọc-oracle]** = đã đọc docs.oracle.com · **E** = không thấy ở nguồn đọc được, chỉ còn đoạn trích guideline.

## Nguồn

| Mã | Nguồn | Đọc được? |
|---|---|---|
| U-DRAFT4 / U-DRAFT2 | https://ui5.sap.com/docs/topics/ed9aa41c563a44b18701529c8327db4d.html (V4) · …/b0eb3cc0e69a46ef99735c58566a7bf8.html (V2) | Có |
| CAP | https://cap.cloud.sap/docs/node.js/fiori | Có |
| U-MSG4 / U-MSG2 | https://ui5.sap.com/docs/topics/239b1922758645e7b451e01ded7f56bc.html · …/99cdc0c506e44fe98da978685526c16c.html | Có |
| U-MSGBTN | https://ui5.sap.com/docs/topics/b365f2af2e59456e831c7ee98a896d0e.html | Có |
| MP | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessagePopover.js | Có |
| MT | https://github.com/SAP/openui5/blob/master/src/sap.m/src/sap/m/MessageToast.js | Có |
| U-VH2 / U-VH4 | https://ui5.sap.com/docs/topics/2b70be237a2a411b9496aa5f6a009992.html · …/3faed838512648b099e14dfec458d847.html | Có |
| U-VAR · VM · VI | https://ui5.sap.com/docs/topics/8ce658e05498466d9a74823b94e840ac.html · openui5 `sap/m/VariantManagement.js` · `sap/m/VariantItem.js` | Có |
| U-FB4 / U-FB2 | https://ui5.sap.com/docs/topics/4bd7590569c74c61a0124c6e370030f6.html · …/76066e5973f74270b951a48f8e7b0591.html | Có |
| MDC-FB | openui5 `sap.ui.mdc/src/sap/ui/mdc/filterbar/FilterBarBase.js` + `sap.ui.mdc/.../messagebundle.properties` | Có |
| U-FCL · U-FCLH · U-FCLC | https://ui5.sap.com/docs/topics/e762257125b34513b0859faa1610b09e.html · …/623b01e57b2349e0888d9dc16020b135.html · …/2abdefbe3c184d79b46cbeb0f22d764d.html | Có |
| U-WL · U-ALP · U-OVP | https://ui5.sap.com/docs/topics/d1d588f1061b4bac96a1facb80d3f3a2.html · …/3d33684b08ca4490b26a844b6ce19b83.html · …/c64ef8c6c65d4effbfd512e9c9aa5044.html | Có |
| U-DEN · U-DEN2 | https://ui5.sap.com/docs/topics/e54f729da8e3405fae5e4fe8ae7784c1.html · …/13e6f3bfc54c4bd7952403e20ff447e7.html | Có |
| THEME | https://cdn.jsdelivr.net/npm/@sap-theming/theming-base-content/content/Base/baseLib/sap_horizon/variables.json | Có |
| WIZ · SP | openui5 `sap.m/src/sap/m/Wizard.js` · `sap.f/src/sap/f/semantic/SemanticPage.js` | Có |
| ACR | https://docs.oracle.com/en/corporate/accessibility/templates/t2-13170.html (Redwood Extensions 23.01) | Có |
| HCM | https://docs.oracle.com/en/cloud/saas/readiness/hcm/26b/hcom-26b/26B-hcm-common-wn-f43911.htm | Có |
| — | sap.com/design-system/fiori-design-web/* · experience.sap.com · oracle.com/webfolder (PDF foldout) · blogs.oracle.com | **403 — bỏ qua** |
| — | docs.oracle.com Visual Builder "Redwood page patterns" | Chỉ trang bìa, không có nội dung |
| — | ui5.sap.com api.json `sap.ui.comp` (SmartTable overlay) | 2,8 MB, không tìm được đoạn — bỏ |

## Bảng xác minh

KQ: **XN** = xác nhận (bỏ [tìm], bậc C) · **SỬA** = số / hành vi khác bản hiện hành · **E** = hạ E (không thấy ở nguồn đọc được) · **BỎ** = mâu thuẫn nguồn hiện hành.
Vị trí: `tl` = `nghien-cuu/tl-ds-doanh-nghiep.md`; dòng là dòng **sau** khi sửa.

| # | Luật | File:dòng | Trước | Sau | KQ | Nguồn | Trích (≤ 25 từ) |
|---|---|---|---|---|---|---|---|
| 1 | Nháp = khoá sửa độc quyền | tl:93, 252, 299 · erp-b2b:70 · nhan-su:78 | C [tìm] | C [đọc-ui5] | XN | U-DRAFT4, CAP | "As a locking mechanism to prevent multiple users from editing the same object at the same time." |
| 2 | Khoá nháp hết hạn | tl:94, 100, 181, 253, 384 · erp-b2b:71 | 30 phút (v1-108) | **15 phút** mặc định, cấu hình được; hết hạn → người khác xoá nháp cũ | **SỬA** | CAP | "The default timeout is 15 minutes." · "every user can delete other users' drafts to create an own draft." |
| 3 | Trạng thái "Unsaved Changes" ≠ "Locked", gia hạn khoá | tl:95 · erp-b2b:71 (nhãn) | C [tìm] | E | E | U-DRAFT2 (chỉ thấy ý chung) | "unsaved changes by another user" |
| 4 | Rời nháp: Lưu · Giữ nháp · Bỏ nháp + Huỷ | tl:96, 254 · erp-b2b:72, 110 | C [tìm] | E | E | U-DRAFT4 (chỉ thấy `hideDraft`) | "it only displays the Save and Cancel actions." |
| 5 | Bỏ nháp → popover xác nhận | tl:97 | C [tìm] | E | E | — | — |
| 6 | Thanh chân chế độ sửa: Lưu + Bỏ nháp / Lưu + Huỷ | tl:98, 203 | C [tìm] | C một phần (Lưu + Huỷ khi không nháp; Áp dụng ở trang con); "Bỏ nháp" E | XN một phần | U-DRAFT4 | "The footer bar of a subobject page contains an Apply button in create mode and edit mode." |
| 7 | Message popover mở từ nút ở thanh chân | tl:128 · thanh-phan-4:128 | C [tìm] | C [đọc-ui5] | XN | MP | "is triggered from a messaging button in the footer toolbar" |
| 8 | Không đặt popover trong hộp thoại / popover | tl:128 · thanh-phan-4:128 | C [tìm] | E | E | — | — |
| 9 | Nút thông báo: số + mức nặng nhất; bấm → tới ô | tl:130, 257, 300 · erp-b2b:74 · nhan-su:79 · thanh-phan-4:128 | [nhớ] / C [tìm] | C [đọc-ui5] | XN | U-MSG4, U-MSGBTN | "By default, clicking a message link focuses the field that is the message's target." |
| 10 | Nhóm thông báo (theo người) | tl:300 · nhan-su:79 | C [tìm] | C (`groupItems`) | XN | MP | "Defines whether the MessageItems are grouped or not." |
| 11 | Toast chỉ thành công; không cho lỗi / cảnh báo | tl:129, 258 | C [tìm] | C; thêm "thông tin ngắn" | XN (+mở rộng) | MT | "You want to display an error or warning message." (mục When not to use) |
| 12 | Toast giữa-đáy, thời lượng | tl:129, 283 | "3.000 ms chuẩn, không ngắn hơn" · "≥ 3.000 ms" | **3.000 ms mặc định**, `CenterBottom`; "không ngắn hơn" E | **SỬA** | MT | "[mOptions.duration=3000] Time in milliseconds before the close animation starts." · "[mOptions.my='CenterBottom']" |
| 13 | Một variant cho cả trang List Report | tl:144 | C [tìm] | C: cấp trang **hoặc** cấp control, không chung | XN (diễn đạt lại) | U-VAR | "It is not possible to use control-level variant management and page-level variant management together." |
| 14 | Variant chỉ khi filter bar áp thủ công | tl:144 | C [tìm] | E | E | — | — |
| 15 | Tên view kèm `*`, Lưu thành, Quản lý view | tl:145 · thanh-phan-2:50 | C [tìm] | C [đọc-ui5] | XN | U-VAR, VM | "indicates that the variant isn't in a clean state" · "Opens the Manage Views dialog." |
| 16 | View người khác / công khai: Lưu bị tắt | tl:145 · thanh-phan-2:50 | C [tìm] | E (giữ qđ 4) | E | VI (chỉ `changeable`) | "Indicates if the item is changeable." |
| 17 | Value help dialog cho tập lớn, nhiều cột | tl:151, 261 · erp-b2b:76 · nhan-su:80 · thanh-phan-1:156 | C [tìm] | C [đọc-ui5]; ví dụ > 1.000 mục | XN | U-VH2, U-VH4 | "A value help dialog is useful when the associated value help entity contains a large dataset" |
| 18 | "Bắt đầu bằng control ít phức tạp nhất" | tl:151 | C [tìm] | E | E | — | — |
| 19 | Tab Đặt điều kiện | tl:152 | C [tìm] | C [đọc-ui5] | XN | U-VH2 | "The Define Conditions tab is defined for fields used in filter contexts." |
| 20 | Tab Tìm & chọn + số đếm trên tab | tl:152 · thanh-phan-1:156 | C [tìm] | E | E | — | — |
| 21 | Điện thoại: select dialog rút gọn | tl:153 · thanh-phan-1:156 | C [tìm] | E | E | — | — |
| 22 | Wizard cho việc dài / lạ | tl:194 | C [tìm] | C + **3–8 bước**, không dùng khi ≤ 2 bước | XN + **SỬA** (thêm số) | WIZ | "When the user has to accomplish a long or unfamiliar task." · "The minimum number of steps is 3 and the maximum is 8." |
| 23 | Tiêu đề = hành động toàn đối tượng; thanh chân = hành động chốt | tl:202, 256, 265 · erp-b2b:73 | C [tìm] | C [đọc-ui5]; "đổi trạng thái vĩnh viễn" E | XN | SP | "with default text value set to Save" (footerMainAction) · edit / delete / copy ở TextActions của tiêu đề |
| 24 | Bộ lọc: ưu tiên áp ngay; thủ công khi dữ liệu lớn | tl:229 · 02a:204 | C [tìm] | **Mặc định nút Go**; áp ngay chỉ khi dữ liệu nhỏ | **SỬA** | U-FB4, U-FB2, MDC-FB | "By default, the Go button is displayed on the filter bar." · live mode "ideal for applications with a small amount of data" |
| 25 | Chưa bấm Go → làm xám vùng kết quả | tl:229, 260 · 02a:204 | C [tìm] | E (mức Hoàn thiện) | E | — (không thấy trong FE, mdc) | — |
| 26 | Nút "Bộ lọc (n)" | tl:230 | C [tìm] | C [đọc-ui5] | XN | MDC-FB | "filterbar.ADAPT_NONZERO=Adapt Filters ({0})" |
| 27 | Lọc bắt buộc điền sẵn | tl:230 | C [tìm] | Bắt buộc phải có giá trị (C); "điền sẵn" E | XN một phần | U-FB4 | "Such properties need a value before the filter fields can be triggered." |
| 28 | Mật độ theo thiết bị nhập; 44 / 32 | tl:274, 286, 358 · 03:173 · kho-pos:112 | C [tìm] | C [đọc-ui5]; 2.75rem / 2rem là `sapElement_LineHeight` / `sapElement_Compact_LineHeight` | XN | U-DEN, U-DEN2, THEME | "if no content density class is set, use cozy on touch devices" · `sapElement_LineHeight: 2.75rem` · `sapElement_Compact_LineHeight: 2rem` |
| 29 | Thiết bị lai mặc định cozy; nhớ lựa chọn | tl:275, 358 | C [tìm] | E (chỉ thấy: máy bàn người dùng chọn được qua FLP) | E | U-DEN2 | "On desktop devices, the FLP also allows the desired content density to be configured by the user." |
| 30 | Không trộn hai mật độ; đặt cấp ứng dụng | tl:275, 359 | C [tìm] | C [đọc-ui5] | XN | U-DEN | "You must not combine Cozy and Compact or Cozy and Condensed within the same hierarchy." |
| 31 | 5 nhóm màu ngữ nghĩa | tl:370 | C [tìm] | C [đọc-ui5] (token) | XN | THEME | `sapPositiveColor` #256f3a · `sapCriticalColor` #e76500 · `sapNegativeColor` #aa0808 · `sapInformativeColor` #0070f2 · `sapNeutralColor` #788fa6 |
| 32 | Mỗi trạng thái một nghĩa mọi ngữ cảnh; chỉ dùng khi đúng nghĩa | tl:370 | C [tìm] | E | E | — | — |
| 33 | Chữ xanh dương chỉ cho link → Information không tô chữ xanh | tl:371 | C [tìm] | **BỎ** | **BỎ** | THEME | `sapInformativeTextColor: #0064d9` = `sapLinkColor: #0064d9` |
| 34 | Xong tiến trình → toast, không tô Positive | tl:372 | C [tìm] | toast C; "không tô Positive" E | XN một phần | MT | "You want to confirm a successful action." |
| 35 | Ví dụ: hư hỏng → Negative; tồn thấp → Critical; kế hoạch → Neutral | tl:373 | C [tìm] | E | E | — | — |
| 36 | Màu ngành là nhóm riêng | tl:374 | C [tìm] | Nhóm riêng C (`sapIndicationColor_1…10`, `sapLegendColor1…20`); điều kiện dùng E | XN một phần | THEME | 10 nhóm `sapIndicationColor_N` + 20 `sapLegendColor` |
| 37 | Worklist: hàng đợi xử lý, không thanh lọc | tl:49, 277 · erp-b2b:40 · kho-pos:82 | C [tìm] | C [đọc-ui5]; tab đếm E | XN | U-WL | "a worklist page is a simplified list report page without a filter bar" |
| 38 | ALP: biểu đồ + bảng lai, xem tác động lọc | tl:63 · 02a:191 | C [tìm] | C [đọc-ui5] | XN | U-ALP | "The combination of transactional and analytical data using chart and table visualization" |
| 39 | ALP: bấm biểu đồ → chip lọc | 02a:202 | C [tìm] | E (giữ 16 §4) | E | — | — |
| 40 | Overview Page = thẻ theo vai trò | tl:39 (bảng floorplan) | C [tìm] | C [đọc-ui5] | XN | U-OVP | "a role-based overview of business data through configurable cards" |
| 41 | FCL 2–3 cột cạnh nhau | tl:74 · 02a:210 · du-an:3, 121 | C [tìm] | C [đọc-ui5] | XN | U-FCL, U-FCLC | "You can use the flexible column layout to show two or three columns on a single page." |
| 42 | FCL: cột trong URL | 02a:219 | C [tìm] | C (route trỏ mảng trang); vế Back E | XN một phần | U-FCL | "The route target leads to an array instead of a single element" |
| 43 | FCL cấp 4: dịch trái, ẩn cột 1 | 02a:220 | C [tìm] | **Cấp 4+ → cột cuối toàn màn** | **SỬA** | U-FCLH | "The first 3 logical levels … displayed in the three columns side by side"; cấp 4+ ở cột cuối toàn màn |
| 44 | Initial Page (Nhập mã) | tl:43, 52, 276 · 02a:172, 183, 184 · kho-pos:3, 77, 111, 130 | C [tìm] | E (không có trong SAPUI5 / Fiori elements) | E | — | — |
| 45 | Redwood: tên template (Welcome, Smart Search, Simple Create & Edit, Guided Process, Foldout, Item Overview) | tl:34, 47, 386 | [tìm] | [đọc-oracle] C | XN | ACR | "oj-sp-welcome-page … oj-sp-smart-search-page … oj-sp-simple-create-edit … oj-sp-guided-process … oj-sp-foldout-layout … oj-sp-item-overview-page" |
| 46 | Redwood Guided process: Huỷ · Lưu · Tiếp tục | tl:386 | [tìm] | [đọc-oracle] C (ví dụ sản phẩm HCM) | XN | HCM | "Validates and saves changes, then moves to the next step in the guided process." |
| 47 | Redwood Foldout ≤ 6 ô panel | tl:44, 386 | [tìm] | E (PDF 403) | E | — | — |
| 48 | Redwood "Lưu để làm tiếp" (save for later) | tl:386 | [tìm] | E | E | — | — |

## Tổng

- **48 luật** (tách vế khi một dòng có nhiều ý): **XN 25** (trong đó 5 xác nhận một phần, vế còn lại hạ E) · **SỬA 5** (#2 khoá 15 phút, #12 toast 3.000 ms mặc định, #22 Wizard 3–8 bước, #24 mặc định nút Go, #43 FCL cấp 4 toàn màn) · **E 17** · **BỎ 1** (#33).
- Dòng đã đổi: **102** (tl-ds-doanh-nghiep 62 · 02a 9 · erp-b2b 11 · kho-pos 7 · nhan-su 6 · du-an-cong-viec 3 · 03 1 · thanh-phan-1/2/4 mỗi file 1). `16-mau.md` không có luật Fiori — không đổi. Không đụng 08 / 11 / 12 / 14 / scripts.
- Chưa đổi (ngoài phạm vi, báo lại): `nghien-cuu/_quyet-dinh-gop.md` dòng 81 (qđ 34b) vẫn ghi "K19 Nhập mã (Fiori Initial Page)" — căn cứ Initial Page nay là E; qđ 22a, 8b vẫn đúng với nguồn đã đọc.

## Đề xuất trạng thái 5 gói (không tự đổi)

| Gói | Hiện | Đề xuất | Lý do |
|---|---|---|---|
| `erp-b2b` | Thử | **Giữ Thử** | Luật Fiori chính (khoá nháp, MessageButton, value help, variant, thanh chân, Worklist) nay C thật → bỏ giới hạn "chỉ Chuẩn" cho các luật đó. Lên Ổn định vẫn cần chụp đo ≥ 3 ERP web thật; ba lựa chọn rời nháp còn E. |
| `kho-pos` | Nháp | **Giữ Nháp** (nhánh WMS có thể xét Thử sau khi chụp đo) | Mật độ 44 / 32, Worklist, toast đã C; nhưng khuôn chủ lực K19 Nhập mã mất căn cứ C (Initial Page chỉ còn E) — chỉ còn WCAG 4.1.3 + E. POS toàn E. |
| `nhan-su` | Nháp | **Lên Thử** (trừ nhánh tuyển dụng / đánh giá / sơ đồ tổ chức giữ E) | Mọi luật Fiori của gói (nháp-khoá, MessageButton nhóm theo người, value help) đã C; còn lại Cloudscape / PatternFly / Primer C, luật chốt kỳ A. |
| `du-an-cong-viec` | Nháp | **Lên Thử cho nhánh danh sách / kanban / FCL**; Gantt giữ Nháp | FCL đã C (đã sửa luật cấp 4); kéo thả Atlassian C + WCAG A. Gantt không có nguồn. |
| `quan-tri-saas` | Nháp | **Giữ Nháp** | Không có luật Fiori / Redwood; NIST [tìm] chưa xác minh trong đợt này; ma trận quyền, gói cước, khoá API vẫn E. |
