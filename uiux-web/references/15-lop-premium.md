# 15 · Lớp premium

Premium là **làm kỹ hơn thứ đã có**: bề mặt trình duyệt, chiều sâu nhẹ, số liệu có chi tiết, vi tương tác có mục đích, khoảnh khắc đỉnh và màn kết thúc. Không thêm màu nhấn, chữ hay khối; không đổi thứ tự khối. Đọc khi: người dùng nói "premium hơn", "sang hơn", "làm kỹ", hoặc màn đã đạt chấm điểm và còn thời gian đánh bóng.

## 0. Điều kiện áp

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chỉ áp khi **hết lỗi mức ≥ 3** (→ 11): premium không chữa được màn sai khuôn hay thiếu trợ năng | 0 lỗi mức 3–4 | [chung] | Chuẩn | qđ 28; NN/g aesthetic-usability · B |
| Mỗi thứ thêm vào phải giữ mọi luật Sàn (tương phản, focus, đích bấm, giảm chuyển động) | — | [chung] | Sàn | 09 |
| Làm một lần trong thành phần hoặc token, không vá từng màn | — | [chung] | Chuẩn | qđ 28 |
| Thẩm mỹ làm người dùng **tưởng** dễ dùng hơn → không lấy cảm nhận đẹp làm bằng chứng dùng được; vẫn chấm bằng 11 | — | [chung] | Chuẩn | NN/g · B |

## 1. Bề mặt trình duyệt

Dấu hiệu rẻ nhất cho thấy trang được *dựng* chứ không *lắp*. Đặt một lần ở CSS gốc, theo token.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| `::selection` theo thương hiệu: nền `selected` (hoặc tint của `action`), chữ vẫn đạt 4.5:1 | 4.5:1 | [chung] | Hoàn thiện | E; WCAG 1.4.3 |
| `caret-color: var(--action)` trong ô nhập | — | [chung] | Hoàn thiện | E |
| Thanh cuộn: chỉ đổi màu (`scrollbar-color` theo `line-strong` / nền), **không** animate `scrollbar-color` (lỗi nháy WebKit 311752), con trượt đạt ≥ 3:1 với **cả rãnh lẫn nền khung** (macOS overlay scrollbar có rãnh trong suốt); không đặt `scrollbar-width: thin \| none` khi thiếu lối cuộn thay thế; bọc fallback `::-webkit-scrollbar` trong `@supports not (scrollbar-color: auto)`; `scrollbar-gutter: stable` cho vùng hay đổi chiều cao để bố cục không xô | ≥ 3:1 | [chung] | Hoàn thiện | CSS Scrollbars / modern-web-guidance · C |
| Vòng focus mang màu thương hiệu qua token `focus`, vẫn ≥ 2px và 3:1 (→ 09 §6) | 2px · 3:1 | [chung] | Chuẩn | WCAG 1.4.11 |
| Link gạch chân có `text-underline-offset` và `text-decoration-thickness` đặt riêng, không dùng mặc định trình duyệt | offset ~0.15–0.2em (quy ước · E) | [mkt] [nd] | Hoàn thiện | E |
| Số so cột, số đổi giá trị (đồng hồ đếm, tổng tiền, bảng): `font-variant-numeric: tabular-nums`; kiểm phông thật có hỗ trợ | — | [chung] | Chuẩn | qđ 9 |
| `accent-color` cho checkbox / radio / range gốc (kiểm tương phản dấu ✓ trên Safari — Safari giữ ✓ trắng ở Sáng / đen ở Tối và tự đổi nền accent); `color-scheme: light dark` để control gốc đổi theo theme | — | [chung] | Hoàn thiện | qđ 14; modern-web-guidance · C |
| `user-select: none` **chỉ** dùng cho chrome / tay nắm kéo — **cấm** đặt lên văn bản nội dung (chặn sao chép, dịch, công cụ hỗ trợ) | 0 lên nội dung | [chung] | Chuẩn | modern-web-guidance · C |
| Gợi ý còn cuộn tiếp (scrollability affordance): **mờ mép (fade)** bằng mask + scroll-driven (`no-clip subtract` để không cắt vòng focus) cho hàng ngang (tab, chip, carousel) hoặc nền có hình; **bóng mép (shadow)** bằng `container-type: scroll-state` (`scrollable`) cho danh sách / bảng / form dọc gắn thanh cố định; chỉ hiện đúng phía còn cuộn, ẩn thanh cuộn thì gợi ý phải đạt ≥ 3:1 | ≥ 3:1 khi ẩn thanh cuộn | [chung] | Hoàn thiện | WCAG 1.4.11 · A; modern-web-guidance · C |
| Tiêu đề dính theo trạng thái: dùng `@container <tên> scroll-state(stuck: top)` (chỉnh phần tử con, không chỉnh chính container); đặt `overflow-anchor: none` ở cha trực tiếp nếu chiều cao đổi khi dính | — | [chung] | Hoàn thiện | CSS Conditional 5 · C |
| Tiêu đề dùng `text-wrap: balance`, đoạn văn dùng `text-wrap: pretty` (cấm đặt trên `*`, tránh `balance` trên hộp có viền / nền → 05 §2) | — | [mkt] [nd] | Hoàn thiện | CSS Text 4 · C |

## 2. Chiều sâu nhẹ

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi bề mặt chọn **một**: viền `line` HOẶC bóng `elev-*`, không cả hai | — | [chung] | Chuẩn | qđ 27 → 14 |
| Bóng có offset + blur mềm, chỉ cho thứ nổi thật (menu, popover, dialog, thẻ kéo được); nền phẳng dùng bậc `surface-1/2/3` | `elev-1…3` | [chung] | Chuẩn | D |
| Nền tối: tắt bóng, thay bằng viền mảnh / bậc sáng (qđ 14) | — | [chung] | Chuẩn | qđ 14 |
| Không glow, không bóng màu, không viền sáng kiểu kính trên thẻ / nút | — | [chung] | Chuẩn | → 14 §2 |

## 3. Chi tiết số liệu

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Tổng đầu nhóm: bên phải tiêu đề nhóm hiện tổng của nhóm (tiền, số lượng), `tabular-nums`, chữ phụ | — | [app] | Hoàn thiện | qđ 28 |
| Mọi tổng hiển thị phải **cộng đúng** với các dòng đang hiện (kể cả khi lọc); không cộng được thì không hiện | 0 sai lệch | [app] | Sàn | hạng Sàn: sai số liệu |
| Đơn vị ở tiêu đề cột; cạnh số thì đơn vị / ký hiệu tiền nhỏ hơn và `ink-muted`; số vẫn đủ, không rút gọn (qđ 26) | — | [chung] | Chuẩn | qđ 9, 26 |
| Delta KPI: → 06 §3 (dấu ± / ▲▼, màu theo tốt / xấu, 0 xám) + `thanh-phan.md` §KpiCard ("mới" khi tăng từ 0) | — | [app] | Sàn | → 06 §3 · qđ 11 |
| Số 0 hiện "0"; thiếu dữ liệu hiện "—", không để trống | — | [chung] | Chuẩn | D |
| Số đổi giá trị giữ nguyên bề rộng (tabular), cột thập phân thẳng hàng | — | [chung] | Hoàn thiện | E |
| Không đếm số chạy cho tiền thật hay số dư; đếm chỉ cho số trang trí ở [mkt], và tắt khi giảm chuyển động | — | [chung] | Chuẩn | E (nguồn gu đã bị hạ khi gộp) |

## 4. Vi tương tác có mục đích

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi vi tương tác trả lời được "trạng thái nào vừa đổi?"; không trả lời được thì bỏ | — | [chung] | Chuẩn | NN/g · B (H1) |
| **Phép bỏ đi**: tắt hiệu ứng, trải nghiệm có kém đi không? Không ai nhận ra → bỏ | — | [chung] | Chuẩn | E |
| Vẫn dễ chịu ở lần thứ 100; không bắt người dùng chờ hiệu ứng mới làm được việc | — | [chung] | Chuẩn | E |
| Phản hồi nhấn nhỏ: `scale(0.98)` hoặc `translateY(1px)`; thời lượng, easing, giảm chuyển động: → 07 | — | [chung] | Hoàn thiện | qđ 24 |
| "Wow" của [app] nằm ở cảm giác: lưu lạc quan có hoàn nguyên, bảng lớn cuộn mượt, lọc không giật, lớp phủ mở từ đúng nút bấm | — | [app] | Hoàn thiện | E |
| Delight đặt ở khoảnh khắc đáng: lần đầu, hoàn thành, khôi phục sau lỗi, thành thạo | — | [chung] | Hoàn thiện | E |

## 5. Peak-end: khoảnh khắc đỉnh và màn kết thúc

Trải nghiệm được nhớ theo **đỉnh + cuối**; trải nghiệm xấu nhớ lâu hơn (peak-end · B/D).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi luồng chính gọi tên **một** khoảnh khắc đỉnh (gửi đơn, ghi thu, đóng kỳ, nộp bài, đăng ký xong, mua xong) | 1 / luồng | [chung] | Chuẩn | Laws of UX peak-end · B/D |
| Kết thúc luồng đỉnh có màn / khối thành công riêng, không chỉ toast: tóm tắt việc vừa xong (đối tượng + số tiền / số lượng), **một** nút chính cho bước tiếp theo, lối quay lại danh sách | — | [chung] | Chuẩn | B/D |
| Chỉ hiện thành công khi request thật đã thành công (qđ 23) | — | [chung] | Sàn | qđ 23 |
| Việc lặp hằng ngày (lưu, sửa một ô) thì thành công im lặng; không confetti, không toast ăn mừng (→ 14 §2) | — | [app] | Chuẩn | E |
| Màn lỗi và khôi phục là "đỉnh âm": nói rõ chuyện gì, dữ liệu còn không, một nút sửa (→ 08) | — | [chung] | Chuẩn | B |
| [mkt]: màn cảm ơn sau đăng ký / mua nói bước tiếp theo cụ thể (email gửi tới đâu, khi nào) | — | [mkt] | Chuẩn | D |
| [mkt]: đúng **một** điểm nhìn lần hai mỗi trang (một con số lớn, một ảnh tràn mép, một lần đổi chất liệu) và nó phải giúp thứ tự quét | 1 / trang | [mkt] | Hoàn thiện | E |

## 6. Đề xuất nâng cấp: identity lock + 3 biến thể

Khi người dùng hỏi "làm đẹp hơn / premium hơn" cho một màn đã có:

1. **Identity lock**: viết một câu ghi giá trị thật đang có: nền + token `action`, phông, topology (điều hướng ở đâu, khuôn nào), xử lý bề mặt (viền hay bóng, bo), giọng chữ. Ví dụ: "Nền sáng trung tính, `action` xanh, phông có dấu Việt, sidebar trái + bảng, viền mảnh không bóng, giọng ngắn". Ba biến thể đều giữ câu này.
2. **3 biến thể theo 3 trục khác nhau**, chọn trong 6 trục: phân cấp · topology · hệ chữ · chiến lược màu · mật độ · phân rã cấu trúc. [app] chỉ đi các trục trong phần gói được quyết (→ 13): thường là phân cấp, mật độ, chi tiết số liệu; topology của màn đang chạy chỉ đổi khi người dùng yêu cầu.
3. **Nheo mắt giữa các biến thể**: hai biến thể có mô tả một dòng "vần nhau" thì làm lại một cái. Khác màu phải khác chiến lược, không phải ba sắc độ của cùng một màu.
4. **Chỉ phá identity lock khi người dùng yêu cầu làm lại từ đầu.** Lúc đó đi theo bước khám phá ở 12, không đi ở đây.
5. Đặt ba biến thể cạnh bản đang chạy (mỗi biến thể một file thân màn, ghép bằng `dung-artifact.mjs`), ghi phần thêm khối / đổi bố cục vào "Cần chốt", **chờ duyệt** (→ 12).
6. **Ba phép tự kiểm giữ bản sắc (không rơi về mẫu chung)**:
   - *Dồn táo bạo vào một điểm chữ ký (Signature moment)*: hệ thống gánh điều hướng và control quen thuộc; bản sắc tập trung vào màu, chữ hiển thị, hình ảnh, giọng văn và **1 điểm nhớ duy nhất** thuộc về sản phẩm.
   - *Tự kiểm "có dán sang sản phẩm khác được không?"*: nếu bản đề xuất vẫn khớp nguyên xi cho một sản phẩm khác cùng ngành → quá chung chung, điều chỉnh lại.
   - *Phép lột trần & bỏ 1 phụ kiện*: tưởng tượng gỡ hết mọi chi tiết trang trí (*Deference*), chỉ giữ lại thứ chứng minh được vai trò; trước khi chốt, hỏi xem có thể bỏ đi 1 phụ kiện mà không mất gì không.

## 7. Chụp lại và so trước / sau

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chụp trước và sau ở cùng khổ (1440 · 768 · 390), cùng theme, cùng dữ liệu, bằng `scripts/chup-do.*` | — | [chung] | Chuẩn | qđ 17, 32 |
| Chấm cả hai bằng 11: bản sau phải hơn ở tiêu chí nhắm tới và không thua ở tiêu chí nào; qua kiểm nheo mắt 8px / 20px | — | [chung] | Chuẩn | qđ 29 |
| Đo lại INP / CLS trên máy yếu sau khi thêm chuyển động hoặc bóng (→ 10 §7) | — | [chung] | Chuẩn | qđ 24 |

Thêm gì hay hỏng gì:

| Thêm | Hay hỏng | Sửa |
|---|---|---|
| Tổng đầu nhóm | Cộng sai khi lọc; tiêu đề nhóm xuống dòng ở 390 | Tính từ dữ liệu đang hiện; cho tổng xuống dòng dưới tiêu đề, không cắt |
| `tabular-nums` | Phông không có tính năng → không đổi gì | Kiểm bằng ảnh; đổi phông số hoặc bỏ |
| `::selection` màu | Chữ được chọn dưới 4.5:1 ở theme tối | Đặt riêng cho Tối |
| Thanh cuộn đổi màu | Mất tương phản ở `forced-colors`; Firefox khác Chrome | Chỉ `scrollbar-color`; kiểm hai trình duyệt |
| Bóng thẻ | Thành viền + bóng cùng lúc; bóng đen trên nền tối | Một trong hai; tắt bóng ở Tối |
| Vi tương tác | Giật trên máy yếu; chạy cả khi giảm chuyển động | Chỉ `transform` / `opacity`; nhánh `prefers-reduced-motion` (→ 07) |

## Không phải premium

- Gradient, glow, glass, bóng màu "cho sang" (→ 14).
- Thêm màu thứ hai, thêm chữ phụ "cho rõ", thêm dải ô số.
- Rút gọn tiền (12,5tr) cho vừa chỗ.
- Hiệu ứng nảy, xoay, lắc; đếm số mỗi lần dựng lại.
- Đổi bố cục / điều hướng dưới danh nghĩa đánh bóng.

## Soát nhanh

- Hết lỗi mức ≥ 3 rồi mới làm.
- Bề mặt trình duyệt: selection, caret, thanh cuộn (chỉ màu), focus thương hiệu, gạch chân, `tabular-nums`.
- Viền HOẶC bóng; Tối tắt bóng.
- Tổng đầu nhóm cộng đúng; đơn vị nhỏ, số đủ; 0 là "0", thiếu là "—".
- Mỗi vi tương tác qua phép bỏ đi.
- Một khoảnh khắc đỉnh mỗi luồng có màn kết thúc riêng; việc hằng ngày thành công im lặng.
- Đề xuất: identity lock + 3 biến thể khác trục; chụp và chấm lại trước / sau.
