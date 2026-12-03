# Kiến trúc điều hướng

Điều hướng sai thì không thành phần đẹp nào cứu được. Quyết định ở chương này trước khi vẽ màn.

## Tổ chức thông tin

- **Mỗi tab là một nơi người dùng quay lại hằng ngày**, không phải một tính năng. 3–5 tab; nếu app có nhiều khu vực (ERP, siêu ứng dụng), tab cuối là **bệ phóng** (màn Ứng dụng / Tất cả) chứ không nhồi thêm tab.
- Tab đầu là nơi có việc cần làm ngay (hộp thư, hôm nay, danh sách chính) — không phải trang giới thiệu.
- Một màn không nằm ở hai tab. Lối tắt thì được, bản sao thì không.
- Độ sâu tối đa 3 tầng từ tab (Danh sách → Chi tiết → Màn con). Sâu hơn: dùng sheet hoặc gộp.
- Chốt IA (kê nội dung → nhóm → đặt tên thống nhất) **trước** khi chọn kiểu điều hướng.
- Điều hướng con theo số mục (mặc định, không phải luật cứng): < 6 → Accordion tại chỗ; 6–15 → danh sách khu vực; > 15 → trang danh mục có tìm.

## Đẩy màn, sheet, toàn màn hay hộp thoại?

| Tình huống | Dùng | Vì sao |
|---|---|---|
| Đi sâu vào một mục (xem chi tiết) | **Đẩy màn** (push) có ‹ và vuốt quay lại | Người dùng đang duyệt; muốn quay lại đúng chỗ |
| Một việc ngắn trên đối tượng (ghi thu, đổi trạng thái, chọn, lọc) | **Sheet đáy** | Giữ ngữ cảnh phía sau; vuốt xuống là huỷ |
| Tạo / sửa đối tượng nhiều trường | **Toàn màn kiểu modal** (✕ + Lưu) hoặc sheet lớn | Tập trung, có điểm thoát rõ ràng |
| Hỏi lại trước việc hệ quả vừa / cao | **Hộp thoại** hệ thống nêu đối tượng + số tiền (cao: gõ để xác nhận) | Dừng lại đúng một lần; mức hệ quả: `16-mau.md` §1 |
| Nhập MỘT trường ngắn (mã, tên, số — "Nhập mã" khi quét, đổi tên) | **Hộp thoại** một ô + Huỷ / Xong | Nhanh, không rời ngữ cảnh; ≥ 2 trường → sheet. Hộp thoại chỉ cho hai việc: xác nhận hệ quả vừa / cao, hoặc nhập một trường ngắn |
| Chọn trong vài lựa chọn gắn với việc vừa làm (đóng phiếu: Xoá nháp / Lưu nháp) | **Action sheet** (đỏ trên, Huỷ dưới) | Nút nằm trong vùng ngón cái |
| Chọn một trong vài thao tác trên một nút | **Menu neo** ("…") | Nhanh, không rời màn |
| Báo kết quả, cho hoàn tác | **Toast** đáy: không nút tự ẩn 4–7 s; có nút ở lại đến khi bấm / đóng / rời màn | Không chặn |
| Thông tin hệ thống quan trọng (mất mạng, sắp hết hạn) | **Banner** trong màn | Còn đó đến khi hết lý do |
| Luồng nhiều bước (đăng ký / onboarding nhiều bước) | **Chuỗi màn** có thanh tiến độ / "Bước n/N", nút chính đáy, kết bằng màn xong có tóm tắt | Mỗi bước một quyết định. Thanh toán: theo gói ngành (ecom mặc định một trang) |

**Một sheet mỗi lúc** — việc trong sheet cần sheet khác → đóng sheet cũ rồi mở sheet mới (hoặc chuyển sang màn đẩy). Không mở hộp thoại từ trong hộp thoại. Nội dung dài, cần xem lâu (đánh giá, mô tả đầy đủ) không vào sheet → màn riêng.

## Quay lại và thoát

- Màn con luôn có ‹ (iOS) / ← (Android) hiển thị, kể cả khi cử chỉ hệ thống hoạt động.
- Sheet: Huỷ / ✕ trái (iOS), Xong / Lưu phải; + vuốt xuống + chạm lớp phủ + Back Android. **Mọi cách đóng làm cùng một việc**: đóng đúng lớp trên cùng.
- **Đóng khi có thay đổi**: ưu tiên tự lưu nháp → đóng không hỏi, mở lại có "Tiếp tục nháp". Không tự lưu được → action sheet: Xoá nháp (đỏ, trên) · Lưu nháp · Tiếp tục sửa (dưới). Chạm ngoài sheet có dữ liệu không được xoá dữ liệu. Chi tiết: `16-mau.md` §2.
- Modal toàn màn: ✕ trái, "Lưu" phải (form ngắn) hoặc nút chính đáy (form dài).
- **Android — predictive back** (bật mặc định từ Android 16): chỉ chặn Back khi đang có thay đổi chưa lưu (Flutter `PopScope(canPop: !dirty)`, Compose `BackHandler(enabled = dirty)`, RN `usePreventRemove(dirty)`); còn lại để hệ thống chạy hiệu ứng xem trước. Không dựng lời nhắc back tự chế. Up (← trên thanh) lên cấp cha; Back hệ thống lùi lịch sử — hai việc khác nhau.
- **Cửa một chiều** — sau khi thanh toán, sau khi gửi, sau khi đăng xuất, sau khi hoàn tất onboarding: không cho quay lại bước trước bằng ‹; thay màn (replace) chứ không đẩy.
- Quay lại phải giữ trạng thái: vị trí cuộn, chữ đã gõ trong ô tìm, bộ lọc đang áp, tab con đang chọn.

## Tab và trạng thái

- Đổi tab không trượt, không mất vị trí cuộn của tab kia (mỗi tab một ngăn xếp riêng).
- Chạm lại tab đang mở: lần 1 cuộn lên đầu, lần 2 về màn gốc của tab.
- Huy hiệu tab mặc định là chấm (có việc phải xử lý); số đếm đặt trong màn (chip, phân đoạn). Ngoại lệ có điều kiện: icon giỏ hàng mang số (+ tạm tính tuỳ chọn); đồng hồ đang chạy. Gói được chọn oval số kiểu HIG.
- Thanh tab hiện ở mọi khu vực (chỉ modal được che); không khoá / ẩn tab khi khu vực trống — vào tab rồi nói vì sao trống.
- **Màn con có khay đáy việc chính** (BottomDock: mua, ghi danh, thanh toán, lưu chứng từ, duyệt) → ẩn thanh tab trên màn đó. Màn con khác → giữ thanh tab. Gói ngành trỏ về luật này, không đặt luật riêng.

## Liên kết sâu và thông báo

- Mọi màn chi tiết có đường dẫn ổn định (`/orders/:id`); mở từ thông báo đẩy đến thẳng màn đó với ‹ quay về màn danh sách cha, không về màn trắng.
- Mở liên kết khi chưa đăng nhập: đăng nhập xong đi tiếp tới đích, không bỏ người dùng ở màn chủ.
- Không có quyền: màn "Không có quyền" nói cần quyền gì và hỏi ai, có lối quay về.

## Tìm kiếm trong kiến trúc

- Tìm trong một danh sách → ô tìm gắn dưới thanh trên của danh sách đó.
- Tìm toàn app (nhiều loại đối tượng) → một màn tìm riêng mở từ bệ phóng hoặc thanh trên, có tìm gần đây, gợi ý, kết quả nhóm theo loại.
- Không có cả hai cho cùng một thứ.

## Chọn kiểu thanh đáy (đo trên ~110 màn app doanh thu cao, 2025–2026)

| Kiểu | Khi nào | Số đo |
|---|---|---|
| **Viên thuốc nổi** (7/16 mẫu) | App mới, nội dung nhiều ảnh / thẻ; muốn nội dung chạy dưới thanh | Cao 60–66, cách mép 16–20, cách đáy 16 trên vùng an toàn |
| **Thanh phẳng tràn ngang** (8/16) | App dữ liệu dày, người dùng lớn tuổi, Android thuần | iOS 49 + vùng an toàn; Android M3 64 (M3E) / 80 + insets |
| **Viên thuốc + nút tròn riêng** (6 app) | Có một việc tạo / tìm dùng hằng ngày | Nút tròn cùng chiều cao viên thuốc, khe 8–12, nằm **ngoài** thanh |

- **Tab đang chọn**: iOS = icon đặc + nhãn, không ô nền; Android = chỉ báo viên M3 56 × 32 sau icon. Phân đoạn và chip có ngôn ngữ chọn riêng (chương 04 luật 4).
- **Thanh tab không chứa hành động.** Nút tạo nằm ngoài thanh (Fab phía trên, hoặc nút tròn riêng cạnh viên thuốc). Kiểu "2 tab + nút giữa" là lệch HIG — không dùng cho app mới.
- 6 tab là quá chật. Tab có nhãn (HIG, M3 khuyên); chỉ icon là lựa chọn của gói, chỉ trên viên thuốc nổi, không trên thanh phẳng.
- Danh sách dưới thanh: đệm đáy = phần thanh che (cao thanh + khe đáy) + vùng an toàn + 24 (thanh nổi 64 + khe 16 → 104 + vùng an toàn).

## Đầu trang

| Màn | Kiểu |
|---|---|
| Màn gốc của tab | Tiêu đề lớn `screen-title` canh trái; 1–2 nút icon bên phải |
| Màn con | ‹ trơn bên trái (ô tròn 40–44 chỉ khi nổi trên ảnh / bản đồ / video); tiêu đề 17 đậm vừa ở giữa, < 15 ký tự; bên phải icon hoặc chữ hành động. Gói cho phép tiêu đề lớn ở màn con → `screen-title` canh trái, thu về 17 khi cuộn |
| Modal toàn màn | ✕ trái (đúng chỗ ‹), tiêu đề giữa, "Lưu" phải |
| Sheet | iOS: Huỷ / ✕ trái · tiêu đề · Xong / Lưu phải (sheet không có nút lưu: ✕ trái, tiêu đề) |
| Bước onboarding | ‹ + thanh tiến độ cùng một hàng, không tiêu đề |

- Không nền thanh, không đường kẻ khi chưa cuộn. Khi cuộn: iOS 26+ dùng **hiệu ứng mép cuộn** (không nền đặc, không kẻ); nền đặc / kính + kẻ mảnh là phương án cho nền tảng cũ, Android (nền `surface-container`, không bóng) hoặc khi gói chọn.
- Trong một đầu trang mọi nút icon cùng kiểu và cùng cỡ; tối đa 2 icon bên phải, thêm nữa gom vào "…". Một hành động chính (Xong, Gửi) ở mép phải.
- Trên ảnh / bản đồ / video: ‹ và ✕ bắt buộc có ô tròn. ✕ luôn ≥ 3:1 — ✕ mờ xám ở paywall là mẫu xấu phổ biến, không chép.
- Nút phân đoạn chỉ đổi **cách xem cùng dữ liệu** (2–4 lựa chọn); không dùng để sang màn khác. > 4 lựa chọn → tab cuộn ngang.

## Ô tìm đặt ở đâu

| Tần suất tìm | Vị trí |
|---|---|
| Tìm là việc chính của app (ví, khám phá, trợ lý) | Ô tìm **dưới đáy** trong vùng ngón cái, hoặc nút tròn cạnh thanh tab |
| Lọc trong một danh sách dài | Ô tìm đầu nội dung, cuộn đi theo danh sách |
| Thỉnh thoảng | Icon kính lúp ở đầu trang → màn tìm |

Ô tìm cao 38–48, nền `fill`, không viền, kính lúp 17 trái; chữ gợi ý "Tìm + danh từ" ("Tìm khách hàng").
