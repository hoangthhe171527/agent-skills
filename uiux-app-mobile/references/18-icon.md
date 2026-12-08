# Icon — bộ theo nền tảng, cỡ, đang chọn, trợ năng

Một bộ icon cho cả app, cùng nét / cỡ / phong cách; icon khớp chữ cạnh nó và đọc được với trình đọc màn hình. Bộ icon là quyết định gói #6 (chương 13).

Đọc khi: app mới chưa chọn bộ, thêm icon vào màn / thanh tab, icon đang chọn, nút chỉ có icon, trộn SF Symbols với Material, cần tên icon cho một khái niệm nghiệp vụ.

Bản web (bảng so sánh 6 bộ, giấy phép, Lucide 1.x đổi tên): `uiux-web/references/17-icon.md`.

## 1. Chọn bộ theo nền tảng

| Bộ | Nền | Biến thể | Giấy phép | Khi chọn |
|---|---|---|---|---|
| **SF Symbols** | chỉ iOS / iPadOS / macOS gốc (SwiftUI, UIKit) | outline, **fill**, slash, enclosed; 9 weight; 3 scale; 4 rendering mode | chỉ trên nền tảng Apple; **cấm** dùng (hoặc hình na ná) trong icon app, logo, thương hiệu | app chỉ iOS viết SwiftUI / UIKit |
| **Material Symbols** (Rounded / Outlined) | Android, Flutter, web | **FILL 0–1**, wght 100–700, GRAD −25…200, opsz 20–48 | Apache 2.0 | Android gốc; Flutter muốn có fill thật |
| **Phosphor** | Flutter, React Native, web | 6 weight gồm **Fill** | MIT | app đa nền một mã cần outline + fill cùng bộ |
| **Lucide** | Flutter, React Native, web | chỉ outline | ISC | app đa nền khớp web dùng Lucide — tab phải xử lý đang chọn khác (§4) |

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Một bộ cho cả app | Icon cùng cấp (thanh tab, một danh sách, lưới ứng dụng) cùng bộ, cùng nét, cùng cỡ | HIG Icons · C |
| Một mã cho hai OS (Flutter / RN) → một bộ cho cả hai | Không trộn SF Symbols (chỉ Apple) với Material; không dùng SF Symbols trên Android | HIG SF Symbols (giấy phép) · A |
| Có web cùng sản phẩm → cùng ánh xạ khái niệm → icon | Khác bộ thì giữ cùng ẩn dụ (cùng "Kho" = nhà kho) | SKILL.md bước 2 |
| SF Symbols theo phiên bản OS | Symbol mới chỉ có trên OS cùng năm trở lên → kiểm OS tối thiểu của app | HIG SF Symbols · C |
| Không emoji, không PNG làm icon giao diện | Vector (SF Symbols, font icon, SVG / Vector Drawable) | HIG · C |

## 2. SF Symbols (iOS)

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Weight khớp chữ | Một trong 9 weight (ultralight → black) tương ứng độ đậm San Francisco của chữ kề bên | HIG SF Symbols · C |
| Scale để đổi độ nhấn | small / medium (mặc định) / large — đổi độ nhấn mà không phá khớp weight; theo cap height chữ | HIG · C |
| Rendering mode | **Monochrome** mặc định; **Hierarchical** khi cần chiều sâu (một màu, nhiều độ mờ); **Palette** ≥ 2 màu theo lớp; **Multicolor** chỉ khi màu nội tại mang nghĩa (`trash.slash` đỏ = mất dữ liệu). Dùng màu hệ thống / token để tự theo Tối + tăng tương phản; kiểm từng chỗ ở cỡ nhỏ | HIG · C |
| Biến thể theo chỗ | Outline: thanh công cụ, danh sách, cạnh chữ. **Fill: thanh tab, swipe action, đang chọn**. Slash: không khả dụng. Enclosed: rõ hơn ở cỡ nhỏ. Thanh tab / thanh công cụ hệ thống **tự chọn** fill / outline — không tự đổi | HIG · C |
| Variable color | Chỉ để báo mức thay đổi (âm lượng, sóng, tiến độ), không để tạo chiều sâu | HIG · C |
| Hiệu ứng (bounce, pulse, replace…) | Một lần cho phản hồi việc vừa làm; lặp chỉ khi đang có hoạt động (ghi âm, kết nối); tắt khi Giảm chuyển động (chương 06) | HIG · C |

## 3. Material Symbols (Android, Flutter)

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Đang chọn = FILL 1 | Chưa chọn FILL 0; chuyển 0 → 1 được phép chuyển động `dur-base` | Google Fonts Material Symbols · C |
| `opsz` = cỡ hiển thị | 20 / 24 / 40 / 48 để nét tự bù khi phóng | C |
| `wght` khớp chữ | 400 với chữ thân; 500–600 với nhãn đậm | C |
| `GRAD −25` ở Tối | Icon sáng trên nền tối đỡ chói, không đổi kích thước | C |
| Flutter | `Icon(Symbols.home, fill: 1, weight: 400, grade: 0, opticalSize: 24)` (gói `material_symbols_icons`; `Icon` có sẵn tham số `fill` / `weight` / `grade` / `opticalSize`) | E (chưa chạy thử) |
| Android gốc | Vector Drawable qua Vector Asset Studio, không font khi chỉ dùng vài icon | C |

## 4. Cỡ, vùng chạm, thanh tab

| Chỗ | Cỡ icon | Vùng chạm | Ghi chú |
|---|---|---|---|
| Trong dòng, cạnh chữ 13–15 | 20 | dòng ≥ 44 / 48 | căn giữa dọc với dòng chữ đầu |
| Thanh trên, nút icon trong thân | 22–24 (`size-icon` gói tham chiếu 22) | **≥ 44 (iOS) / 48 (Android)** dù icon 24 | bọc đệm, không phóng icon cho đủ vùng chạm |
| Thanh tab | 24–28 (`size-icon-tab` gói tham chiếu 26; M3 nav bar 24) | cả ô tab | nhãn bắt buộc (chương 01) |
| Nút +, nút chính có icon | 24 | ≥ 56 | — |
| Trạng thái trống, ô ứng dụng | 32–48 | — | không đứng thay câu chữ |

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Thanh tab: chưa chọn **outline** + nhãn `muted`; chọn **filled** + nhãn đậm | Đã ở chương 01 / 10 — chương này chỉ thêm: bộ không có fill (Lucide) → dùng bộ có fill cho tab (Phosphor / Material Symbols), hoặc tự vẽ bản fill khớp nét; nét đậm hơn (2 → 2.4) chỉ là cách tạm | HIG + M3 · D |
| Nét đều cả bộ | Icon nét: 1.5–2 ở cỡ 24 (gói tham chiếu: chọn nét 2.1 ở tab) — không trộn độ nét trong một thanh | HIG + Lucide · D |
| Một chỗ một cỡ | Cùng vị trí (thanh trên, dòng, tab) cùng cỡ trong cả app | Carbon · C |
| Icon cạnh chữ phóng theo cỡ chữ hệ thống | iOS: SF Symbols trong `Label` / chữ tự phóng; Flutter / RN: nhân cỡ icon theo hệ số chữ cho icon nằm trong dòng chữ (không cho icon thanh tab) | HIG Dynamic Type · C; E (Flutter) |
| Căn quang học với dòng chữ | Dòng nhiều hàng (2–3 dòng): căn icon giữa theo **cap-height dòng đầu**, không căn giữa cả khối chữ; icon bất đối xứng (▶, ›) dịch quang học +1–2px; chừa khoảng dọc cho dấu tiếng Việt | HIG + modern-web-guidance · C |

## 5. Trợ năng

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Icon đứng một mình có nhãn = **hành động** | "Xoá đơn", không "thùng rác". Flutter `Semantics(label:)` / `IconButton(tooltip:)`; SwiftUI `.accessibilityLabel`; Compose `contentDescription`; RN `accessibilityLabel` | WCAG 1.1.1, 4.1.2 · A |
| Icon trang trí ẩn | Flutter `ExcludeSemantics`; SwiftUI `.accessibilityHidden(true)`; Compose `contentDescription = null`; RN `accessible={false}` | WCAG 1.1.1 · A |
| Icon mang nghĩa đạt tương phản | Sàn 3:1 với nền kề; khuyên 4.5:1 như chữ (Carbon); hc ≥ 4.5 | WCAG 1.4.11 · A; Carbon · C |
| Đang chọn không chỉ bằng màu | Đổi hình (outline → fill) + nhãn đậm / chỉ báo | WCAG 1.4.1 · A |
| Icon đơn độc chỉ cho việc quen | đóng, tìm, thêm, sửa, xoá, chia sẻ, "…"; việc hiếm → icon + chữ | NN/g · B; HIG · C |
| Icon có hướng lật khi RTL; hình người trung tính | Mũi tên tiến / lùi, gửi | HIG · C |

## 6. Icon theo nghiệp vụ

Bảng 13 nhóm (tên Lucide + Material Symbols đã kiểm): `uiux-web/references/icon-nghiep-vu.md`. Thêm cột **SF Symbols** cho hai nhóm hay gặp trên iOS. † = có trong bảng "Standard icons" của HIG (kiểm 27/11/2026); còn lại theo quy ước tên SF Symbols, **chưa kiểm bằng app SF Symbols** — tên có thể đổi theo bản (vd `doc.on.doc` → `document.on.document`).

**Chung**

| Khái niệm | Lucide | Material Symbols | SF Symbols |
|---|---|---|---|
| Trang chủ | `house` | `home` | `house` |
| Tìm | `search` | `search` | `magnifyingglass` † |
| Cài đặt | `settings` | `settings` | `gearshape` |
| Menu | `menu` | `menu` | `line.3.horizontal` |
| Thêm tuỳ chọn (…) | `ellipsis` | `more_horiz` | `ellipsis` † |
| Tạo mới | `plus` | `add` | `plus` † |
| Sửa | `pencil` | `edit` | `pencil` † |
| Xoá | `trash` | `delete` | `trash` † |
| Đóng | `x` | `close` | `xmark` † |
| Hoàn tác | `undo-2` | `undo` | `arrow.uturn.backward` † |
| Quay lại | `chevron-left` | `arrow_back` | `chevron.left` |
| Lọc | `funnel` | `filter_list` | `line.3.horizontal.decrease` † |
| Sắp xếp | `arrow-up-down` | `sort` | `arrow.up.arrow.down` |
| Tải xuống · tải lên | `download` · `upload` | `download` · `upload` | `square.and.arrow.down` · `square.and.arrow.up` † |
| Chia sẻ | `share-2` | `share` | `square.and.arrow.up` † |
| Sao chép | `copy` | `content_copy` | `document.on.document` † |
| Làm mới | `refresh-cw` | `refresh` | `arrow.clockwise` |
| Lịch | `calendar` | `calendar_today` | `calendar` † |
| Thông báo | `bell` | `notifications` | `bell` |
| Thông tin | `info` | `info` | `info.circle` |
| Cảnh báo | `triangle-exclamation-point` | `warning` | `exclamationmark.triangle` |
| Lỗi | `circle-exclamation-point` | `error` | `exclamationmark.circle` |
| Thành công | `circle-check` | `check_circle` | `checkmark.circle` † |
| Trợ giúp | `circle-question-mark` | `help` | `questionmark.circle` |
| Hồ sơ / avatar | `circle-user` | `account_circle` | `person.crop.circle` † |
| In | `printer` | `print` | `printer` † |
| Thư mục | `folder` | `folder` | `folder` † |
| Khoá | `lock` | `lock` | `lock` |
| Hiện · ẩn | `eye` · `eye-off` | `visibility` · `visibility_off` | `eye` · `eye.slash` |

**Giao tiếp**

| Khái niệm | Lucide | Material Symbols | SF Symbols |
|---|---|---|---|
| Tin nhắn | `message-circle` | `chat_bubble` | `bubble.left` |
| Hội thoại | `messages-square` | `forum` | `bubble.left.and.bubble.right` |
| Thư | `mail` | `mail` | `envelope` |
| Gọi · gọi video | `phone` · `video` | `call` · `videocam` | `phone` · `video` |
| Gửi | `send` | `send` | `paperplane` |
| Đính kèm | `paperclip` | `attach_file` | `paperclip` † |
| Biểu cảm | `face-slightly-smiling` | `mood` | `face.smiling` |
| Ghi âm | `mic` | `mic` | `mic` |
| Hộp thư đến | `inbox` | `inbox` | `tray` |
| Trả lời | `reply` | `reply` | `arrowshape.turn.up.left` |
| Thông báo chung | `megaphone` | `campaign` | `megaphone` |

Thanh tab iOS dùng bản `.fill` của cùng tên khi chọn (hệ thống tự chọn với `TabView`). Một khái niệm một icon trong cả app; một icon một khái niệm trong một màn.

## Soát nhanh

- Một bộ cho cả app; Flutter / RN không trộn SF Symbols với Material; khớp web nếu có.
- SF Symbols: weight khớp chữ, scale đổi độ nhấn, Monochrome / Hierarchical là mặc định; không dùng trong icon app / logo.
- Material Symbols: FILL 1 = đang chọn, opsz = cỡ, GRAD −25 ở Tối.
- Cỡ 20 dòng · 22–24 thanh trên · 24–28 tab; vùng chạm ≥ 44 / 48 dù icon 24.
- Tab: outline chưa chọn, filled chọn, có nhãn; Lucide thiếu fill → bộ khác cho tab.
- Icon một mình có nhãn hành động; icon trang trí ẩn; icon mang nghĩa ≥ 3:1 (khuyên 4.5:1).
- Tên icon nghiệp vụ lấy từ `uiux-web/references/icon-nghiep-vu.md`; SF Symbols không † thì kiểm bằng app SF Symbols trước khi dùng.
