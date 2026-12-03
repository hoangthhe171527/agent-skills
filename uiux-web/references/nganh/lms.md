# Gói ngành: LMS / giáo dục

Trạng thái: **Nháp** — chưa có nghiên cứu có đo (bậc B) về giao diện LMS. Nguồn: WCAG 2.2 + W3C WAI media (A), Moodle Docs (Timeline, Activity completion, Assignment, Quiz settings, Grader report — C), 1EdTech LTI (C), GOV.UK task list + DfE Select a school (C), Canvas sổ điểm / module qua ≥ 3 hướng dẫn trường (D, gián tiếp), danh sách khối ngành của bộ dữ liệu cũ (E). Nhóm hạn "Quá hạn / 7 ngày / 30 ngày" là đề xuất. Chụp đo 27/11: 4 nền tảng, chỉ trang khoá + trình xem bài công khai (D cho CourseOutline, LessonPlayer); trang chủ chốt (bảng điều khiển, kiểm tra, sổ điểm) chưa đo được vì cần đăng nhập — giữ Nháp (`nghien-cuu/do-san-pham-nganh-2711.md`). Khổ 1440.

Đọc khi: sản phẩm dạy / học có tiến độ, bài tập, kiểm tra, sổ điểm. Trình xem bài là bề mặt **[nd]** trong ứng dụng **[app]**.

## 1. Nhận diện + nhánh

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Học viên** | Khoá đã ghi danh, học tiếp, hạn nộp | Bảng điều khiển + trình học | Đọc / xem dài [nd]; tiến độ |
| **B. Giảng viên / trợ giảng** | Dựng khoá, chấm, sổ điểm | Sổ điểm + chấm bài | Bảng dày [app] — luật bảng lõi + K22 Lưới sửa |
| **C. Kiểm tra có giờ** | Đồng hồ, câu hỏi, nộp | Trang làm bài | Luồng một chiều, giới hạn thời gian (WCAG 2.2.1) |
| **D. Quản trị đào tạo nội bộ** | Gán khoá cho nhân viên, báo cáo hoàn thành | Báo cáo hoàn thành | Khuôn dashboard + bảng của `erp-b2b` |

## 2. Người dùng & việc chính

- **Học viên**: 1) xem việc sắp tới hạn / quá hạn; 2) vào khoá → học tiếp bài dở; 3) nộp bài tập (nháp → nộp chính thức), làm bài kiểm tra có giờ; 4) xem điểm + phản hồi; 5) theo dõi tiến độ.
- **Giảng viên**: 1) dựng khoá (phần, hoạt động, điều kiện hoàn thành, hạn); 2) chấm bài (xem, chú thích, điểm, phản hồi, sang người tiếp); 3) sổ điểm (nhập / ghi đè hàng loạt); 4) theo dõi hoàn thành; 5) gắn công cụ ngoài (LTI).

## 3. Điều hướng

- Sidebar [app]: Bảng điều khiển · Khoá học · Lịch · Điểm · (Tin nhắn). Giảng viên thêm: Chấm bài (số bài chờ chấm, qđ 25) · Sổ điểm · Báo cáo.
- Trong khoá: điều hướng phụ của khoá (tab hoặc cột trái thứ hai): Nội dung · Bài tập · Điểm · Thành viên · Diễn đàn.
- Breadcrumb `Khoá › Phần › Bài`; trình học có mục lục khoá ở cột bên thu gọn được.
- Nội dung công cụ ngoài (LTI) mở bên trong vẫn giữ breadcrumb + lối về khoá (§9).

## 4. Trang chủ chốt

### Bảng điều khiển học viên · [app] → K4
- **DeadlineTimeline** (việc theo hạn; quá hạn tối đa 2 tuần trước; mỗi khoá 5 mục + "Xem thêm"; nút làm ngay trên mục: "Làm bài kiểm tra") → khoá đang học (thẻ + **CourseProgress** + "Học tiếp") → lịch / sự kiện.
- 1440: 8/4 (timeline | lịch); 768 / 390: xếp dọc, timeline trước.

### Trang khoá · [app] → K2
- Đầu khoá: tên · % hoàn thành · "Học tiếp" (nút chính, về đúng bài dở) → **CourseOutline**: phần thu gọn được → mỗi hoạt động: icon loại + tên + **điều kiện hoàn thành** ("Cần làm: xem / đạt 8,0 / tự đánh dấu") + **CompletionBadge** + hạn → mục bị khoá nói điều kiện mở theo một trong ba kiểu: **tới ngày** ("Mở lúc 08:00 12/12") · **tiên quyết** (module trước) · **tuần tự** (xong các mục phía trên).
- Giảng viên: "Xem như học viên" để kiểm khoá, điều kiện, mốc đáp án (D).

### Trình học bài · [nd] trong [app] → K17
- Breadcrumb → tiêu đề bài → nội dung (dòng ≤ `66ch`, qđ 15) / **LessonPlayer** → "Đánh dấu hoàn thành" (khi thủ công) → Bài trước · Bài sau.
- Mục lục khoá ở cột trái thu gọn được (trạng thái từng bài); 768 / 390: mục lục thành ngăn.

### Bài tập — học viên · [app] → K2
- Đề + tệp kèm → **SubmissionStatusCard** (trạng thái nộp · trạng thái chấm · hạn · thời gian còn lại · lần sửa cuối) → "Thêm bài nộp" (văn bản / tệp) → Lưu nháp → "Nộp bài" (Xem lại: tệp, số chữ; nói rõ "sau khi nộp không sửa được" khi đúng vậy) → khối phản hồi (điểm, nhận xét, tệp phản hồi).

### Hồ sơ ghi danh / học bổng / nhập học · [app] → K6 (biến thể danh sách việc)
- **TaskList** (`thanh-phan §TaskList`) khi người dùng không làm hết một lần hoặc tự chọn thứ tự; chỉ gửi khi mọi phần "Đã xong"; bắt buộc thứ tự → Stepper K6 (GOV.UK task list · C).

### Làm bài kiểm tra · [app] → **KHUÔN MỚI: Làm bài có giờ**
- Trang bắt đầu: số câu · thời gian · số lượt · **hành vi khi hết giờ** · chế độ điều hướng (tự do / tuần tự) → "Bắt đầu".
- Đầu dính: tên · **QuizTimer** · "Kết thúc lượt làm". Thân: câu hỏi (n câu / trang). Cột phải 1440 (ngăn ở 390): **QuestionNavigator**.
- "Kết thúc lượt làm" → **AttemptSummary** (câu chưa trả lời) → "Nộp tất cả và kết thúc" (xác nhận). Shell rút gọn: ẩn sidebar để giảm lối thoát nhầm.

### Xem lại kết quả · [app] → K2
- Điểm / tối đa → từng câu: đúng / sai bằng chữ + icon, đáp án, phản hồi — hiện theo **mốc** giảng viên cấu hình; chưa tới mốc nói rõ "Đáp án hiện sau 20/12 18:00".

### Chấm bài — giảng viên · [app] → K7
- **GraderSplitView**: bài nộp + chú thích | điểm (hoặc **RubricGrid**) + phản hồi → "Lưu" · "Lưu và sang người tiếp". Đầu: học viên n / tổng + ‹ › + lọc "Chưa chấm".

### Sổ điểm · [app] → K22 (+ K1)
- Hàng = học viên (cột tên dính), cột = mục điểm nhóm theo hạng mục (thu gọn được "+") → "Bật sửa" → nhập trực tiếp → "Lưu thay đổi"; ô ghi đè có icon; tìm theo tên / email / mã / nhóm; lọc nhóm; mỗi trang 20 / 100 / Tất cả.

## 5. Luật kiểm được

Đã ở lõi, không chép: nộp bài chấm điểm có Xem lại (câu chưa làm / tệp) trước khi nộp (→ 16 §1, 3.3.4) · đúng / sai bằng chữ + icon, không chỉ màu (→ 06 §3, 1.4.1).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Phụ đề video bài giảng (→ 09) đã soát, gồm âm thanh phi lời; trình phát có phím + bật / tắt phụ đề | — | [nd] | Sàn | WCAG 1.2.2, 2.1.1 · A |
| Lớp học trực tuyến / livestream có phụ đề trực tiếp | — | [app] | Sàn | WCAG 1.2.4 · A |
| Video có thông tin chỉ thấy bằng mắt (slide, biểu đồ, chữ trên màn) có mô tả âm thanh hoặc bản ghi mô tả | — | [nd] | Sàn | WCAG 1.2.5 · A |
| Bài chỉ có tiếng (podcast bài giảng) có bản ghi văn bản | — | [nd] | Sàn | WCAG 1.2.1 · A |
| Bài kiểm tra có giờ: giảng viên gia hạn được theo người / nhóm (vd gấp đôi giờ) | — | [app] | Sàn | WCAG 2.2.1 (ngoại lệ essential) · A |
| Hết phiên khi đang làm bài: theo 16 §12; riêng ngành: câu trả lời tự lưu nháp liên tục, không mất | ≥ 20 s | [app] | Sàn | WCAG 2.2.1 · A |
| Hành vi khi hết giờ (tự nộp / ân hạn chỉ để nộp / không tính) nêu trên trang bắt đầu | — | [app] | Chuẩn | Moodle quiz · C |
| Đồng hồ đếm ngược ẩn được; tự hiện lại khi sắp hết | < 100 s | [app] | Chuẩn | Moodle quiz · C |
| Đồng hồ báo trình đọc màn hình ở mốc (5 phút, 1 phút) qua live region lịch sự, không đọc mỗi giây | — | [app] | Chuẩn | WCAG 4.1.3 · A (mốc: E) |
| Nháp và nộp chính thức là hai trạng thái nhìn thấy được; nút "Lưu nháp" (phụ) khác kiểu "Nộp bài" (chính) | — | [app] | Chuẩn | Moodle assignment · C; qđ 5 |
| Chế độ tuần tự: báo trước khi bắt đầu "không quay lại được câu trước"; ẩn nút quay lại | — | [app] | Chuẩn | Moodle quiz · C |
| Mốc xem đáp án hiện cho học viên (khi nào xem được) | 4 mốc | [app] | Chuẩn | Moodle quiz · C |
| Mỗi hoạt động hiện điều kiện hoàn thành + trạng thái | — | [app] | Chuẩn | Moodle completion · C |
| Mục bị khoá nói điều kiện mở; timeline chỉ hiện việc học viên đang làm được | — | [app] | Chuẩn | Moodle · C/E |
| "Học tiếp" mở đúng bài dở (và vị trí video nếu có) | — | [app] | Chuẩn | Moodle · C |
| Sổ điểm: chế độ sửa + "Lưu thay đổi"; ô ghi đè có dấu; Ctrl+mũi tên giữa ô; số dòng / trang nhớ theo người dùng | 20 / 100 / Tất cả (≤ 5.000) | [app] | Chuẩn | Moodle grader · C |
| Cột điểm từ công cụ ngoài ghi nhãn công cụ nguồn; chọn nội dung ngoài qua Deep Linking, không dán URL tay | — | [app] | Chuẩn | 1EdTech LTI · C |
| Ô sổ điểm có trạng thái **Muộn · Thiếu · Miễn · Nộp lại · Bị loại** bằng icon / chữ ngoài màu nền ô; màu đổi được theo người dùng | 5 trạng thái | [app] | Sàn | WCAG 1.4.1 · A; Canvas (≥ 3 nguồn thứ cấp) · D |
| Mục **Miễn** không tính vào tổng; cột tổng có dấu khi tổng giảng viên thấy khác tổng học viên thấy | — | [app] | Chuẩn | Canvas (gián tiếp) · D |
| Sửa điều kiện tiên quyết khi học viên đã đạt → hỏi giữ tiến độ hay bắt làm lại; mặc định **không** tước tiến độ | — | [app] | Sàn | an toàn dữ liệu; Canvas modules (gián tiếp) · D |
| Trình dựng khoá cảnh báo cấu hình vô hiệu (module tiên quyết không có yêu cầu hoàn thành thì không khoá được module sau) | — | [app] | Chuẩn | Canvas modules (gián tiếp) · D |
| Ô chọn trường / tổ chức: tìm theo **tên hoặc mã**; kết quả kèm thông tin phân biệt (mã, thành phố) vì trùng tên; đã có từ tài khoản → không hỏi; ngoài danh mục → ô chữ tự do | — | [chung] | Chuẩn | DfE select a school · C (tổng quát hoá: E) |

## 6. Thành phần riêng

Lõi dùng ở đây: DataTable · Tabs · Accordion · ProgressBar · Timeline · SidePanel (`thanh-phan.md`).

**DeadlineTimeline** — nhóm Quá hạn · 7 ngày tới · 30 ngày · Sau đó (đề xuất); mục: icon loại · tên · khoá · hạn (`<time>`) · nút làm ngay. Quá hạn: `danger-ink` + chữ "Quá hạn 2 ngày".

**CourseOutline** — phần thu gọn (`aria-expanded`; đo 27/11 · D: 3/3 trang khoá công khai, kèm thời lượng), hoạt động có CompletionBadge + điều kiện + hạn; mục khoá có icon khoá + điều kiện.

**CompletionBadge** — Chưa xong · Xong · Xong nhưng chưa đạt · Đã ghi đè; nút "Đánh dấu hoàn thành" (toggle, `aria-pressed`) khi thủ công. Đề xuất (GOV.UK áp chéo, E): "Xong" trầm (chữ, không nền), việc cần làm mới nổi (tag).

**CourseProgress** — thanh % + "12/30 hoạt động"; không chỉ % trơn.

**LessonPlayer** — video + phụ đề + bản ghi tương tác (chạy theo, bấm câu để tua) + tốc độ + Bài trước / sau; phím Space / ← → có tài liệu.

**QuizTimer** — "Còn 12:30"; nút Ẩn / Hiện; < 100 s hiện lại + `warning-ink`; mốc báo qua live region.

**QuestionNavigator** — lưới ô số câu: đã trả lời / chưa / gắn cờ / đang xem (phân biệt bằng nền + icon + `aria-label` "Câu 4, đã gắn cờ"); khoá ở chế độ tuần tự.

**AttemptSummary** — bảng câu · trạng thái; "Quay lại câu 4"; nút "Nộp tất cả và kết thúc".

**SubmissionStatusCard** · **GraderSplitView** (khung chia kéo được, phím đổi người) · **RubricGrid** (tiêu chí × mức, bấm chọn ô = radio theo hàng, tổng tự cộng).

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): khoá học `book-open` · bài giảng video `circle-play` · bài kiểm tra `clipboard-check` · bài tập `notebook-pen` · học viên `graduation-cap` · chứng chỉ `award` · tiến độ `list-checks` · lớp / giảng viên `presentation` · lịch học `calendar-clock` · thảo luận `messages-square` · điểm `star` · mục khoá `lock`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Không đồng hồ đếm ngược gây áp lực | Có đồng hồ đếm ngược | Bài kiểm tra giới hạn giờ; ẩn được; gia hạn theo người được | Moodle · C; WCAG 2.2.1 essential · A |
| Back / quay lại luôn được | Khoá quay lại câu trước | Giảng viên chọn "Tuần tự"; báo trước khi bắt đầu | Moodle · C |
| Tự lưu, không nút Lưu (lõi [app] nhiều nơi) | Nộp tường minh tách nháp | Bài có hạn + chấm điểm | WCAG 3.3.4 · A |
| Không hiện thông tin chưa dùng được | Đáp án / điểm hiện **theo mốc** cấu hình | Bài kiểm tra | Moodle · C |
| Bảng lưu từng ô | Sổ điểm sửa + lưu theo lô | Nhập điểm hàng loạt | Moodle · C |
| Điều hướng chính luôn hiện (qđ 18) | Ẩn sidebar trong trang làm bài | Đang trong lượt làm bài có giờ | E — **lựa chọn**, cần thử với người dùng |

## 8. Lỗi hay gặp

- Video không phụ đề / phụ đề tự động không soát; slide chỉ có trong hình.
- Hết giờ mất bài, không báo trước hành vi; đồng hồ không ẩn được.
- Hoạt động không ghi điều kiện hoàn thành → học viên không biết vì sao chưa "xong".
- Nội dung LTI mở trong khung mất ngữ cảnh khoá (không breadcrumb / lối về).
- Sổ điểm mất cột tên khi cuộn ngang; sửa ô lưu ngầm không biết đã lưu chưa.
- Tiến độ chỉ là vòng % không có "x/y".
- Ô sổ điểm "Muộn" / "Thiếu" chỉ khác màu nền.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Nghiên cứu có đo về LMS | Chưa có; mọi bố cục là đề xuất theo Moodle. Lên **Thử** khi có nghiên cứu B hoặc chụp đo ≥ 3 LMS **ở trang chủ chốt** (27/11 mới đo được trang khoá công khai: phần thu gọn + thời lượng 3/3, video có phụ đề / tab bản ghi 2/2) |
| Nhóm hạn của timeline | Quá hạn · 7 ngày · 30 ngày · Sau đó (E) |
| Khung nhúng LTI | Giữ breadcrumb + lối về khoá; công cụ không chạy trong khung → cửa sổ mới (E) |
| Phụ huynh / người giám hộ | Vai chỉ xem: điểm, hạn, chuyên cần của con; không thao tác nộp |
| Học ngoại tuyến, chứng chỉ, Open Badges, QTI; InstUI / SpeedGrader | Chưa đọc; ảnh hưởng UI dự kiến nhỏ |
| Ẩn sidebar khi làm bài | Thử A/B; nếu giữ sidebar, rời trang hỏi lại vì lượt đang chạy (qđ 21) |

## 10. Tham chiếu

- Tài liệu: W3C WAI Making Audio and Video Media Accessible · WCAG 2.2 (1.2.1, 1.2.2, 1.2.4, 1.2.5, 1.4.2, 2.2.1, 3.3.4) · Moodle Docs (Timeline block, Activity completion, Assignment activity, Quiz settings, Grader report) · 1EdTech LTI 1.3 (AGS, Deep Linking) · GOV.UK Design System (Task list) · DfE Design System (Select a school) · Canvas Community (status icons, gradebook — qua hướng dẫn trường). URL: `nghien-cuu/tl-goi-nganh.md` §LMS, `tl-ds-nganh-khach-hang.md` §6.
- Đã chụp đo 27/11 (trang công khai — `nghien-cuu/do-san-pham-nganh-2711.md`): Coursera (trang khoá), edX (trang khoá), Khan Academy (khoá, bài video), MIT OpenCourseWare (khoá, bài giảng).
- Sản phẩm để xem mẫu (chưa chụp đo — cần đăng nhập): Moodle, Canvas LMS, Google Classroom.
