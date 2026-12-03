# Gói ngành: Kho (WMS) + bán tại quầy (POS)

Trạng thái: **Nháp** — luật chính dựa Fiori (cozy / compact 44 / 32, Worklist, toast 3.000 ms — C, xác minh 2026-11-27 qua SAPUI5 / SAP CAP — `nghien-cuu/xac-minh-fiori-redwood.md`; Initial Page — E, chỉ đoạn trích; chỉ mức Chuẩn), Cloudscape (inline edit, delete — C), PatternFly (bulk selection, status & severity — C), luật kho cũ của `erp-b2b` (E) và luật chứng từ của lõi (WCAG 3.3.4, 2.1.1, 4.1.3 · A). Nhánh **POS: Nháp, chưa có nguồn chính thức đọc được** — toàn bộ là đề xuất E. Chưa chụp đo sản phẩm thật. Chụp đo 27/11: phần lõi chưa đo được vì cần đăng nhập — giữ trạng thái (`nghien-cuu/do-san-pham-nganh-2711.md` §7). Khổ 1440 (máy bàn) + thiết bị cầm tay / máy tính bảng.

Đọc khi: dựng trang nhập / xuất / chuyển / kiểm kê / nhặt / đóng gói hàng, tra tồn, hoặc màn bán tại quầy. Chứng từ, duyệt, ghi sổ kế toán → `erp-b2b`; cách ghi tiền → `fintech`.

## 1. Nhận diện + nhánh

Dấu hiệu: mặt hàng có SKU / mã vạch, số lượng luôn đi với đơn vị, vị trí (kho › khu › kệ › ô), lô / HSD / serial, thiết bị quét, ca làm việc.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Nhập kho** | Nhận theo đơn mua / phiếu nhập | K19 → màn quét theo phiếu | Nhận một phần; lô / HSD khi nhận |
| **B. Xuất kho · nhặt (picking) · đóng gói (packing)** | Phiếu xuất, danh sách nhặt, kiện | Worklist phiếu → màn quét | Thứ tự theo vị trí; quét vị trí rồi quét hàng (E) |
| **C. Chuyển kho** | Kho A → kho B | Chứng từ hai bước | Trạng thái "Đang chuyển"; nhận ở đầu đến (E) |
| **D. Kiểm kê** | Đếm theo khu / mặt hàng | K22 lưới đếm | Chênh lệch → phiếu điều chỉnh, không sửa tồn trực tiếp |
| **E. Tồn kho & báo cáo** | Tra tồn, tồn thấp, sắp hết hạn | K1 tồn · K20 theo nhóm | Thang mức nghiêm trọng cho cảnh báo tồn |
| **F. POS — bán tại quầy** (Nháp) | Giỏ, quét, thanh toán, ca | KHUÔN MỚI: Bán quầy | Cảm ứng 44; tổng luôn thấy; mở / đóng ca |

## 2. Người dùng & việc chính

- **Thủ kho / nhân viên nhặt hàng** (cả ngày, đứng, cầm máy quét hoặc máy tính bảng, một tay): mở phiếu theo mã → quét từng dòng → hoàn tất. Việc chính trang đầu: **K19 Nhập mã** + "Việc chờ tôi".
- **Giám sát kho**: hàng đợi phiếu theo trạng thái, gán người nhặt, xử lý chênh lệch. **Kế toán kho** (máy bàn): tồn, giá trị, kiểm kê, báo cáo. **Thu ngân**: bán, nhận tiền, đóng ca.

## 3. Điều hướng

- Máy bàn: sidebar Kho › Tồn kho · Phiếu nhập · Phiếu xuất · Chuyển kho · Kiểm kê · Báo cáo (`01-dieu-huong.md`). Huy hiệu **số** trên hàng đợi phiếu chờ xử lý (qđ 25).
- Thiết bị cầm tay: trang đầu là K19 + danh sách việc; không sidebar mở sẵn (< 840 → drawer, qđ 18a).
- Ngữ cảnh **kho / quầy / ca** luôn hiện ở shell (ContextSwitcher); đổi kho khi đang mở phiếu → 16 §2, §15.
- Ctrl/⌘+K tìm theo SKU / mã vạch / số phiếu. POS: không sidebar; thoát ra quản lý bằng nút có quyền.

## 4. Trang chủ chốt

### Tồn kho · [app] → K1
- Hàng tổng (mặt hàng · SL · giá trị) → SeverityCountGroup (Hết hàng n · Dưới mức tối thiểu n · Sắp hết hạn n — số là link lọc) → bảng: ảnh 32–40 · SKU · tên · vị trí · tồn + đơn vị · mức tồn (chữ + icon) · giá trị. Mỗi mặt hàng có nhật ký chuyển động (Timeline: nhập / xuất / điều chỉnh, chứng từ gốc).

### Hàng đợi phiếu · [app] → K1 (biến thể Worklist)
- Tab trạng thái có đếm (Chờ xử lý · Đang làm · Xong hôm nay) + hành động trên hàng ("Bắt đầu nhận"); chọn nhiều để in / gán người nhặt (16 §6). Không dựng thanh lọc nặng.

### Mở phiếu theo mã · [app] → K19
- Ô "Số phiếu hoặc quét mã" focus sẵn → mở màn quét; xong quay về ô.

### Màn quét theo phiếu (nhận / xuất / nhặt / đóng gói) · [app] → K3 (chứng từ, chế độ sửa)
```
▭ [Phiếu PN-0012 · NCC An Phát · kho Hà Nội]          (ngữ cảnh)
▭ [ScanField focus sẵn · dòng trạng thái role="status"]
↓ [ScanLineList: mặt hàng · vị trí · Cần · Đã quét "40/50 cái" · lô / HSD]   dòng đủ → ✓ + chữ "Đủ", xuống cuối
▭ [Chân dính, căn phải: "Còn 3 dòng" ··· Tạm dừng · Hoàn tất]               qđ 22a
```
- Hoàn tất khi còn thiếu / thừa → **Xem lại** chênh từng dòng ("Nhận một phần 40/50 cái") trước khi ghi sổ kho. 390: một cột, dòng hai hàng, chữ số lượng lớn; nút chân 44.

### Kiểm kê · [app] → K22
- Lưới mặt hàng × (Sổ sách · Đếm · Chênh) ở chế độ sửa; ô đếm nhận quét (quét = +1, gõ = số). Chênh → mức nghiêm trọng + chữ. Chốt kiểm kê → Xem lại (số dòng chênh, tổng giá trị chênh) → sinh **phiếu điều chỉnh**. Đếm mù (ẩn cột Sổ sách khi đếm) là tuỳ chọn (E).

### Báo cáo tồn theo nhóm · [app] → K20
- Biểu đồ giá trị tồn theo nhóm / kho → bấm cột = chip lọc → bảng.

### Bán quầy (POS) · [app] → **KHUÔN MỚI: Bán quầy** (Nháp, E)
```
[Trái: ô quét / tìm (focus sẵn) + lưới hàng nhanh (ô 44+, ảnh + tên + giá)] | [Phải ▭ dính 360–420:
                                                                              khách (tuỳ) · giỏ: dòng · SL ± · thành tiền
                                                                              tạm tính · giảm · thuế · TỔNG đậm
                                                                              nút "Thanh toán · 1.250.000 ₫" (chính, 48+)]
```
- Thanh toán: chọn hình thức (tiền mặt · chuyển khoản / QR · thẻ) → tiền mặt: ô "Khách đưa" + gợi ý mệnh giá → "Tiền thối" tự tính → Xác nhận → in / gửi hoá đơn → giỏ mới. Mở ca (tiền đầu ca) / đóng ca (đếm tiền, chênh lệch, Xem lại).
- < 840: giỏ thành thanh tổng dính đáy, chạm để mở.

## 5. Luật kiểm được

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Tồn không sửa trực tiếp; mọi thay đổi tồn đi qua chứng từ (nhập · xuất · chuyển · điều chỉnh) có lý do và lịch sử | 0 sửa tay | [app] | Sàn | an toàn số liệu · qđ 21 |
| Hoàn tất phiếu kho có chênh so với phiếu gốc → Xem lại chênh từng dòng trước khi ghi sổ kho | — | [app] | Sàn | WCAG 3.3.4 · A; 16 §1 |
| Serial / mã định danh từng chiếc không nhận trùng trong phiếu / kho; trùng → báo tại ô, không ghi | 0 trùng | [app] | Sàn | sai số liệu |
| Ô quét: focus sẵn; Enter = ghi nhận; trùng / không thấy / sai mặt hàng báo tại chỗ qua `role="status"`; focus ở lại ô | — | [app] | Sàn (status) / Chuẩn | WCAG 4.1.3 · A; K19 |
| Kết quả mỗi lần quét bằng chữ + icon cạnh ô quét; âm thanh / rung chỉ là phụ và tắt được; không dùng toast cho kết quả quét | — | [app] | Chuẩn | E |
| Lỗi quét không mở hộp thoại chặn (máy quét bắn Enter vào nút) | 0 hộp thoại | [app] | Chuẩn | Fiori Initial Page (chỉ đoạn trích) · E |
| Số lượng luôn kèm đơn vị; quy đổi hiện cả hai ("2 thùng (24 cái)"); nhận một phần "Đã nhận 40/50 cái" | — | [app] | Chuẩn | E |
| Chọn lô: lô HSD gần nhất lên đầu (FEFO) và ghi rõ HSD; lô hết hạn không chọn được kèm lý do | — | [app] | Chuẩn | E |
| Gỡ một dòng vừa quét nhầm: một chạm + Hoàn tác; xoá / huỷ phiếu đã xác nhận: xác nhận nêu số dòng + số lượng | — | [app] | Chuẩn | Cloudscape delete · C |
| Cảnh báo tồn (hết, dưới tối thiểu, sắp hết hạn) dùng thang *mức nghiêm trọng*, xếp nặng → nhẹ, mỗi mức có số là link tới danh sách đã lọc | 3–6 bậc | [app] | Chuẩn | PatternFly status & severity · C |
| Hàng đợi phiếu nhỏ xử lý lần lượt → Worklist (tab trạng thái + hành động trên hàng), không thanh lọc nặng | — | [app] | Chuẩn | Fiori Worklist · C (tab đếm · E) |
| Ngoại tuyến: "Ngoại tuyến · n thao tác chờ gửi", giờ chứng từ = giờ quét; đồng bộ lỗi báo từng dòng, không xoá thao tác | 0 mất thao tác | [app] | Sàn | mất dữ liệu · gói mobile |
| POS: tổng và nút "Thanh toán · <tổng>" luôn thấy; tiền thối tự tính, không bắt thu ngân tính nhẩm | — | [app] | Chuẩn | W3C COGA (không dựa tính toán) · C; E |
| POS: số tiền ở màn thanh toán khớp đúng số sẽ ghi nhận; sửa giá / giảm tại quầy cần quyền + lý do, hiện trên hoá đơn | — | [app] | Sàn (khớp số) / Chuẩn | sai số liệu; E |
| POS: huỷ dòng sau khi đã thu tiền / in hoá đơn → phiếu trả hàng, không xoá dòng | — | [app] | Sàn | an toàn số liệu · qđ 21 |
| Đóng ca: đếm tiền theo mệnh giá → chênh so với hệ thống → Xem lại → khoá ca | — | [app] | Chuẩn | E |

Đã ở lõi / gói khác, không chép: mật độ theo thiết bị nhập — máy quét / máy tính bảng / POS 44, máy bàn được Dày 32 (→ 03, qđ 8b) · lưới đếm (→ K22) · chọn nhiều qua trang (→ 16 §6) · màu không đơn độc (→ qđ 12) · in chứng từ, duyệt (→ `erp-b2b`).

## 6. Thành phần riêng

Lõi dùng ở đây: DataTable · BulkActionBar · StickyActionBar · MessageButton · ValueHelpDialog (mặt hàng) · Timeline · StatusBadge · ReviewSummary.

**ScanField** — ô quét (Text input): nhãn "Quét hoặc nhập mã" · nút camera (tuỳ, không là lối duy nhất) · dòng trạng thái ngay dưới (`role="status"`); sau mỗi lần ghi nhận: xoá ô, giữ focus; lỗi: giữ mã, chọn sẵn để quét đè. Tắt phím tắt một ký tự trên trang có ô quét (16 §10).

**ScanLineList** — danh sách dòng cần quét: mặt hàng (tên không cắt) · vị trí lớn · Cần · Đã quét "40/50 cái" · lô / HSD; dòng đang quét nền `selected`; dòng đủ có ✓ + chữ; thừa → `warning-ink` + chữ "Thừa 2".

**SeverityCountGroup** — cụm icon mức + số + chữ, xếp nặng → nhẹ; mỗi số là link.

**LotPicker** — ngăn chọn lô: lô · HSD · tồn · vị trí; FEFO lên đầu; hết hạn bị khoá có lý do.

**CartPanel · TenderPanel** (POS, E) — giỏ dính phải; màn thanh toán: hình thức · khách đưa · gợi ý mệnh giá · tiền thối · Xác nhận.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): kho `warehouse` · mặt hàng `package` · nhập `package-plus` · xuất `package-minus` · đủ / đã kiểm `package-check` · chuyển kho `arrow-left-right` · kiểm kê `clipboard-list` · quét `scan-barcode` · vị trí `map-pin` · lô / HSD `calendar-clock` · kiện `box` · giao hàng `truck` · POS `shopping-cart` · tiền mặt `banknote` · QR `qr-code`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Mục mới nạp không cướp focus (16 §5) | Focus tự trả về ô quét sau mỗi lần ghi nhận / đóng màn | Trang có ScanField, dùng máy quét kiểu bàn phím | Fiori Initial Page (chỉ đoạn trích) · E |
| Bảng [app] dày dữ liệu dùng mật độ của gói | Bảng / lưới dùng hàng ≥ 44 dù dày dữ liệu | Thiết bị khai báo cảm ứng / `pointer: coarse` (qđ 8b) | Fiori cozy ("use cozy on touch devices") · C |
| Hệ quả "thấp" → làm ngay + Hoàn tác (16 §1) | Bỏ dòng khỏi giỏ POS sau khi in hoá đơn không được Hoàn tác — phải phiếu trả | Hoá đơn đã in / đã thu tiền | an toàn số liệu |

## 8. Lỗi hay gặp

- Bảng 32 px trên máy tính bảng kho → bấm nhầm hàng.
- Hộp thoại lỗi cướp focus, máy quét bắn mã tiếp vào nút "OK".
- Sửa số lượng làm hàng nhảy chỗ vì đang sắp theo cột đó.
- Cảnh báo tồn chỉ bằng màu; số lượng không đơn vị; tên mặt hàng cắt "…" trên máy cầm tay.
- Sửa tồn trực tiếp trên bảng tồn, không chứng từ.
- Mất thao tác quét khi rớt mạng.
- POS: tổng bị giỏ dài đẩy khuất; nút thanh toán không ghi số tiền; thu ngân phải tự tính tiền thối.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| POS: không có hướng dẫn chính thức đọc được | Khuôn Bán quầy ở §4 (E); nghiên cứu riêng trước khi lên Thử |
| Initial Page chỉ có ở guideline (403), không có trong SAPUI5 → E; cozy / compact, Worklist, toast đã xác minh (C) | Luật Nhập mã giữ Chuẩn dựa WCAG 4.1.3 + E |
| Thứ tự nhặt theo đường đi, quét vị trí + hàng, đóng kiện, cân | Đề xuất E ở §1 / §4; chụp đo sản phẩm WMS trước khi thành luật |
| Đếm mù khi kiểm kê | Tuỳ chọn cấp kho, mặc định tắt (E) |
| Khổ máy quét cầm tay (≈ 360–480) | Theo nhánh responsive lõi (390) + `uiux-app-mobile` nếu là app gốc |

## 10. Tham chiếu

- Tài liệu: SAP Fiori (cozy / compact, Worklist, message toast — SAPUI5 [đọc] 2026-11-27; Initial Page — [tìm], E) · Cloudscape (inline edit, delete) · PatternFly (bulk selection, status & severity) · W3C COGA · WCAG 2.2 (3.3.4, 2.1.1, 4.1.3). URL: `nghien-cuu/tl-ds-doanh-nghiep.md`.
- Sản phẩm để xem mẫu (chưa chụp đo): Odoo Inventory + POS, NetSuite WMS, Shopify POS, Square POS, KiotViet, Sapo.
