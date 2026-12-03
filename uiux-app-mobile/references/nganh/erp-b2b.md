# Gói ngành: ERP / B2B vận hành

Trạng thái: **Thử** (Appllama 2026-11, ~206 màn / 22 app doanh nghiệp nhỏ, không có ERP lớn; + Carbon, NN/g, tài liệu duyệt trên mobile). Khung 390. Lõi mở rộng chỉ trỏ tên.

## 1. Nhận diện + nhánh

Dùng khi người dùng **làm việc cho một tổ chức** trên đối tượng có số hiệu. Dấu hiệu: tab theo danh từ nghiệp vụ, tiền đủ số canh phải, trạng thái nhiều bậc, ngữ cảnh công ty ở đầu trang.

| Nhánh | Dấu hiệu | Màn trung tâm |
|---|---|---|
| **A. Chứng từ** (hoá đơn, báo giá, đơn, đề nghị chi) | Dòng hàng + tổng + gửi / duyệt | Form chứng từ |
| **B. Kho / tài sản** | Mặt hàng, thư mục, SL, mã vạch | Danh sách kho + quét |
| **C. Chi phí** | Camera là việc chính, máy tự đọc trường | Quét → xác nhận |
| **D. Ca / chấm công** | Đồng hồ chạy, lịch ca, kỳ lương | Chấm công, lịch ca |

## 2. Điều hướng

- 4–5 tab, đặt theo **danh từ** 9/11 (Đơn · Khách · Hàng · Chi phí). Tab cuối = **Thêm / Menu** 10/11. Tab đầu Tổng quan 4/11, còn lại mở thẳng danh sách chính.
- Nhiều đối tượng con: ScrollTabs đầu danh sách (Hoá đơn · Báo giá · Ghi có · Phiếu giao · Đơn mua).
- Tạo: Fab phải dưới 7/11 → **sheet chọn loại** trước (6/7), dòng cuối "giống lần trước". Không đặt nút chụp giữa thanh tab (qđ 15).
- Ô tìm dưới tiêu đề lớn 7/11; icon quét cạnh ô tìm ở app kho.
- ContextSwitcher ở đầu trang 3/5. Số "chờ xử lý" trong chip / phân đoạn của màn (3/3), không trên tab.

## 3. Màn chủ chốt

### Tổng quan → khuôn 7 lai khuôn 1
- ContextSwitcher (hoặc lời chào 24) → (SetupChecklist: thuế, thanh toán, thông tin công ty) → (2 ô hành động nhanh ~78) → thẻ chỉ số **xếp chồng 1 cột** ~78: nhãn 12 `muted` chữ thường + ô đếm "[1]" → số 24 đậm; thứ tự theo độ gấp: Quá hạn (`danger-ink`) → Chưa thu → Chưa gửi → Đã thu → "Báo cáo ›" → ChartCard 12 tháng → 10 chứng từ gần nhất.
- Số 0 vẫn hiện `0đ`; thiếu dữ liệu giữ khung biểu đồ + "Chưa đủ dữ liệu".

### Danh sách chứng từ → khuôn 2
- SegmentedControl **có đếm** cao 36 ("Chưa thu 3 · Nháp 1 · Tất cả") → "Lọc | Sắp xếp" 40.
- Dòng **3 tầng 92–96**: số hiệu 12 `muted` → đối tác 15 đậm → ngày 13; phải: tiền `row-money` + StatusLabel cao 20 dưới số. **Một** số tiền mỗi dòng. Lỗi dữ liệu dưới dòng ("● Thiếu danh mục" `danger-ink`).
- Trống theo phân đoạn: 1 câu + nút dẫn sang phân đoạn có dữ liệu + nút viền tạo.

### Danh sách kho → khuôn 2
- Tiêu đề `screen-title`; phải: tìm · quét · "…". **Hàng tổng 4 cột**: Thư mục · Mặt hàng · Tổng SL · Tổng giá trị (nhãn 13, số 18 đậm), lặp ở thư mục con.
- Dòng ~100: ảnh 72 → SKU 11 `muted` → tên 16 → "1 cái | `58.000đ`" → "…" (ActionMenu). Thư mục cùng kiểu dòng.
- Fab → sheet: Thêm hàng · Thêm bằng quét · Thêm thư mục. Trống có ví dụ ngành.

### Chi tiết chứng từ → khuôn 3
- DocHeader (hoặc QuickActions Gửi · In · Chuyển hoá đơn · Thêm) → SegmentedControl **Hoạt động · Chi tiết** (Timeline + nút việc kế | LineItemRow + DocTotals) → (luồng ChatBubble + ô soạn ở cuối khi chứng từ là hội thoại).
- "…": Sửa · Xem trước · Gửi (email, liên kết, PDF; Đánh dấu đã gửi) · Nhân bản · Xoá (`danger-ink`, cuối).
- Hoàn tất → khoá sửa, ghi rõ "Đã hoàn tất, không sửa được".

### Chi tiết mặt hàng → khuôn 3
- MediaGallery (+ thêm ảnh, mã vạch) → thư mục → tên 22–24 ≤ 3 dòng (không có số chính, 02 §3) → QuickActions Chuyển · Lịch sử · Xuất → lưới 2 cột ô số: **Số lượng** (± → sheet cập nhật) | **Mức tối thiểu** (chuông); Giá | Tổng giá trị (tự tính, `muted`) → Thẻ · Ghi chú · Mã ("Tạo nhãn", "Gắn mã") · + Thêm trường.

### Form chứng từ nhiều dòng → khuôn 4, modal toàn màn
- ✕ · "Hoá đơn"; thanh trên chỉ có ✕. Form dài → nút Lưu dính đáy, đi theo bàn phím (`16-mau.md` §5). Form ngắn trong sheet → "Xong" phải thanh.
- Thẻ đầu 2 cột "Số HĐ-0012 | Hạn 27/10" → sheet chi tiết (ngày lập, hạn theo số ngày ↔ ngày hạn liên động, số PO).
- Khách: thẻ avatar + tên + "Đổi" / dòng "Chọn khách" nền `fill` → LineItemRow × n → chip cuộn ngang "+ Thêm dòng · Thêm thuế · Thêm chiết khấu" (đã thêm → viền `accent` + ✓; không hiện sẵn ô thuế, 4/4) → DocTotals → nhóm Khác (công tắc) → SummaryDock (nhãn theo loại chứng từ, §5) + nút Lưu.
- Lưu luôn bật; thiếu khách / dòng → chặn ở Gửi kèm chú thích. Chứng từ thành Nháp ngay → đóng không hỏi (qđ 6).

### Bộ chọn khách / mặt hàng → khuôn 6 trong Sheet
- Sheet 55–90%: tiêu đề + ⊕ tạo tại chỗ + tìm → "Gần đây" → "Tất cả". Đã chọn = nền `accent-tint` + Stepper (SL nhỏ) khi dùng ở văn phòng; màn kho (đang di chuyển) dùng ô gõ số ≥ 56 thay Stepper. Nút đáy "Thêm 3 mặt hàng". Chọn một: radio phải.

### Quét + xác nhận → **KHUÔN MỚI: Quét** (ScanView) → khuôn 4 rút gọn
- Modal; phân đoạn chế độ (Mã · Chứng từ · Danh thiếp). Một lần: trúng → chi tiết / form có sẵn mã. Liên tục: ô đếm khay quét tăng, ở lại camera. "Nhập mã" → hộp thoại ô + Huỷ | Xong.
- Sau chụp chứng từ (**đẩy**): "Nộp cho: <người duyệt>" → ảnh bo 12 ~45% cao (DocViewer) → 2–5 trường, trường máy đọc ghi "✦ Tự động" (3/3) → "Tạo chi phí". Thiếu danh mục vẫn lưu, báo trên dòng danh sách.

### Chấm công → khuôn 3 biến thể
- Tên ca 22 → bảng chấm công: chưa vào ca "Vào ca ngay" (đặc) + "Vào lúc…" (viền); trong ca "Ra ca ngay" + "Ra lúc…", hàng phụ "Nghỉ ngay · Nghỉ lúc…"; nút ≥ 56 (qđ 11). "…lúc" → sheet DateTimePicker bánh xe, nút đổi chữ "Vào ca lúc 21:09".
- Đồng hồ chạy "8 giờ hôm nay từ 05:09" + "Chỉnh giờ vào ›" → TỔNG → dòng phiên "T2 07/09 · 21:09–21:09 · 0 giờ ›". Sai → "…" → "Hoàn tác vào ca".

### Lịch ca → khuôn 10
- Lưới tháng 7 cột; ca = nhãn nhỏ trong ô (viết tắt có chủ đích hoặc chấm). Chạm ngày → thẻ nổi "Ca ngày 09:00–13:00 · 4 giờ" + "+ Ca | + Sự kiện".
- Gán hàng loạt: Fab bút → khay mẫu ca + ✕, chạm nhiều ngày. Tạo ca (sheet): tên + chip (Ngày · Đêm · Nghỉ · Phép), giờ, + nghỉ giữa ca.
- Kỳ tuần "‹ CN 19/7 – T7 25/7 ›": Lương (giờ × đơn giá) · giờ · số ca.

### Báo cáo → khuôn 7
- ScrollTabs theo đối tượng → chip kỳ "Năm nay ▾" (không cắt chữ) → thẻ số (nhãn 12 `muted` → số `money-hero` → chú giải + donut) → Tháng | Quý → cột 12 tháng → **bảng số nhỏ** 3–4 cột (đầu cột HOA 12 `muted`, số tabular canh phải, dòng 48–52 + ›, dòng tổng đậm; > 4 cột → web hoặc xoay ngang).

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A. Chứng từ → gửi** (5–6 tới lưu, +1 gửi) | + → **sheet** loại → **modal** form → khách **sheet** → dòng **sheet** ("Thêm n") hoặc **đẩy** màn dòng → thuế / chiết khấu **sheet** (% \| tiền, tính ngay) → Lưu → modal kết quả (Xem trước · Gửi · Đánh dấu đã gửi) hoặc chi tiết có nút Gửi | Hoàn tất / ghi sổ → **màn Xem lại** (`16-mau.md` §1); thuế đã lưu, tiền tệ công ty — ghi chú tại trường |
| **B. Chụp chi phí** (3) | Fab máy ảnh → **modal** camera → **đẩy** xác nhận → danh sách (Nháp) → "Hoàn tất" gửi duyệt | Nộp duyệt |
| **C. Quét** (2) | Icon quét → **modal** → chi tiết / form, hoặc đếm liên tục | Không |
| **D. Chấm công** (1–2 chạm) | "Vào ca ngay" hoặc "Vào lúc…" (**sheet**) → "Ra ca ngay" | Không — hoàn tác |
| **E. Việc dự án** | Form ngắn (Tiếp khoá đến khi đủ) → "Chưa bắt đầu" + khay "Lấy vật tư \| Bắt đầu" → "Đang làm" → **modal** "Hoàn tất việc" + "Trả vật tư thừa trước khi hoàn tất" | Hoàn tất việc |

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **ScanView · ContextSwitcher · QuickActions · BulkActionBar · StepTracker · DocViewer · DateTimePicker · AmountEntry · MediaGallery · SummaryDock · ScrollTabs · SetupChecklist · ReasonSheet · LimitBar**.

**DocHeader** — dải nền `fill` đệm 16: StatusLabel → "Báo giá BG-001 gửi Anh Minh" 15 → mốc ngày 13 đậm ("Hạn 23/10/2026") → số `money-hero` → 1 nút viền toàn ngang 40 cho việc kế → chú thích chặn 12 ("Thêm ít nhất một dòng hàng để gửi"). Biến thể: dải trạng thái cao 30 — StatusLabel chữ thường "Chờ duyệt ▾" — chạm để đổi (chỉ người có quyền). Không dùng cho hồ sơ người.

**LineItemRow** — (ảnh 48) · tên 15 + mô tả 13 · "SL × đơn giá" 13 `muted` · thành tiền 15 phải · ›. Chỉ "›": chạm cả dòng mở màn dòng (3/4); không Stepper trong dòng hàng chứng từ — SL sửa ở màn dòng bằng ô gõ + đơn vị (qđ 18). Xoá dòng: vuốt (SwipeRow) hoặc trong màn dòng. Trạng thái: chọn (`accent-tint`) · thiếu giá (`danger-ink`).

**DocTotals** — dòng nhãn trái – số phải: Tạm tính · Chiết khấu › · Thuế · Đặt cọc "Thêm" · **Tổng** 20 đậm. Dòng điều chỉnh có › hoặc "Thêm" `accent`; giảm trừ có `−`.

Khay form chứng từ = **SummaryDock** (lõi mở rộng, thay AmountDueBar). Riêng ngành: nhãn theo loại chứng từ — "Phải thu" hoá đơn bán · "Phải trả" hoá đơn mua / phiếu chi · "Tổng tiền hàng" phiếu kho; ⌃ mở DocTotals.

**ApprovalBar** — *Nháp, chưa kiểm bằng ảnh app* (bộ hành động duyệt chuẩn trên mobile + qđ 2, 4, 17). Khay đáy: **Duyệt** (đặc, phải) · **Từ chối** (viền, trái) · "…" (Yêu cầu sửa · Chuyển người duyệt). Từ chối và Yêu cầu sửa mở ReasonSheet bắt buộc. Khay tối đa 2 tầng: **một** dòng hệ quả trên nút ("Chi `12.500.000đ` từ Quỹ tiền mặt"; cấp cuối gộp vào cùng dòng: "Cấp cuối · chi `12.500.000đ` từ Quỹ tiền mặt") + hàng nút. LimitBar dạng khối nằm trong thân màn, không trên khay. Mức xác nhận: §9. Có khay → ẩn thanh tab (chương 01). Không quyền → ẩn khay. Chọn nhiều → BulkActionBar thay chỗ.

## 6. Dữ liệu & nội dung

- **Tiền:** `12.500.000đ` đủ số, canh phải, tabular; ngoại tệ thêm dòng "Quy đổi `40.120.000đ`".
- **Số lượng:** "1 cái | `58.000đ`", "4 × `200.000đ`", "2 mục · `1.003.000đ`" (đầu chế độ chọn). Đơn vị luôn đi cùng số.
- **Ngày:** chi tiết "Hạn 23/9/2026"; dòng "22/9", "T5 22/10"; kỳ "31/10/2025 – 30/10/2026".
- **Nhãn:** Nháp (xám) · Chưa gửi · Đã gửi · Chờ duyệt · Đã duyệt · Chưa thu · Quá hạn (`danger-ink`) · Đã thu · Hoàn tất (khoá). Việc: Chưa bắt đầu · Đang làm · Hoàn tất. ≤ 5–6 trạng thái một màn; trạng thái không cần hành động → chữ trơn `muted`, không nền. Mọi nhãn trạng thái là StatusLabel chữ thường (HOA chỉ cho đầu nhóm, chương 05); không chữ dưới 11 (SKU 11).
- **Chữ nút:** Lưu · Gửi · Gửi báo giá · Đánh dấu đã gửi · Hoàn tất · Thêm dòng · Thêm thuế · Đổi · Chụp lại · Nhập mã · Vào ca ngay · Vào lúc… · Hoàn tác vào ca · Lấy vật tư · Hoàn tất việc · Chuyển · Lịch sử · Xuất.
- **Trống:** chủ ngữ + việc kế + ví dụ ngành ("Chưa có chứng từ · Thêm chi phí để xử lý").

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Dòng 2 dòng 60–72 (khuôn 2) | Dòng 3 tầng 92–100 | Đối tượng có số hiệu + đối tác + ngày + tiền + trạng thái | 5/5 app chứng từ |
| Khối tổng 1 số chính + 1–2 phụ (khuôn 2) | Hàng tổng 4 số ngang hàng | Danh sách kho theo thư mục | 2/2 app kho |
| Lưu khoá khi thiếu trường bắt buộc (khuôn 4) | Lưu luôn bật, chặn ở Gửi | Chứng từ có trạng thái Nháp | 2 app; qđ 17 |
| Không nút hành động trong dòng (khuôn 2) | Một nút "Hoàn tất" / "Duyệt" trên dòng | Màn Hộp việc; việc một chạm không cần giá trị riêng; tắt khi chọn nhiều | 1/11 app + luật thao tác hàng loạt (NN/g) — **lựa chọn** |
| Huy hiệu tab = chấm (qđ 3) | Số "1" trên tab | Đồng hồ chấm công đang chạy | qđ 3; 1 app |
| Ô đầu dòng 36 (chương 15) | Ảnh 48–72 | Dòng hàng nhận diện bằng hình (kho, catalog); còn lại ô 36 | kho / catalog |

## 8. Mẫu xấu

- Fab + đè nút rộng cùng việc ở trạng thái trống.
- Băng khuyến mãi / thẻ nâng cấp chen giữa tiêu đề và dữ liệu; nhãn trả phí rải từng dòng form.
- Nhãn ca / chip kỳ cắt chữ.
- Menu mỗi mục một màu đặc → màu mất nghĩa.
- Tính năng chính chỉ là màn giới thiệu + "Mở bản web".
- Thẻ "Bắt đầu" không tự ẩn khi đã có dữ liệu.
- Toast "Hoàn tác" cho duyệt cấp cuối / việc đã sinh bút toán, đã chi tiền / đã gửi người khác (duyệt cấp trung gian thì được, §9).

## 9. Chưa kiểm

Mọi dòng là **đề xuất** (qđ 4, 6, 17, 18 + `nghien-cuu/hoc-nganh.md`), chưa có ảnh app.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| **Màn duyệt phía quản lý** | Danh sách "Chờ tôi 4 · Đã duyệt · Tất cả", dòng 3 tầng. Chi tiết: DocHeader → **ý kiến người duyệt trước + ghi chú + đính kèm của người đề nghị** (trên nút) → LineItemRow (duyệt / từ chối cấp dòng qua "…") → ApprovalBar. Từ chối / Yêu cầu sửa → ReasonSheet bắt buộc. Duyệt xong → mở phiếu kế. |
| **Mức xác nhận khi duyệt** | Theo `16-mau.md` §1: Duyệt cấp trung gian (chưa sinh bút toán, chưa chi tiền) → làm ngay + toast "Đã duyệt · Hoàn tác" (ở lại tới khi rời màn). Duyệt cấp cuối / sinh bút toán / chi tiền → Xem lại, nút "Chi · `12.500.000đ`" (+ xác thực khi tiền lớn), không hoàn tác; đảo bằng "Huỷ duyệt" có lý do. Cấp cuối do luồng duyệt khai báo; dòng hệ quả trên khay ghi rõ "Cấp cuối · chi `12.500.000đ` từ Quỹ tiền mặt" (khay tối đa 2 tầng, §5). Vượt mức bất thường → xem dòng Ngân sách. |
| **Duyệt hàng loạt** | "Chọn" → BulkActionBar "Duyệt 5 · `48.000.000đ`"; chỉ phiếu không cần giá trị riêng. Hộp thoại một lần nêu số phiếu + tổng tiền; cấp trung gian có thêm toast Hoàn tác sau đó, ở lại đến khi rời màn (qđ 5); bật / tắt theo cấu hình. |
| **Duyệt nhiều cấp** | StepTracker dọc (luôn dọc — mốc có người / giờ / ý kiến): mỗi cấp avatar + vai trò + trạng thái (Đã duyệt / Đang chờ / Chưa tới) + giờ + ý kiến; DocHeader ghi "Chờ cấp 2/3". |
| **Ngân sách / hạn mức** | LimitBar dạng khối trong thân màn, dưới DocHeader ("Còn `12.500.000đ` / `50.000.000đ`") — không trên khay (khay tối đa 2 tầng: dòng hệ quả + ApprovalBar); vượt → lúc này mới hỏi lại (nghiêm trọng × tần suất). |
| **Lô / HSD / serial** | LineItemRow thêm "Lô L2311 · HSD 12/2027"; chọn lô = sheet (mã · tồn · HSD, HSD gần nhất lên đầu). Serial = ScanView liên tục "12/50 serial"; mã trùng / lạ báo ngay trên khay quét. |
| **Nhận một phần** | Dòng "Đã nhận 40/50 cái" + thanh mảnh; ô "Nhận lần này" + đơn vị (qđ 18); phiếu nhãn "Nhận một phần", phần còn lại giữ phiếu mở. |
| **Ngoại tuyến** | Thanh trạng thái **xám trung tính**: Ngoại tuyến · Đang đồng bộ (%) · Đã đồng bộ ✓ · Lỗi đồng bộ (`warning-ink`); "Vẫn làm tiếp được, sẽ gửi khi có mạng". Ghi tại máy, dòng "Chưa đồng bộ"; chỉ khoá phần cần mạng; **giờ chứng từ = giờ tạo**; trang đồng bộ có "Đồng bộ ngay". |
| Đóng form có thay đổi | Qđ 6: tự thành Nháp, đóng không hỏi, hiện "Đã lưu nháp"; vẫn giữ nút Gửi. |
| Quét trúng / trùng / lạ; Kanban; phân quyền | Thẻ kết quả nổi trên khay quét (tên + SL + Hoàn tác); khuôn 10 + "Chuyển sang…"; thiếu quyền → ẩn nút (qđ 17). |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Tổng quan:** `881629660/oth_71bfk` Wave · Home Dashboard · `527885754/oth_lar0k` Billdu · Home
- **Danh sách chứng từ:** `881629660/oth_oa701` Wave · Estimates List · `471713959/oth_znhb5` Expensify · Expenses List
- **Danh sách kho:** `529353551/oth_z1659` Sortly · Items With Folder · `1524335878/oth_094qg` Under My Roof · All Items
- **Chi tiết chứng từ:** `881629660/oth_bsg90` Wave · Estimate Activity · `592163563/oth_m7rhs` Joist · Estimate Preview · `471713959/oth_tc3du` Expensify · Expense Detail Chat
- **Chi tiết mặt hàng:** `529353551/oth_fb0ir` Sortly · Item Details · `1524335878/oth_0hu8a` Under My Roof · Item Details
- **Form chứng từ:** `1419627421/oth_3wg2f` Bookipi · Invoice Editor · `881629660/oth_52zc4` Wave · New Estimate · `592163563/oth_97fjp` Joist · New Estimate Items
- **Bộ chọn:** `1419627421/oth_34r9g` Bookipi · Item Picker · `471713959/oth_ru2i5` Expensify · Category Picker
- **Quét + xác nhận:** `529353551/oth_rwxbz` Sortly · Scanner · `6501954960/oth_qx480` QR Code Reader · Manual Entry · `471713959/oth_r1o9n` Expensify · Confirm Details
- **Chấm công:** `336456412/oth_irjbv` Hours Tracker · Job Detail · `336456412/oth_dirvw` Hours Tracker · Clock-In Picker
- **Lịch ca:** `1104165041/oth_eywfb` Supershift · Calendar · `1104165041/oth_pxood` Supershift · Shift Creation
- **Báo cáo:** `527885754/oth_b3sr4` Billdu · Reports · `881629660/oth_06deg` Wave · P&L Summary

## Áp cho app đa ứng dụng tiếng Việt (CRM/ERP)

Chỉ điều có căn cứ trong ghi chép.

- **Đổi công ty:** ContextSwitcher đầu trang (3/5); ẩn ▾ khi một công ty.
- **Hộp thư đa kênh:** theo `xa-hoi-chat.md` nhánh C (mục "Áp cho hộp thư đa kênh của app CRM tiếng Việt"), dùng đúng mức bằng chứng ở đó: nhãn kênh = ChannelBadge chồng avatar (1/1 app đa kênh), gán người = AssigneePicker (2/3 app việc); bố cục hộp thư còn **Thử**. Riêng ERP: hộp việc riêng (2/11); đếm "Chưa đọc n · Việc cần làm n" bằng chip trong màn, không trên tab (3/3); hội thoại gắn đối tượng (ChatBubble cuối chi tiết).
- **Đơn hàng:** luồng A; LineItemRow + DocTotals + SummaryDock; phân đoạn trạng thái có đếm + dòng 3 tầng; Lưu luôn bật, chặn ở Gửi; việc kế (Gửi / Ghi thu) hiện ngay sau Lưu.
- **Kho:** hàng tổng 4 cột; dòng ảnh + SKU 11 + "SL | giá"; ô Số lượng mở sheet cập nhật, Mức tối thiểu có chuông; QuickActions Chuyển · Lịch sử · Xuất; quét đầu danh sách; chạm ≥ 56 khe 12 (qđ 11); SL lớn → ô số + đơn vị.
- **Sổ quỹ:** theo gói fintech — đầu nhóm ngày + tổng ngày; tiền ra "−" màu chữ, tiền vào "+" `success-ink` (qđ 23); ghi tay = khuôn 5 (`money-sheet` + Thu · Chi + danh mục + ngày ‹ ›), không xem lại, không hỏi. Phiếu đã ghi sổ → phiếu điều chỉnh có lý do, không hoàn tác (qđ 4).
- **Công việc:** có căn cứ cho việc dự án (luồng E). Kanban: **chưa kiểm** → khuôn 10.
- **Nhân sự / chấm công:** chấm công 1–2 chạm, sửa bằng hoàn tác; lịch ca + gán hàng loạt; kỳ lương = giờ × đơn giá. Duyệt nghỉ phép / công: đề xuất duyệt mục 9 (**chưa kiểm**).
