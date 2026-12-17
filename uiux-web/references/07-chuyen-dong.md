# 07 · Chuyển động

Chuyển động chỉ để báo trạng thái, nối nguyên nhân với kết quả, chỉ chỗ vừa đổi — không trang trí (qđ 24).
Đọc khi: thêm transition / animation; mở lớp phủ; chuyển trang; hiệu ứng cuộn; rà máy giật, nóng.

## 1. Khi nào có chuyển động

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi chuyển động trả lời được "báo điều gì?" (trạng thái, nguồn gốc lớp phủ, chỗ thay đổi, đang chạy); không trả lời được → bỏ | — | [chung] | Chuẩn | ≥ 3 nguồn · D |
| [app]: không dàn dựng lúc tải trang; chỉ vi tương tác + mở / đóng lớp phủ + thay đổi tại chỗ | — | [app] | Chuẩn | D |
| [mkt]: tối đa một khoảnh khắc chuyển động chính mỗi trang; không dùng cùng một kiểu xuất hiện cho mọi section | 1 | [mkt] | Hoàn thiện | E |
| Thêm / xoá / sắp lại mục trong danh sách có chuyển tiếp ngắn để mắt theo được (không tải lại cả vùng) | — | [app] | Hoàn thiện | E |
| Nội dung hiện sẵn khi script lỗi / chưa chạy: ẩn để reveal chỉ dưới class do JS gắn, hoặc dùng `@starting-style` | — | [chung] | Sàn | D (nội dung mất) |
| Cấm: con trỏ tuỳ biến, chiếm cuộn (scroll hijack), preloader / bộ đếm giả, chữ gõ / xáo, marquee tự cuộn, parallax mạnh | 0 | [chung] | Chuẩn | ≥ 4 nguồn · D |
| Chấm nhấp nháy chỉ cho dữ liệu sống thật (đang ghi âm, đang trực tuyến) | — | [chung] | Chuẩn | E |

## 2. Thuộc tính được animate

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chỉ animate `transform` và `opacity` cho chuyển động không gian | 2 thuộc tính | [chung] | Chuẩn | ≥ 7 nguồn · D · qđ 24 |
| Cấm animate `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, `inset`, `gap`, `flex-basis` | 0 | [chung] | Chuẩn | D · qđ 24 |
| Cấm `transition: all`; liệt kê đúng thuộc tính | 0 | [chung] | Chuẩn | D · qđ 24 |
| Thuộc tính paint (`color`, `background-color`, `border-color`, `box-shadow`, `filter`) chỉ cho phần tử nhỏ, cục bộ (nút, chip, ô) | — | [chung] | Chuẩn | D |
| Mở / gập chiều cao: `grid-template-rows: 0fr → 1fr`, hoặc `interpolate-size: allow-keywords` / `calc-size()` (và `<details>::details-content` cho accordion, có giá trị fallback; không nội suy trực tiếp giữa hai từ khoá khác nhau); không animate `height: auto` bằng JS đo mỗi frame | — | [chung] | Chuẩn | CSS Values 5 · C |
| Đổi vị trí phần tử: FLIP (đo một lần → animate `transform`); không xen đọc / ghi layout trong cùng frame | — | [chung] | Chuẩn | D |
| Không animate biến CSS dùng cho transform / opacity / vị trí, không animate biến được kế thừa xuống cây lớn | — | [chung] | Chuẩn | E |
| Vạch chỉ báo tab dời bằng `translateX` + `scaleX`, không đổi `width` / `left` | — | [chung] | Chuẩn | E |
| Focus ring xuất hiện tức thì, không animate; phần tử có `clip-path` hoặc `mask-image` vẽ vòng focus trên cha không bị cắt | 0 ms | [chung] | Chuẩn | WCAG 2.4.7 · A; modern-web-guidance · C |

## 3. Thời lượng

| Loại | Token | [app] | [mkt] | Ghi chú |
|---|---|---|---|---|
| Đổi màu / nền khi hover, nhấn | `dur-instant`–`dur-fast` | 100–150 | 150 | Phản hồi ≤ 150 (qđ 24) |
| Transform phản hồi (nhấn `scale`, ✓ tick, núm switch) | `dur-fast`–`dur-base` | 150–200 | 200 | ≤ 200 (qđ 24) |
| Tooltip, menu thả, popover, combobox mở | `dur-fast`–`dur-base` | 150–200 | 200 | |
| Modal, side panel, alert dialog mở | `dur-base`–`dur-slow` | 200–250 | 250–300 | qđ 24 |
| Toast vào | `dur-base` | 200 | 200 | |
| Accordion, mở rộng hàng | `dur-base` | 200 | 250 | |
| Chuyển trang / view (View Transitions) | `dur-base` / `dur-page` | 150–250 | 300–500 | Cảnh lớn [mkt] ≤ 800 |
| Reveal khi cuộn | `dur-slow`–`dur-page` | — | 300–400 | Lệch y 8–16px |
| Thoát | ≈ 60–70% lúc vào | | | Modal vào 250 → thoát ~160 |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Phản hồi thao tác bắt đầu ≤ 100 ms sau khi nhấn | 100 ms | [chung] | Chuẩn | NN/g response times · B |
| Không phần tử UI nào chuyển động ≥ 1.000 ms (trừ chỉ báo tiến độ) | < 1 s | [chung] | Chuẩn | D |
| Thời lượng chỉ lấy từ token `dur-*` | — | [chung] | Chuẩn | qđ 24 |

## 4. Easing

| Tình huống | Token | Mặc định (`token.md`; gói được đổi) |
|---|---|---|
| Vào màn, mở lớp phủ, phản hồi | `ease-out` | `cubic-bezier(0.2, 0, 0, 1)` |
| Rời hẳn khỏi màn (đóng, xoá) | `ease-in` | `cubic-bezier(0.4, 0, 1, 1)` |
| Đổi chỗ trong màn, bật ↔ tắt | `ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Tiến độ, spinner quay, kéo theo cuộn | `linear` | — |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không dùng `ease` mặc định; mọi easing qua token | — | [chung] | Chuẩn | D |
| Không bounce / elastic / overshoot trên trạng thái UI [app]; ở [mkt] / vi tương tác vật lý được dùng hàm `linear(…)` (Baseline Widely Available, viết sau dòng `cubic-bezier` dự phòng, **không** dùng `linear()` có overshoot lên `opacity` để tránh nháy) | 0 ([app]) | [chung] | Chuẩn ([app]) · Hoàn thiện (`linear()`) | CSS Easing 2 · C |

## 5. Vào / thoát · so le · liên tiếp · vòng lặp

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lớp phủ mở từ phía nút kích (menu, popover mọc từ mép nút; panel trượt từ cạnh nó đứng); modal: nền fade + hộp `scale(0.96 → 1)` + fade. Với `<dialog>` / `[popover]` gốc: dùng `@starting-style` + `overlay` + `transition-behavior: allow-discrete` (**viết ở dòng riêng sau** shorthand `transition:`, tránh trình duyệt cũ bỏ cả rule; Firefox bug 1882408 → `phu-luc-nen-tang-web-hien-dai.md`) | 0.96 | [chung] | Hoàn thiện | CSS Transitions 2 · C |
| Thoát nhanh hơn vào (≈ 60–70%) | 60–70% | [chung] | Chuẩn | qđ 24 |
| Quãng dịch chuyển nhỏ: hover ≤ 2px, nhấn `scale(0.98)` / `translateY(1px)`, reveal 8–16px | ≤ 16px | [chung] | Hoàn thiện | D |
| Mờ dần không dừng lơ lửng ở opacity thấp: hoặc ẩn hẳn, hoặc ≥ 0.2 | — | [chung] | Hoàn thiện | E |
| So le chỉ cho một danh sách đang xuất hiện: 30–50 ms / mục (danh sách > 10 mục 20–40 ms), tổng trễ ≤ 500 ms; mục ngoài màn đầu không trễ | 30–50 ms · ≤ 500 ms | [chung] | Chuẩn | qđ 24 |
| Đổi trạng thái liên tiếp (mở – đóng – mở nhanh): huỷ / đảo animation đang chạy từ vị trí hiện tại, đặt trạng thái cuối trực tiếp; logic không phụ thuộc mù quáng vào `transitionend` / `animationend` (khi cần đồng bộ với WAAPI, kiểm `el.getAnimations().length === 0` hoặc `event.animation`) | — | [chung] | Sàn | qđ 24 (sai trạng thái); Web Animations · C |
| Animation không chặn thao tác: bấm được ngay trong lúc lớp phủ đang mở / đóng | — | [chung] | Chuẩn | D |
| Vòng lặp chỉ cho chỉ báo đang chạy (spinner, skeleton); dừng khi ra khỏi màn (IntersectionObserver) và khi tab ẩn (`visibilitychange`) | — | [chung] | Chuẩn | qđ 24 |
| Chuyển động tự chạy > 5 s, hoặc tự cập nhật liên tục, có nút Tạm dừng thấy được | 5 s | [chung] | Sàn | WCAG 2.2.2 · A |
| Không nhấp nháy > 3 lần / giây | 3 | [chung] | Sàn | WCAG 2.3.1 · A |
| Số tiền / số liệu sổ sách không "chạy số"; KPI tổng quan được chạy từ giá trị cũ ≤ 400 ms, live region chỉ đọc giá trị cuối | ≤ 400 ms | [app] | Hoàn thiện | E |

## 6. Cuộn

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không nghe sự kiện `scroll` / đọc `scrollY` để dẫn animation; dùng `animation-timeline: view()` / `scroll()` + `animation-range` (**bọc cả rule và `@keyframes` trong `@supports (animation-timeline: scroll())`** để trình duyệt chưa hỗ trợ không đứng yên ở khung `to`) hoặc IntersectionObserver | 0 listener | [chung] | Chuẩn | Scroll-driven Animations · C |
| Reveal khi cuộn chạy một lần, chỉ [mkt] / [nd]; [app] không reveal khi cuộn | 1 lần | [chung] | Chuẩn | D |
| `scroll-behavior: smooth` chỉ trong `@media (prefers-reduced-motion: no-preference)` | — | [chung] | Chuẩn | D |
| Header co lại / đổi mặt khi cuộn dính: tăng cường bằng `@container <tên> scroll-state(stuck: top)` (chỉnh phần tử con, không đổi chiều cao chính container; nếu đổi chiều cao đặt `overflow-anchor: none` ở cha trực tiếp) hoặc IntersectionObserver trên mốc canh, không đổi `height` theo từng px cuộn | — | [chung] | Chuẩn | CSS Conditional 5 / modern-web-guidance · C |
| Parallax nếu có: ≤ 8% quãng cuộn, chỉ [mkt], tắt khi giảm chuyển động | ≤ 8% | [mkt] | Hoàn thiện | E |

## 7. Hiệu năng

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| `will-change` chỉ gắn ngay trước khi chạy và gỡ khi xong; không để thường trực trong CSS | — | [chung] | Chuẩn | D |
| Blur ≤ 8px; không animate `blur` / `backdrop-filter` liên tục hay trên bề mặt lớn; `backdrop-filter` chỉ trên phần tử fixed / sticky nhỏ | ≤ 8px | [chung] | Chuẩn | qđ 24 |
| Không animate ảnh lớn / bề mặt toàn màn bằng thuộc tính paint | — | [chung] | Chuẩn | D |
| Vòng `requestAnimationFrame` có điều kiện dừng; tối đa một lần ghi style mỗi frame | 1 / frame | [chung] | Chuẩn | D |
| Không trộn hai thư viện chuyển động cùng đo / ghi một phần tử | — | [chung] | Chuẩn | E |
| React: không `useState` cho giá trị liên tục (chuột, cuộn); `useEffect` có dọn dẹp | — | [chung] | Chuẩn | D |
| Đo trước khi tối ưu: INP < 200 ms, không long task do animation, khung hình đều trên máy yếu → 10 | 200 ms | [chung] | Chuẩn | → 10 |

## 8. Giảm chuyển động

Mỗi chuyển động không gian có **bản thay thế có chủ đích** khi `prefers-reduced-motion: reduce`; trạng thái vẫn đổi, vẫn đọc được. **Tránh** reset toàn cục `* { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important }` (làm nhiều hiệu ứng giật gắt hơn và phá logic chờ `animationend` / `transitionend`): hãy bọc chuyển động không gian trong `@media (prefers-reduced-motion: no-preference)` hoặc ghi đè có chủ đích trong `reduce`, giữ nguyên đổi màu không dịch chuyển.

| Chuyển động | Bản thay thế |
|---|---|
| Modal, panel, menu, popover trượt / phóng | Crossfade opacity ≤ 150 ms, hoặc hiện ngay |
| Chuyển trang (View Transitions) | Crossfade ≤ 150 ms hoặc tắt (`::view-transition-group(*) { animation: none }`) |
| Reveal khi cuộn, so le | Hiện sẵn, không trễ |
| Accordion mở | Hiện ngay |
| Vạch tab trượt | Nhảy thẳng vị trí mới |
| Skeleton shimmer | Thanh tĩnh |
| Spinner quay | Giữ quay (chỉ báo thiết yếu) hoặc chấm đổi opacity chậm |
| Số chạy | Hiện giá trị cuối |
| Parallax, `scroll-behavior: smooth` | Tắt |
| Hover dịch chuyển | Chỉ đổi màu |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi animation có bản `prefers-reduced-motion` theo bảng trên | — | [chung] | Chuẩn | qđ 24 · WCAG 2.3.3 (AAA) |
| Chuyển động do tương tác gây ra (ngoài chỉ báo thiết yếu) tắt được | — | [chung] | Chuẩn | WCAG 2.3.3 · A (AAA) |
| Không dựa vào animation để truyền thông tin; bản tĩnh vẫn đủ nghĩa | — | [chung] | Sàn | WCAG 1.3.1 · A |
| **Giữ nguyên nội dung khi giảm chuyển động (Parity Loss)**: mọi phần tử hiển thị ở `no-preference` bắt buộc vẫn hiển thị ở `prefers-reduced-motion: reduce` (kiểm song song hai chế độ để bắt phần tử khởi đầu `opacity: 0` chờ animation vào bị tàng hình vĩnh viễn; kiểm máy `chup-do` cờ `reduced-hidden`) | 0 nội dung mất | [chung] | Sàn | WCAG 1.3.1 · A; XIAS `verify_reduced_motion` · C |

## 9. View Transitions API

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Dùng cho chuyển trang / route (MPA dùng `@view-transition { navigation: auto }`) và biến hình nút → dialog / thẻ → chi tiết; ưu tiên `el.startViewTransition()` có phạm vi phần tử khi hỗ trợ (giữ phần còn lại của trang tương tác được); không dùng cho UI tương tác dày hoặc danh sách lớn (> vài trăm mục) | — | [chung] | Chuẩn | CSS View Transitions 2 · C |
| Chuyển có hướng (tiến / lùi): truyền `types: ['forward' \| 'backward']` và style theo `:active-view-transition-type(...)`; nhóm phần tử cùng kiểu bằng `view-transition-class` hoặc `view-transition-name: match-element` | — | [chung] | Hoàn thiện | CSS View Transitions 2 · C |
| Kiểm hỗ trợ (`document.startViewTransition` / `@view-transition`); không có thì đổi DOM thẳng, không lỗi | — | [chung] | Chuẩn | D |
| [app] 150–250 ms, [mkt] 300–500 ms; `view-transition-name` duy nhất mỗi lúc, chỉ đặt cho vài phần tử chính | — | [chung] | Chuẩn | qđ 24 |
| Sau chuyển: focus đưa tới `h1` của view mới, `<title>` cập nhật (→ 09) | — | [chung] | Sàn | WCAG 2.4.3 · A |
| Có bản giảm chuyển động (§8) | — | [chung] | Chuẩn | qđ 24 |

## Soát nhanh
- Có `transition: all` hoặc animate width / height / top / left / margin / padding?
- Thời lượng, easing đều là token; [app] chuyển cảnh ≤ 250 ms; thoát nhanh hơn vào?
- Đổi trạng thái nhanh liên tiếp có kẹt / sai trạng thái?
- Vòng lặp dừng ngoài màn, tab ẩn; tự chạy > 5 s có Tạm dừng?
- Có listener `scroll` dẫn animation; `will-change` thường trực; blur > 8px?
- Bật giảm chuyển động: mỗi chuyển động có bản thay thế, nội dung vẫn hiện đủ?
- View Transitions có fallback và đưa focus đúng?
