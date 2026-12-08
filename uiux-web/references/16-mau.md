# 16 · Mẫu tương tác liên màn

Mục đích: công thức cho những vấn đề lặp ở mọi web — hỏi lại, đóng khi đang sửa, tìm, lọc, chọn nhiều, nhập / xuất, quyền, hết phiên, thông báo, đổi tổ chức.
Đọc khi: một tính năng chạm nhiều màn hoặc nhiều thành phần; khuôn trang (`02-khuon-trang.md`) nói trang trông thế nào, thẻ thành phần (`thanh-phan.md`) nói một mảnh trông thế nào, chương này nói **mảnh nào dùng khi nào, theo thứ tự nào**.

§1 Xác nhận theo hệ quả · §2 Đóng / rời khi có thay đổi chưa lưu · §3 Tìm kiếm · §4 Lọc & sắp xếp · §5 Phân trang · tải thêm · cuộn vô hạn · §6 Chọn nhiều & hàng loạt · §7 Sửa tại chỗ vs panel · §8 Nhập / xuất file · §9 Tải lên file · §10 Phím tắt & thao tác lặp · §11 Quyền & chưa đủ điều kiện · §12 Hết phiên · §13 Tự lưu & lịch sử phiên bản · §14 Thông báo trong app · §15 Đa tổ chức.

## 1. Xác nhận theo hệ quả
Khi nào: xoá, gửi, duyệt, trả tiền, ghi sổ, nộp bài. Xếp việc vào một mức **trước** khi vẽ (qđ 21).

| Mức | Ví dụ | Làm |
|---|---|---|
| Thấp, đảo được | Lưu trữ, bỏ khỏi danh sách, xoá mềm một mục | Làm ngay → toast "Đã xoá …" + Hoàn tác (toast có nút không tự ẩn — qđ 3); có thùng rác giữ N ngày |
| Vừa | Nhiều mục, có tiền, khó phục hồi | Hộp thoại `alertdialog`: tiêu đề nêu đối tượng; thân nêu số mục / số tiền + đảo được không; nút ghi kết quả ("Xoá 3 đơn") + Huỷ |
| Cao, không đảo được | Xoá workspace, xoá vĩnh viễn dữ liệu | Hộp thoại nêu mất gì / giữ gì + ô gõ: một đối tượng → tên đối tượng; nhiều / không có tên ngắn → từ cố định đã dịch "xoá" (qđ 21a); nút phá huỷ chỉ chạy khi khớp → `thanh-phan.md` §TypeToConfirmDialog |
| Tiền đi / ghi sổ / nộp thi | Thanh toán, chuyển tiền, ghi sổ kho, duyệt cấp cuối | Bước **Xem lại** (tóm tắt + tổng) trước khi gửi; nút "<Việc> · <số tiền>"; có Xem lại thì không thêm hộp thoại; đảo bằng hành động riêng có lý do (Huỷ duyệt, Phiếu điều chỉnh) |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Giao dịch pháp lý / tài chính / xoá dữ liệu người dùng: đảo được, hoặc kiểm-sửa được, hoặc xác nhận trước khi chốt | 1 trong 3 | [chung] | Sàn | WCAG 3.3.4 · A |
| Không hỏi lại việc hoàn tác được | 0 | [chung] | Chuẩn | NN/g confirmation · B |
| Hộp thoại nêu cụ thể đối tượng + số lượng / số tiền; nút ghi kết quả, không "Có / Không / OK" | — | [chung] | Chuẩn | NN/g · B |
| Focus mặc định vào nút an toàn; Enter không kích hoạt hành động phá huỷ; nút phá huỷ không là nút chính trừ hộp thoại mà việc chính là xoá. Ngoại lệ có điều kiện (qđ 21b): TypeToConfirmDialog đặt focus vào **ô gõ** — vì nút phá huỷ `aria-disabled` tới khi gõ khớp và Enter trong ô không chạy hành động | — | [chung] | Sàn | NN/g · B; APG alertdialog · A; qđ 21b |
| Hàng loạt: một hộp thoại cho cả lô (số mục + tổng tiền), không hỏi từng mục | 1 | [app] | Chuẩn | Polaris index table · C |

Sai hay gặp: "Bạn chắc chứ?" không nêu đối tượng · hộp thoại sau màn Xem lại · Hoàn tác cho giao dịch đã đi · hỏi lại mọi thao tác nhỏ (người dùng bấm qua không đọc).

## 2. Đóng / rời khi có thay đổi chưa lưu
Khi nào: form, phiếu, soạn thư, panel / modal có ô nhập. Nguyên tắc: **không bao giờ mất dữ liệu người dùng đã gõ**.

Công thức:
1. **Ưu tiên tự lưu nháp** (máy chủ, hoặc `localStorage` nếu chưa có bản ghi) → đóng không hỏi; mở lại có banner "Khôi phục nháp lúc 09:42? · Khôi phục · Bỏ".
2. Không tự lưu được → khi rời trong app (đổi route, đóng panel / modal bằng ✕ / Esc): hộp thoại "Bỏ thay đổi chưa lưu?" — **Tiếp tục sửa** (mặc định) · **Bỏ thay đổi** (phá huỷ) · (**Lưu** nếu form hợp lệ).
3. Rời trang thật (đóng tab, tải lại, gõ URL): `beforeunload` — trình duyệt hiện thông điệp chung, không tuỳ biến.
4. Gửi / lưu thành công → gỡ cờ "có thay đổi" trước khi chuyển trang.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Rời / đóng khi có thay đổi chưa lưu và không tự lưu được thì phải cảnh báo; không lặng lẽ xoá dữ liệu | 0 mất dữ liệu | [chung] | Sàn | NN/g user-control · B; Carbon modal · C |
| Chỉ gắn `beforeunload` khi đang có thay đổi, gỡ ngay khi lưu xong (gắn thường trực làm hỏng bfcache và quấy người dùng) | — | [chung] | Chuẩn | web.dev bfcache · C |
| Modal / panel có dữ liệu: bấm nền không đóng; Esc / ✕ đi qua bước 2 | — | [chung] | Sàn | Carbon modal · C; qđ 20 |
| Lỗi gửi giữ nguyên mọi giá trị đã nhập → 08 §5 | 0 ô bị xoá | [chung] | Sàn | NN/g errors · B |
| Đang tự lưu thì nhãn trạng thái thay cho cảnh báo (→ §13); không vừa tự lưu vừa hỏi "Lưu thay đổi?" | — | [chung] | Chuẩn | D |

Sai hay gặp: hỏi khi chưa đổi gì · nút "Bỏ thay đổi" là mặc định · hết phiên làm mất form (→ §12).

## 3. Tìm kiếm
Khi nào: ô tìm toàn cục (vị trí → `01-dieu-huong.md` §4, §7) và ô tìm trong danh sách.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Ô tìm hiện sẵn, không chỉ icon; rộng đủ truy vấn điển hình | ≥ ~27 ký tự | [chung] | Chuẩn | NN/g search-visible · B (số: E) |
| Phạm vi mặc định "tất cả"; phạm vi hẹp ghi rõ trên ô và trên kết quả, mở rộng một cú bấm | — | [chung] | Chuẩn | NN/g · B |
| Gợi ý khi gõ: gần đây (ô rỗng) + đối tượng khớp, nhóm theo loại, tô đậm phần khớp; ↑↓ Enter Esc theo combobox | debounce 150–300 ms | [chung] | Chuẩn | APG combobox · A; E (số) |
| Tìm không dấu khớp có dấu; bỏ qua hoa thường và khoảng trắng thừa | — | [chung] | Chuẩn | vi-VN · E |
| Truy vấn nằm trong URL (`?q=`); số kết quả đọc qua `role="status"` | — | [chung] | Sàn (status) / Chuẩn | WCAG 4.1.3 · A |
| Kết quả rỗng: nhắc lại truy vấn, gợi ý sửa chính tả, bỏ bộ lọc / mở rộng phạm vi, nút "Tạo '…'" khi hợp | — | [chung] | Chuẩn | NN/g (51% lần đầu thành công) · B |
| Danh sách cuộn ảo / phân trang luôn có ô tìm (Ctrl+F trình duyệt không thấy hàng chưa vẽ) | — | [app] | Chuẩn | E |

Sai hay gặp: chỉ icon kính lúp · xoá truy vấn khi Back · "Không có dữ liệu" trơ.

## 4. Lọc & sắp xếp
Khi nào: danh sách / bảng / danh mục có nhiều chiều. Sắp xếp cột: `thanh-phan.md` §DataTable.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lọc tương tác (áp ngay) chỉ khi phản hồi < 1 s và người dùng đang khám phá; chậm hơn hoặc màn hẹp → lọc theo lô với nút "Áp dụng (n kết quả)" | < 1 s | [chung] | Chuẩn | NN/g applying-filters · B |
| Cách áp theo control (qđ 34d): **áp ngay** cho chip lọc nhanh, menu / dropdown, checkbox trong menu, menu một lựa chọn; **áp bằng nút** cho panel / popover / sheet nhiều nhóm, ô khoảng (giá min–max), vị trí / khoảng cách — nút chính ghi số kết quả bằng số ("Xem 120 kết quả", "Xem 5.000+ kết quả"); chưa đổi gì → nút ghi "Xong", "Đặt lại" vô hiệu | — | [chung] | Chuẩn | eBay filtering + Garden filters · C |
| Nhãn chip lọc đã áp "**Nhóm: giá trị**" ("Trạng thái: Đã giao"); bỏ "Nhóm" chỉ khi giá trị tự rõ nghĩa; tên truy cập luôn đọc cả nhóm + giá trị; gộp giá trị cùng nhóm vào một chip; chip không đổi chỗ / nhãn sau khi chọn | — | [chung] | Chuẩn | Garden + eBay + Polaris · C; qđ 34d |
| Khi lọc: chỉ báo ngay, làm mờ vùng kết quả, không nháy từng ô, không nhảy lên đầu trang | — | [chung] | Chuẩn | NN/g · B |
| Bộ lọc đã áp hiện thành chip trên kết quả (tên + giá trị + ✕) + "Xoá tất cả" + tổng số kết quả; facet [mkt] hiện số kết quả cạnh mỗi giá trị | — | [chung] | Chuẩn | NN/g data-tables, applying-filters · B; Baymard · D |
| Lọc, sắp xếp, chế độ xem nằm trong URL; mở link ra đúng kết quả | — | [chung] | Chuẩn | D; qđ 18 |
| Sắp xếp mặc định có nghĩa và được nói ra ("Mới nhất"); chỉ cột đang sắp hiện mũi tên + `aria-sort`. Đổi thứ tự động trên DOM: di chuyển nút có sẵn bằng `parent.moveBefore()` (fallback `append()`, giữ state / focus — không dựng lại bằng `innerHTML` hay giả bằng CSS `order`) và báo **một lần** qua `role="status"` có sẵn ("Đã sắp xếp theo giá tăng dần, 24 mục"), không gắn `aria-live` lên cả danh sách | — | [app] | Chuẩn (sắp xếp) · Sàn (không giả bằng `order` / không spam live) | Carbon · C; APG / WCAG 4.1.3 · A; modern-web-guidance · C |

Sai hay gặp: bộ lọc ẩn trong panel đóng mà không báo đang lọc · đổi một ô lọc là tải lại cả trang · lọc ra 0 không có lối gỡ.

## 5. Phân trang · tải thêm · cuộn vô hạn

- **Phân trang** — bảng [app], catalog rất lớn, cần mốc để quay lại / so sánh: dưới bảng "1–50 / 1.240" + 25 / 50 / 100 + Trước / Sau nổi bật; trang trong URL.
- **Tải thêm** — danh mục ecom vừa, danh sách [mkt]: "Đã xem 40 / 333", hết thì ẩn nút, URL đổi theo lô; ecom desktop nạp sẵn 50–150 (Baymard).
- **Cuộn vô hạn** — chỉ feed đồng nhất, lướt không mục đích: `role="feed"`; không ở trang có footer cần với tới, không khi người dùng tìm / so sánh một món.
- **Tải hết** — < ~40 mục, tải nhanh.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Back từ chi tiết khôi phục đúng trang / số mục đã tải và vị trí cuộn → 01 §8 | 100% | [chung] | Sàn | Baymard · B |
| Luôn cho biết tổng hoặc vị trí ("40 / 333", "1–50 / 1.240") | — | [chung] | Chuẩn | NN/g · B |
| Mục mới nạp không cướp focus; focus giữ ở mục đang đứng | — | [chung] | Sàn | WCAG 2.4.3 · A |

## 6. Chọn nhiều & thao tác hàng loạt
Giải phẫu checkbox, thanh "N đã chọn": qđ 9 + `thanh-phan.md` §DataTable. Ở đây là hành vi liên màn.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chọn tất cả trên trang → hiện "Chọn tất cả 1.240 kết quả" (vượt trang); số đã chọn luôn hiện | — | [app] | Chuẩn | NN/g data-tables · B |
| Đổi trang / sắp xếp → giữ lựa chọn, nhãn "N đã chọn · trên nhiều trang"; đổi bộ lọc / tìm (tập kết quả đổi) → xoá lựa chọn và báo một dòng qua `role="status"`; không giữ nửa vời | — | [app] | Chuẩn | PatternFly + Cloudscape · C; qđ 9a |
| Hành động hàng loạt chỉ áp lên mục đang được chọn mà người dùng đã thấy số đếm; không áp lên mục bị giữ ngầm sau khi đổi bộ lọc | 0 mục ngầm | [app] | Sàn | sai dữ liệu; qđ 9a |
| Shift+click chọn dải | — | [app] | Hoàn thiện | D |
| Hành động hàng loạt nói phạm vi trước khi chạy ("Gán 37 đơn cho …"); hệ quả vừa trở lên → §1 | — | [app] | Sàn | NN/g · B; qđ 21 |
| Lô dài chạy nền với "n / N" + Huỷ; xong báo kết quả từng phần ("Đã gán 35 · 2 lỗi · Xem lỗi"), không báo thành công cả lô khi có lỗi | ≥ 10 s → nền | [app] | Sàn | NN/g progress · B; qđ 23 |
| Mục không áp được hành động (thiếu quyền, sai trạng thái) được bỏ qua có liệt kê, không làm hỏng cả lô | — | [app] | Chuẩn | E |

## 7. Sửa tại chỗ vs mở panel

| Dùng | Khi |
|---|---|
| **Sửa tại chỗ** | Một trường đơn, không kiểm chéo (tên, số lượng, trạng thái, người phụ trách) trong bảng hẹp hoặc trang chi tiết |
| **Panel nonmodal** | ≥ 2 trường liên quan, có kiểm chéo, hoặc cần nhìn bảng khi sửa (qđ 20) |
| **Trang / K3** | Nhiều nhóm, nhiều bước, chứng từ |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Ô sửa được lộ dấu hiệu khi hover **và** focus (icon bút / viền `line-strong`); vào sửa bằng click hoặc Enter | — | [app] | Chuẩn | NN/g · B; WCAG 2.1.1 · A |
| Enter lưu · Esc huỷ (trả giá trị cũ) · Tab sang ô kế; ô đang sửa khác biệt rõ với ô khác; handler `Enter` phải an toàn bộ gõ IME (`→ §10`) | — | [app] | Sàn | WCAG 2.1.1 · A; NN/g data-tables · B |
| Lưu lạc quan được, nhưng lỗi thì hoàn nguyên có báo lỗi tại ô (giữ chữ đã gõ để sửa), không im lặng | — | [app] | Sàn | qđ 23 |
| Không sửa tại chỗ cho tiền đã ghi sổ / trường có hệ quả → luồng có Xem lại | — | [app] | Sàn | qđ 21 |

## 8. Nhập / xuất file (CSV, Excel)
Nhập — công thức 5 bước: **Tải lên** (có file mẫu tải về, nêu định dạng / giới hạn dòng) → **Xem trước** 5–10 dòng đầu → **Ánh xạ cột** (tự đoán theo tên cột, cho sửa, nhớ lần sau) → **Kiểm** (lỗi từng dòng) → **Nhập** + kết quả.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Kiểm toàn bộ trước khi ghi; lỗi báo theo dòng: số dòng · cột · giá trị · cách sửa; tải được file lỗi để sửa và nhập lại | — | [app] | Sàn | NN/g error-message · B; WCAG 3.3.1, 3.3.3 · A |
| Nói rõ chế độ: "chỉ nhập dòng hợp lệ" hay "tất cả hoặc không"; trùng khoá thì chọn bỏ qua / cập nhật / tạo mới trước khi chạy | — | [app] | Sàn | an toàn dữ liệu · E |
| Kết quả bằng số: "Đã nhập 1.180 · bỏ qua 20 · cập nhật 35"; có lối hoàn tác lần nhập (xoá lô vừa nhập) khi được | — | [app] | Chuẩn | NN/g complex apps · B |
| Nhận đúng tiếng Việt: đọc UTF-8 (có / không BOM) và Excel; ngày `dd/mm/yyyy`, số `1.234,5` theo vi-VN được hiểu đúng hoặc hỏi định dạng | — | [app] | Sàn | sai số liệu · E |
| Xuất theo bộ lọc + cột đang hiện, nói phạm vi trên nút ("Xuất 1.240 dòng đang lọc"); file lớn chạy nền + thông báo khi xong | ≥ 10 s → nền | [app] | Chuẩn | NN/g EN6 · B; Carbon · C |
| CSV xuất ghi UTF-8 có BOM (Excel mở không hỏng dấu); số / tiền / ngày là giá trị thô tính được, không chuỗi định dạng | — | [app] | Chuẩn | hành vi Excel · E |

## 9. Tải lên file

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Nêu loại file + dung lượng tối đa **trước** khi chọn; kiểm phía trình duyệt trước khi tải | — | [chung] | Chuẩn | Carbon, USWDS · D |
| Kéo thả luôn có nút "Chọn tệp" (`input type=file` có nhãn) — kéo không là lối duy nhất | — | [chung] | Sàn | WCAG 2.5.7, 2.1.1 · A |
| Mỗi file một dòng trạng thái: đang tải % · xong · lỗi + lý do + Thử lại · Xoá; một file lỗi không làm mất file khác | — | [chung] | Chuẩn | Carbon file uploader · D |
| Tải > 10 s có thanh % + Huỷ; rời trang khi đang tải → cảnh báo (§2) | ≥ 10 s | [chung] | Chuẩn | NN/g progress · B |

## 10. Phím tắt & thao tác lặp
Người thạo làm cùng việc hàng trăm lần mỗi ngày; người mới vẫn cần đường có nhãn. Gợi ý phím trong tooltip / menu → `01-dieu-huong.md` §7.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Phím một ký tự (không modifier) phải tắt được, đổi được, hoặc chỉ chạy khi focus ở thành phần đó | 1 trong 3 | [app] | Sàn | WCAG 2.1.4 · A |
| Không bắt phím khi focus đang trong ô nhập / textarea / contenteditable | 0 | [app] | Sàn | WCAG 2.1.4 · A |
| **An toàn bộ gõ IME (tiếng Việt Telex/VNI & CJK)**: mọi handler `Enter` / `Escape` / phím tắt tuỳ biến (ô chat, ô tìm, sửa tại chỗ, command palette, modal) bắt buộc kiểm `if (e.isComposing \|\| e.keyCode === 229) return;` để không gửi nhầm hoặc nuốt dấu đang ghép (`229` bắt lỗi WebKit 165004 trên Safari) | 0 gửi nhầm | [chung] | Sàn | UI Events spec · A; vi-VN usability · B; modern-web-guidance · C |
| Bộ phím danh sách quen: J/K hoặc ↑↓ di chuyển · Enter mở · X chọn · Esc bỏ chọn / đóng; `?` mở bảng phím | — | [app] | Hoàn thiện | quy ước Gmail / Linear / GitHub · D |
| Ctrl/⌘+Z hoàn tác thao tác vừa làm trong app (khi có hoàn tác); Ctrl/⌘+S lưu form không mở hộp thoại trình duyệt | — | [app] | Chuẩn | NN/g user-control · B |
| Thao tác lặp làm được ngay trên trang chính (hàng, thanh chọn nhiều), không bắt qua modal | — | [app] | Chuẩn | Carbon modal · C |
| Nhớ lựa chọn gần nhất theo người dùng: cột, mật độ, bộ lọc, chế độ xem, giá trị mặc định lần trước | — | [app] | Chuẩn | Atlassian density · C; D |

## 11. Quyền & chưa đủ điều kiện
Theo qđ 4: **không có quyền → ẩn**; **chưa đủ điều kiện → hiện + nói lý do**.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Hành động người dùng không bao giờ có quyền làm: ẩn (không hiện nút xám vô vọng) | — | [app] | Chuẩn | qđ 4 |
| Chưa đủ điều kiện (thiếu trường, sai trạng thái, vượt hạn mức): `aria-disabled="true"` + tooltip / dòng lý do, hoặc cho bấm rồi chỉ chỗ thiếu; không `disabled` + `pointer-events:none` | — | [chung] | Sàn | qđ 4; WCAG 4.1.2 · A |
| Mở URL không có quyền → K12 403: nói thiếu quyền gì, ai cấp, nút "Yêu cầu quyền"; không 404 giả, không trang trắng | — | [app] | Chuẩn | Carbon empty states · C |
| Dữ liệu bị giới hạn theo phạm vi quyền thì nói phạm vi ("Đang xem: Chi nhánh Hà Nội"), không ẩn im lặng làm số liệu trông như toàn bộ | — | [app] | Sàn | sai số liệu; Carbon · C |
| Ẩn trên UI không phải bảo mật: máy chủ luôn kiểm quyền; lỗi 403 từ máy chủ báo tại chỗ, giữ dữ liệu đang nhập | — | [chung] | Sàn | an toàn |
| Tính năng thuộc gói cao hơn: hiện + nhãn gói + lối nâng cấp (khác "không có quyền") | — | [app] | Chuẩn | D |

## 12. Hết phiên

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Trước khi hết phiên do không hoạt động: cảnh báo kèm thời gian còn lại, gia hạn bằng một thao tác đơn giản, gia hạn được nhiều lần | cảnh báo ≥ 20 s · ≥ 10 lần | [chung] | Sàn | WCAG 2.2.1 · A |
| Hộp cảnh báo là `alertdialog`, nút chính "Tiếp tục làm việc" nhận focus; đếm ngược không đọc từng giây (chỉ đọc khi mở và mốc cuối) | — | [chung] | Sàn | APG · A; WCAG 4.1.3 |
| Hết phiên giữa chừng: giữ dữ liệu đang nhập (nháp), đăng nhập lại trong lớp phủ / trả về đúng trang với dữ liệu còn nguyên | 0 mất dữ liệu | [chung] | Sàn | WCAG 2.2.5 · AAA (an toàn dữ liệu) |
| Nhiều tab: gia hạn ở một tab áp cho mọi tab; đăng xuất ở một tab thì tab khác chuyển về đăng nhập, không ghi lỗi ngầm | — | [app] | Chuẩn | E |

## 13. Tự lưu & lịch sử phiên bản
Khi nào: tài liệu, cấu hình, bản nháp, nội dung soạn dài. Không dùng cho thao tác có hệ quả (gửi, duyệt, ghi sổ) — những việc đó vẫn có nút rõ.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lưu sau khi ngừng gõ hoặc khi rời ô; nhãn trạng thái "Đang lưu… / Đã lưu 09:42 / Chưa lưu được · Thử lại" qua `role="status"` | ngừng 1–2 s (E) | [chung] | Chuẩn | NN/g EN11 · B; WCAG 4.1.3 · A |
| Lỗi lưu không im lặng: báo bền tại chỗ, giữ bản cục bộ, tự thử lại khi có mạng | — | [chung] | Sàn | qđ 23 |
| Hai người sửa cùng bản ghi: phát hiện (phiên bản / ETag), báo và cho so sánh — không ghi đè im lặng | — | [app] | Sàn | sai dữ liệu · E |
| Bản ghi nghiệp vụ có khối Lịch sử: ai · lúc nào · đổi gì (trước → sau); khôi phục tạo phiên bản mới, không xoá lịch sử | — | [app] | Chuẩn | NN/g complex apps · B; Carbon · C |

## 14. Thông báo trong app
Bề mặt theo độ khẩn: toast (xong việc) < thông báo tại chỗ < banner (cả trang) < hộp thoại (phải quyết) → `08-trang-thai.md`. Ở đây là **trung tâm thông báo** (chuông); giải phẫu bảng / ngăn → `thanh-phan.md` §NotificationDrawer.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chuông mở bảng nổi neo vào chuông (Esc đóng, trả focus); "Xem tất cả" sang trang đầy đủ có lọc | — | [app] | Chuẩn | quy ước Gmail / Jira / Linear · D |
| Huy hiệu chuông: chấm hoặc số theo gói, số tối đa "99+"; số đổi đọc qua `role="status"` có ngữ cảnh | ≤ 99+ | [app] | Chuẩn | qđ 25; Carbon · C |
| Gộp theo đối tượng + loại ("3 bình luận mới trên Đơn #1023"), chia Hôm nay / Trước đó; Chưa đọc / Tất cả | — | [app] | Chuẩn | D |
| Mỗi thông báo tự hiểu khi đọc một mình (ai · làm gì · trên cái gì · lúc nào), là link sâu tới đúng đối tượng; mở là đánh dấu đã đọc; có "Đánh dấu tất cả đã đọc" | — | [app] | Chuẩn | NN/g notifications · B |
| Không thông báo cho việc chính người dùng vừa làm; không đẩy tin quan trọng chỉ qua toast tự ẩn | — | [app] | Chuẩn | NN/g · B; qđ 3 |
| Cài đặt theo loại × kênh (trong app / email / đẩy), có tắt tạm (Không làm phiền); mở cài đặt từ bảng chuông | — | [app] | Chuẩn | D |

## 15. Đa tổ chức / đổi workspace
Khi nào: một người thuộc nhiều tổ chức, công ty con, chi nhánh hoặc môi trường (thử nghiệm / thật).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Tên tổ chức hiện tại luôn thấy (đầu sidebar hoặc topbar), là nút mở bộ chọn có tìm khi > ~7 tổ chức | — | [app] | Chuẩn | số đo 23 màn · B |
| Tổ chức nằm trong URL (`/t/<slug>/…`); mở nhiều tab khác tổ chức không lẫn dữ liệu | — | [app] | Sàn | sai dữ liệu · E |
| Đổi tổ chức ở tab khác → tab này hiện banner "Đã chuyển sang <tên> ở tab khác · Tải lại", chặn ghi vào tổ chức sai | — | [app] | Sàn | sai dữ liệu · E |
| Đổi tổ chức: về trang tương ứng nếu tồn tại, không thì về trang gốc; bộ lọc / bản ghi của tổ chức cũ không mang sang; có thay đổi chưa lưu → §2 | — | [app] | Chuẩn | E |
| Môi trường thử nghiệm có dấu hiệu bền, khác hẳn môi trường thật (dải màu + chữ "Thử nghiệm"); thông báo, email ghi tên tổ chức | — | [app] | Chuẩn | E |
| Link sâu tới bản ghi thuộc tổ chức khác mà người dùng có quyền → hỏi chuyển tổ chức, không báo 404 | — | [app] | Chuẩn | E |

## Soát nhanh
- [ ] Mỗi việc xoá / gửi / ghi sổ đã xếp mức hệ quả; tiền đi có Xem lại, không hộp thoại thừa.
- [ ] Không đường nào mất dữ liệu: rời trang, đóng panel, lỗi gửi, hết phiên, đổi tổ chức.
- [ ] Tìm, lọc, sắp, trang, chế độ xem nằm trong URL; Back khôi phục đúng chỗ.
- [ ] Chip lọc đã áp + tổng kết quả; kết quả rỗng có lối gỡ.
- [ ] Hàng loạt nói phạm vi trước, báo kết quả từng phần sau.
- [ ] Nhập file: xem trước, ánh xạ cột, lỗi từng dòng, tiếng Việt đúng.
- [ ] Kéo thả có lối thay thế; phím một ký tự tắt / đổi được.
- [ ] Không quyền → ẩn; chưa đủ điều kiện → `aria-disabled` + lý do; phạm vi dữ liệu được nói ra.
- [ ] Hết phiên: cảnh báo ≥ 20 s, gia hạn một thao tác.
