# Gói ngành: ERP / B2B vận hành

Trạng thái: **Thử** — luật chứng từ / ghi sổ / xoá có bậc A (WCAG 3.3.4, 2.5.7) + B (NN/g data tables, complex apps); Carbon / Polaris / Atlassian, Cloudscape, PatternFly, Primer (C, đã đọc); Fiori (nháp-khoá, khoá hết hạn 15 phút, thanh chân, thông báo, value help, variant, Worklist — C, xác minh 2026-11-27 qua SAPUI5 / SAP CAP — `nghien-cuu/xac-minh-fiori-redwood.md`; ba lựa chọn rời nháp, "Lưu bị tắt với view người khác" — E; chỉ mức Chuẩn); Moodle grader (C). Nhánh **mua hàng, sản xuất: đề xuất E**. Chưa chụp đo sản phẩm ERP web thật. Chụp đo 27/11: phần lõi chưa đo được vì cần đăng nhập — giữ trạng thái (`nghien-cuu/do-san-pham-nganh-2711.md` §7). Khổ 1440.

Đọc khi: dựng trang cho người làm việc trên chứng từ có số hiệu của một tổ chức. Luật bảng / biểu đồ / KPI chung đã ở lõi: → `thanh-phan.md` §DataTable · 04 §7 · qđ 9–11.

## 1. Nhận diện + nhánh

Dấu hiệu: sidebar theo danh từ nghiệp vụ, mã chứng từ, tiền đủ số canh phải, trạng thái nhiều bậc, ngữ cảnh công ty / chi nhánh ở shell.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Chứng từ bán** (báo giá, đơn, hoá đơn) | Dòng hàng + tổng + gửi / duyệt | Form chứng từ 8/4 (K3) | Nháp → Xác nhận → Hoàn tất (khoá); nhiều người cùng chạm |
| **B. Kế toán / sổ quỹ** | Phiếu thu / chi, sổ, đối soát, kỳ | Sổ (bảng có tồn luỹ kế) | Ghi sổ không đảo; khoá kỳ; in phiếu |
| **C. Mua hàng** (đề xuất E) | Đề nghị mua → đơn mua → nhận → hoá đơn NCC | Danh sách đơn mua + chi tiết | Đối chiếu đơn ↔ phiếu nhận ↔ hoá đơn; nhận hàng → `kho-pos` |
| **D. Sản xuất** (đề xuất E) | Lệnh sản xuất, định mức (BOM), công đoạn | Lệnh → nguyên liệu → thành phẩm | Cây cha–con sâu → K21; tiêu hao ghi kho |
| **E. Duyệt** | Hộp việc "chờ tôi", nhiều cấp | Worklist / K7 | Cấp cuối sinh bút toán / chi tiền |

Không thuộc gói này — dùng gói riêng: **CRM** (khách, cơ hội, pipeline, hoạt động) → `crm` · **Kho / WMS / POS** → `kho-pos` · **Nhân sự** (hồ sơ, công, lương) → `nhan-su` · **Quản trị tổ chức** (người dùng, vai trò, gói cước) → `quan-tri-saas`.

## 2. Người dùng & việc chính

- **Người lập chứng từ** (cả ngày): tạo / sửa, tra theo mã, đổi trạng thái hàng loạt. **Kế toán**: ghi sổ, đối soát, xuất Excel, in, khoá kỳ. **Mua hàng**: lọc tập lớn theo nhà cung cấp, theo dõi giao trễ. **Quản lý**: duyệt hàng đợi nhỏ từng phiếu, xem tác động bộ lọc lên số liệu.
- Người mới · người dùng lâu dừng ở "tạm được" · người thạo (NN/g) → đường chính có nhãn **và** lối tắt (phím, hàng loạt, VariantSelect).

## 3. Điều hướng

- Sidebar trái theo miền → danh từ (Bán hàng › Đơn · Báo giá; Kế toán › Sổ quỹ · Phiếu chi) — `01-dieu-huong.md`. Mục đầu: Tổng quan hoặc Hộp việc.
- Huy hiệu **số** trên mục hàng đợi (Chờ duyệt, Quá hạn), không trên tổng bản ghi (qđ 25). ContextSwitcher công ty / chi nhánh đầu sidebar (16 §15).
- Ctrl/⌘+K và trang **K19 Nhập mã** mở thẳng chứng từ theo số; là lối phụ (qđ 18).
- Breadcrumb `Miền › Danh sách › Mã`; bộ lọc, trang, view nằm trong URL. Tạo nhiều loại → nút tách / menu loại, không nhiều nút đặc.

## 4. Trang chủ chốt

### Danh sách chứng từ · [app] → K1
- Thanh lọc một hàng: VariantSelect · tìm · chip trạng thái **có đếm** ("Chờ duyệt 3") · kỳ · Bảng / Kanban → chip đã áp → bảng: mã (link) · đối tác · ngày · trạng thái · tiền → phân trang.
- Cột "Đang sửa bởi" / lọc trạng thái sửa khi bật nháp-khoá (§5). Mở bản ghi → panel nonmodal giữ lọc + cuộn; sửa sâu → trang.

### Hộp việc duyệt · [app] → K1 (biến thể Worklist) / K7
- Hàng đợi nhỏ xử lý lần lượt: tab trạng thái có đếm ("Chờ tôi n · Đã duyệt · Tất cả") + hành động trên hàng; không dựng thanh lọc nặng (Fiori Worklist · C; tab đếm · E). Phiếu cần đọc kỹ → K7: trái danh sách, phải DocHeader → ý kiến cấp trước → dòng hàng → **ApprovalBar** chân dính. Duyệt xong → tự mở phiếu kế; hết → "Đã xử lý hết".

### Chi tiết chứng từ · [app] → K2 (xem) / K3 (sửa)
- **Xem**: DocHeader (RecordHeader) mang việc kế + Sửa + "⋯" (Nhân bản · In / PDF · Huỷ chứng từ cuối) → tab Chi tiết · Dòng hàng · Hoạt động · Lịch sử → cột phải: tổng + đối tác + chứng từ liên quan (đơn → phiếu xuất → hoá đơn).
- **Sửa** (qđ 22a): lưới 8/4 — đối tác (combobox / ValueHelpDialog) → thông tin chứng từ → **LineItemGrid**; phải **DocTotalsAside** dính; **chân dính căn phải**: MessageButton · Huỷ · Lưu nháp · nút chốt (Xác nhận / Gửi duyệt / Ghi sổ). Ghi sổ / chi tiền → Xem lại. 768: tổng thành khối cuối + thanh tổng dính đáy.
- Đã ghi sổ → khoá: "Đã ghi sổ, không sửa được · Lập phiếu điều chỉnh".

### Sổ quỹ / sổ kế toán · [app] → K1
- Ngày · số phiếu · diễn giải · đối tượng · Thu · Chi · Tồn luỹ kế; đầu nhóm ngày + tổng; tồn đầu / cuối kỳ dòng đậm. Cách ghi tiền theo `fintech.md`; chứng từ + duyệt theo gói này.

### Báo cáo công nợ / mua theo NCC · [app] → K20
- Biểu đồ tuổi nợ (0–30 · 31–60 · 61–90 · > 90 ngày) → bấm cột = chip lọc → bảng đối tác + tổng. Dữ liệu lớn → lọc thủ công "Áp dụng".

### Đơn mua · nhận · hoá đơn NCC · [app] → K1 + K2 (đề xuất E)
- Chi tiết đơn mua có khối **Đối chiếu**: dòng hàng × (Đặt · Đã nhận · Đã lập hoá đơn) + chênh lệch có dấu và chữ ("Thiếu 10 cái"); chênh vượt ngưỡng → thang mức nghiêm trọng, chặn ghi sổ hoá đơn kèm lý do.

### Lệnh sản xuất · [app] → K21 (đề xuất E)
- Cột 1 lệnh (mã · sản phẩm · SL · hạn · trạng thái) | cột 2 lệnh: định mức nguyên liệu (cần · đã cấp · thiếu) + công đoạn (ApprovalSteps-like) | cột 3 lô / công đoạn. Thiếu nguyên liệu = mức nghiêm trọng + link tạo đề nghị mua.

### Lưới nhập hàng loạt (ngân sách, bảng giá, phân bổ) · [app] → K22

## 5. Luật kiểm được

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chứng từ đã ghi sổ / kỳ đã khoá không sửa, không xoá; đảo bằng phiếu điều chỉnh có lý do, liên kết hai chiều | — | [app] | Sàn | an toàn số liệu · qđ 21 |
| Duyệt cấp cuối / sinh bút toán / chi tiền: không toast Hoàn tác; đảo bằng "Huỷ duyệt" có lý do. Cấp trung gian: làm ngay + Hoàn tác | — | [app] | Sàn | an toàn số liệu · qđ 21 |
| Hai người lưu cùng chứng từ: không ghi đè im lặng (nháp-khoá hoặc phát hiện xung đột → 16 §13) | 0 ghi đè ngầm | [app] | Sàn | sai dữ liệu · 16 §13 |
| **Nháp-khoá**: chứng từ nhiều người sửa → nháp gắn người; đầu bản ghi + dòng danh sách hiện "Đang sửa bởi <tên> · từ 09:42"; người khác chỉ xem; danh sách lọc được theo trạng thái sửa (Hoàn thiện, E) | — | [app] | Chuẩn | Fiori draft · C (nhãn "Đang sửa bởi" · E) |
| Khoá nháp hết hạn sau thời gian không hoạt động (cấu hình được) → "Có thay đổi chưa lưu của <tên>", người khác tiếp quản sau khi xác nhận | gợi ý **15 phút** (mặc định SAP CAP; trước ghi 30) | [app] | Chuẩn | SAP CAP draft_lock_timeout · C; nhãn trạng thái · E |
| Rời chứng từ đang nháp: **Lưu · Giữ nháp · Bỏ nháp** (+ Tiếp tục sửa mặc định); Bỏ nháp có xác nhận | 3 lựa chọn | [app] | Chuẩn | Fiori (chỉ đoạn trích) · E; 16 §2 |
| Hành động chốt ở **một** thanh chân dính căn phải (chế độ sửa); hành động toàn đối tượng ở DocHeader (chế độ xem) | 1 thanh | [app] | Chuẩn | qđ 22a; Fiori SemanticPage (tiêu đề / chân) · C |
| Kiểm nghiệp vụ trả nhiều lỗi → MessageButton ở thanh chân, mỗi dòng nhảy tới ô / dòng hàng; lỗi vẫn hiện tại ô | 1 nút / trang | [app] | Chuẩn | Fiori elements messages + MessagePopover · C |
| Một VariantSelect mỗi trang; view có sẵn / dùng chung không ghi đè được, chỉ "Lưu thành…"; đã đổi → "[chưa lưu]" | 1 / trang | [app] | Chuẩn | Cloudscape · C |
| Chọn đối tác / mặt hàng / tài khoản từ tập lớn: gõ mã trực tiếp **và** ValueHelpDialog nhiều cột | — | [app] | Chuẩn | Fiori elements value help dialog · C |
| Trạng thái chứng từ dùng thang *trạng thái*; rủi ro / ngoại lệ (vượt hạn mức, lệch đối soát) dùng thang *mức nghiêm trọng*; không lẫn icon | — | [app] | Chuẩn | PatternFly status & severity · C |
| Đổi công ty / chi nhánh: tên ngữ cảnh luôn hiện; sau khi đổi không còn mở bản ghi / form của công ty cũ | — | [app] | Sàn | an toàn dữ liệu · 16 §15 |
| Từ chối / Yêu cầu sửa bắt buộc lý do; lý do hiện cho người đề nghị | — | [app] | Chuẩn | gói mobile · E |
| Mỗi bản ghi có Lịch sử: ai · lúc nào · trường · cũ → mới | — | [app] | Chuẩn | Carbon + NN/g · C/E |
| Danh sách / báo cáo xuất CSV / Excel đúng bộ lọc đang áp; bản ghi có link sâu chép được | — | [app] | Chuẩn | NN/g complex apps · B |
| Số lượng luôn kèm đơn vị; nhận một phần ghi "Đã nhận 40/50 cái" | — | [app] | Chuẩn | gói mobile · E |
| Đơn B2B: ô địa chỉ hoá đơn riêng (không ẩn như checkout khách lẻ) | — | [app] | Chuẩn | Baymard checkout · B |
| In chứng từ (`@media print`): ẩn shell; pháp nhân (tên, MST, địa chỉ) + tên chứng từ + số + ngày; tổng + **số tiền bằng chữ**; ô ký | 3–4 ô ký | [app] | Chuẩn | tập quán chứng từ VN · E |
| **Danh mục tùy biến động (Dynamic Picklists)**: mọi dropdown/bộ lọc trạng thái, phân loại, hạng đối tác, mức ưu tiên phải đọc từ `Cài đặt → Danh mục tùy biến` (`Hệ thống` không xoá được / `Tenant` có CRUD + bật/tắt `Hiển thị`/`Ẩn`), **cấm fix cứng mảng chọn trong code màn hình**. *(Sai: mảng `<option>` cứng trong component; Đúng: đọc từ store danh mục và cập nhật tức thì khi thêm/ẩn)* | 0 mảng cứng | [app] | Chuẩn | góp ý người dùng 18/12/2026 · E |
| **Phiếu phê duyệt dạng báo cáo chuẩn mực**: danh sách chờ duyệt giữ dạng bảng phẳng gọn không cuộn ngang; bấm dòng mở SidePanel trình bày dạng **Phiếu đề nghị phê duyệt** (tiêu đề phiếu + bảng tóm tắt 2 cột có kẻ khung + bảng dòng hàng vừa khít kèm dòng `Tổng cộng` + 2 ô chữ ký Cấp 1 / Cấp 2 song song + thanh chân dính chỉ có 1 nút xanh `Duyệt`). *(Sai: chia khung lồng bảng cuộn ngang; Đúng: bảng danh sách + SidePanel phiếu báo cáo)* | 0 cuộn ngang | [app] | Chuẩn | góp ý người dùng 18/12/2026 · E |
| **Danh sách chứng từ: mỗi thứ một chỗ**: hành động của trang (Xuất, Tạo) ở đầu trang; lọc ở thanh lọc; số tổng (nếu có) không lặp lại thành tab; bảng chỉ chứa dữ liệu. Dùng tầng nào tuỳ việc của màn (dàn K1), không cần đủ mọi tầng. *(Sai: nhét Xuất Excel / Duyệt / Khoá vào thanh lọc; KPI lặp thành tab)* | ≤ 1 nút chính | [app] | Chuẩn | 02 K1 · E |

Đã ở lõi, không chép: xoá có khôi phục hoặc hộp xác nhận nêu đối tượng + số lượng / số tiền (→ 16 §1) · Xem lại trước khi ghi sổ / chi tiền / nộp chứng từ pháp lý (→ 16 §1, 3.3.4) · kéo thả có lối thay (→ §DragHandle + DropIndicator) · hết phiên (→ 16 §12) · chọn nhiều qua trang (→ 16 §6, qđ 9a) · lưới sửa (→ K22) · mật độ theo thiết bị nhập (→ 03, qđ 8b).

## 6. Thành phần riêng

Lõi dùng ở đây: DataTable · VariantSelect · ValueHelpDialog · MessageButton · StickyActionBar · BulkActionBar · SidePanel · Timeline · StatusBadge · TypeToConfirmDialog (huỷ kỳ đã khoá — nếu cho phép).

**DocHeader** — RecordHeader của chứng từ: StatusBadge → "Hoá đơn HĐ-0012 · Công ty An Phát" → mốc ngày (quá hạn `danger-ink` + chữ "Quá hạn") → tổng tabular → một nút việc kế → dòng chặn nếu thiếu ("Thêm ít nhất một dòng hàng để gửi"); nhiều cấp: "Chờ cấp 2/3"; đang khoá: "Đang sửa bởi Lan · từ 09:42".

**LineItemGrid** — dòng hàng sửa được: mặt hàng (combobox / tra cứu) · mô tả · SL + đơn vị · đơn giá · chiết khấu · thuế · thành tiền (chỉ đọc). Tab đi ô theo hàng; Enter ở ô cuối thêm dòng; xoá = icon có tên "Xoá dòng 3"; thiếu giá → lỗi tại ô + dòng trong MessageButton.

**DocTotalsAside** — cột phải dính: Tạm tính · Chiết khấu · Thuế · Phí khác · **Tổng** đậm · Đã thu · Còn phải thu; canh phải tabular, giảm trừ có "−"; đổi số cập nhật ngay, không đếm chạy.

**ApprovalBar** — chân dính căn phải: "⋯" (Chuyển người duyệt · Yêu cầu sửa) · Từ chối · **Duyệt**; dòng hệ quả "Chi `12.500.000 ₫` từ Quỹ tiền mặt"; cấp cuối ghi "Cấp cuối · sẽ chi tiền". Không quyền → ẩn. **ApprovalSteps** — dải bước dọc: avatar + vai trò + trạng thái + giờ + ý kiến.

**MatchingPanel** (mua hàng, đề xuất E) — bảng đối chiếu đơn ↔ nhận ↔ hoá đơn theo dòng, chênh lệch có dấu + chữ, mức nghiêm trọng khi vượt ngưỡng.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): chứng từ `file-text` · nháp `file-pen-line` · hoá đơn `receipt` · sổ `book-open` · quỹ `wallet` · ngân hàng `landmark` · đối chiếu `scale` · mua hàng `shopping-bag` · sản xuất `factory` · duyệt `clipboard-check` · khoá kỳ / đang khoá `lock`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| ≤ 5 trường → modal (qđ 20) | Ghi chú / hoạt động inline trên trang, không modal | Thao tác lặp nhiều lần / ngày trên chứng từ | Carbon modal · C |
| Form ≤ 5 trường được khoá nút (qđ 4) | "Lưu nháp" luôn bật; chỉ chặn ở Gửi / Ghi sổ kèm lý do | Chứng từ có trạng thái Nháp | gói mobile · qđ 4 |
| Đổi tổ chức / rời trang chỉ hỏi "Bỏ thay đổi?" (16 §2) | Ba lựa chọn Lưu · Giữ nháp · Bỏ nháp | Bật nháp-khoá cấp đối tượng | Fiori draft (khoá) · C; ba lựa chọn · E |

## 8. Lỗi hay gặp

- Chứng từ đã ghi sổ vẫn có Sửa / Xoá; huỷ duyệt cấp cuối bằng toast Hoàn tác.
- Hai người cùng sửa, người lưu sau ghi đè im lặng; nháp mồ côi khoá chứng từ vô hạn.
- Lỗi ghi sổ hiện bằng toast tự tắt "Có 12 lỗi", không chỉ dòng nào.
- Thanh nút chốt ở đầu trang chứng từ dài; Lưu / Huỷ vẫn hiện khi đang xem.
- View chung bị một người sửa làm mất cho cả phòng.
- Mở bản ghi mất lọc + vị trí cuộn; đang lọc mà không có chip.
- Dải KPI giống hệt có icon trong vòng tròn màu (qđ 27); số lượng không đơn vị.
- Đổi công ty ở tab này, tab khác vẫn ghi vào công ty cũ.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Luật Fiori đã xác minh lại qua SAPUI5 / CAP (2026-11-27); còn E: ba lựa chọn rời nháp, popover xác nhận bỏ nháp, "Lưu bị tắt với view người khác", làm xám kết quả | Phần C có thể nâng; phần E giữ Chuẩn, mở lại guideline bằng trình duyệt thật nếu cần |
| Số đo trang ERP web thật (đầu chứng từ, cột tóm tắt) | Lưới 8/4; chụp đo ≥ 3 sản phẩm trước khi lên Ổn định |
| Mua hàng, sản xuất: không có hướng dẫn chính thức đọc được | Khuôn ở §4 là E; đối chiếu 3 chiều + K21 cho lệnh sản xuất |
| Duyệt hàng loạt | BulkActionBar "Duyệt n · tổng tiền"; một hộp thoại nêu số phiếu + tổng; chỉ cấp trung gian |
| Ngân sách / hạn mức khi duyệt | Dòng trên ApprovalBar "Còn `12.500.000 ₫` / `50.000.000 ₫`"; vượt → `danger-ink` + hỏi lại |
| Mật độ | Theo thiết bị nhập (qđ 8b): kế toán / mua hàng dùng chuột + phím → được Dày 32; máy tính bảng → 44; gói thương hiệu chọn mặc định |
| Đa tiền tệ | Số gốc + "Quy đổi `40.120.000 ₫` · tỉ giá ngày …" |

## 10. Tham chiếu

- Tài liệu: Carbon · Polaris · Atlassian · Cloudscape · PatternFly · Primer · SAP Fiori (SAPUI5 / CAP [đọc] 2026-11-27: draft, action placement, messaging, value help, variant, Worklist, ALP, FCL) · NN/g (data tables, complex applications) · WCAG 2.2 · Moodle Grader · Baymard B2B. URL: `nghien-cuu/tl-ds-doanh-nghiep.md`, `tl-design-system-enterprise.md`, `tl-goi-nganh.md`.
- Sản phẩm để xem mẫu (chưa chụp đo): SAP S/4HANA, Odoo, Xero, QuickBooks Online, MISA AMIS, NetSuite.
