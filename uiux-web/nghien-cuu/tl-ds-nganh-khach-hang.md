# Tài liệu thô: design system chính thức theo ngành (khách hàng / bán hàng)

Ngày đọc: 2026-11-27. Phạm vi: gói mới `crm` + củng cố `inbox-cskh`, `ecom`, `giao-do-dat-cho`, `xa-hoi-chat`, `lms`. Chỉ ghi cái **mới** so với file gói hiện tại và `tl-goi-nganh.md` (Baymard / NN/g / Moodle đã có).

Bậc theo `references/nganh/README.md`: A = WCAG / luật · B = nghiên cứu có đo · C = hướng dẫn chính thức (design system, tài liệu nền tảng) · D = quy ước ≥ 3 nguồn · E = một nguồn / ý kiến. Mọi luật dưới đây đọc trực tiếp từ URL ghi kèm, trừ khi ghi **(gián tiếp)** = chỉ đọc qua đoạn trích của công cụ tìm kiếm, chưa mở trang gốc.

Cách đọc nguồn khi site render bằng JS:
- `lightningdesignsystem.com` → chuyển về `v1.lightningdesignsystem.com` (trang lớp CSS) + repo `salesforce-ux/design-system` (`docs.mdx` từng thành phần).
- `polaris.shopify.com` và `polaris-react.shopify.com` → chuyển về `shopify.dev/docs/api/polaris` (Polaris web components, không còn trang pattern) → đọc repo `Shopify/polaris` (`polaris.shopify.com/content/...`, bản React đã lưu trữ).
- `orbit.kiwi` → lỗi DNS (ENOTFOUND) → đọc repo `kiwicom/orbit` (`docs/src/documentation/...`).
- `hubspot.com/design` → chuyển `designers.hubspot.com` (trang tuyển dụng / blog, không phải tài liệu Canvas) → dùng HubSpot Knowledge Base + tài liệu developer.

---

## 1. `crm` (gói mới)

### 1.1 Hệ nguồn đã đọc

| Nguồn | URL | Nội dung lấy |
|---|---|---|
| SLDS Layout guidelines (bản v1) | https://v1.lightningdesignsystem.com/guidelines/layout/ | Record layout 2/3 + 1/3, sidebar ≥ 400, workspace vs reference, list table / board / master-detail |
| SLDS Path (lớp CSS) | https://v1.lightningdesignsystem.com/components/path | Trạng thái bước, won / lost, mark complete, vùng small / medium, overflow |
| SLDS Path docs | https://github.com/salesforce-ux/design-system/blob/master/ui/components/path/docs.mdx | ARIA listbox ↔ tablist, phím ←/→ |
| SLDS Page headers docs | https://github.com/salesforce-ux/design-system/blob/master/ui/components/page-headers/docs.mdx | Record home ≤ 4 trường, vertical ≤ 7, object home, related list header |
| SLDS Activity timeline docs | https://github.com/salesforce-ux/design-system/blob/master/ui/components/activity-timeline/docs.mdx | Giải phẫu mục, mở / thu chi tiết, ARIA |
| SLDS Split view docs | https://github.com/salesforce-ux/design-system/blob/master/ui/components/split-view/docs.mdx | Listbox, một phần tử bấm được mỗi option |
| SLDS Global navigation docs | https://github.com/salesforce-ux/design-system/blob/master/ui/components/global-navigation/docs.mdx | Context bar, live region cho trạng thái tab |
| Trailhead — Path & Kanban | https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/visualize-success-with-path-and-kanban | 5 key fields / bước, guidance 1.000 ký tự, Mark Status as Complete, kanban tổng Amount, Summarize by, Group by |
| Salesforce Help — Path overview | https://help.salesforce.com/apex/HTViewHelpDoc?id=path_overview.htm | (gián tiếp) Path theo object × picklist × record type |
| Trailhead — LEX layouts | https://trailhead.salesforce.com/content/learn/modules/lex_migration_customization/lex_migration_customization_layouts_ui | (gián tiếp) highlights panel = tối đa 7 trường đầu của compact layout |
| HubSpot KB — Work with records | https://knowledge.hubspot.com/records/work-with-records | (gián tiếp) bản ghi 3 vùng; tab Overview / Activities; thẻ liên kết bên phải |
| HubSpot dev — App cards reference | https://developers.hubspot.com/docs/apps/developer-platform/add-features/ui-extensions/extension-points/app-cards/reference | (gián tiếp) cột giữa = tab, sidebar phải; thẻ deal cũng ở sales workspace |

HubSpot Canvas (hệ design) **không công khai** — `hubspot.com/design` chuyển sang trang tuyển dụng; chỉ có Figma kit cho UI extension. Mọi điểm HubSpot ở đây là tài liệu sản phẩm (C), không phải hướng dẫn design system.

### 1.2 Người dùng & việc chính

- **Nhân viên kinh doanh (sales rep)** — tần suất cao → thấp: 1) mở danh sách lead / deal theo chế độ xem đã lưu, làm việc tới hạn; 2) ghi hoạt động (gọi, email, họp, ghi chú) lên bản ghi; 3) đẩy deal qua giai đoạn (Path / Kanban) và điền **key fields** của giai đoạn; 4) chuyển lead → liên hệ + công ty + deal; 5) xem liên kết (công ty ↔ liên hệ ↔ deal ↔ ticket).
- **Quản lý bán hàng**: pipeline theo giai đoạn + tổng giá trị; deal quá hạn / không hoạt động; dự báo; báo cáo theo người.
- **Marketing**: chiến dịch, danh sách / phân khúc, thành viên chiến dịch, hiệu quả (→ K4).
- Việc chính của trang đầu: hàng đợi việc hôm nay + deal của tôi (vận hành), không phải dashboard phân tích (→ tách theo `erp-b2b` §Tổng quan).

### 1.3 Điều hướng

- **Context bar ngang** (SLDS global navigation): vùng chính = App Launcher + tên app; vùng phụ = mục object (Leads · Contacts · Accounts · Opportunities · Campaigns · Reports). Thứ tự DOM = thứ tự đọc để phím Tab đúng (508). Trang đã có sidebar dọc (lõi `01`) thì giữ sidebar; context bar ngang là lựa chọn của gói thương hiệu, không phải luật ngành.
- **Object home = danh sách** có tiêu đề là **bộ chọn chế độ xem (list view switcher)**: tiêu đề + ▾ mở danh sách view đã lưu (SLDS page headers §Object Home: "The title is a filtering component").
- **Console / workspace** (nhiều bản ghi cùng lúc): tab bản ghi + subtab; trạng thái tab (chưa lưu, chưa đọc) báo qua **một** live region ẩn chung cho cả khối subtab, xoá thông điệp khi trạng thái được xoá (SLDS global navigation).
- **Split view** (danh sách | bản ghi trên cùng màn) chỉ khi khung ≥ 1024; hẹp hơn tách thành hai trang (SLDS layout §Master-Detail).
- Nút tạo: "Mới" ở đầu danh sách object; hành động toàn cục (Ghi cuộc gọi, Tạo việc, Ghi chú) là nút toàn cục ở header — **chưa đọc được trang global actions / utility bar** (404), xem §Chỗ chưa chắc.

### 1.4 Trang chủ chốt

#### Danh sách object (lead, deal, liên hệ) · [app] → K1
- Đầu trang: **ListViewSwitcher** (tiêu đề = tên view + ▾) · số bản ghi · "cập nhật x phút trước" · nút chính "Mới" phải → thanh công cụ (tìm trong view · lọc · Bảng | Kanban | Split) → chip lọc đã áp → bảng.
- SLDS (2020): bảng chiếm 100% khung, cột rộng cố định, cuộn ngang khi rộng hơn khung, **tải khi cuộn, tránh phân trang tay**. Mâu thuẫn với lõi K1 (phân trang) và Polaris (phân trang > 50) → giữ lõi, ghi §Chỗ chưa chắc.

#### Pipeline Kanban · [app] → K8
- Cột = giai đoạn (mặc định), **đầu cột: tên · số thẻ · tổng theo trường "Summarize by"** (mặc định Amount, đổi được: Expected Revenue…) · "Group by" đổi trường nhóm (Stage → Type…) · bật biểu đồ pipeline / bộ lọc (Trailhead).
- Cột rộng **12rem–25rem (192–400)**; tràn thì cuộn ngang; không tràn thì giãn tới tối đa (SLDS layout §Board). Khớp K8 272–320 (nằm trong khoảng).
- Thẻ: tên deal · công ty · giá trị · ngày đóng dự kiến / người phụ trách; menu ▾ trên thẻ: Sửa · Đổi người phụ trách · Xoá (Trailhead) → thêm "Chuyển sang giai đoạn…" theo K8.
- Kanban dùng được trên gần như mọi list view → cùng bộ lọc (K8 đã có).

#### Bản ghi CRM (deal / lead / liên hệ / công ty) · [app] → **KHUÔN MỚI: Bản ghi CRM** (biến thể của K2)
Hai biến thể hợp lệ theo nguồn:

```
Biến thể 2 vùng (SLDS record layout, 1440)
▭ [Page header record home — trải hết khung, dính khi cuộn và thu nhỏ]
    icon loại bản ghi · loại (dòng trên) · tên (h1) · Theo dõi | ≤ 1 nút chính · nút phụ · "⋯"
    Highlights: ≤ 4 trường compact layout xếp ngang (bản dọc ≤ 7)
▭ [Path: các giai đoạn · bước hiện tại · "Đánh dấu hoàn thành giai đoạn"]
    (Key fields + Guidance for success của bước đang xem — thu / mở)
↓ [Chính 2/3: tab Hoạt động · Chi tiết · (Liên quan)] | [Cột phụ 1/3, ≥ 400: related lists dạng thẻ]
```

```
Biến thể 3 vùng (HubSpot record, gián tiếp)
[Trái: tên + hành động (ghi hoạt động, theo dõi) + thuộc tính chính] | [Giữa: tab Overview · Activities · tab tuỳ biến] | [Phải: thẻ liên kết theo loại (Companies · Deals · Tickets) + tệp]
```

- Chọn biến thể chính theo việc (SLDS): **workspace** (hoạt động + trao đổi ở vùng chính, related ở cột phụ) cho người làm việc trên bản ghi; **reference** (related ở vùng chính, trao đổi ở cột phụ) cho người chủ yếu nhảy sang bản ghi liên quan (vd công ty → danh sách deal).
- Bản ghi nằm trong split view / master-detail → cột phụ thu thành một tab trong vùng chính (SLDS layout).
- Tab mặc định: lần đầu mở = Overview; về sau = tab dùng gần nhất (Activities hoặc Overview) (HubSpot, gián tiếp).
- 768: cột phụ xuống dưới (lõi K2); Path co theo vùng small / medium (§1.6).

#### Chi tiết related list · [app] → K1
- Header giống object home + **breadcrumb** ở đầu (Công ty A › Deals), tiêu đề cắt một dòng (SLDS page headers §Related List).

#### Console / split view · [app] → K7 (biến thể danh sách | bản ghi)
- Danh sách trái là **listbox**: mỗi option chỉ **một** phần tử bấm được, không hành động con; option ứng với tab đang mở có `aria-selected="true"`; phím theo APG listbox (SLDS split view). Trạng thái: chọn · chưa đọc · thu panel.

#### Chiến dịch / phân tích · [app] → K4 (+ K1 thành viên chiến dịch)
- Không đọc được hướng dẫn riêng cho campaign trong SLDS / HubSpot công khai → dùng lõi K4 + `erp-b2b` §Tổng quan; ghi §Chỗ chưa chắc.

### 1.5 Luật kiểm được

| Luật | Số | Mức đề xuất | Bậc | URL |
|---|---|---|---|---|
| Path: mỗi bước có tên + trạng thái (xong / hiện tại / chưa); bước xong có dấu ✓, không chỉ đổi màu | — | Sàn | A (WCAG 1.4.1) + C | https://v1.lightningdesignsystem.com/components/path |
| Path không có coaching: nav `role="listbox"`, bước `role="option"`, `aria-orientation="horizontal"`, `aria-selected` theo bước đang chọn; có coaching: `tablist` / `tab` + `aria-expanded` theo panel coaching | — | Sàn | A (WCAG 4.1.2) + C | https://github.com/salesforce-ux/design-system/blob/master/ui/components/path/docs.mdx |
| Path: ←/→ di chuyển focus và chọn cùng lúc (cả hai chế độ) | — | Sàn | A (WCAG 2.1.1) + C | như trên |
| Path: `aria-selected` = bước **đang xem**, không phải giai đoạn của bản ghi → giai đoạn hiện tại cần tín hiệu riêng (đề xuất `aria-current="step"` + chữ "Giai đoạn hiện tại") | — | Chuẩn | C (vấn đề) + E (cách sửa) | như trên |
| Đổi giai đoạn bằng nút: "Đánh dấu giai đoạn là hoàn thành" → sang bước kế; chọn bước khác → nút đổi thành "Đặt làm giai đoạn hiện tại" (lùi / nhảy được) | 1 nút | Chuẩn | C | https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/visualize-success-with-path-and-kanban |
| Bước cuối có hai kết cục khác kiểu: Thắng (won) · Thua (lost) | 2 | Chuẩn | C | https://v1.lightningdesignsystem.com/components/path |
| Key fields mỗi giai đoạn ≤ 5 (gồm trường bắt buộc / trường có ràng buộc ở bước đó); hướng dẫn giai đoạn ≤ 1.000 ký tự | ≤ 5 · ≤ 1.000 | Chuẩn | C | Trailhead (như trên) |
| Path co theo **bề rộng vùng chứa** (không theo viewport): small 360–564, medium 565–1280; tràn → thanh cuộn có nút cuộn; vùng hẹp hiện tên bước ở dạng rút gọn | 360 / 565 / 1280 | Chuẩn | C | https://github.com/salesforce-ux/design-system/blob/master/ui/components/path/docs.mdx |
| Highlights trong header bản ghi: ≤ 4 trường ngang (bản dọc ≤ 7); kiểu dữ liệu giống nhau gộp thành một trường | ≤ 4 / ≤ 7 | Chuẩn | C | https://github.com/salesforce-ux/design-system/blob/master/ui/components/page-headers/docs.mdx |
| Trường email / web trong header tự thành link; **không sửa** dữ liệu người dùng nhập; chữ bị cắt có tooltip đủ | — | Chuẩn | C | như trên |
| Địa chỉ hiện 2 dòng: số nhà + đường / quận, thành phố, mã bưu chính; mỗi dòng cắt riêng, tooltip đủ | 2 dòng | Hoàn thiện | C | như trên |
| Loại bản ghi: icon loại trái tiêu đề + chữ loại trên tiêu đề; nút "Theo dõi" phải tiêu đề | — | Hoàn thiện | C | như trên |
| Bản ghi: header trải hết khung, dính + thu nhỏ khi cuộn; tóm tắt (highlights) trên vùng nội dung | — | Chuẩn | C | https://v1.lightningdesignsystem.com/guidelines/layout/ |
| Bản ghi 2 vùng: chính 2/3, cột phụ 1/3 với **min 400** để đọc được | 2/3 · ≥ 400 | Chuẩn | C | như trên |
| Chọn biến thể theo việc chính: hoạt động ở vùng chính (workspace) hoặc related ở vùng chính (reference); không trộn cả hai vào cột phụ | — | Chuẩn | C | như trên |
| Kanban: cột 12rem–25rem, tràn cuộn ngang, chưa tràn giãn tới max | 192–400 | Chuẩn | C | như trên |
| Kanban: đầu cột có tổng theo trường ghi rõ tên trường ("Tổng Amount") — người dùng đổi được trường tổng / trường nhóm | — | Chuẩn | C | Trailhead (như trên) |
| Split view / master-detail chỉ khi khung ≥ 1024; hẹp hơn là hai trang | 1024 | Chuẩn | C | https://v1.lightningdesignsystem.com/guidelines/layout/ |
| Split view: listbox, mỗi option **một** phần tử bấm được, không nút con; option của bản ghi đang mở `aria-selected="true"` | 1 | Sàn | A (4.1.2) + C | https://github.com/salesforce-ux/design-system/blob/master/ui/components/split-view/docs.mdx |
| Activity timeline: hiện việc **sắp tới, đang làm, đã qua**; mục có chữ loại ẩn (`assistive-text`) đứng đầu, icon không cần đọc | — | Chuẩn | C | https://github.com/salesforce-ux/design-system/blob/master/ui/components/activity-timeline/docs.mdx |
| Activity timeline: tiêu đề mục là `button` mở chi tiết (`aria-controls` + `aria-expanded`), Tab tới được, Enter / Space kích hoạt | — | Sàn | A (2.1.1, 4.1.2) + C | như trên |
| Activity timeline lấy bề rộng từ vùng cha: đặt được ở vùng chính hoặc cột phụ hẹp (có ví dụ vùng hẹp) | — | Chuẩn | C | như trên |
| Console nhiều tab: trạng thái tab (chưa lưu, chưa đọc) báo qua **một** live region ẩn chung, xoá khi trạng thái hết | 1 | Chuẩn | A (4.1.3) + C | https://github.com/salesforce-ux/design-system/blob/master/ui/components/global-navigation/docs.mdx |
| Context bar: thứ tự DOM = App Launcher → tên app → mục object; App Launcher mở bằng click hoặc Enter | — | Chuẩn | A (2.4.3) + C | như trên |
| Thẻ liên kết (associations) nhóm theo loại bản ghi ở cột phải, mỗi nhóm là thẻ xem trước | — | Chuẩn | C (gián tiếp) | https://knowledge.hubspot.com/records/work-with-records |
| Tab bản ghi nhớ tab dùng gần nhất (Overview / Activities) theo người dùng | — | Hoàn thiện | C (gián tiếp) | như trên |

### 1.6 Thành phần riêng

**StagePath** (Path) — dải bước ngang dạng mũi tên / viên:
- Trạng thái mỗi bước: `incomplete` · `current` · `complete` (có ✓) · `active` (đang xem) · `won` · `lost`.
- Dưới dải: nút **Mark Status as Complete** (`slds-path__mark-complete`) phải; khi người dùng chọn bước khác thì đổi thành **Mark as Current Stage** (`slds-path__mark-current`).
- Nút ▾ (`slds-path__trigger`) mở panel **coaching**: trái = Key Fields (≤ 5, sửa tại chỗ — liên kết "Sửa"), phải = Guidance for Success (≤ 1.000 ký tự; link, video, nhắc chính sách).
- Bước cuối "Closed": chọn kết cục Thắng / Thua — SLDS có lớp `won` / `lost` nhưng **không mô tả hộp chọn kết cục**; hỏi lý do thua là đề xuất (E).
- Co: vùng 360–564 dùng `region_small`, 565–1280 `region_medium`; tràn → `path__scroller` + nút cuộn; trên mobile phần tử phóng to cho chạm ngón tay.
- Không nhầm với Stepper của K6 (wizard): Path là **trạng thái của bản ghi**, đổi được bất kỳ lúc nào, không có "Tiếp / Quay lại".

**HighlightsPanel** (record home header) — icon loại · loại · tên · Theo dõi · hành động; hàng chi tiết ≤ 4 trường (`page-header__detail-row`), mỗi trường nhãn nhỏ trên giá trị; giá trị dài cắt 1 dòng + tooltip. Bản dọc (≤ 7 trường) cho bố cục hẹp, tiêu đề không cắt.

**ListViewSwitcher** — tiêu đề trang là nút mở popover danh sách view (gần đây · của tôi · chia sẻ · tất cả) + tìm view; tên view dài xuống dòng / cắt có tooltip ("extra long name" là trường hợp mẫu).

**PipelineColumnHeader** — tên giai đoạn · số thẻ · tổng theo trường chọn (tabular, tiền đủ) — đề xuất thêm xác suất / tổng có trọng số khi sản phẩm có (E).

**ActivityTimeline** — nhóm: Sắp tới & quá hạn (trên) → Đã qua theo tháng (đề xuất nhóm theo tháng: E — docs SLDS không nói); mục: icon loại (cuộc gọi, email, việc, sự kiện) + chữ loại ẩn · tiêu đề (button mở chi tiết) · ngày giờ · hành động ▾; chi tiết mở rộng nhiều mục cùng lúc được; có trạng thái lỗi. Ô ghi hoạt động (publisher: Ghi cuộc gọi · Email · Việc · Sự kiện) đặt **trên** timeline — khớp `erp-b2b` §ActivityComposer.

**RelatedListCard** — thẻ trong cột phụ: tiêu đề + số ("Deals (3)") + nút "Mới" · vài dòng tóm tắt (lõi K2: 5 dòng + "Xem tất cả") → trang related list K1 có breadcrumb.

**AssociationCard** (biến thể 3 vùng) — thẻ xem trước bản ghi liên kết (tên · trạng thái / giá trị · người phụ trách) nhóm theo loại.

**SplitViewList** — listbox; dòng: tên · 2–3 trường · trạng thái chưa đọc; thu panel được.

### 1.7 Ngoại lệ có điều kiện với lõi (đề xuất)

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| K2 cột phụ 320–384 | Cột phụ = 1/3 khung, **≥ 400** | Cột phụ chứa related list / activity timeline (không chỉ thuộc tính) ở khổ ≥ 1200 | SLDS layout · C |
| K2 đầu bản ghi: ≤ 1 nút chính | Thêm một nút chính thứ hai trong **vùng Path** ("Đánh dấu hoàn thành giai đoạn") | Path là vùng riêng dưới header; header vẫn ≤ 1 nút chính | qđ 5 (một nút chính mỗi vùng) + SLDS / Trailhead · C |
| Đầu trang tĩnh (lõi K2) | Header bản ghi dính + thu nhỏ khi cuộn | Trang bản ghi CRM dài (timeline, related) | SLDS layout · C |

Không đưa thành ngoại lệ (chưa đủ / ngược lõi): tải khi cuộn thay phân trang (SLDS 2020) — Polaris nói ngược; cắt h1 một dòng (SLDS) — lõi K2 cấm cắt h1, giữ lõi.

### 1.8 Lỗi hay gặp

- Path chỉ khác màu giữa bước xong / hiện tại / chưa (không ✓, không chữ) → người mù màu không biết đang ở đâu.
- Đổi giai đoạn **chỉ** bằng kéo thẻ Kanban; trên bản ghi không có nút đổi giai đoạn.
- Thắng / Thua là hai bước thường nối nhau trên Path ("Closed Won → Closed Lost").
- Highlights nhồi 8–10 trường ngang → cắt hết, không tooltip.
- Cột phụ 300 px chứa bảng related list nhiều cột → cuộn ngang trong thẻ.
- Tổng đầu cột Kanban không ghi đang cộng trường nào (Amount hay doanh thu kỳ vọng).
- Activity timeline trộn việc sắp tới với lịch sử, sắp theo ngày tạo; không thấy việc quá hạn.
- Split view: dòng danh sách có nút con (gọi, email) → vỡ mô hình listbox, phím không tới được.
- Key fields của giai đoạn không hiện ở nơi người dùng đổi giai đoạn → điền thiếu.

---

## 2. `inbox-cskh` (củng cố)

### 2.1 Hệ nguồn đã đọc

| Nguồn | URL |
|---|---|
| Garden — Patterns index | https://garden.zendesk.com/patterns/ |
| Garden — Save | https://garden.zendesk.com/patterns/save |
| Garden — Rich-text editor | https://garden.zendesk.com/patterns/rich-text-editor |
| Garden — Filters | https://garden.zendesk.com/patterns/filters |
| Garden — Avatar | https://garden.zendesk.com/components/avatar |
| Garden — Tags | https://garden.zendesk.com/components/tags |
| Garden — Timeline | https://garden.zendesk.com/components/timeline |
| Garden — Notifications | https://garden.zendesk.com/components/notifications |
| Zendesk Help — Best practices for custom layouts | https://support.zendesk.com/hc/en-us/articles/6259543948442-Best-practices-for-creating-custom-layouts |
| Zendesk Help — About custom layouts (layout builder) | https://support.zendesk.com/hc/en-us/articles/5447690090138-About-custom-layouts-with-layout-builder (gián tiếp) |
| Zendesk Help — Conversation order & composer location | https://support.zendesk.com/hc/en-us/articles/6070249202202-Configuring-the-conversation-order-and-composer-location-in-tickets (gián tiếp, chỉ tiêu đề + trích) |

Garden **không** có trang Chrome (404 ở `/components/chrome`, không có trong danh sách component), không có pattern ticket / conversation. Ticket layout lấy từ Zendesk Help (C, tài liệu sản phẩm).

### 2.2 Bổ sung / sửa

| Mục trong gói | Bổ sung / Sửa | Căn cứ URL | Bậc |
|---|---|---|---|
| §1 Nhánh | Thêm nhánh **A2. Phiếu (ticket)**: trang phiếu = thuộc tính phiếu **trái** · luồng hội thoại **giữa** · context panel **phải**; danh sách phiếu là view riêng (K1), không phải khung thứ nhất của 3 khung | https://support.zendesk.com/hc/en-us/articles/5447690090138-About-custom-layouts-with-layout-builder | C (gián tiếp) |
| §4 Hộp thư 3 khung | Panel thuộc tính và context panel **đổi bề rộng được** (kéo) — người dùng mở rộng để đọc app / tri thức / trường | như trên | C (gián tiếp) |
| §4 Luồng tin | Thứ tự luồng: mặc định **tin mới nhất dưới cùng, ô soạn ngay dưới**; cho cấu hình "mới nhất trên cùng" cho nhóm làm email là chính, khi đó ô soạn mặc định **thu gọn** | https://support.zendesk.com/hc/en-us/articles/6259543948442-Best-practices-for-creating-custom-layouts | C |
| §4 Cột ngữ cảnh | Thành phần ít dùng ẩn trong context panel; app quan trọng đưa vào vùng chính "luôn hiện"; vai đọc tri thức nhiều → khối Knowledge đủ rộng để đọc; tín hiệu AI đặt **cạnh** hội thoại | như trên | C |
| §4 Cột ngữ cảnh | Bố cục theo nhóm nhân viên (mỗi nhóm một layout), mục tiêu "ít bấm hơn" | như trên | C |
| §6 Composer | Thanh công cụ soạn thảo ≤ **4 nhóm** theo thứ tự: định dạng chữ → định dạng đoạn → chèn media → khác (HTML, emoji); ít nút thì gộp không vạch ngăn | https://garden.zendesk.com/patterns/rich-text-editor | C |
| §6 Composer | Văn bản dài: thanh công cụ dính **trên**; văn bản ngắn (chat): được đặt **dưới**; thiếu chỗ → thanh thành menu, ô chữ chừa ≥ 20 px để thanh không che chữ | như trên | C |
| §6 Composer | Cao thanh công cụ 48 (nút icon đệm 8), bản gọn 40 (đệm 4) cho ngăn / drawer; hẹp → nhãn chữ thành icon (giữ ▾), nút cuối vào menu tràn | như trên | C |
| §5 Luật (ô soạn tự giãn) | Xác nhận luật hiện có bằng C: ô chữ giãn theo nội dung tới max rồi hiện thanh cuộn; min / max hạn được → nâng căn cứ từ E lên C | như trên | C |
| §5 Luật mới | Mọi nút icon trong thanh soạn có tooltip; định dạng không áp được cho vùng chọn → vô hiệu | như trên | C |
| §5 Luật mới | Phím: Tab vào thanh công cụ; nếu Tab dùng để thụt lề → **Alt+F10** (Option+F10 macOS) vào thanh, ←/→ đi trong thanh; Esc đóng menu thanh và trả focus về chỗ cũ; menu thanh giữ focus vòng trong | như trên | A (2.1.1, 2.1.2) + C |
| §6 Composer (link) | Tạo link: chọn chữ → phím tắt / nút link; tooltip link có Xem (mở tab mới) · Sửa · Gỡ link | như trên | C |
| §5 Luật mới (lưu thuộc tính phiếu) | Nút Lưu **luôn bật** kể cả khi chưa đổi gì; đang lưu → loader **trong** nút (nhãn đã dịch) và bỏ qua bấm lại; lưu xong → thông báo góc trên-phải; lỗi → lỗi tại ô + tóm tắt lỗi đầu trang | https://garden.zendesk.com/patterns/save | C |
| §5 Luật mới | Rời trang / tab / bước khi chưa lưu → modal "Thay đổi chưa lưu": **Rời không lưu** (trả về giá trị đã lưu, không tải lại trang) · **Quay lại** (giữ thay đổi); focus kẹt trong modal tới khi chọn | như trên | C (+ A 2.4.3) |
| §5 Luật mới | "Huỷ" bỏ thay đổi và đóng view; **không bao giờ** xoá trắng form hoặc tải lại trang | như trên | C |
| §5 Luật mới | Trang có nhiều tab: lưu theo từng tab; dấu "sửa lần cuối" cập nhật sau khi lưu | như trên | C |
| §6 Toast | Không đặt hành động trong thông báo tạm (tự ẩn, khó với tới bằng trợ năng) — **ngược** với "Xoá → làm ngay + Hoàn tác" trong toast ở gói khác → §Chỗ chưa chắc | như trên | C |
| §6 Toast | Vị trí mặc định `top-end` (trên-phải ở LTR); tối đa **4** toast hiện cùng lúc; Notification = cập nhật trạng thái thụ động, cần quyết định → Alert tại chỗ | https://garden.zendesk.com/components/notifications | C |
| §6 ConversationRow / Avatar | Avatar **tròn = người**, **vuông bo = đối tượng / thương hiệu / sản phẩm / hệ thống** (bot, kênh, trang công ty); vòng trạng thái ngoài avatar (available · away · offline · transfers) kèm `statusLabel` bằng chữ | https://garden.zendesk.com/components/avatar | C |
| §6 Thẻ (tag) | Tag cho metadata / trạng thái / tham số lọc; **không** dùng tag để mời bấm hành động (dùng Button); tag xoá được thì nút ✕ là con cuối; avatar trong tag là con đầu (cỡ M / L); dạng tròn chỉ cho số ≤ 2 chữ số | https://garden.zendesk.com/components/tags | C |
| §3 Điều hướng (lọc view) | Lọc hội thoại / phiếu: tham số đã áp hiện thành **tag trên danh sách**, dạng "**Danh mục** giá trị" (đậm + thường); số kết quả trên danh sách, dưới tag; nhiều lựa chọn → nút "Xoá hết" | https://garden.zendesk.com/patterns/filters | C |
| §5 Luật mới (lọc) | Áp lọc **bỏ chọn** các mục đang chọn nhiều; Esc đóng bảng lọc, focus về nút mở rồi về tag đầu; trình đọc màn hình đọc số kết quả sau khi lọc xong | như trên | A (4.1.3) + C |
| §6 Lịch sử phiếu | Dòng sự kiện phiếu dùng Timeline (sự kiện theo thời gian của một mục), **không** dùng cho các bước làm tuần tự (→ Stepper); hành động trong mục có affordance riêng, không biến cả mục thành vùng bấm, không chỉ dựa vào hover | https://garden.zendesk.com/components/timeline | C |
| §9 Chưa kiểm | Số đo cột (320–360 / 300–340) **vẫn chưa** có nguồn C — Zendesk cho kéo đổi bề rộng, không công bố số | — | — |

---

## 3. `ecom` (củng cố)

### 3.1 Hệ nguồn đã đọc

| Nguồn | URL |
|---|---|
| Polaris — Resource index layout (variant default) | https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/patterns/resource-index-layout/variants/default.mdx |
| Polaris — Resource details layout (variant default) | https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/patterns/resource-details-layout/variants/default.mdx |
| Polaris — Index filters | https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/components/selection-and-input/index-filters.mdx |
| Polaris — Index table | https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/components/tables/index-table.mdx |
| eBay Playbook — Item tile | https://playbook.ebay.com/design-system/components/item-tile |
| eBay Playbook — Signal | https://playbook.ebay.com/design-system/components/signal |
| eBay Playbook — Filtering patterns | https://playbook.ebay.com/design-system/patterns/filtering-patterns |

Polaris trên `polaris.shopify.com` đã chuyển sang `shopify.dev/docs/api/polaris` (web components) — nội dung pattern dưới đây là **bản React đã lưu trữ** trong repo; vẫn là C nhưng có thể không còn được duy trì. Baymard: không có điểm mới trong đợt này.

### 3.2 Bổ sung / sửa

| Mục trong gói | Bổ sung / Sửa | Căn cứ URL | Bậc |
|---|---|---|---|
| §1 Nhánh C (admin bán hàng) | Vẫn trỏ `erp-b2b`, nhưng thêm mục phụ "Admin người bán" với luật Polaris dưới đây (hoặc chuyển sang `erp-b2b` §Danh sách) | — | — |
| Admin · Danh sách (K1) | Một cột, thứ tự: header (tiêu đề = **tên loại tài nguyên** "Sản phẩm", hành động cho cả danh sách) → điều khiển danh sách (view, tìm, lọc, sắp, chọn nhiều) → danh sách | resource-index-layout | C |
| Admin · Danh sách | Nút chính **tạo** luôn ở góc trên-phải; không có chức năng tạo → bỏ nút (không để nút chết); Xuất / Nhập là nút phụ | như trên | C |
| Admin · Danh sách | Bề rộng trang "normal" khi danh sách không cần full width | như trên | C |
| Admin · View đã lưu | View là **tab**: tab đầu ("Tất cả") khoá; view khác đổi tên / nhân bản / sửa / xoá; sửa lọc của view → "Lưu" (view sửa được) hoặc "Lưu thành view mới"; tạo view từ hàng tab | index-filters | C |
| Admin · Lọc | **≤ 2–3 bộ lọc ghim** (hiện sẵn), là nhóm dùng nhiều nhất; ô tìm có nhãn cụ thể ("Lọc đơn hàng", không "Nhập chữ") | index-filters | C |
| Admin · Chip lọc | Chip ghi giá trị khi đã rõ nghĩa ("Đã giao, Chưa giao"), thêm chữ khi mơ hồ ("Rủi ro cao", không "Cao"); gộp giá trị cùng nhóm vào một chip; chip quá dài cắt **giữa** | index-filters | C (ngược Garden / eBay → §Chỗ chưa chắc) |
| Admin · Bảng | Số và tiêu đề cột số **canh phải**, kiểu chữ số (tabular); bấm dòng → trang chi tiết tài nguyên | index-table | C |
| Admin · Bảng | **Phân trang khi > 50 mục**; danh sách có thể dài → phải có sắp xếp **và** lọc; nói rõ khi không hiện hết thành viên của tài nguyên | index-table | C |
| Admin · Hàng loạt | Hành động hàng loạt đặt tên "động từ + danh từ" ("Lưu trữ sản phẩm"); Shift+click / Shift+Space chọn khoảng; dòng nhóm (subheader) có checkbox chọn cả nhóm (`th scope="colgroup"`) | index-table | C (+ A 2.1.1) |
| Admin · Hàng loạt (390) | Chỉ ẩn hành động hàng loạt khi màn **< 490 px** và hành động không thiết yếu | index-table | C |
| Admin · Trạng thái | Tải lần đầu: skeleton **cả trang**; trống: giải thích mục đích danh sách + lối tạo (Empty state) | index-table | C |
| Admin · Chi tiết (K2) | Hai cột **2fr / 1fr**: trái = thông tin định nghĩa đối tượng; phải = trạng thái, metadata, tóm tắt; **luôn bề rộng mặc định** ("full width lãng phí và khó đọc"); xếp một cột khi hẹp | resource-details-layout | C |
| Admin · Chi tiết | Header trải hết bề rộng: Back về danh sách cha · tiêu đề · **Trước / Sau**; menu hành động phụ: hành động riêng trang ở trên, hành động chung của đối tượng ở dưới; nội dung trong thẻ, nhóm cùng loại, sắp theo độ quan trọng | như trên | C |
| §6 ProductCard | Ảnh **1:1**; tên kẹp **2 dòng** (desktop) / 3 dòng (≤ 511), gạch chân khi hover, có trạng thái đã xem; **giá bắt buộc**, dòng riêng, đậm; giá gạch tuỳ chọn (xuống dòng nếu thiếu chỗ) | https://playbook.ebay.com/design-system/components/item-tile | C |
| §6 ProductCard | Tình trạng (mới / cũ) ngay dưới tên; **1–2 thuộc tính** nối bằng "·"; ≤ 4 thuộc tính dưới giá (thẻ lớn); sao 16 px, cách 2, cách số đếm 4; ≤ **5** ô màu (12 px, cách 6); nhãn "Được tài trợ" ở **đáy thẻ** | như trên | C |
| §6 ProductCard | ≤ **2 nút icon** trên ảnh (Lưu trên-phải 32 / icon 16; ⋯ dưới-phải 32) — nút ở 4 góc che ảnh, hại trợ năng; chỉ **một** huy hiệu chương trình, không chồng | như trên | C |
| §6 ProductCard | Tên / giá / thuộc tính **thẳng hàng giữa các thẻ** — thẻ có signal vẫn giữ khoảng bù ở thẻ không có | như trên | C |
| §4 PLP lưới | Lưới đều: 2 thẻ (320–511, khe 8) · 3 (768, khe 16) · 4 (1024) · **5 (1280 / 1440, khe 16)**; dạng danh sách: 1 thẻ tới 1024, 2 thẻ từ 1280; có cột lọc trái → bớt 1 thẻ ở 1024 / 1280+ / 1680+ | như trên | C |
| §5 Luật mới (đấu giá — chợ) | Đấu giá: "n lượt trả giá · thời gian còn" nối "·"; đơn vị: ngày → giờ khi < 10 ngày → phút khi < 24 giờ → giây khi < 5 phút; chữ đỏ khi ≤ 59 phút, về đen khi kết thúc (đỏ kèm chữ, không chỉ màu) | như trên | C (+ A 1.4.1) |
| §5 Luật mới (signal) | Signal (tín hiệu khan hiếm / mới / phổ biến / giá trị) do **hệ thống tính**, không tự viết chuỗi; 1–3 từ, không mạo từ / dấu câu; viết hoa bằng CSS, chuỗi gốc sentence case cho trình đọc | https://playbook.ebay.com/design-system/components/signal | C |
| §5 Luật mới (signal) | Mật độ: ~**1 signal / 5 thẻ**; 390: 1–2 signal trong màn hình; vị trí cố định **trên tên**, không dưới giá; viền (không tô đặc), bo 100%, cao 16, đệm ngang 8; **không bấm được, không tooltip** | như trên | C |
| §5 "Không mẫu lừa" | Bổ sung: tín hiệu khan hiếm chỉ từ dữ liệu thật (signal "lập trình", dùng ít để giữ tin cậy) — củng cố luật NN/g sneaking hiện có | như trên | C |
| §9 Lọc áp ngay vs theo lô | **Giải quyết** (thay E bằng C): áp ngay cho chip lọc nhanh, menu / dropdown, checkbox trong menu, menu một lựa chọn; **áp tường minh** cho panel / popover / sheet nhiều nhóm, ô khoảng (giá min–max), vị trí / khoảng cách | https://playbook.ebay.com/design-system/patterns/filtering-patterns | C |
| §6 FilterSheet | Nút chính của panel ghi số kết quả bằng số ("Xem 120 kết quả", "Xem 5.000+ kết quả"); chưa đổi gì → "Đặt lại" vô hiệu, nút chính ghi "Xong" | như trên | C |
| §6 FacetSidebar | Kiểu lọc theo dữ liệu: chip lọc nhanh cho tinh chỉnh ưu tiên (hình thức mua, giao hàng, tình trạng); radio khi chọn nhiều vô nghĩa; checkbox cho nhiều; **ô gõ tìm** khi nhóm nhiều giá trị (hãng, mẫu, người bán); lọc bằng hình (ô màu…) dùng ít | như trên | C |
| §6 FacetSidebar | Thứ tự nhóm: lọc toàn cục + sắp xếp → lọc theo ngữ cảnh → lọc ít dùng; nhãn giống hệt nhau trên mọi bề mặt; sentence case, không dấu câu cuối | như trên | C |
| §5 Thanh lọc đã áp | Chip **không đổi vị trí và không đổi nhãn** sau khi chọn; trình đọc màn hình đọc cả nhóm + giá trị ("Tình trạng: Mới, còn tem"); "Xoá hết" chỉ khi có nhiều lựa chọn — một lọc thì bỏ trực tiếp ở chip | như trên | C (+ A 4.1.2) |
| §4 PLP 0 kết quả | Giữ điều khiển lọc hiện, luôn có lối đi tiếp ("Đặt lại") | như trên | C |
| §5 Mặc định lọc | Lọc người dùng tự chọn: mặc định không chọn; lọc kiểu danh sách bao gồm: mặc định chọn hết | như trên | C |

---

## 4. `giao-do-dat-cho` (củng cố)

### 4.1 Hệ nguồn đã đọc

| Nguồn | URL |
|---|---|
| Orbit — Progressive disclosure (repo) | https://github.com/kiwicom/orbit/blob/master/docs/src/documentation/04-design-patterns/01-progressive-disclosure.mdx |
| Orbit — Itinerary guidelines (repo; **không có chữ**, chỉ ví dụ) | https://github.com/kiwicom/orbit/blob/master/docs/src/documentation/03-components/02-structure/itinerary/01-guidelines.mdx |
| Orbit — Itinerary React / Glossary / Changelog | https://orbit.kiwi/components/structure/itinerary/react/ · https://orbit.kiwi/content/glossary/ · https://orbit.kiwi/changelog/ (gián tiếp — site lỗi DNS khi mở) |
| eBay — Filtering patterns (áp cho lọc lưu trú) | https://playbook.ebay.com/design-system/patterns/filtering-patterns |

**Backpack (Skyscanner)**: `skyscanner.design` không đọc được; tìm README `bpk-component-price` → 404. **Không có dữ liệu Backpack** trong file này. Orbit không có pattern booking / seat / baggage / price breakdown dạng chữ.

### 4.2 Bổ sung / sửa

| Mục trong gói | Bổ sung / Sửa | Căn cứ URL | Bậc |
|---|---|---|---|
| §6 GuestRoomPicker | Số khách / hành khách hiện tóm tắt; nút +/− nằm trong **popover** (việc làm một lần trong luồng → ẩn khi không dùng) | Orbit progressive disclosure | C |
| §4 Đặt chỗ / thanh toán | Thông tin từng hành khách là **thẻ mở rộng được**, tiêu đề thẻ = tên hành khách (thông tin quan trọng nhất), phần còn lại "mở là thấy" | như trên | C |
| §5 Luật mới | Mỗi bước của luồng đặt chỉ có **một hành động chính** | như trên | C |
| §5 Luật mới | Lựa chọn ẩn (lọc phụ, tuỳ chọn nâng cao) phải **luôn thấy là có**: nhãn / nút mở rõ, không để người dùng tưởng không làm được | như trên | C |
| §4 Kết quả (lọc) | Lọc phụ ít người dùng gom vào **Collapse**, ô tìm chính luôn hiện; tuỳ chọn rất phức tạp → modal có cấu trúc | như trên | C |
| §4 Kết quả (lọc) | Lọc **khoảng giá**, **vị trí / khoảng cách** áp tường minh (nút "Xem n chỗ ở"); chip loại hình / tiện ích áp ngay | eBay filtering | C |
| §4 Tìm kiếm (ngày linh hoạt) | Lựa chọn chính trước; tuỳ chọn phụ (số đêm linh hoạt…) chỉ hiện sau khi người dùng chọn chế độ đó (thanh trượt hiện sau khi bật) | Orbit progressive disclosure | C |
| §6 mới: **ItineraryTimeline** (nhánh B vé / tour nhiều chặng) | Hành trình = chuỗi **chặng (segment)** — đơn vị nhỏ nhất; mỗi chặng: điểm dừng (giờ + nơi) → chi tiết nối (thời lượng, hãng / phương tiện) → điểm dừng; chặng nối có **trạng thái** (thông tin nối chuyến), điểm dừng có trạng thái **đã huỷ**; chặng mở / thu chi tiết | Orbit Itinerary React | C (gián tiếp) |
| §6 ItineraryTimeline | Chặng chỉ nhận focus **khi bấm được** (sửa lỗi Orbit 27.2.0, 2025-08-14) | Orbit changelog | C (gián tiếp) |
| §5 Luật mới (chữ) | Thuật ngữ nội bộ (segment, leg, sector) **không** đưa ra giao diện khách; dùng một từ thống nhất cho phần nhỏ nhất của chuyến | Orbit glossary | C (gián tiếp) |
| §9 Sơ đồ ghế / hành lý / bảng giá chi tiết | **Vẫn chưa có nguồn** C — Orbit chỉ cho nguyên tắc chung (chọn cái người dùng cần so sánh / hành động thì luôn tới được) | Orbit progressive disclosure | — |

---

## 5. `xa-hoi-chat` (củng cố)

### 5.1 Hệ nguồn đã đọc

| Nguồn | URL |
|---|---|
| Gestalt — Masonry | https://gestalt.pinterest.systems/web/masonry |
| Gestalt — Accessibility (**trang nội bộ, bắt đăng nhập Okta** — không đọc được) | https://gestalt.pinterest.systems/foundations/accessibility |
| Garden — Avatar (áp cho tài khoản trang / thương hiệu) | https://garden.zendesk.com/components/avatar |
| eBay — Item tile (áp cho thẻ ảnh có nút đè) | https://playbook.ebay.com/design-system/components/item-tile |

Masonry trên Gestalt **để trống** mục Accessibility. Không đọc được trang Pin / card riêng.

### 5.2 Bổ sung / sửa

| Mục trong gói | Bổ sung / Sửa | Căn cứ URL | Bậc |
|---|---|---|---|
| §1 Nhánh | Thêm nhánh **A2. Lưới ảnh (masonry)**: ảnh là nội dung chính, thẻ cao khác nhau; trang trung tâm = lưới masonry thay feed một cột | Gestalt masonry | C |
| §4 mới: Lưới masonry · [app] → **KHUÔN MỚI: Lưới masonry** | Cột rộng mục tiêu **236**, **tối thiểu 3 cột** bất kể bề rộng; khe dọc = khe ngang (gutter); bố cục: `basic` (cột cố định canh trái) · `basicCentered` · `flexible` (cột giãn lấp chỗ, co khi dưới số cột tối thiểu) · `uniformRow` (hàng cao đều, không cắt ảnh, thừa chỗ để trắng) | như trên | C |
| §5 Luật mới | Thẻ **không đổi chiều cao sau lần vẽ đầu**: không lazy-load phần đổi chiều cao (chân thẻ), placeholder **cùng cỡ** nội dung thật, không đổi cỡ khi tương tác → tránh chồng thẻ / khoảng trắng (và tránh dịch bố cục) | như trên | C |
| §5 Luật mới | Lưới dài: ảo hoá (chỉ vẽ gần khung nhìn, đệm ~0,7 chiều cao khung) + tải thêm khi cuộn qua ngưỡng; cần vùng cuộn xác định | như trên | C |
| §5 "Back về đúng chỗ" | Cách làm cho masonry: giữ bộ đo vị trí (measurement store) khi rời và quay lại lưới → không đo lại, không nhảy | như trên | C |
| §5 Luật mới (thứ tự đọc masonry) | Thứ tự DOM / Tab của lưới khớp thứ tự thị giác người dùng quét (Gestalt không nói cách) | WCAG 1.3.2, 2.4.3 | A (cách làm: E) |
| §6 PostCard / thẻ ảnh | ≤ 2 nút icon đè lên ảnh (lưu, ⋯); nút ở 4 góc che ảnh, hại trợ năng | eBay item tile | C (nguồn ecom, áp chéo: E) |
| §6 Avatar | Tròn = người; vuông bo = trang / thương hiệu / nhóm / hệ thống — phân biệt tài khoản người với tài khoản tổ chức | Garden avatar | C |

---

## 6. `lms` (củng cố)

### 6.1 Hệ nguồn đã đọc

| Nguồn | URL |
|---|---|
| DfE Design System — trang chủ | https://design.education.gov.uk/design-system |
| DfE — Patterns index | https://design.education.gov.uk/design-system/patterns |
| DfE — Select a school | https://design.education.gov.uk/design-system/patterns/select-a-school |
| GOV.UK Design System — Task list (DfE bảo "luôn bắt đầu từ GOV.UK") | https://design-system.service.gov.uk/components/task-list/ |
| Canvas — status icons cho mù màu (chỉ đọc được tiêu đề) | https://community.instructure.com/en/kb/articles/664338-how-do-i-enable-status-icons-for-color-blindness-in-the-gradebook |
| Canvas — icons & colors in Gradebook (mục lục) | https://community.instructure.com/en/kb/articles/660840 (gián tiếp) |
| Iowa State CELT — Gradebook interface (thứ cấp) | https://celt.iastate.edu/learning-teaching-technology/gradebook-interface (gián tiếp) |
| MSU Denver — Prerequisites, requirements, locking in Canvas modules (thứ cấp) | https://ready.msudenver.edu/canvas-spotlight/prerequisites-requirements-and-locking-in-canvas-modules/ (gián tiếp) |

InstUI (`instructure.design`) và SpeedGrader: **không đọc** trong đợt này (hết ngân sách trang). DfE gần như không có luật riêng ngành — câu đầu: "Always start with the GOV.UK Design System"; pattern đáng kể duy nhất cho giáo dục là Select a school; Search / Show performance data / Video đang ở backlog (GitHub issues).

### 6.2 Bổ sung / sửa

| Mục trong gói | Bổ sung / Sửa | Căn cứ URL | Bậc |
|---|---|---|---|
| §5 Luật mới (sổ điểm) | Trạng thái ô điểm — **Muộn · Thiếu · Miễn · Nộp lại · Bị loại (dropped)** — có **icon / chữ** ngoài màu nền ô; màu đổi được theo người dùng | WCAG 1.4.1; Canvas status icons; CELT | A + D (Canvas qua ≥ 3 nguồn thứ cấp nhất quán) |
| §5 Luật mới (sổ điểm) | Mục được **miễn** không tính vào tổng; cột tổng có dấu khi tổng giảng viên thấy khác tổng học viên thấy | CELT; Canvas 660840 | D (gián tiếp) |
| §4 Trang khoá / CourseOutline | Ba kiểu khoá phải nói ra được: **khoá tới ngày** ("Mở lúc 08:00 12/12"), **điều kiện tiên quyết** (module trước), **tuần tự trong module** (mục khoá tới khi xong yêu cầu các mục phía trên); module có cả yêu cầu + tiên quyết ghi "Hoàn thành tất cả mục" cạnh tên | MSU Denver | E→D (nhiều hướng dẫn trường nhất quán, chưa đọc trang Instructure gốc) |
| §5 Luật mới | Module tiên quyết **không có yêu cầu hoàn thành** thì không khoá được module sau → trình dựng khoá phải cảnh báo cấu hình vô hiệu | như trên | D (gián tiếp) |
| §5 Luật mới (an toàn dữ liệu) | Sửa điều kiện tiên quyết khi học viên đã đạt → hỏi giảng viên: giữ tiến độ học viên **hay** khoá lại bắt làm lại; mặc định không tước tiến độ | như trên | D (gián tiếp) + an toàn dữ liệu |
| §4 Giảng viên | Có "Xem như học viên" để kiểm điều học viên thấy (khoá, điều kiện, mốc đáp án) | như trên | D (gián tiếp) |
| §4 mới: **Danh sách việc hồ sơ** (ghi danh, hồ sơ học bổng, đơn nhập học — không phải bài học) → K6 biến thể / K10 | Task list chỉ khi có bằng chứng người dùng **không làm hết một lần** hoặc cần chọn thứ tự; làm theo **thứ tự tuỳ ý**; chỉ đi tiếp khi **mọi** việc "Đã xong"; luồng bắt buộc thứ tự → không dùng task list | GOV.UK task list | C |
| §6 mới: **TaskListRow** | Cả dòng là link; tên việc ngắn, sentence case; gợi ý ≤ 1 câu ngắn, không link, không dấu chấm; trạng thái "Đã xong" = **chữ thường không nền**, "Chưa xong" = tag; nhóm việc có tiêu đề ngắn giải thích nhóm | như trên | C |
| §6 CompletionBadge | Đối chiếu GOV.UK: trạng thái **xong** nên trầm (chữ, không nền), trạng thái **cần làm** mới nổi (tag) — ngược thói quen tô xanh "Xong"; đề xuất áp cho CourseOutline | như trên | C (áp chéo: E) |
| §5 Luật mới (chọn trường / tổ chức) | Ô chọn trường: tìm theo **tên hoặc mã định danh**; mỗi kết quả kèm thông tin phân biệt (mã bưu chính / thành phố / mã) vì **nhiều trường trùng tên**; không JS → trang kết quả riêng sau nút Tìm | DfE select a school | C |
| §5 Luật mới | Lọc chọn trường tuỳ chọn: cấp học, loại hình, **bỏ trường đã đóng**; không dùng ô chọn khi đã lấy được từ tài khoản; trường cũ / ngoài danh mục → ô chữ tự do | như trên | C |
| §9 Video | DfE xếp "Video + bản ghi (transcript)" vào backlog — xác nhận hướng luật hiện có (WCAG 1.2.x), chưa có pattern chính thức | DfE patterns | C |

---

## Khuôn / thành phần nên đưa lên lõi (dùng ở ≥ 2 gói)

| Đề xuất | Dùng ở | Nội dung | Căn cứ |
|---|---|---|---|
| **Thanh lọc đã áp** (`thanh-phan` §FilterChip + `16-mau` §4) | crm, ecom, inbox-cskh, erp-b2b, xa-hoi (diễn đàn) | Tag lọc trên dữ liệu · số kết quả ngay dưới tag, trên bảng · "Xoá hết" chỉ khi ≥ 2 lọc · chip không đổi chỗ / nhãn sau chọn · đọc số kết quả bằng live region · Esc đóng, focus về nút mở | Garden filters · eBay filtering · Polaris index-filters (C ×3) |
| **Áp ngay vs áp tường minh** (`16-mau` §4) | ecom, giao-do-dat-cho, crm, inbox | Chip / menu / checkbox trong menu → áp ngay; panel / drawer / sheet nhiều nhóm, khoảng, vị trí → nút "Xem n kết quả"; chưa đổi → "Xong" + Đặt lại vô hiệu | eBay filtering · Garden filters (Sheet live vs Drawer batch) — C ×2 |
| **Áp lọc bỏ chọn hàng loạt** (`16-mau` §6) | crm, ecom admin, erp-b2b, inbox | Đổi lọc khi đang chọn nhiều → bỏ chọn (tránh hành động lên mục đã khuất) | Garden filters · C |
| **View đã lưu dạng tab / ListViewSwitcher** (K1) | crm, ecom admin, erp-b2b, inbox (chế độ xem) | Tab đầu khoá; Lưu / Lưu thành view mới khi sửa; tiêu đề trang có thể là bộ chọn view | Polaris index-filters · SLDS page headers (C ×2) |
| **K2 tỉ lệ cột** | crm, ecom admin, erp-b2b | Chính 2/3 (2fr) · phụ 1/3 (1fr); cột phụ min 320 khi chỉ thuộc tính, ≥ 400 khi chứa bảng / timeline; bề rộng trang mặc định, không full width | Polaris resource details · SLDS layout (C ×2) |
| **Trước / Sau trong header bản ghi** (K2 — đã có) | crm, ecom admin | Xác nhận bằng Polaris (prev / next) | C |
| **StagePath** (`thanh-phan`) | crm, erp-b2b (đơn hàng, duyệt nhiều bậc), inbox nhánh A2 (trạng thái phiếu) | Trạng thái bản ghi nhiều bậc, đổi bằng nút, bước kết cục tách thắng / thua; khác Stepper wizard | SLDS path + Trailhead (C) |
| **Activity timeline / Timeline** (`thanh-phan` §Timeline) | crm, inbox (lịch sử phiếu), erp-b2b, lms (DeadlineTimeline) | Sự kiện theo thời gian, không cho bước tuần tự; mục mở chi tiết bằng button `aria-expanded`; affordance hành động riêng, không cả mục bấm, không chỉ hover; chia sắp tới / đã qua | Garden timeline · SLDS activity timeline (C ×2) |
| **Avatar hình dạng theo loại** (`thanh-phan` §Avatar) | inbox, xa-hoi, crm | Tròn = người; vuông bo = tổ chức / thương hiệu / bot / hệ thống; trạng thái có nhãn chữ | Garden avatar · C |
| **Lưu tường minh + rời trang chưa lưu** (`16-mau` §2) | inbox (thuộc tính phiếu), crm, ecom admin, lms (sổ điểm) | Lưu luôn bật · loader trong nút · Huỷ không xoá trắng / không tải lại · modal "Rời không lưu / Quay lại" | Garden save · C |
| **Task list** (K10 / K6 biến thể) | lms (hồ sơ ghi danh), erp-b2b (thiết lập ban đầu), crm (onboarding tài khoản) | Thứ tự tuỳ ý; "xong" trầm, "cần làm" nổi; cả dòng là link | GOV.UK task list · C |
| **Progressive disclosure có dấu vết** (`16-mau`) | giao-do-dat-cho, ecom, crm (coaching panel) | Ẩn tuỳ chọn ít dùng nhưng luôn thấy lối mở; popover cho đếm số; thẻ mở rộng tiêu đề = thông tin chính | Orbit · C (+ NN/g B đã có) |
| **Lưới thẻ ảnh** (masonry + lưới đều) | xa-hoi, ecom | ≤ 2 nút đè ảnh; thẻ thẳng hàng; chiều cao ổn định sau vẽ đầu | eBay item tile · Gestalt masonry (C ×2) |

## Chỗ chưa chắc

1. **SLDS hiện hành**: `lightningdesignsystem.com` chuyển về v1; layout lấy từ bản **Spring '20 / v1** — có thể khác SLDS 2 (Cosmos). Trang utility bar (`ui/components/utility-bar/docs.mdx`) **404**; global actions chưa đọc. Highlights "tối đa 7 trường" chỉ từ trích Trailhead (gián tiếp) — trang page-headers nói 4 (ngang) / 7 (dọc).
2. **HubSpot Canvas không công khai**; mọi điểm HubSpot là trích KB / dev docs qua tìm kiếm (gián tiếp). Biến thể bản ghi 3 vùng cần chụp đo trước khi lên Thử.
3. **Danh sách dài trong CRM**: SLDS 2020 "tải khi cuộn, tránh phân trang tay" ↔ Polaris "phân trang khi > 50" ↔ lõi K1 phân trang. Hai nguồn C ngược nhau → giữ lõi; cần NN/g / đo.
4. **Nhãn chip lọc**: Garden "**Danh mục** giá trị" + eBay "đọc cả nhóm + giá trị" ↔ Polaris "chỉ giá trị nếu rõ". Đề xuất lõi: hiện "Nhóm: giá trị" khi giá trị không tự nói nhóm; luôn đọc nhóm cho trình đọc màn hình.
5. **Toast có hành động**: Garden cấm hành động trong thông báo tạm (khó với tới); gói ecom / lõi dùng "làm ngay + Hoàn tác" trong toast. Cần quyết định lõi: Hoàn tác trong toast **không tự ẩn khi đang focus / hover** (WCAG 2.2.1) hoặc chuyển Hoàn tác ra chỗ cố định.
6. **Cắt tiêu đề bản ghi**: SLDS cắt h1 một dòng khi đụng nút; lõi K2 cấm cắt h1. Giữ lõi; bản dọc SLDS cũng không cắt.
7. **Path ARIA**: SLDS dùng `listbox/option` cho dải bước (khi không coaching) — lạ so với APG (dải điều hướng thường là list + `aria-current`). Chép nguyên SLDS là C nhưng nên thử với trình đọc màn hình. Hỏi lý do khi chọn "Thua" / kéo thẻ sang cột Thua: không có nguồn (E).
8. **Đồng hồ đấu giá đếm giây** (eBay, < 5 phút): phải không đọc từng giây qua live region (WCAG 4.1.3 / 2.2.2) — eBay không nói cách.
9. **Orbit** site lỗi DNS khi đọc; trang guidelines Itinerary trong repo **không có chữ**; các điểm Itinerary / glossary / changelog là gián tiếp. **Backpack**: không lấy được gì. Sơ đồ ghế, hành lý, bảng giá chi tiết vé: vẫn chưa có nguồn C.
10. **Gestalt**: trang accessibility là nội bộ (Okta), mục Accessibility của Masonry để trống → luật thứ tự đọc masonry chỉ có WCAG + cách làm E.
11. **Canvas / InstUI**: không đọc InstUI, SpeedGrader, trang Instructure gốc về module; luật sổ điểm / module dựa trên hướng dẫn của các trường (thứ cấp, nhất quán ≥ 3 nguồn → D). Màu mặc định Canvas (muộn xanh dương, thiếu đỏ, nộp lại xanh lá, bị loại cam, miễn vàng) là quyết định thương hiệu, **không** đưa vào gói.
12. **DfE** gần như chỉ dẫn về GOV.UK; luật Select a school là bối cảnh Anh (URN, UKPRN) — tổng quát hoá thành "định danh phụ cho tổ chức trùng tên" là suy diễn (E cho phần tổng quát).
13. **Polaris** bản React đã lưu trữ; Polaris web components (shopify.dev) chưa đối chiếu xem luật index / details còn giữ nguyên không.
