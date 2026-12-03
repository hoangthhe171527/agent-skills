# Tài liệu: IA, điều hướng, tương tác

> Người nghiên cứu: phạm vi IA, điều hướng, thiết kế tương tác web. Ngày đọc: 2026-11-27.
> Đã đọc trực tiếp: 27 trang NN/g + IxDF + principles.design. **Bị chặn (403/404):** trang O'Reilly (IA for the Web, Designing Interfaces 3rd, Designing Web Interfaces), NN/g `/articles/information-architecture-ia/` và `/articles/navigation-design/` (404, đã thay bằng bài NN/g tương đương). Nội dung sách lấy qua nguồn thứ cấp, có ghi rõ.
> Các tiêu chí WCAG 2.2 trích từ trí nhớ đã kiểm chứng nhiều lần, URL chuẩn W3C kèm theo; nên đối chiếu thêm với người nghiên cứu phần trợ năng.

## Tóm tắt

1. **IA là xương sống, điều hướng chỉ là giao diện của nó.** Phải có bản IA nháp (danh mục nội dung, nhóm, nhãn, sơ đồ cây) trước khi chọn mẫu menu. Chọn menu theo "cho đẹp" sẽ bóp méo IA (NN/g).
2. **Điều hướng phải hiện ra trên màn lớn.** Không giấu menu chính sau hamburger trên desktop. Web app đặt điều hướng chính bên trái, website đặt trên header. Luôn trả lời câu "tôi đang ở đâu" (đánh dấu mục hiện tại, breadcrumb).
3. **Form:** nhãn đặt ngoài ô và luôn hiện. Placeholder không thay nhãn. Kiểm tra sau khi rời ô, không kiểm khi người dùng đang gõ. Lỗi đặt cạnh ô, kèm biểu tượng và chữ (không chỉ dùng màu), giữ nguyên dữ liệu đã nhập.
4. **Thời gian chờ:** dưới 0,1 s là tức thì. Dưới 1 s không cần chỉ báo. Từ 1–10 s dùng spinner, hoặc skeleton nếu tải cả trang. Từ 10 s trở lên dùng thanh phần trăm, kèm thời gian còn lại và nút huỷ.
5. **Xác nhận chỉ dành cho hệ quả nghiêm trọng, không đảo ngược được.** Với thao tác thường, ưu tiên hoàn tác (undo). Nút xác nhận ghi đúng hành động ("Xoá tệp" / "Giữ tệp"), không ghi Có/Không, và không đặt hành động nguy hiểm làm mặc định.
6. **Thông báo:** chọn hình thức theo mức khẩn. Lỗi nhập liệu dùng validation tại chỗ. Sự kiện hệ thống dùng notification. **Không dùng toast cho lỗi.** Chỉ dùng modal cho lỗi nghiêm trọng hoặc khi cần người dùng quyết định.
7. **Danh sách dài:** chọn phân trang, "Tải thêm" hay cuộn vô hạn theo mục đích của người dùng. Tìm hoặc so sánh một món cụ thể thì không dùng cuộn vô hạn. Luôn giữ vị trí khi bấm Back.
8. **Quy trình IA nhẹ:** card sort mở (≥15 người định tính, 30–50 thẻ), rồi tree test để kiểm lại cây. Đầu ra tối thiểu: sitemap (≤4 tầng), mô hình điều hướng, bảng nhãn.

## Luật kiểm được

Ký hiệu nhánh: **chung** = cả hai · **web-app** · **marketing**. Bậc: A WCAG/W3C · B nghiên cứu có đo (NN/g, Baymard) · C design system lớn · D quy ước ≥3 nguồn · E một nguồn hoặc ý kiến.

| Chương | Luật (một câu, kiểm được) | Số đo / ngưỡng | Nhánh | Bậc | Nguồn (URL) |
|---|---|---|---|---|---|
| 12-quy-trinh | Có bản IA nháp (danh mục nội dung + cây ≥ tầng 2 + bảng nhãn) trước khi vẽ wireframe điều hướng | IA nháp, chưa cần chốt | chung | B | https://www.nngroup.com/articles/ia-vs-navigation/ |
| 01-khung-dieu-huong | Cây nội dung dùng khung chữ L ngược (top bar + rail trái) sâu không quá 4 tầng | ≤4 tầng | chung | B | https://www.nngroup.com/articles/ia-vs-navigation/ |
| 01-khung-dieu-huong | Màn ≥ desktop không giấu điều hướng chính sau hamburger hoặc icon | 0 menu chính bị ẩn ở ≥1024px | chung | B | https://www.nngroup.com/articles/menu-design/ · https://www.nngroup.com/articles/vertical-nav/ |
| 01-khung-dieu-huong | Website đặt điều hướng chính trên header. App đặt điều hướng chính bên trái. Utility nav nằm trên nav chính. Local nav ở cột trái. Link phụ ở footer | vị trí cố định | chung | B | https://www.nngroup.com/articles/menu-design/ |
| 01-khung-dieu-huong | Mục điều hướng hiện tại được đánh dấu bằng ≥2 tín hiệu thị giác (nền, đậm, vạch...) và `aria-current="page"` | ≥2 tín hiệu | chung | B/A | https://www.nngroup.com/articles/menu-design/ · https://www.nngroup.com/articles/tabs-used-right/ |
| 01-khung-dieu-huong | Điều hướng dọc căn trái, mỗi nhãn đưa từ khoá chính lên đầu, không căn giữa | căn trái 100% | chung | B | https://www.nngroup.com/articles/vertical-nav/ |
| 01-khung-dieu-huong | Rail chỉ có icon phải có nhãn chữ đi kèm, hoặc ít nhất tooltip khi hover và khi focus | 0 icon trơ không nhãn | web-app | B | https://www.nngroup.com/articles/vertical-nav/ · https://www.nngroup.com/articles/tooltip-guidelines/ |
| 01-khung-dieu-huong | Không lặp cùng một bộ mục ở cả thanh ngang và thanh dọc | 0 bộ trùng | chung | B | https://www.nngroup.com/articles/vertical-nav/ |
| 01-khung-dieu-huong | Menu dọc dài: mục ít dùng nhất xếp cuối danh sách | xếp theo tần suất | web-app | B | https://www.nngroup.com/articles/vertical-nav/ |
| 01-khung-dieu-huong | Số mục cấp 1 vượt 7–9 vẫn được nếu nhóm rõ ràng. Không dùng "7±2" làm luật cứng | đã thấy 13 mục chạy tốt | chung | B | https://www.nngroup.com/articles/vertical-nav/ |
| 01-khung-dieu-huong | Local nav nhẹ hơn global nav về thị giác (nền hoặc độ tương phản nhẹ hơn), luôn hiện, không chỉ hiện khi hover | local < global | chung | B | https://www.nngroup.com/articles/local-navigation/ |
| 01-khung-dieu-huong | Local nav ngang (dưới global) tối đa 2–3 tầng. Nếu sâu hơn, chuyển sang rail dọc hoặc breadcrumb | ≤3 tầng | chung | B | https://www.nngroup.com/articles/local-navigation/ |
| 01-khung-dieu-huong | Submenu mở bằng click/tap chứ không mở bằng hover, và có caret báo hiệu | caret có mặt | chung | B | https://www.nngroup.com/articles/menu-design/ |
| 01-khung-dieu-huong | Không dùng menu xổ tầng (cascading) từ 2 tầng trở lên. Dùng mega menu hoặc trang trung chuyển | ≤1 tầng xổ | chung | B | https://www.nngroup.com/articles/menu-design/ |
| 01-khung-dieu-huong | Mega menu mở bằng hover: chờ con trỏ đứng yên 500 ms rồi hiện trong ≤100 ms. Giữ mở thêm 500 ms sau khi con trỏ rời, đóng trong ≤100 ms. Giữ mở khi con trỏ đi chéo xuống panel | 500/100/500/100 ms | marketing | B | https://www.nngroup.com/articles/mega-menus-work-well/ |
| 01-khung-dieu-huong | Mega menu: viền hoặc tương phản đủ rõ để thấy hết phạm vi panel. Mỗi mục xuất hiện đúng 1 lần. Không đặt form/nút trong panel. Ô tìm kiếm không nằm trong mega menu | trùng mục = 0 | marketing | B | https://www.nngroup.com/articles/mega-menus-work-well/ |
| 01-khung-dieu-huong | Mục cấp 1 của mega menu dẫn tới một trang thường liệt kê đủ mục con, làm đường dự phòng cho trợ năng | có trang đích | marketing | B | https://www.nngroup.com/articles/mega-menus-work-well/ |
| 01-khung-dieu-huong | Mega menu đè lên trang chứ không phủ kín màn (trên desktop) | không full-screen | marketing | B | https://www.nngroup.com/articles/menu-design/ |
| 01-khung-dieu-huong | Breadcrumb thể hiện thứ bậc (không phải lịch sử), bắt đầu bằng Home, kết thúc bằng trang hiện tại (không link), chỉ chứa mục có trang thật | đủ 4 điều | chung | B | https://www.nngroup.com/articles/breadcrumbs/ |
| 01-khung-dieu-huong | Không dùng breadcrumb cho site phẳng 1–2 tầng hoặc luồng tuyến tính. Với trang nhiều cha, chỉ hiện một đường chuẩn | ≥3 tầng mới dùng | chung | B | https://www.nngroup.com/articles/breadcrumbs/ |
| 01-khung-dieu-huong | Breadcrumb trên mobile không xuống dòng và chỉ hiện 1–2 cấp cuối. Desktop hiện đủ | 1 dòng | chung | B | https://www.nngroup.com/articles/breadcrumbs/ |
| 01-khung-dieu-huong | Cung cấp ≥2 cách tìm tới một trang (nav, tìm kiếm, sitemap...), trừ trang là một bước trong quy trình | ≥2 cách | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html |
| 01-khung-dieu-huong | Điều hướng lặp lại giữ cùng thứ tự tương đối trên mọi trang | thứ tự không đổi | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html |
| 01-khung-dieu-huong | Thành phần cùng chức năng có cùng nhãn và icon trên mọi trang | nhãn đồng nhất | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html |
| 01-khung-dieu-huong | Lối trợ giúp (chat, liên hệ, FAQ) nằm cùng vị trí tương đối trên mọi trang | cùng vị trí | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html |
| 01-khung-dieu-huong | Mobile web có ≤4–5 mục cấp 1 thì hiện trực tiếp thay vì giấu trong menu. Nếu phải giấu, nút menu cần nhãn chữ, tương phản cao, tách khỏi logo | ≤5 mục: hiện | chung | B | https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ |
| 01-khung-dieu-huong | Trang dài nên có header hoặc menu sticky | trang > 2 màn cuộn | chung | B | https://www.nngroup.com/articles/menu-design/ |
| 01-khung-dieu-huong | Phần tử sticky không được che phần tử đang có focus | focus không bị che hoàn toàn | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html |
| 05-noi-dung | Nhãn điều hướng dùng từ quen thuộc, cụ thể, không biệt ngữ nội bộ hay từ tự chế. Nhãn các mục phân biệt rõ với nhau, không lặp tiền tố | 0 biệt ngữ | chung | B | https://www.nngroup.com/articles/menu-design/ · https://www.nngroup.com/articles/mega-menus-work-well/ |
| 01-khung-dieu-huong | Tìm kiếm trên trang chủ hoặc trang phức tạp là ô nhập hiện sẵn, không chỉ là icon/link. Đặt ở đầu trang (thường góc phải) và có mặt trên mọi trang | ô hiện sẵn; đổi link thành ô giúp lượt tìm +91% | chung | B | https://www.nngroup.com/articles/search-visible-and-simple/ |
| 04-thanh-phan | Ô tìm kiếm đủ rộng cho truy vấn điển hình (trung bình ~2 từ, nên ≥27 ký tự theo quy ước, xem mục Chỗ chưa chắc) | ≥ truy vấn điển hình | chung | B/E | https://www.nngroup.com/articles/search-visible-and-simple/ |
| 04-thanh-phan | Tìm kiếm có phạm vi: mặc định là "toàn bộ". Ghi rõ phạm vi trên trang kết quả. Có nút mở rộng phạm vi bằng 1 cú bấm, nhất là khi 0 kết quả | mặc định = tất cả | chung | B | https://www.nngroup.com/articles/search-visible-and-simple/ |
| 04-thanh-phan | Phím tắt và Ctrl/⌘+K chỉ là lối phụ. Mọi lệnh đều phải làm được bằng UI thường. Không đè phím tắt hệ thống (Ctrl+C/V/A/P) | 0 lệnh chỉ có qua phím tắt | web-app | B | https://www.nngroup.com/articles/ui-accelerators/ |
| 04-thanh-phan | Hiện phím tắt căn phải trong menu hoặc palette, kiểu chữ khác nhãn | có hiện | web-app | B/D | https://www.nngroup.com/articles/ui-accelerators/ · https://developer.dynatrace.com/develop/guides/keyboard-shortcuts/plan-keyboard-shortcuts/ |
| 04-thanh-phan | Phím tắt chỉ một ký tự (không có modifier) phải tắt được, đổi được, hoặc chỉ chạy khi focus | 3 lựa chọn | web-app | A | https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html |
| 04-thanh-phan | Form một cột, nhãn đặt sát ô. Chỉ các ô ngắn liên quan (thành phố/tỉnh/mã bưu chính) mới chung một hàng | 1 cột | chung | B | https://www.nngroup.com/articles/web-form-design/ |
| 04-thanh-phan | Mọi ô có nhãn hiện ngoài ô, luôn thấy được. Placeholder chỉ chứa ví dụ phụ. Gợi ý bắt buộc (định dạng, luật mật khẩu) đặt ngoài ô và hiện từ trước | 0 ô chỉ có placeholder | chung | B/A | https://www.nngroup.com/articles/form-design-placeholders/ · https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html |
| 04-thanh-phan | Label nổi (floating label) chỉ dùng khi thiếu chỗ. Không dùng placeholder làm nhãn | — | chung | B | https://www.nngroup.com/articles/form-design-placeholders/ |
| 04-thanh-phan | Có 2–3 lựa chọn thì dùng radio, không dùng dropdown. Độ rộng ô xấp xỉ độ dài giá trị dự kiến | ≤3 → radio | chung | B | https://www.nngroup.com/articles/web-form-design/ |
| 04-thanh-phan | Mỗi ô bắt buộc được đánh dấu riêng (dấu * đặt trước nhãn, màu đỏ tương phản) cộng `required`/`aria-required`. Không dùng một dòng "tất cả đều bắt buộc" | 100% ô bắt buộc có dấu | chung | B | https://www.nngroup.com/articles/required-fields/ |
| 04-thanh-phan | Ô tuỳ chọn ghi chữ đầy đủ "(tuỳ chọn)". Giữ tối đa 1–2 ô tuỳ chọn, bỏ những ô không cần | ≤2 ô tuỳ chọn | chung | B | https://www.nngroup.com/articles/web-form-design/ · https://www.nngroup.com/articles/required-fields/ |
| 04-thanh-phan | Không có nút Reset/Clear. Nút Huỷ nhẹ hơn hẳn nút Gửi về thị giác | 0 Reset | chung | B | https://www.nngroup.com/articles/web-form-design/ |
| 04-thanh-phan | Nút ghi đúng hành động ("Lưu", "Gửi báo giá"), không ghi "OK". Hành động thường dùng nhất là nút chính. Hành động nguy hiểm không làm mặc định của phím Enter | 0 nút "OK" chung chung | chung | B | https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/ |
| 04-thanh-phan | Thứ tự nút chính/phụ thống nhất trên toàn sản phẩm (web: theo nền tảng đa số người dùng) | 1 quy ước | chung | B | https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/ |
| 04-thanh-phan | Không tự đổi ngữ cảnh (chuyển trang, submit) chỉ vì người dùng đổi giá trị một ô, trừ khi đã báo trước | 0 auto-submit lạ | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/on-input.html |
| 04-thanh-phan | Không bắt nhập lại thông tin đã nhập trong cùng một quy trình (tự điền sẵn hoặc cho chọn lại) | 0 nhập lại | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html |
| 04-thanh-phan | Đăng nhập không bắt giải đố hay nhớ chữ. Cho phép dán mật khẩu và dùng trình quản lý mật khẩu | cho dán | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html |
| 08-trang-thai | Kiểm tra từng ô khi rời ô (blur) sau khi đã nhập. Không báo lỗi lúc đang gõ, cũng không báo lỗi khi chỉ tab qua ô trống. Kiểm thời gian thực chỉ dành cho ô hay sai (luật mật khẩu) | khi blur | chung | B | https://www.nngroup.com/articles/errors-forms-design-guidelines/ · https://www.nngroup.com/articles/error-message-guidelines/ |
| 08-trang-thai | Lỗi đặt ngay cạnh ô gây lỗi, dùng chữ, icon và màu (không chỉ màu), viền hoặc nền ô đổi màu. Không báo lỗi bằng tooltip | 3 tín hiệu | chung | B/A | https://www.nngroup.com/articles/errors-forms-design-guidelines/ · https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html |
| 08-trang-thai | Tóm tắt lỗi ở đầu form chỉ là phần bổ sung, vẫn phải có lỗi tại từng ô | cả hai | chung | B | https://www.nngroup.com/articles/errors-forms-design-guidelines/ |
| 05-noi-dung | Thông báo lỗi nói rõ chuyện gì sai và cách sửa, bằng lời thường. Không dùng mã lỗi, không dùng "không hợp lệ" hay "sai", không đùa | có "cách sửa" | chung | B/A | https://www.nngroup.com/articles/error-message-guidelines/ · https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html |
| 08-trang-thai | Khi lỗi, giữ nguyên dữ liệu người dùng đã nhập (kể cả giá trị sai) | 0 ô bị xoá | chung | B | https://www.nngroup.com/articles/error-message-guidelines/ |
| 08-trang-thai | Cùng một lỗi lặp lại khoảng 3 lần thì đưa trợ giúp sâu hơn (link, liên hệ) | ~3 lần | chung | B | https://www.nngroup.com/articles/errors-forms-design-guidelines/ |
| 08-trang-thai | Báo thành công tại chỗ chỉ cho ô phức tạp (tên đăng nhập, độ mạnh mật khẩu), không cho ô bắt buộc đơn giản | — | chung | B | https://www.nngroup.com/articles/errors-forms-design-guidelines/ |
| 08-trang-thai | Mọi thao tác có phản hồi thị giác ngay (trạng thái nhấn, chọn) | ≤100 ms | chung | B | https://www.nngroup.com/articles/response-times-3-important-limits/ · https://www.nngroup.com/articles/progress-indicators/ |
| 08-trang-thai | Chờ dưới 1 s: không hiện spinner hay skeleton, vì chớp nháy gây khó chịu | <1 s: không chỉ báo | chung | B | https://www.nngroup.com/articles/progress-indicators/ · https://www.nngroup.com/articles/skeleton-screens/ |
| 08-trang-thai | Chờ 2–9 s cho một khối: spinner kèm chữ nói đang làm gì ("Đang tải bình luận…") | 2–9 s | chung | B | https://www.nngroup.com/articles/progress-indicators/ |
| 08-trang-thai | Tải cả trang dưới 10 s: skeleton có khung đúng bố cục (chữ, ảnh), không dùng skeleton chỉ có header/footer | <10 s | chung | B | https://www.nngroup.com/articles/skeleton-screens/ |
| 08-trang-thai | Chờ ≥10 s: thanh phần trăm, ước lượng thời gian còn lại, nút Huỷ. Xử lý theo lô thì hiện "3/50" | ≥10 s | chung | B | https://www.nngroup.com/articles/progress-indicators/ · https://www.nngroup.com/articles/response-times-3-important-limits/ |
| 08-trang-thai | Không dùng chỉ báo tĩnh và không dùng câu "đừng bấm lại" | 0 | chung | B | https://www.nngroup.com/articles/progress-indicators/ |
| 08-trang-thai | Trạng thái rỗng không bao giờ trống trơn. Có câu trạng thái, gợi ý vùng này chứa gì và nút làm việc chính. Không hiện "không có dữ liệu" khi dữ liệu còn đang tải | 3 thành phần | chung | B | https://www.nngroup.com/articles/empty-state-interface-design/ |
| 08-trang-thai | Thông báo trạng thái (đã lưu, n kết quả, lỗi tải) được đọc qua `role="status"`/`aria-live` mà không chuyển focus | có live region | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html |
| 08-trang-thai | Không dùng toast cho lỗi. Lỗi nhập liệu là validation tại chỗ. Lỗi nghiêm trọng hoặc cần quyết định mới dùng modal | 0 toast lỗi | chung | B | https://www.nngroup.com/articles/indicators-validations-notifications/ · https://www.nngroup.com/articles/error-message-guidelines/ |
| 08-trang-thai | Toast tự ẩn mặc định khoảng 5 s, tạm dừng khi hover hoặc focus. Toast có nút hành động (Hoàn tác) thì không tự ẩn quá nhanh, hoặc có nút X | ~5 s, tối đa 10 s | chung | C/D | https://www.canva.dev/docs/apps/design-guidelines/toasts/ · https://design-systems.sainsburys.co.uk/components/toast/ · https://designsystem.volvocars.com/web/components/toast-message/design/ |
| 08-trang-thai | Nội dung có giới hạn thời gian (phiên, toast quan trọng) cho tắt, gia hạn, hoặc điều chỉnh được | gia hạn ≥ 10 lần | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html |
| 04-thanh-phan | Chỉ dùng modal cho: lỗi nghiêm trọng hoặc thao tác không đảo ngược, xin thông tin bắt buộc để tiếp tục việc người dùng tự khởi động, chia nhỏ quy trình phức tạp | đúng 3–4 trường hợp | chung | B | https://www.nngroup.com/articles/modal-nonmodal-dialog/ |
| 04-thanh-phan | Không mở modal theo hẹn giờ trước khi người dùng nhận được giá trị gì. Không dùng modal cho newsletter, mời bạn, lỗi form, hay giữa luồng checkout | 0 modal hẹn giờ | chung | B | https://www.nngroup.com/articles/modal-nonmodal-dialog/ |
| 04-thanh-phan | Việc cần đối chiếu với nội dung bên dưới (soạn thư khi đọc thư) dùng non-modal: panel, drawer, cửa sổ nổi | — | web-app | B | https://www.nngroup.com/articles/modal-nonmodal-dialog/ |
| 04-thanh-phan | Modal giữ focus bên trong. Esc để đóng. Đóng xong focus quay về nút đã mở. Có `role="dialog"` + `aria-modal` + tên | 4 điều | chung | A | https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ |
| 04-thanh-phan | Overlay/modal: nút Back của trình duyệt có tác dụng như Đóng, không văng khỏi trang | Back = Đóng | chung | B | https://www.nngroup.com/articles/user-control-and-freedom/ |
| 04-thanh-phan | Nút đóng X ở góc trên phải, đủ tương phản. Nếu X có thể hiểu là "huỷ cả giao dịch" thì ghi chữ rõ | góc trên phải | chung | B | https://www.nngroup.com/articles/user-control-and-freedom/ |
| 08-trang-thai | Hộp xác nhận chỉ dùng cho thao tác hệ quả nghiêm trọng hoặc không hoàn tác được. Thao tác thường thì không hỏi | 0 xác nhận cho thao tác thường | chung | B | https://www.nngroup.com/articles/confirmation-dialog/ |
| 05-noi-dung | Hộp xác nhận nhắc lại cụ thể đối tượng (tên tệp, số tiền). Nút ghi kết quả ("Xoá tệp" / "Giữ tệp"), không ghi "Bạn chắc chứ?" hay Có/Không | 0 "Có/Không" | chung | B | https://www.nngroup.com/articles/confirmation-dialog/ |
| 08-trang-thai | Hộp xác nhận nguy hiểm không đặt nút "Xoá" làm mặc định. Thao tác cực hiếm và cực nặng (xoá workspace) bắt gõ tên để xác nhận | mặc định ≠ hành động nguy hiểm | chung | B | https://www.nngroup.com/articles/confirmation-dialog/ |
| 08-trang-thai | Giao dịch pháp lý, tài chính, xoá dữ liệu phải đảo ngược được, hoặc được kiểm và sửa được, hoặc được xác nhận trước khi chốt | 1 trong 3 | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html |
| 08-trang-thai | Mọi thay đổi trạng thái đều hoàn tác được nếu có thể. Lời nhắc hoàn tác hiện đủ lâu (không biến mất sau vài giây). Có phím tắt Ctrl/⌘+Z cho web app | hoàn tác > xác nhận | chung | B | https://www.nngroup.com/articles/user-control-and-freedom/ · https://www.nngroup.com/articles/confirmation-dialog/ |
| 01-khung-dieu-huong | Không chặn nút Back. Form nhiều bước chạy đúng với Back, hoặc cảnh báo mất dữ liệu. Có lối thoát (Huỷ) ở mọi bước | Back hoạt động | chung | B | https://www.nngroup.com/articles/user-control-and-freedom/ |
| 04-thanh-phan | Tooltip chỉ chứa thông tin phụ, ngắn, không lặp nhãn. Mở bằng cả hover và focus bàn phím. Không che nội dung nó mô tả. Trên cảm ứng thay bằng popup tip (i/?) | 0 thông tin bắt buộc trong tooltip | chung | B | https://www.nngroup.com/articles/tooltip-guidelines/ |
| 04-thanh-phan | Nội dung hiện khi hover hoặc focus phải tắt được (Esc), con trỏ di vào được, và không tự biến mất khi đang trỏ | 3 điều | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html |
| 04-thanh-phan | Tab: một hàng, đặt trên panel, nhãn 1–2 từ, không viết HOA toàn bộ. Tab chọn có ≥2 tín hiệu. Tab chưa chọn vẫn đọc rõ. Không trộn tab trong trang với tab điều hướng | 1 hàng; ≥2 tín hiệu | chung | B | https://www.nngroup.com/articles/tabs-used-right/ |
| 04-thanh-phan | Không dùng tab khi người dùng cần so sánh nội dung giữa các tab. Nội dung dùng nhiều nhất nằm ở tab mặc định | — | chung | B | https://www.nngroup.com/articles/tabs-used-right/ |
| 04-thanh-phan | Accordion: cả tiêu đề và icon đều bấm được, icon là caret hoặc dấu +. Mở được nhiều mục cùng lúc, có nút Mở tất cả. Không giấu thông tin then chốt trong mục đóng. Không dùng khi người dùng cần đọc hết nội dung | caret/+ | chung | B | https://www.nngroup.com/articles/accordions-on-desktop/ |
| 04-thanh-phan | Lọc tương tác (cập nhật ngay) chỉ dùng khi phản hồi dưới 1 s và người dùng đang khám phá. Chậm hơn hoặc trên mobile thì lọc theo lô, có nút Áp dụng | <1 s → tương tác | chung | B | https://www.nngroup.com/articles/applying-filters/ |
| 04-thanh-phan | Khi lọc: hiện chỉ báo ngay, làm mờ vùng kết quả (không nháy từng ô), không nhảy lên đầu trang sau mỗi lần chọn. Hiện số kết quả cạnh mỗi giá trị lọc | đếm cạnh facet | chung | B | https://www.nngroup.com/articles/applying-filters/ |
| 04-thanh-phan | Chỉ làm faceted navigation khi dữ liệu có metadata đủ cho mọi facet, và facet khớp chiều người dùng thực sự quan tâm | — | chung | B | https://www.nngroup.com/articles/filters-vs-facets/ |
| 04-thanh-phan | Cuộn vô hạn chỉ cho nội dung đồng nhất, lướt không mục đích (feed). Không dùng khi cần tìm hoặc so sánh một món, hay khi có footer cần với tới | — | chung | B | https://www.nngroup.com/articles/infinite-scrolling-tips/ |
| 04-thanh-phan | "Tải thêm" và cuộn vô hạn: hiện "Đã xem X / Tổng Y". Hết danh sách thì ẩn nút. Feed có `role="feed"` | "40/333" | chung | B | https://www.nngroup.com/articles/infinite-scrolling-tips/ · https://www.nngroup.com/articles/alternatives-pagination-listing-pages/ |
| 04-thanh-phan | Back từ trang chi tiết về danh sách phải khôi phục đúng vị trí cuộn và số mục đã tải (URL đổi theo trang hoặc lô) | khôi phục 100% | chung | B | https://www.nngroup.com/articles/infinite-scrolling-tips/ · https://baymard.com/research-articles/return-same-place |
| 04-thanh-phan | Danh mục ecom trên desktop nạp sẵn 50–150 sản phẩm rồi mới "Tải thêm". Catalog rất lớn giữ phân trang | 50–150 | marketing (ecom) | B | https://baymard.com/research-articles/number-of-items-loaded-by-default · https://www.nngroup.com/articles/alternatives-pagination-listing-pages/ |
| 04-thanh-phan | Vùng bấm (link điều hướng, breadcrumb, nút) ≥24×24 CSS px, hoặc đủ khoảng cách | ≥24px (AA); 44px khuyến nghị | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html · https://www.nngroup.com/articles/breadcrumbs/ |
| 04-thanh-phan | Mọi điều hướng và tương tác dùng được bằng bàn phím. Thứ tự focus theo thứ tự đọc | 100% | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html · https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html |
| 14-chong-slop | Không dùng mẫu điều hướng "sáng tạo" (chấm carousel làm menu, menu xoay vòng, icon bí ẩn). Ưu tiên mẫu quen thuộc | 0 mẫu lạ | chung | B | https://www.nngroup.com/articles/menu-design/ |
| 14-chong-slop | Menu trong suốt đè lên ảnh hero bận rộn làm chữ khó đọc. Nền menu phải đảm bảo tương phản chữ | tương phản ≥4.5:1 | marketing | B/A | https://www.nngroup.com/articles/menu-design/ |
| 03-bo-cuc | Không để hero hay ảnh lớn đẩy nội dung chính và local nav xuống dưới màn đầu ở trang nội dung | nội dung trong màn đầu | chung | B | https://www.nngroup.com/articles/local-navigation/ |
| 07-chuyen-dong | Thay đổi tại chỗ (thêm, xoá, sắp lại) có chuyển tiếp ngắn để người dùng thấy cái gì vừa đổi. Không reload cả trang cho thao tác nhỏ | — | web-app | E (thứ cấp) | https://principles.design/examples/principles-and-patterns-for-rich-interaction |
| 04-thanh-phan | Sửa tại chỗ ("đâu có output, đó có input") cho trường đơn giản trong bảng hoặc chi tiết. Công cụ theo ngữ cảnh hiện khi hover hoặc chọn, nhưng vẫn có lối bàn phím | — | web-app | E (thứ cấp) | https://principles.design/examples/principles-and-patterns-for-rich-interaction |

## Mẫu điều hướng theo loại sản phẩm

### A. Web application (SaaS, CRM, ERP, WMS, LMS quản trị, fintech dashboard)

| Thành phần | Khi nào | Luật | Ngưỡng |
|---|---|---|---|
| **Sidebar trái (global nav)** | Mặc định cho app có ≥5 khu vực, IA rộng hoặc còn lớn thêm | Căn trái, icon + chữ. Mục hiện tại ≥2 tín hiệu. Nhóm có tiêu đề nhóm. Mục ít dùng xếp cuối | 7–9 mục cấp 1 dễ quét. Nhiều hơn thì nhóm lại (NN/g thấy 13 mục vẫn ổn). Tỉ lệ nội dung/khung giảm (ví dụ 5:1 so với 12:1 ở nav ngang), nên cho thu thành rail |
| **Rail thu gọn (icon)** | Người dùng thường xuyên cần chỗ cho bảng | Luôn có tooltip khi hover và focus. Mặc định mở rộng cho người mới. Nhớ trạng thái thu/mở | không bao giờ là trạng thái duy nhất |
| **Topbar** | Mọi app | Chứa utility: tìm kiếm/Ctrl+K, thông báo, trợ giúp, tài khoản, đổi workspace. Không lặp mục của sidebar | utility nằm trên/ngoài nav chính |
| **Local nav / tab trang** | Đối tượng có nhiều mặt (Khách hàng: Tổng quan, Đơn, Hoạt động) | Tab một hàng, nhãn 1–2 từ, nhẹ hơn global nav. Tab điều hướng (đổi URL) khác kiểu với tab trong trang | ≤ khoảng 6–7 tab hiện. Không để tab tràn bị giấu (ý kiến) |
| **Breadcrumb** | Cây sâu ≥3 tầng (Cài đặt › Kho › Vị trí › A-01), trang chi tiết mở từ deep link | Thể hiện thứ bậc, mục cuối không link | không dùng ở app phẳng 2 tầng |
| **Command palette Ctrl/⌘+K** | App ≥ khoảng 20 màn/lệnh, có người dùng thường xuyên | Lối phụ, không bắt buộc. Kết quả hiện phím tắt căn phải. Tìm cả màn, đối tượng, lệnh. Không đè phím tắt trình duyệt | mọi lệnh có lối UI thường |
| **Trang trung chuyển / launcher (/apps)** | Bộ nhiều ứng dụng con | Thay cho menu xổ nhiều tầng | — |

Nguồn: https://www.nngroup.com/articles/menu-design/ · https://www.nngroup.com/articles/vertical-nav/ · https://www.nngroup.com/articles/local-navigation/ · https://www.nngroup.com/articles/ui-accelerators/ · https://www.nngroup.com/articles/tabs-used-right/

**Chọn mô hình** (Tidwell, *Designing Interfaces*: navigation models; nguồn thứ cấp, mục lục 1st ed.): *hub & spoke* (launcher → ứng dụng con), *fully connected* (sidebar toàn cục, đi đâu cũng được), *multilevel/tree* (cài đặt nhiều tầng + breadcrumb), *stepwise/wizard* (onboarding, nhập kho nhiều bước: dùng progress + nút Back/Huỷ, không dùng sidebar), *pyramid* (danh sách ↔ chi tiết, có Trước/Sau). Mẫu *Escape Hatch*: mọi màn sâu có lối về điểm quen thuộc. https://www.oreilly.com/library/view/designing-interfaces/0596008031/ch03.html (mục lục công khai, không đọc được nội dung)

### B. Marketing site (landing, website doanh nghiệp, ecom, đặt chỗ)

| Thành phần | Khi nào | Luật | Ngưỡng |
|---|---|---|---|
| **Header nav ngang** | Mặc định | Logo trái (về Home). Mục chính ở giữa hoặc phải. CTA chính là nút riêng. Tìm kiếm là ô hiện sẵn nếu site có nhiều nội dung. Sticky khi trang dài | khoảng 5–7 mục cấp 1 (quy ước D). Mobile: ≤4–5 thì hiện thẳng |
| **Dropdown đơn** | 1 tầng con, ≤ khoảng 10 mục | Mở bằng click, có caret | không xổ tầng 2 |
| **Mega menu** | Site lớn: ecom, tổ chức nhiều dịch vụ, ≥2 tầng con | Panel 2D chia nhóm có tiêu đề. Từ khoá đưa lên đầu nhãn, động từ nguyên thể. Nhóm quan trọng ở trên-trái. Viền rõ. Không form, không ô tìm kiếm trong panel. Hover theo bộ 500/100/500/100 ms + vùng chéo | 2–3 tầng hiển thị. Nhóm không quá lớn, không quá vụn |
| **Local nav dọc trái** | Khu nội dung lớn (tài liệu, trung tâm trợ giúp, danh mục) | Dạng chữ L ngược với header | sâu ≤4 tầng |
| **Breadcrumb** | Ecom (danh mục › sản phẩm), tài liệu | Mobile chỉ hiện cấp cha | — |
| **Footer / fat footer** | Mọi site | Link phụ (pháp lý, liên hệ, tuyển dụng), sitemap rút gọn. Phải với tới được, nên không dùng cuộn vô hạn ở trang có footer quan trọng | — |
| **Hamburger** | Chỉ trên mobile, hoặc tablet hẹp | Nhãn "Menu" + icon, tương phản cao, tách khỏi logo. Trên desktop: không | hiện thẳng nếu ≤5 mục |

Nguồn: https://www.nngroup.com/articles/mega-menus-work-well/ · https://www.nngroup.com/articles/menu-design/ · https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ · https://www.nngroup.com/articles/breadcrumbs/ · https://www.nngroup.com/articles/ia-vs-navigation/

**Nhãn (cả hai nhánh):** dùng từ của người dùng (lấy từ card sort), cụ thể, không biệt ngữ hay từ tự chế, không lặp tiền tố ("Dịch vụ A, Dịch vụ B" → "A, B" dưới nhóm "Dịch vụ"). Nhãn tab 1–2 từ. Không VIẾT HOA toàn bộ. Không để icon thay cho chữ.

## Mẫu tương tác chuẩn

### 1. Form
- **Khi nào:** mọi lần nhập liệu. Form càng ngắn càng tốt, bỏ ô có thể suy ra hoặc hỏi sau.
- **Nhãn:** đặt ngoài ô, luôn hiện, sát ô (trên ô cho form một cột). Placeholder chỉ chứa ví dụ. Gợi ý định dạng hoặc luật đặt dưới nhãn, hiện từ trước.
- **Bắt buộc/tuỳ chọn:** dấu * đỏ trước nhãn + `required`. Hoặc ghi "(tuỳ chọn)" cho số ít ô tuỳ chọn. Chọn một quy ước cho cả sản phẩm.
- **Bố cục:** một cột, thứ tự hợp lý, thứ tự Tab đúng. Ô ngắn liên quan được chung hàng. ≤3 lựa chọn dùng radio.
- **Validate:** khi blur, sau khi người dùng đã nhập. Ô trống bị tab qua không phải lỗi. Thời gian thực chỉ cho luật mật khẩu và kiểm trùng tên. Lỗi phía server: hiện tại ô + tóm tắt đầu form có link tới ô (quy ước GOV.UK/APG, bậc C/D).
- **Thông báo lỗi:** cạnh ô, chữ + icon + viền/nền, lời thường, nói cách sửa, giữ giá trị. Lặp khoảng 3 lần thì đưa trợ giúp sâu hơn.
- **Nút:** động từ cụ thể, một nút chính. Huỷ là nút phụ hoặc link. Không có Reset.
- Nguồn: https://www.nngroup.com/articles/web-form-design/ · https://www.nngroup.com/articles/form-design-placeholders/ · https://www.nngroup.com/articles/errors-forms-design-guidelines/ · https://www.nngroup.com/articles/required-fields/ · https://www.nngroup.com/articles/error-message-guidelines/

### 2. Hộp thoại modal / non-modal

| Loại | Dùng khi | Không dùng khi |
|---|---|---|
| Modal | Cảnh báo không đảo ngược. Cần thông tin để tiếp tục việc người dùng tự khởi động (đăng nhập để lưu). Chia nhỏ quy trình. Hỏi một câu nhẹ giúp tối ưu sau này | Newsletter, mời bạn, quảng cáo. Lỗi form. Giữa checkout. Quyết định cần xem nội dung bị che. Quy trình dài (nên làm trang riêng) |
| Non-modal (panel, drawer, popover, cửa sổ nổi) | Việc không gấp. Cần qua lại giữa hộp thoại và nội dung (xem chi tiết bản ghi cạnh danh sách) | Thông tin bắt buộc phải xem |
- **Luật kỹ thuật:** giữ focus trong modal, Esc đóng, trả focus về nút mở, Back trình duyệt = đóng overlay. X ở góc trên phải. Trên mobile, hộp non-modal có thể thành modal toàn màn.
- **Trigger:** do người dùng làm (lưu khi chưa đăng nhập, xoá). Không bật theo hẹn giờ.
- Nguồn: https://www.nngroup.com/articles/modal-nonmodal-dialog/ · https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ · https://www.nngroup.com/articles/user-control-and-freedom/

### 3. Xác nhận theo hệ quả

| Hệ quả | Mẫu | Ví dụ |
|---|---|---|
| Thấp, đảo ngược được | Làm ngay + toast có "Hoàn tác" | lưu trữ thư, bỏ khỏi danh sách |
| Trung bình, đảo ngược được nhưng phiền | Làm ngay + hoàn tác, hoặc thùng rác giữ N ngày | xoá bản ghi mềm |
| Cao, không đảo ngược | Hộp xác nhận nêu rõ đối tượng, nút ghi kết quả, mặc định là nút an toàn | xoá vĩnh viễn, gửi hoá đơn cho khách |
| Cực cao, hiếm | Xác nhận + gõ tên đối tượng | xoá workspace hoặc toàn bộ dữ liệu |
| Pháp lý, tài chính | Bước xem lại + sửa trước khi chốt (WCAG 3.3.4) | chuyển tiền, ký hợp đồng |
- Xác nhận dùng quá nhiều thì người dùng bấm qua mà không đọc. Cho phép tắt các xác nhận thường lệ. Có thể đặt ngưỡng theo hành vi (chỉ hỏi khi số tiền vượt mức thường).
- Nguồn: https://www.nngroup.com/articles/confirmation-dialog/ · https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html

### 4. Chỉ báo tiến trình theo thời gian chờ

| Thời gian | Hiển thị | Ghi chú |
|---|---|---|
| ≤0,1 s | Chỉ cần kết quả | cảm giác thao tác trực tiếp. Trạng thái nhấn/chọn phải xong trong mốc này |
| 0,1–1 s | Không có chỉ báo | người dùng vẫn giữ mạch. Spinner ở đây gây nháy |
| 1–2 s | Có thể đổi con trỏ hoặc trạng thái nút "Đang lưu…" | bắt đầu cần báo hệ thống đang chạy |
| 2–10 s | Spinner (một khối) + chữ nói đang làm gì. Skeleton (cả trang) | skeleton phải có khung bố cục thật. Hiệu ứng shimmer là tuỳ chọn |
| ≥10 s | Thanh % + thời gian còn lại + Huỷ. Xử lý theo lô hiện "n/N" | nên đặt ở điểm nghỉ tự nhiên của việc. Cho người dùng làm việc khác (chạy nền + thông báo khi xong) |
- Ước lượng thời gian dao động nhiều thì hạ ngưỡng chuyển sang thanh %. Thanh % chạy chậm lúc đầu, nhanh dần, không đứng ở 99%.
- Nguồn: https://www.nngroup.com/articles/response-times-3-important-limits/ · https://www.nngroup.com/articles/progress-indicators/ · https://www.nngroup.com/articles/skeleton-screens/

### 5. Thông báo (indicator, validation, notification)
- **Indicator:** tín hiệu thụ động gắn ngữ cảnh (huy hiệu, chấm, màu trạng thái). Không bao giờ chỉ dùng màu.
- **Validation:** lỗi nhập, tại ô, tồn tại tới khi sửa xong.
- **Notification:** sự kiện hệ thống. *Cần hành động* thì dùng modal hoặc banner không tự tắt. *Thụ động* thì dùng toast, huy hiệu, popover (dễ bị lỡ, nên không dùng cho tin quan trọng). Nội dung phải tự hiểu được khi người dùng đang làm việc khác.
- **Toast:** cho xác nhận thành công hoặc hoàn tác. Mặc định khoảng 5 s (C/D). Dừng khi hover/focus. Có `role="status"`. Không dùng cho lỗi.
- **Banner trang/toàn cục:** lỗi hoặc tình trạng ảnh hưởng cả trang (mất kết nối, hết hạn gói). Tồn tại tới khi được xử lý.
- Nguồn: https://www.nngroup.com/articles/indicators-validations-notifications/ · https://www.nngroup.com/articles/error-message-guidelines/ · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

### 6. Hoàn tác và lối thoát
- Ưu tiên hoàn tác hơn xác nhận. Đổi nhiều liên tiếp thì có hoàn tác nhiều bước. Có Ctrl/⌘+Z.
- Lời nhắc hoàn tác phải hiện đủ lâu (NN/g chê snackbar Google Drive tắt sau vài giây). Đề xuất ≥ khoảng 8–10 s hoặc tới khi người dùng thao tác tiếp (E, ý kiến).
- Mọi quy trình nhiều bước có nút Huỷ dễ thấy. Huỷ bản nháp thì hỏi lưu hay bỏ. Không đặt nút "Reset" trông giống "Hoàn tác".
- Nguồn: https://www.nngroup.com/articles/user-control-and-freedom/

### 7. Tìm kiếm
- Ô hiện sẵn ở đầu trang, có trên mọi trang (marketing: header; web-app: topbar, kèm Ctrl/⌘+K).
- Rộng đủ cho truy vấn điển hình. Mặc định tìm toàn bộ. Phạm vi hẹp thì ghi rõ và có nút mở rộng.
- Trang kết quả: lần tìm đầu chỉ thành công 51%, gần nửa số người thất bại lần đầu sẽ bỏ luôn, và hầu như không ai xem quá trang 2. Vì vậy cần gợi ý sửa chính tả, gợi ý khi 0 kết quả, gợi ý thu hẹp khi quá nhiều.
- Nguồn: https://www.nngroup.com/articles/search-visible-and-simple/

### 8. Lọc / facet
- **Tương tác** (cập nhật ngay): nhanh dưới 1 s, người dùng khám phá. **Theo lô** (nút Áp dụng): chậm, mobile, người dùng biết rõ tiêu chí. Khi không chắc thì nghiêng về theo lô. Có thể đoán ý định (con trỏ rời vùng lọc, 1–2 s không thao tác).
- Hiện số kết quả cạnh mỗi giá trị lọc để tránh tổ hợp ra 0. Làm mờ vùng kết quả khi tải. Không nhảy lên đầu trang.
- Quy ước D (Baymard, design system): hiện chip "bộ lọc đang áp dụng" phía trên kết quả + nút "Xoá tất cả". Giữ bộ lọc trong URL. Chưa đọc trực tiếp bài Baymard "Applied Filters".
- Nguồn: https://www.nngroup.com/articles/applying-filters/ · https://www.nngroup.com/articles/filters-vs-facets/

### 9. Phân trang / Tải thêm / cuộn vô hạn

| Mẫu | Dùng khi | Luật |
|---|---|---|
| Phân trang | Catalog rất lớn, bảng dữ liệu web-app, cần mốc để quay lại và so sánh | Người dùng gần như chỉ dùng Trước/Sau (Baymard), nên để hai nút này nổi bật. Số trang và tổng số bản ghi hiển thị rõ. Trang hiện tại nằm trong URL |
| Tải thêm | Danh mục ecom vừa và nhỏ, listing marketing | Nạp sẵn 50–150 (desktop ecom). "Đã xem 40/333". Footer vẫn với tới được. URL đổi theo lô |
| Cuộn vô hạn | Feed, nội dung đồng nhất, lướt | Giữ vị trí khi Back. `role="feed"`. Không dùng ở trang có footer quan trọng |
| Tải hết | Dưới khoảng 40 mục, tải nhanh | — |
- Bảng dữ liệu web-app: phân trang hoặc cuộn ảo kèm chọn số dòng/trang, giữ trạng thái lọc và sắp xếp trong URL (quy ước D).
- Nguồn: https://www.nngroup.com/articles/infinite-scrolling-tips/ · https://www.nngroup.com/articles/alternatives-pagination-listing-pages/ · https://baymard.com/research-articles/number-of-items-loaded-by-default · https://smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons

### 10. Tab, accordion, tooltip, drawer
- **Tab:** nội dung dài, chia nhóm rõ, không cần so sánh giữa các tab. Desktop ưu tiên tab, mobile ưu tiên accordion. Một hàng. Hỗ trợ phím mũi tên, Enter/Space và ARIA tabs.
- **Accordion:** người dùng chỉ cần vài phần (FAQ, chi tiết sản phẩm). Caret hoặc +. Cả tiêu đề đều bấm được. Có Mở tất cả. Khi in thì tự mở hết.
- **Tooltip:** chỉ cho thông tin phụ và nhãn của icon. Mở bằng hover + focus. Esc đóng được. Trên cảm ứng dùng popup tip.
- **Drawer/side panel (non-modal):** xem hoặc sửa nhanh một bản ghi mà vẫn thấy danh sách. Drawer có lớp phủ chặn thì coi như modal và áp luật modal. Chưa tìm được bài NN/g riêng về drawer, đây là suy từ bài modal/non-modal (E).
- Nguồn: https://www.nngroup.com/articles/tabs-used-right/ · https://www.nngroup.com/articles/accordions-on-desktop/ · https://www.nngroup.com/articles/tooltip-guidelines/ · https://www.nngroup.com/articles/modal-nonmodal-dialog/

### 11. Nguyên lý tương tác nền (nguồn thứ cấp)
- **IxDF, 5 chiều** (Crampton Smith & Silver): chữ, hình, không gian và thiết bị, thời gian (chuyển động, tiến trình, tiếp tục việc dở), hành vi (phản hồi). Kèm các ý: affordance, feedback kịp thời, xử lý lỗi, học được nhờ mẫu quen, kích thước hợp phương thức nhập. https://ixdf.org/literature/topics/interaction-design
- **Designing Web Interfaces (Scott & Neil)**, 6 nguyên lý: Make it Direct (sửa tại chỗ), Keep it Lightweight (công cụ theo ngữ cảnh), Stay on the Page (không reload), Provide an Invitation (gợi mở tương tác sâu), Use Transitions, React Immediately. https://principles.design/examples/principles-and-patterns-for-rich-interaction (thứ cấp; trang O'Reilly 403)

## Quy trình IA cho chương 12

**Khi nào cần làm IA kỹ, khi nào làm nhẹ**

| Tình huống | Việc tối thiểu |
|---|---|
| Landing 1 trang, site ≤10 trang | Danh mục nội dung + sitemap 1–2 tầng. Không cần card sort |
| Website/ecom ≥30 trang, app ≥5 khu vực | Kiểm kê nội dung → card sort mở → nháp cây → tree test → chốt nav model |
| Thiết kế lại IA đang chạy | Tree test cây hiện tại làm mốc → sửa → tree test cây mới (mỗi người chỉ thử 1 cây) |
| Thêm 1 khu vực vào app đã có | Tree test nhẹ (định tính, vài người) cho vị trí và nhãn mới |

**Card sort** (khám phá mô hình nhóm của người dùng):
- Kiểu **mở** là mặc định. Kiểu **đóng** để xác nhận (nhưng tree test thường tốt hơn). Kiểu **lai** thì tránh, vì dễ dẫn dắt.
- **≥15 người** nếu định tính có điều phối (think-aloud). **30–50+ người** nếu định lượng không điều phối.
- **30–50 thẻ.** Trên 50 thẻ người ta mệt và dồn vào nhóm "Khác". Chạy thử pilot trước.
- Đầu ra: ma trận tương đồng, dendrogram, các nhóm và tên nhóm hay gặp. Tên do người dùng đặt chưa phải nhãn cuối cùng.
- Giới hạn: chỉ ra được 1 tầng, không có ngữ cảnh. Vì vậy luôn tree test lại cây.
- https://www.nngroup.com/articles/card-sorting-definition/

**Tree test** (đánh giá cây, không có giao diện):
- Dùng sau card sort hoặc trước khi vẽ layout/nội dung. Định tính cần vài người. Định lượng cần mẫu lớn hơn (NN/g không cho số; quy ước ngành ≥50, bậc E).
- Nhiệm vụ: kịch bản ngắn, **không dùng đúng chữ trên nhãn**. Đáp án đúng là nút lá. Có 1 nhiệm vụ khởi động. Thêm nhiệm vụ kiểm nhãn cha và vùng nghi có vấn đề.
- Số đo: tỉ lệ thành công, **directness** (đi thẳng hay quay lui), thời gian, nơi chọn sai (gợi ý cần polyhierarchy hoặc link chéo).
- NN/g không cho ngưỡng đạt. Gợi ý nội bộ: nhiệm vụ chính ≥70–80% thành công + directness cao, coi như đạt (E, cần người dùng chốt).
- https://www.nngroup.com/articles/tree-testing/

**Đầu ra tối thiểu cho chương 12 (giao cho bước wireframe):**
1. **Danh mục nội dung/chức năng** (bảng: mục, chủ sở hữu, tần suất dùng, vai trò thấy).
2. **Sitemap**: cây ≤4 tầng, đánh số, ghi rõ trang nào có trang thật (để làm breadcrumb).
3. **Nav model**: global (vị trí, danh sách mục), local (khu nào có), utility, breadcrumb (khu nào), footer, tìm kiếm (phạm vi), Ctrl+K (web-app), hành vi trên mobile.
4. **Bảng nhãn**: nhãn chốt, từ đồng nghĩa (đưa vào tìm kiếm và Ctrl+K), nhãn cấm (biệt ngữ nội bộ).
5. **Bằng chứng**: kết quả card sort/tree test nếu có, hoặc ghi "chưa kiểm, rủi ro".
- Nguồn khung IA (Rosenfeld, Morville, Arango, *Information Architecture for the Web and Beyond*, 4th ed.): 4 hệ thống là **organization, labeling, navigation, search**, cộng controlled vocabulary và metadata. Nguồn thứ cấp: trang O'Reilly bị 403, lấy theo hiểu biết chung và bài NN/g IA vs Navigation (kiểm kê, audit, nhóm, taxonomy, metadata). https://www.oreilly.com/library/view/information-architecture-for/9781491913529/ · https://www.nngroup.com/articles/ia-vs-navigation/

## Chỗ chưa chắc / ý kiến trái chiều

- **Số mục điều hướng tối đa:** NN/g bác "7±2" làm luật cứng (13 mục dọc vẫn chạy). Con số 5–7 mục trên header marketing chỉ là quy ước (D), không có nghiên cứu đo trực tiếp. Skill nên ghi luật "nhóm lại khi quá khoảng 9" thay vì cấm cứng.
- **Hover hay click cho menu:** bài mega menu không bắt buộc kiểu nào, chỉ đưa ngưỡng ms nếu dùng hover. Bài menu-design thì khuyên **click**. Đề xuất: web-app luôn click. Marketing có thể dùng hover theo ngưỡng 500 ms nhưng **vẫn phải mở được bằng click/Enter**.
- **Ngưỡng tiến trình:** bài progress-indicators nói spinner cho 2–9 s. Bài skeleton nói "dưới 10 s đều được". Bài 3 giới hạn nói "trên 1 s đổi con trỏ". Đoạn 1–2 s không thống nhất. Đề xuất: trạng thái nút "Đang lưu…" từ khoảng 1 s, spinner hoặc skeleton từ khoảng 2 s (có thể trì hoãn hiện khoảng 300–500 ms để khỏi nháy; ý kiến E).
- **Thời lượng toast:** NN/g không có số. Chỉ có design system (Canva, Sainsbury's, Maersk: 5 s; ServiceTitan: 8 s; Volvo: có hành động thì không tự ẩn). WCAG 2.2.1 đòi người dùng điều chỉnh được nếu nội dung quan trọng. Toast có "Hoàn tác" nên ≥ khoảng 8–10 s hoặc không tự ẩn.
- **Thứ tự nút OK/Huỷ:** NN/g nói hai cách đều được, theo nền tảng của đa số người dùng. Nếu không biết thì để OK trước. Nhiều design system web hiện nay (Material, Fluent web, Shopify Polaris) đặt nút chính ở **bên phải**. Skill cần chốt một quy ước (đề xuất: nút chính ở phải, nhất quán toàn sản phẩm). Bậc C, chưa kiểm ở vòng này.
- **Rail chỉ icon trong web-app:** NN/g phản đối icon không nhãn. Nhiều SaaS lại dùng rail thu gọn. Thoả hiệp: mặc định mở có nhãn, rail là lựa chọn của người dùng, rail luôn có tooltip.
- **Ô tìm kiếm ≥27 ký tự:** đây là con số NN/g từng đưa trong các bài cũ, nhưng bài đọc lần này không nêu. Ghi E cho tới khi có người kiểm.
- **Ngưỡng 50–150 sản phẩm** (Baymard) chỉ áp cho danh mục ecom desktop. Mobile và bảng dữ liệu B2B khác hẳn, đừng áp sang.
- **Tree test:** cỡ mẫu và ngưỡng thành công không có trong bài NN/g. Các số ≥50 người và ≥70–80% đang là quy ước ngành (E).
- **Inline validation:** NN/g ("đừng validate quá sớm", khi rời ô) và luồng "chỉ validate khi submit" của GOV.UK (C) trái nhau với form ngắn. Đề xuất: form dài hoặc ô phức tạp thì kiểm khi blur. Form ngắn (≤ khoảng 5 ô) kiểm khi submit cũng chấp nhận được. Chưa đọc trực tiếp GOV.UK ở vòng này.
- **Nguồn sách** (Tidwell, Scott & Neil, Rosenfeld/Morville, Interaction Design: Beyond HCI): các trang O'Reilly bị 403. Chỉ dùng mục lục và tóm tắt thứ cấp, không có luật nào bậc B lấy từ sách. Cuốn *Interaction Design: Beyond HCI* chưa tìm được bản tóm tắt công khai đáng tin, chưa dùng.
- **Drawer/side sheet:** không có bài NN/g riêng trong vòng đọc này. Luật về drawer suy từ bài modal/non-modal và APG, cần người nghiên cứu phần thành phần (design system C) bổ sung.
