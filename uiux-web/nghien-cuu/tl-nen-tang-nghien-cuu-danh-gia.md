# Tài liệu: nền tảng HCI, nghiên cứu, đánh giá

> Người soạn: nhóm nghiên cứu skill `uiux-web` (phạm vi: HCI & nền tảng UX, nghiên cứu người dùng, đánh giá & tối ưu chuyển đổi). Ngày đọc nguồn: 2026-11-27.
> Bậc bằng chứng: A = W3C/WCAG · B = nghiên cứu có đo (NN/g, Baymard, bài báo HCI) · C = design system lớn · D = quy ước ≥3 nguồn · E = một nguồn / ý kiến.
> Ghi chú bậc: bài NN/g được xếp B theo quy ước của đợt này, nhưng một số con số NN/g là **khuyến nghị chuyên gia** chứ không phải số đo; chỗ đó ghi "B (khuyến nghị)". Sách có bản quyền chỉ dùng qua tóm tắt công khai, ghi "thứ cấp".

## Tóm tắt

- Lõi đánh giá nên dựng trên **10 heuristic Nielsen** + **thang nghiêm trọng 0–4** của NN/g; một người chấm là không đủ tin cậy — cần ≥3 lượt chấm độc lập rồi lấy trung bình (với agent: 3 lượt theo 3 "lăng kính" khác nhau).
- Định thời phản hồi có ngưỡng rõ: **0,1 s** (tức thì) · **0,4 s** (Doherty) · **1 s** (phải báo đang xử lý) · **10 s** (thanh % + nút hủy + ước lượng thời gian).
- Phân cấp thị giác kiểm được: **≤3 cấp cỡ**, **≤2 phần tử lớn**, phép thử **làm mờ/nheo mắt** để xác nhận tiêu điểm; nhóm bằng khoảng cách trước, viền/nền sau.
- Nghiên cứu nhẹ đủ dùng: **5 người/nhóm/vòng** (~85% vấn đề), lặp **3 vòng** thay vì một vòng 15 người; định lượng cần **~40 người**; card sort **15**.
- Chuyển đổi: A/B chỉ khi có **hàng nghìn người/nhánh**, tính cỡ mẫu trước (baseline, MDE, 95%), chạy **≥1–2 tuần**, không dừng sớm, luôn có **chỉ số bảo vệ (guardrail)**; A/B cho biết "cái gì", không cho biết "vì sao".
- Đẹp làm người dùng **tưởng** dễ dùng hơn (aesthetic-usability) → không lấy cảm nhận đẹp làm bằng chứng dùng được; đo bằng hành vi (task success, thời gian, lỗi).
- Trợ năng: không công cụ tự động nào đủ để kết luận tuân thủ; phải kết hợp Easy Checks + công cụ + người thật (WAI).

## Luật kiểm được

| Chương | Luật (một câu, kiểm được) | Số đo / ngưỡng | Nhánh | Bậc | Nguồn (URL) |
|---|---|---|---|---|---|
| 01 | Mục điều hướng của trang hiện tại phải được đánh dấu khác biệt ("bạn đang ở đây"), không chỉ bằng màu. | 100% trang có dấu vị trí; dấu có ≥1 tín hiệu ngoài màu (đậm, gạch, nền) | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 01 | Vị trí logo, menu chính, tìm kiếm, tài khoản theo quy ước phổ biến của loại site đó (Jakob's Law); lệch quy ước phải có lý do ghi rõ. | logo → trang chủ; menu chính trên/trái; tìm kiếm & tài khoản phía trên-phải | chung | B/D | https://lawsofux.com/jakobs-law/ · https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 01 | Mọi modal, luồng nhiều bước, chế độ đặc biệt có lối thoát hiển thị (Hủy/Đóng/Quay lại) không cần quá 1 thao tác. | lối thoát ≤1 click, luôn hiện | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 01 | Điều hướng chính hiển thị nhãn chữ (nhận ra thay vì nhớ lại); icon-only chỉ cho biểu tượng quy ước (tìm kiếm, đóng, giỏ hàng) hoặc rail đã có tooltip. | 0 mục cấp 1 chỉ có icon không nhãn trên desktop | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 01 | Bất kỳ trang nào được "thả vào" giữa chừng vẫn trả lời được: site gì, trang gì, các mục chính, tôi đang ở đâu, tìm kiếm ở đâu (Trunk test của Krug). | 5/5 câu trả lời được trong ~5 giây | chung | E (thứ cấp) | https://www.ciscopress.com/content/images/9780321965516/samplepages/0321965515.pdf · https://en.wikipedia.org/wiki/Don%27t_Make_Me_Think |
| 01 | Không dùng "7±2" làm giới hạn cứng số mục menu; thay vào đó nhóm thành cụm có tiêu đề và làm nổi mục được khuyến nghị (Hick + Miller). | có nhóm/tiêu đề khi danh sách dài; ≥1 mục gợi ý nổi bật nếu là lựa chọn | chung | B/D | https://lawsofux.com/millers-law/ · https://lawsofux.com/hicks-law/ |
| 02 | Phần tử quan trọng nhất của khuôn trang là phần tử lớn nhất; số phần tử "lớn" tối đa 2. | ≤2 phần tử cấp lớn nhất / màn | chung | B (khuyến nghị) | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 02 | Xác định thứ tự nội dung (thông điệp chính) **trước** khi dựng khuôn; sau dựng phải thử với người dùng mục tiêu. | có danh sách ưu tiên nội dung trước wireframe | chung | B | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 03 | Dùng tối đa 3 cấp cỡ chữ/phần tử (nhỏ–vừa–lớn) cho thân nội dung một màn. | ≤3 cấp; tham chiếu web: thân 14–16px, tiêu đề phụ 18–22px, tiêu đề ≤32px | chung | B (khuyến nghị) | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 03 | Phép thử làm mờ: làm mờ ảnh chụp màn, tiêu điểm nổi nhất phải đúng phần tử dự định. | mờ 5–10px và 20px; tiêu điểm = CTA/tiêu đề dự định | chung | B | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 03 | Khoảng cách trong nhóm nhỏ hơn khoảng cách giữa các nhóm; tiêu đề gần nội dung của nó hơn nội dung phía trước (Proximity). | gap trong nhóm < gap giữa nhóm (vd 8 vs 24); khoảng trên tiêu đề > khoảng dưới | chung | B/D | https://lawsofux.com/law-of-proximity/ · https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 03 | Viền/nền bao (Common region) chỉ thêm khi khoảng trắng không đủ để nhóm; dùng tiết kiệm. | không lồng ≥3 lớp khung; mỗi khung có lý do nhóm | chung | B/D | https://lawsofux.com/law-of-common-region/ · https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 03 | Phần tử cùng chức năng có cùng kiểu dáng; khác chức năng thì khác kiểu (Similarity) — link không trông như chữ thường, nhãn tĩnh không trông như nút. | 0 trường hợp cùng kiểu–khác chức năng | chung | B/D | https://lawsofux.com/law-of-similarity/ |
| 03 | Mục quan trọng đặt đầu hoặc cuối chuỗi (Serial position) — vd mục chính ở đầu menu, CTA ở cuối section. | mục ưu tiên ở vị trí 1 hoặc cuối | chung | D | https://lawsofux.com/serial-position-effect/ |
| 04 | Mỗi vùng/màn chỉ có một hành động chính nổi bật (Von Restorff); nhấn mạnh dùng tiết kiệm để không bị coi là quảng cáo. | 1 nút primary / vùng quyết định | chung | B/D | https://lawsofux.com/von-restorff-effect/ |
| 04 | Phần tử tương tác phải có tín hiệu (signifier) cho biết dùng thế nào: hình dạng, màu, con trỏ, trạng thái hover/focus. | 100% phần tử bấm được có ≥2 tín hiệu (hình + hover/focus) | chung | B (thứ cấp Norman) | https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things · https://ixdf.org/literature/topics/interaction-design |
| 04 | Bố trí điều khiển khớp với kết quả (natural mapping) — vd nút sắp xếp nằm trên cột nó sắp xếp, nút hành động nằm cạnh đối tượng nó tác động. | điều khiển cách đối tượng ≤1 vùng | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 04 | Đích bấm đủ lớn, đủ cách nhau, đặt gần nơi người dùng đang thao tác (Fitts); sàn đo dùng WCAG 2.5.8. | ≥24×24 CSS px (AA); khuyến khích 44×44 (AAA 2.5.5) | chung | A + B | https://lawsofux.com/fittss-law/ · https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| 04 | Web-app cung cấp phím tắt/tăng tốc cho thao tác tần suất cao, không bắt người mới phải biết. | ≥1 phím tắt cho mỗi thao tác top-5 tần suất; có trang/khay liệt kê | web-app | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 04 | Ô nhập chấp nhận nhiều định dạng hợp lý (SĐT có/không khoảng trắng, ngày nhiều kiểu, số có dấu chấm), tự chuẩn hóa, báo rõ giới hạn (Postel). | 0 lỗi chỉ vì khoảng trắng/định dạng | chung | E/D | https://lawsofux.com/postels-law/ |
| 04 | Hệ thống gánh độ phức tạp không thể bỏ (Tesler): mặc định hợp lý, tự điền từ dữ liệu đã có, trợ giúp tại chỗ (tooltip) thay vì bắt người dùng nhớ. | mỗi trường bắt buộc có mặc định hoặc lý do không thể có | chung | E/D | https://lawsofux.com/teslers-law/ |
| 05 | Dùng ngôn ngữ của người dùng, không dùng thuật ngữ nội bộ/kỹ thuật; nhãn và icon mới phải được thử. | 0 mã lỗi/biến/ID nội bộ hiện cho người dùng | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 05 | Thông báo lỗi: ngôn ngữ thường + nêu chính xác vấn đề + gợi ý cách sửa (hoặc nút sửa ngay), hiển thị dễ thấy. | lỗi có đủ 3 phần: cái gì sai, ở đâu, làm gì | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 05 | Trợ giúp đặt trong ngữ cảnh, tìm được, ngắn, liệt kê bước cụ thể — không dựa vào hướng dẫn dài (người dùng không đọc manual: paradox of the active user). | help ≤1 click từ chỗ cần; dạng bước | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ · https://lawsofux.com/paradox-of-the-active-user/ |
| 05 | Thiết kế để quét chứ không để đọc: tiêu đề có nghĩa, đoạn ngắn, từ khóa đầu dòng; lựa chọn "hợp lý đầu tiên" người dùng gặp phải là lựa chọn đúng (satisficing). | tiêu đề section đọc riêng vẫn hiểu | chung | E (thứ cấp Krug) | https://en.wikipedia.org/wiki/Don%27t_Make_Me_Think |
| 05 | Chia thông tin thành cụm có nghĩa (chunking): số dài nhóm chữ số, form dài chia nhóm, nội dung dài chia section có tiêu đề. | SĐT/mã ≥8 ký tự hiển thị theo nhóm | chung | B/D | https://lawsofux.com/chunking/ · https://lawsofux.com/millers-law/ |
| 05 | Mọi phần tử/nội dung phải phục vụ mục tiêu chính; thứ ít dùng đẩy xuống/ẩn (tối giản ≠ phẳng). | mỗi phần tử trả lời được "phục vụ tác vụ nào" | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 06 | Màu: thiết kế đơn giản ≤2 màu chính + 2 màu phụ; phức tạp ≤3 biến thể tương phản; màu ấm sáng (đỏ) dành cho cảnh báo/lỗi. | đếm màu nhấn ≤4; đỏ không dùng trang trí | chung | B (khuyến nghị) | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 06 | Phân cấp/trạng thái không dựa vào màu đơn thuần. | mọi trạng thái có ≥1 tín hiệu ngoài màu | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html · https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 07 | Chuyển động dùng để tạo tương phản phải cân nhắc người nhạy cảm chuyển động; tôn trọng `prefers-reduced-motion`. | có nhánh giảm chuyển động | chung | A + B | https://lawsofux.com/von-restorff-effect/ · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html |
| 07 | Hoạt ảnh/skeleton dùng để giữ chú ý khi tải (hiệu năng cảm nhận), không để trang trí. | chỉ dùng khi chờ >~0,4–1 s | chung | B/E | https://lawsofux.com/doherty-threshold/ |
| 08 | Phản hồi thao tác ≤0,1 s cho cảm giác tức thì (chọn, bật/tắt, highlight) — không cần chỉ báo riêng. | ≤100 ms | chung | B | https://www.nngroup.com/articles/response-times-3-important-limits/ |
| 08 | Hệ thống phản hồi trong ~400 ms để giữ nhịp làm việc (Doherty). | ≤400 ms cho phản hồi thị giác đầu tiên | chung | B/E | https://lawsofux.com/doherty-threshold/ |
| 08 | Chờ >1 s phải có dấu hiệu "đang xử lý"; 2–10 s dùng chỉ báo gọn (spinner nhỏ/đếm); >10 s dùng thanh % + nút hủy + ước lượng thời gian. | 1 s / 2–10 s / >10 s | chung | B | https://www.nngroup.com/articles/response-times-3-important-limits/ |
| 08 | Khi không biết tổng khối lượng, hiện tiến độ tuyệt đối (đã xử lý X mục, tên mục hiện tại); spinner chung là phương án cuối. | có số đếm hoặc tên mục | chung | B | https://www.nngroup.com/articles/response-times-3-important-limits/ |
| 08 | Hiện trạng thái hệ thống **trước** mọi hành động có hậu quả (sẽ xóa gì, gửi cho ai, trừ bao nhiêu). | 100% hành động phá hủy/tài chính có tóm tắt hệ quả | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 08 | Ngăn lỗi trước khi báo lỗi: ràng buộc + mặc định chặn slip; xác nhận hoặc hoàn tác cho hành động rủi ro; ưu tiên chặn lỗi chi phí cao trước. | hành động không hoàn tác được: có xác nhận; còn lại: ưu tiên Undo | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 08 | Có undo/redo cho thao tác chỉnh sửa (soạn, kéo thả, xóa mềm). | Undo ≥5 s sau xóa (toast) hoặc Ctrl+Z | web-app | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 08 | Luồng nhiều bước hiển thị tiến độ (bước x/y, thanh) — động lực tăng khi gần đích (Goal-gradient). | mọi luồng ≥3 bước có chỉ báo bước | chung | B/D | https://lawsofux.com/goal-gradient-effect/ |
| 08 | Việc dang dở được hiển thị lại (checklist onboarding, bản nháp) — người dùng nhớ việc chưa xong (Zeigarnik). | có lối tiếp tục bản nháp/checklist | chung | E | https://lawsofux.com/zeigarnik-effect/ |
| 09 | Đánh giá trợ năng sớm và lặp lại; kết hợp Easy Checks + công cụ + người thật; không công cụ nào đủ để kết luận tuân thủ. | ≥3 lớp kiểm: tự động, thủ công, người dùng | chung | A | https://www.w3.org/WAI/test-evaluate/ |
| 09 | Easy Checks tối thiểu: alt ảnh, title trang, cấu trúc heading, tương phản, skip link, focus bàn phím, lang, zoom, phụ đề, nhãn form, trường bắt buộc. | 13/13 mục qua | chung | A | https://www.w3.org/WAI/test-evaluate/ |
| 09 | Kiểm tuân thủ chính thức theo WCAG-EM (phạm vi, mẫu trang, kiểm, báo cáo). | có báo cáo WCAG-EM khi khách hàng yêu cầu tuân thủ | chung | A | https://www.w3.org/WAI/test-evaluate/ |
| 10 | Ngưỡng hiệu năng cảm nhận dùng chung với chương 08: 0,1 s / 0,4 s / 1 s / 10 s. | như trên | chung | B | https://www.nngroup.com/articles/response-times-3-important-limits/ |
| 11 | Đánh giá heuristic do 3–5 người làm **độc lập**, mỗi người 1–2 giờ, không xem bài nhau, rồi gộp bằng affinity. | 3–5 người; 1–2 h | chung | B | https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ |
| 11 | Mỗi vấn đề chấm nghiêm trọng 0–4 (0 không phải lỗi · 1 thẩm mỹ · 2 nhỏ · 3 lớn · 4 thảm họa, phải sửa trước phát hành) theo tần suất, tác động, tính lặp lại, ảnh hưởng thị trường. | trung bình ≥3 người chấm; ~30 phút/người | chung | B | https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/ |
| 11 | Ưu tiên sửa theo mức nghiêm trọng × tần suất, rồi cân với chi phí; đánh dấu "quy ước web" khi ≥80% site hàng đầu làm đúng. | Baymard: Interruption/Disruptive/Harmful × A few…All | chung | B | https://baymard.com/research/methodology |
| 11 | Điểm SUS là thang 0–100 không phải phần trăm; 68 = trung bình; >80,3 = hạng A; <51 = F; luôn kèm khoảng tin cậy. | 68 / 80,3 / 51 | chung | B | https://measuringu.com/sus/ |
| 11 | Đo dùng được bằng hành vi (tỷ lệ hoàn thành, thời gian, lỗi), không bằng cảm nhận đẹp — giao diện đẹp làm lỗi bị che trong test. | mỗi đánh giá có ≥1 chỉ số hành vi | chung | B | https://lawsofux.com/aesthetic-usability-effect/ · https://www.nngroup.com/articles/which-ux-research-methods/ |
| 11 | Benchmark định lượng dùng ~40 người (95% tin cậy, sai số 15%); không chấp nhận sai số >20%. | 40 (nhị phân); 47 (liên tục) | chung | B | https://www.nngroup.com/articles/summary-quant-sample-sizes/ |
| 11 | So sánh cạnh tranh 2–4 đối thủ, có ít nhất một đối thủ **tốt hơn** mình; mục tiêu là cải thiện, không chép. | 2–4 site; mỗi người thử ≤2–3 site, xáo thứ tự | chung | B | https://www.nngroup.com/articles/competitive-usability-evaluations/ |
| 12 | Test định tính 5 người/nhóm người dùng/vòng (~85% vấn đề); 2 nhóm: 3–4 người/nhóm; ≥3 nhóm: 3 người/nhóm. | 1 người ≈31% vấn đề; công thức N(1−(1−L)^n) | chung | B | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ |
| 12 | Chia ngân sách thành ≥3 vòng test–sửa–test thay vì một vòng lớn. | 3×5 thay 1×15 | chung | B | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ |
| 12 | Card sorting cần ~15 người. | 15 | chung | B | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ |
| 12 | Phỏng vấn dùng cho khám phá (nhu cầu, mô hình tư duy), **không** để đánh giá thiết kế; câu hỏi mở, hỏi sự kiện cụ thể đã xảy ra, không dẫn dắt; thử guide trước. | 0 câu hỏi dẫn dắt/có-không ở câu chính | chung | B | https://www.nngroup.com/articles/user-interviews/ |
| 12 | Persona phải dựa trên dữ liệu nghiên cứu; chỉ giữ chi tiết ảnh hưởng quyết định thiết kế; một nhân vật cụ thể thay vì "mọi người". | mỗi trường persona trỏ tới dữ liệu hoặc ghi "giả định" | chung | B | https://www.nngroup.com/articles/persona/ |
| 12 | Journey map: 1 actor + 1 kịch bản/bản đồ; gồm giai đoạn, hành động–suy nghĩ–cảm xúc, cơ hội có người phụ trách + chỉ số; giả định phải đánh dấu. | 1 actor/bản đồ; mỗi cơ hội có owner + metric | chung | B | https://www.nngroup.com/articles/journey-mapping-101/ |
| 12 | Phân tích tác vụ (HTA): mục tiêu → tác vụ → tác vụ con + "plan" cho nhánh (người mới/chuyên gia, quên mật khẩu); ưu tiên quan sát tại ngữ cảnh hơn tự khai. | có cây tác vụ + tần suất cho tác vụ chính | chung | B | https://www.nngroup.com/articles/task-analysis/ |
| 12 | Chọn phương pháp theo câu hỏi và giai đoạn: khám phá (phỏng vấn, field, survey) → hình thành (card sort, tree test, usability) → tổng kết (benchmark, A/B, analytics). | mỗi câu hỏi nghiên cứu gắn đúng 1 loại | chung | B | https://www.nngroup.com/articles/which-ux-research-methods/ |
| 12 | Khảo sát: ngắn, chủ yếu câu đóng, thang cân bằng quanh điểm giữa, không hỏi dự đoán tương lai, hỏi khoảng gần (7 ngày qua), lựa chọn loại trừ nhau và bao trọn, có "Không áp dụng", đa số câu tùy chọn. | thang 5 điểm cân bằng; 1 câu mở cuối | chung | B | https://www.nngroup.com/articles/survey-best-practices/ |
| 12 | A/B: giả thuyết từ nghiên cứu; 1 thay đổi/nhánh; tính cỡ mẫu trước (baseline, MDE, 95%); chạy ≥1–2 tuần; không dừng sớm; có guardrail; chạy A/A trước lần đầu. | ví dụ 3% baseline, MDE 20% → ~13.000 người | chung (chủ yếu marketing) | B | https://www.nngroup.com/articles/ab-testing/ |
| 12 | Không A/B trên trang lưu lượng thấp; dùng test định tính thay thế. | cần "hàng nghìn" người/nhánh | chung | B | https://www.nngroup.com/articles/ab-testing/ |
| 12 | Tỷ lệ chuyển đổi = chuyển đổi ÷ mẫu số cố định × 100; tách macro/micro; mẫu nhỏ dùng khoảng tin cậy; khi lưu lượng tăng đột biến xem số tuyệt đối. | "tốt" thường 1–10%, so với chính mình theo thời gian | marketing | B | https://www.nngroup.com/articles/conversion-rates/ |
| 12 | Mỗi trường form thêm vào phải chứng minh giá trị vì có chi phí chuyển đổi đo được. | bỏ mọi trường không dùng cho xử lý | marketing | B | https://www.nngroup.com/articles/conversion-rates/ |
| 14 | Không lấy "con số 7" biện minh cho giới hạn tùy tiện; không đơn giản hóa tới mức trừu tượng (icon không nhãn, ẩn chức năng). | — | chung | B/D | https://lawsofux.com/millers-law/ · https://lawsofux.com/hicks-law/ |
| 14 | Nhấn mạnh quá nhiều = không gì nổi; phần tử nổi kiểu quảng cáo bị bỏ qua. | ≤1 phần tử "nổi" / vùng | chung | B/D | https://lawsofux.com/von-restorff-effect/ |
| 14 | Trang trí không được cản tác vụ (ví dụ ấm trà của NN/g); mọi phần tử thừa cạnh tranh với nội dung chính. | — | chung | B | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 15 | Đầu tư chăm chút vào khoảnh khắc đỉnh và kết thúc (hoàn tất đơn, gửi thành công, đóng kỳ) vì trải nghiệm được nhớ theo đỉnh + cuối; trải nghiệm tiêu cực nhớ lâu hơn. | màn thành công/kết thúc có thiết kế riêng, không chỉ toast | chung | B/D | https://lawsofux.com/peak-end-rule/ |
| 15 | Thẩm mỹ tăng mức khoan dung với lỗi nhỏ — là giá trị thật của lớp premium, nhưng chỉ đặt lên nền đã đạt usability. | lớp premium chỉ áp sau khi không còn lỗi mức ≥3 | chung | B | https://lawsofux.com/aesthetic-usability-effect/ |
| nganh/ecom | Dùng bộ guideline Baymard (đo trên 4.400+ phiên test, 344 site) làm gói ngành TMĐT; quy ước ≥80% site hàng đầu làm đúng thì không lệch. | — | marketing/ecom | B | https://baymard.com/research/methodology |
| nganh/* | Bộ heuristic có thể bổ sung heuristic riêng ngành (domain-specific) bên cạnh 10 heuristic gốc. | — | chung | B | https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ |

## Chuyển thành công cụ cho skill

### (a) Bộ heuristic + thang chấm cho chương 11

**Bộ tiêu chí: 10 heuristic Nielsen + 4 tiêu chí bổ sung** (mã để ghi trong báo cáo):

| Mã | Tiêu chí | Câu hỏi kiểm nhanh (agent tự trả lời có/không, kèm bằng chứng ảnh/DOM) |
|---|---|---|
| H1 | Trạng thái hệ thống | Có dấu "đang ở đâu"? Có phản hồi trong 0,1/1/10 s đúng loại? Hệ quả hiện trước hành động? |
| H2 | Khớp thế giới thật | Nhãn bằng ngôn ngữ người dùng? Không ID/mã nội bộ? Điều khiển cạnh đối tượng? |
| H3 | Kiểm soát & tự do | Mọi modal/luồng có lối thoát? Có Undo cho xóa/sửa? |
| H4 | Nhất quán & chuẩn | Cùng chức năng cùng kiểu? Vị trí logo/menu/tìm kiếm theo quy ước? Cùng từ cho cùng khái niệm? |
| H5 | Ngăn lỗi | Ràng buộc định dạng, mặc định hợp lý, xác nhận hành động không hoàn tác? |
| H6 | Nhận ra hơn nhớ lại | Lựa chọn hiển thị, không bắt nhớ mã/giá trị từ màn khác? Help tại chỗ? |
| H7 | Linh hoạt & hiệu quả | (web-app) Phím tắt, thao tác hàng loạt, lưu bộ lọc? (marketing) đường tắt tới CTA? |
| H8 | Thẩm mỹ & tối giản | Mỗi phần tử phục vụ tác vụ? ≤3 cấp cỡ, ≤2 phần tử lớn? Phép thử làm mờ đúng tiêu điểm? |
| H9 | Nhận diện & phục hồi lỗi | Lỗi nêu cái gì–ở đâu–làm gì, gần trường lỗi, không mã kỹ thuật? |
| H10 | Trợ giúp | Help tìm được, theo ngữ cảnh, dạng bước? |
| X1 | Phân cấp & nhóm (Gestalt) | Proximity/Similarity/Common region đúng; 1 primary/vùng (Von Restorff) |
| X2 | Trợ năng nhanh | 13 Easy Checks của WAI; không dựa vào màu đơn thuần; đích ≥24px |
| X3 | Tốc độ cảm nhận | Ngưỡng 0,4 s/1 s/10 s; skeleton/optimistic đúng chỗ |
| X4 | Mục tiêu chuyển đổi (marketing) hoặc tác vụ chính (web-app) | Tác vụ/CTA chính hoàn thành được bằng đường ngắn nhất? Trường form thừa? |

**Cách chấm (đề xuất — E, dựa trên NN/g + Baymard):**
1. Liệt kê **vấn đề**, không chấm cảm tính theo tiêu chí. Mỗi vấn đề: mã tiêu chí · vị trí · bằng chứng · **mức nghiêm trọng NN/g 0–4** · **tần suất** (Baymard: ít/vài/đa số/gần hết/tất cả) · đề xuất sửa.
2. Mức nghiêm trọng xét 4 yếu tố NN/g: tần suất, tác động (vượt qua dễ/khó), tính lặp lại, ảnh hưởng thị trường/niềm tin. Quy đổi nhanh: chặn hoàn thành tác vụ hoặc gây mất dữ liệu/tiền = **4**; làm dừng hẳn, phải tự xoay xở = **3**; chậm/khựng ngắn = **2**; chỉ thẩm mỹ = **1**.
3. **Chống người-chấm-đơn**: NN/g nói một người chấm không đáng tin, trung bình 3 người là đủ. Agent chạy **3 lượt độc lập** với 3 lăng kính (người dùng mới · người dùng thường xuyên/chuyên gia · người dùng trợ năng/bàn phím), mỗi lượt không xem kết quả lượt trước, rồi gộp và lấy **trung bình** mức nghiêm trọng (làm tròn lên khi có lượt chấm 4).
4. **Điểm màn (0–100)** = 100 − Σ phạt: mức 4 = −25, mức 3 = −8, mức 2 = −3, mức 1 = −1 (nhân ×1,5 nếu tần suất "đa số" trở lên). **Cổng giao**: còn bất kỳ vấn đề mức 4 → *không giao*, điểm tối đa 59; còn mức 3 → tối đa 79; ≥90 mới gọi là "đạt chuẩn".
5. Báo cáo theo heuristic (như workbook NN/g) + danh sách ưu tiên: mức × tần suất, cân chi phí (cờ Baymard "Low cost", "Web convention", "Missed opportunity").
6. Khi có người dùng thật: thêm **SUS** sau test (68 = trung bình, >80,3 = A) và tỷ lệ hoàn thành tác vụ; báo kèm khoảng tin cậy.

### (b) Bước nghiên cứu/khám phá nhẹ cho chương 12

**Khi nào làm gì** (chọn theo câu hỏi, không làm hết):

| Tình huống | Phương pháp tối thiểu | Cỡ | Đầu ra |
|---|---|---|---|
| Sản phẩm/ngành mới, chưa rõ người dùng | Phỏng vấn khám phá | 5–8 người/nhóm (thực hành phổ biến; NN/g không cố định số) | Danh sách nhu cầu + điểm đau + câu trích |
| Luồng kéo dài theo thời gian / nhiều kênh (mua hàng, onboarding, đặt chỗ) | Journey map 1 actor–1 kịch bản | 1 bản đồ/kịch bản | Giai đoạn, cảm xúc, cơ hội có owner + metric |
| Màn nghiệp vụ phức tạp (ERP, WMS, sổ quỹ) | Phân tích tác vụ HTA từ spec + quan sát | top-5 tác vụ | Cây tác vụ + tần suất + nhánh |
| Loại màn mới với đội | Competitive review | 2–4 sản phẩm, ≥1 tốt hơn | Bảng điểm mạnh/khoảng trống/xu hướng |
| Trước khi phát hành luồng mới/đổi lớn | Usability test định tính (think-aloud) | 5 người/nhóm, ≥3 vòng | Danh sách vấn đề + mức 0–4 |
| Sắp xếp IA/menu | Card sort / tree test | 15 người | Nhóm mục + nhãn |
| Đo thái độ sau ra mắt | Khảo sát ngắn + SUS | ≥? (tùy sai số) | Điểm + câu mở |
| Tối ưu chuyển đổi trang nhiều lưu lượng | A/B | tính trước; thường hàng nghìn/nhánh, ≥1–2 tuần | Kết quả + guardrail |

**Khi không có người dùng (agent làm một mình)** — "nghiên cứu bàn giấy": (1) rút người dùng, mục tiêu, tác vụ từ spec/dữ liệu sẵn có; (2) competitive review 2–4 sản phẩm; (3) cây tác vụ top-5; (4) đánh giá heuristic 3 lượt; (5) **ghi rõ mọi giả định** (persona/journey chưa có dữ liệu = "giả định", như NN/g yêu cầu) và đề xuất bài test 5 người cụ thể cho người dùng chạy sau.

**Mẫu câu hỏi phỏng vấn** (mở, hỏi sự kiện đã xảy ra — theo NN/g):
- "Anh/chị kể giúp lần gần nhất anh/chị [làm tác vụ X] — bắt đầu từ đâu?"
- "Hôm đó mất bao lâu? Đoạn nào lâu/khó nhất?"
- "Lúc đó anh/chị dùng công cụ gì khác (Excel, Zalo, giấy)? Vì sao?"
- "Chuyện này đã xảy ra trước đây chưa? Lúc đó anh/chị xử lý thế nào?"
- "Anh/chị cảm thấy thế nào lúc [điểm đau]?" · "Kể thêm về điều đó…" · "Vì sao điều đó quan trọng?"
- Tránh: "Anh/chị có thích tính năng X không?", "Anh/chị có dùng nếu…?" (dự đoán tương lai, dẫn dắt).

**Mẫu nhiệm vụ usability test**: viết như tình huống thật, không dùng đúng chữ trên nút (tránh mồi): "Khách vừa chuyển khoản 12.500.000 cho đơn tuần trước — hãy ghi nhận khoản đó" (không viết "bấm Ghi thu"). Người tham gia đọc to nhiệm vụ; người điều phối không gợi ý; ghi: hoàn thành/không, thời gian, chỗ khựng, câu nói.

**Đầu ra tối thiểu (1 trang brief) trước khi dựng artifact:**
1. Người dùng chính (1–2 nhóm) + bối cảnh dùng (thiết bị, tần suất, bắt buộc/tự nguyện).
2. Top-3–5 tác vụ, xếp theo tần suất × tầm quan trọng.
3. Điểm đau / rủi ro lỗi chi phí cao.
4. Chỉ số thành công (web-app: tỷ lệ hoàn thành, thời gian tác vụ, lỗi; marketing: chuyển đổi macro + micro).
5. Danh sách giả định chưa kiểm + bài test đề xuất.

### (c) Danh sách soát đánh giá trước khi giao

- [ ] Brief nghiên cứu (mục b) tồn tại; mọi giả định được đánh dấu.
- [ ] Thứ tự ưu tiên nội dung ghi ra trước khi dựng; phép thử làm mờ (5–10px, 20px) cho đúng tiêu điểm.
- [ ] ≤3 cấp cỡ, ≤2 phần tử lớn, 1 primary/vùng quyết định.
- [ ] Gap trong nhóm < gap giữa nhóm; khung bao chỉ khi cần.
- [ ] Dấu "đang ở đâu" + trunk test 5/5.
- [ ] Điều hướng chính có nhãn chữ; vị trí theo quy ước.
- [ ] Mọi modal/luồng có lối thoát ≤1 click; Undo hoặc xác nhận cho hành động rủi ro.
- [ ] Hệ quả hiện trước hành động phá hủy/tài chính.
- [ ] Trạng thái chờ đúng ngưỡng: ≤0,1 s không chỉ báo · >1 s có chỉ báo · >10 s thanh % + Hủy.
- [ ] Luồng ≥3 bước có chỉ báo bước.
- [ ] Lỗi: cái gì–ở đâu–làm gì, ngôn ngữ người dùng, không mã kỹ thuật.
- [ ] Ô nhập chấp nhận định dạng hợp lý, tự chuẩn hóa.
- [ ] 13 Easy Checks WAI; không dựa màu đơn thuần; đích ≥24×24px; `prefers-reduced-motion`.
- [ ] (web-app) phím tắt cho thao tác top tần suất; trạng thái rỗng/lỗi/đang tải đủ.
- [ ] (marketing) mỗi trường form có lý do; CTA chính một; đo macro + micro được định nghĩa.
- [ ] Màn kết thúc/thành công có thiết kế riêng (peak-end).
- [ ] Đánh giá heuristic 3 lượt độc lập; không còn vấn đề mức 4; mức 3 có kế hoạch.
- [ ] Không biện minh bằng "đẹp" — có ≥1 chỉ số hành vi hoặc bài test đề xuất.

## Khác biệt web-app vs marketing

| Khía cạnh | Web application | Marketing site |
|---|---|---|
| Chỉ số chính | Tỷ lệ hoàn thành tác vụ, thời gian tác vụ, lỗi, SUS | Chuyển đổi macro (đăng ký, mua) + micro (click CTA, cuộn), bounce |
| Phương pháp đánh giá chủ đạo | Heuristic + usability test theo tác vụ; phân tích tác vụ HTA | Heuristic + A/B (khi đủ lưu lượng) + analytics |
| H7 linh hoạt | Bắt buộc: phím tắt, hàng loạt, tùy biến | Ít quan trọng; ưu tiên đường ngắn tới CTA |
| Người dùng | Thường xuyên, học dần → chuyên gia; tối ưu hiệu quả | Lần đầu, satisficing, quét nhanh; tối ưu hiểu ngay |
| Jakob's Law | Theo quy ước của loại ứng dụng (bảng, sidebar, inbox) | Theo quy ước của web (logo trái, nav trên, CTA trên màn đầu) |
| Undo/xác nhận | Cốt lõi (dữ liệu thật) | Chủ yếu ở form/thanh toán |
| A/B | Hiếm (ít lưu lượng/tenant) → dùng test định tính | Công cụ chính khi có hàng nghìn người/nhánh |
| Peak-end | Hoàn tất nghiệp vụ, đóng kỳ, báo cáo | Màn cảm ơn sau đăng ký/mua |
| Nghiên cứu khám phá | Phỏng vấn + quan sát ngữ cảnh, journey nội bộ | Persona + journey mua, competitive review |

## Chỗ chưa chắc / ý kiến trái chiều

- **"5 người là đủ"**: con số 85% dựa trên L≈31% trung bình dự án của Nielsen; với vấn đề hiếm hoặc người dùng đa dạng thì 5 người bỏ sót nhiều. Baymard tính ~20 người để thấy 95% vấn đề xảy ra ở ≥14% người dùng. Có phản biện học thuật (vd Faulkner 2003 về độ biến thiên) — **chưa đọc trực tiếp trong đợt này**. Khuyến nghị: 5 người/vòng nhưng nhiều vòng và tách theo nhóm người dùng.
- **Số người định lượng**: trang "5 users" nói 20; bài mới hơn của NN/g nói **40** (95%, sai số 15%). Dùng 40 làm mặc định; 20–25 nếu chấp nhận sai số rộng hơn.
- **Miller 7±2**: chính Laws of UX cảnh báo không dùng làm giới hạn thiết kế; nghiên cứu sau (Cowan, ~4 cụm) cho dung lượng thấp hơn — **thứ cấp, chưa đọc**. Không đưa con số này thành luật cứng.
- **Hick's Law**: đo trên lựa chọn đơn giản; với menu người dùng quét chữ, thời gian không tăng theo log số mục một cách đơn giản. Dùng như định hướng (giảm/nhóm/gợi ý), không như công thức.
- **Doherty 400 ms**: từ bài IBM 1982 thời mainframe; Laws of UX còn nói "trễ có chủ ý làm tăng niềm tin" — dễ thành dark pattern, chỉ chấp nhận khi trễ phản ánh công việc thật (vd kiểm tra bảo mật) — bậc E.
- **Con số typography NN/g (14–16/18–22/≤32px)**: là ví dụ, không phải số đo; nhiều design system hiện đại đặt thân 16px tối thiểu cho marketing — để chương 03/06 đối chiếu với các nguồn C.
- **Màu ≤2+2 / ≤3 biến thể tương phản**: khuyến nghị chuyên gia, chưa có số đo; dashboard/biểu đồ cần bảng màu dữ liệu riêng, không áp quy tắc này.
- **Aesthetic-usability**: nghiên cứu gốc (Kurosu & Kashimura 1995, 252 người, 26 biến thể ATM) đo **cảm nhận**; mức tái lập ở các văn hóa khác không đồng nhất — dùng để cảnh báo test, không để biện minh trang trí.
- **Tỷ lệ thắng A/B "1/7"**: số của VWO (nhà bán công cụ) được NN/g trích — bậc E.
- **Mức chuyển đổi "tốt" 1–10%**: phụ thuộc định nghĩa và ngành; chỉ dùng so với chính mình.
- **Agent tự chấm heuristic**: NN/g yêu cầu nhiều người độc lập; 3 lượt của cùng một mô hình **không thay thế** 3 chuyên gia — đây là đề xuất bù đắp (E), cần ghi rõ trong báo cáo.
- **Sách**: Krug (trunk test, billboard design, satisficing), Norman (signifier, mapping, gulfs), Garrett (5 tầng: strategy–scope–structure–skeleton–surface), Cooper (persona theo mục tiêu) chỉ lấy qua tóm tắt công khai; chi tiết trunk test chưa kiểm được từ nguồn sơ cấp → bậc E. Garrett và Cooper **chưa đọc tóm tắt nào trong đợt này**, không đưa vào bảng luật.
- **Trang không đọc được**: `nngroup.com/articles/heuristic-evaluation/` trả 404 → thay bằng `/articles/how-to-conduct-a-heuristic-evaluation/` và `/articles/how-to-rate-the-severity-of-usability-problems/`. Trang Interaction Design đã chuyển sang `ixdf.org`. Bài NN/g về phỏng vấn không nêu cỡ mẫu/thời lượng — số 5–8 người trong mục (b) là thực hành phổ biến, bậc D/E.
- **WCAG 2.5.8 / 1.4.1 / 2.3.3** được dẫn theo URL Understanding chính thức nhưng không mở lại trong đợt này; nhóm nghiên cứu trợ năng nên xác nhận chi tiết.
