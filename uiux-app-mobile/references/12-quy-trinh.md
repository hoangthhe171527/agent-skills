# Quy trình: nghiên cứu → đề xuất → duyệt → code → nghiệm thu

## Khi nào phải đề xuất trước

| Thay đổi | Cách làm |
|---|---|
| Màn mới, sheet mới, luồng mới | Nghiên cứu → artifact đề xuất → duyệt → code |
| Đổi bố cục, kiểu thành phần, thêm / dời khối | Artifact so sánh "đang chạy \| đề xuất" → duyệt → code |
| Lỗi rõ ràng không đổi bố cục (tràn chữ, che, lệch, dính), ≤ 10 dòng | Sửa thẳng |

## 1. Đọc hiện trạng thật

- Bên "đang chạy" vẽ từ **code thật trên nhánh chính** (widget, token, icon, chữ) hoặc ảnh chụp người dùng gửi — không dùng ảnh mẫu cũ, golden cũ hay bản thiết kế đã lỗi thời.
- Màn có trên cả web và app: đối chiếu web trước; app theo web về nội dung, icon, màu phân loại.
- Chấm điểm bản đang chạy theo chương *Chấm điểm*; ghi 3 thiếu sót lớn nhất bằng lời cụ thể ("ba dòng cùng trọng lượng, không có điểm nhìn").
- **Phân mức can thiệp (Triage) khi làm lại màn có sẵn**:
  - **Nặng** (slop diện rộng, sai khuôn/luồng, hoặc lỗi mức 3–4 ở tác vụ chính / trung thực dữ liệu): đi đủ quy trình trước khi dựng artifact.
  - **Nhẹ** (màn đã có thiết kế tốt, chỉ sót vài lỗi cục bộ): chỉ vá đúng lỗi tìm thấy, giữ nguyên bảng màu/phông/bố cục.
  - **Đạt sẵn (Healthy)** (≥ 80, không lỗi chặn, đúng bản sắc): nói thẳng là màn đã tốt; chỉ gợi ý 2–3 tinh chỉnh nhỏ có số đo và sửa khi người dùng đồng ý. **Không sửa màn đã tốt chỉ để khác đi.**

## 2. Nghiên cứu bằng app thật (Appllama)

1. Kiểm tín dụng (miễn phí).
2. Tìm **theo app cùng ngành, xếp theo doanh thu** (`search_apps` → `list_app_screens(flow=…)`); tìm theo nghĩa (`search_screens` semantic) chỉ để mở rộng — hay trả màn lệch ngành.
3. Tìm **theo họ thành phần** (`get_element_screens`: tab-bars, search, sheets-modals, lists-rows, cards, inputs-fields, loading-empty…) khi đề xuất một mẫu dùng chung.
4. Tải ảnh ngay (đường dẫn sống ~1 giờ), ghép 4–5 ảnh một bảng để so cạnh nhau; bỏ qua dấu Appllama.
5. Chọn 5–8 màn tốt nhất, nói vì sao; rút **công thức kiểm được** (thứ tự khối, cỡ, vị trí nút), không rút "cảm hứng".
6. Mọi điều học được đi qua luật của chuẩn này (một màu nhấn, ít chữ, số đủ) trước khi vào đề xuất. Ghi tên app nguồn.

**Khi không có Appllama**: app thuộc ngành có gói → dùng phần **Màn chủ chốt** của gói ngành (`nganh/README.md`) + chương 14 (app thật đã học, mã màn) thay cho bước tra. Không có gói ngành → chương 14 + mẫu `16-mau.md`, rồi duyệt heuristic 2 agent độc lập (chương 11) + đóng vai persona (bối cảnh: bắt buộc / tự chọn, tần suất, thiết bị) đi việc chính. Luồng mới lớn (thanh toán, onboarding, duyệt chi): đề nghị kiểm 5 người / nhóm người dùng, việc giao không dùng chữ có trên nút.

## 3. Artifact đề xuất

- Khung máy 390 × 844 trong khung điện thoại; bên trái đang chạy, bên phải đề xuất; công tắc Sáng / Tối; có thể nhiều trạng thái (trống, lỗi, nhiều dữ liệu).
- Dữ liệu thật hoặc mẫu sát thật; tổng cộng đúng.
- Đánh dấu ✚ mọi khối thêm / dời; mục "Cần chốt" tối đa 3 câu, mỗi câu một quyết định.
- Ghi chú ngoài khung ≤ 3 ý mỗi bên, mỗi ý ≤ 7 chữ.
- Chụp kiểm 1280 và 390, Sáng và Tối trước khi gửi; sửa một lượt.

**Dựng chỉn chu**
- Bản đề xuất **giữ bố cục gốc**: đổi phong cách, giữ thứ tự khối, dữ liệu, thao tác. Mục ✚ (thêm khối, đổi bố cục) ghi rõ "phần thêm", vào "Cần chốt", không tự áp; mục đổi phong cách thì áp thẳng.
- Khởi đầu từ bộ khung có sẵn của gói (khung máy, CSS thành phần, icon) — không vẽ lại từ đầu mỗi lần. Gói chưa có khung, hoặc màn có thanh kính / thu gọn khi cuộn: `uiux-web/references/so-do-may.md`, ghép bằng `--may=app`.
- Khung máy 410 × 864 (màn 390 × 844 + viền 10), tai thỏ / Dynamic Island, thanh home; co khung theo cột, trang không tràn ngang.
- Icon: SVG `<symbol>` nhúng trong trang (không font icon — có thể không tải). Ảnh nhúng base64 (trang đăng không đọc được file kèm ở thư mục tạm).
- Chữ + số cùng hàng (thanh chọn, chip): `display:flex; white-space:nowrap` — không `grid` cho ô có nhiều con nội tuyến. Tiền `nowrap`; tên dài `line-clamp: 2`.
- Lớp: màn dưới 0 · thanh tab 1 · nút nổi 2 · lớp phủ 3 · sheet 4. Mép mờ dưới thanh tab chỉ ở màn tab.
- Class mới đặt tên riêng, không trùng class của bộ khung (trùng → kiểu lạ bị tô vào).
- Không chữ giải thích trong khung máy.

**Soát ảnh chụp (lỗi đã gặp)**

| Soát | Lỗi điển hình |
|---|---|
| Chữ trong thanh chọn / chip xuống dòng? | "Cần thu" / "4" tách hai dòng |
| Thanh chọn nhãn lệch dài (> 1.5×) mà ô chia đều? | "Thi" thừa trống, núm "Chứng chỉ" sát chữ → chia theo chữ (`co-ban/dieu-huong.md` § SegmentedControl) |
| Thanh chọn có ô thiếu số đếm giữa các ô có số? | "Cần làm 23 · Chờ duyệt 4 · Lỗi 2 · Xong" → "Xong 148" (trừ "Tất cả") |
| Nút nổi đè số / nhãn dòng cuối (chưa cuộn)? | đè số tiền dòng cuối |
| Phần tử màn dưới đè lên sheet? | thanh tab + nút + nổi trên sheet |
| Lưới có ô mồ côi? | một ô rơi xuống hàng riêng |
| Chữ "…" không cần thiết? | tên trường bị cắt giữa chừng |
| Tối: màu nào chỉ đúng ở Sáng? | — |
| Khổ 390: thanh điều khiển trang tràn? | nhiều nút chọn màn → cho cuộn ngang |
| Tổng có cộng đúng? | — |
| Sau khi thêm vòng / thanh / ô đầu dòng: dòng cuối, dòng phụ còn nguyên? | ô 44 làm "194 ngày" thành "194 n…" |
| Kiểm nheo mắt: `filter: blur(8px)` mắt rơi đúng điểm chính? `blur(20px)` còn đốm màu nào ngoài nút chính? | chip lọc màu nhấn nổi hơn nút chính |
| Chữ 200% (`html{font-size:200%}` hoặc phóng thang chữ ×2): nội dung, nút còn đủ? | nút đáy bị đẩy khỏi màn, số bị cắt |

**Đăng**: tiêu đề 2–4 chữ; sửa thì đăng lại cùng file (giữ URL). Trả lời người dùng: đã chụp kiểm ở đâu, đổi gì (gạch đầu dòng), câu cần chốt đánh số — không dán hex, không tên phông. Duyệt xong lưu HTML cạnh spec trong repo.

## 4. Code

- **Thang chi phí sửa (Fix-cost ladder — chọn bậc thấp nhất giải quyết được lỗi)**: 1. **Xoá bớt** (code chết, chữ giải thích lặp, lớp bọc thừa) → 2. **Dùng widget gốc / thành phần hệ** → 3. **Tái dùng token sẵn có** → 4. **Sửa giá trị** → 5. **Cuối cùng mới thêm token hoặc wrapper mới**. Thêm code ở chỗ xoá là xong cũng là một lỗi.
- Sửa thành phần dùng chung trước (một chỗ, cả app theo), rồi tới từng màn.
- Không màu hex, cỡ chữ, thời lượng, khoảng cách tay trong màn — chỉ token.
- Test đúng phạm vi; ảnh golden cập nhật có chủ đích.
- Đổi giá trị mặc định (màu chip, huy hiệu, nền, giao diện mặc định) → tìm test ghim giá trị cũ trước, sửa test cùng lượt theo hành vi mới; không xoá test.
- Cỡ chữ / thời lượng mới → thêm vào thang của hệ; nên có test chặn hex, cỡ chữ, thời lượng tay ngoài thư mục thiết kế.
- Chỉ format file mình sửa khi người khác đang làm cùng repo.

## 5. Nghiệm thu (danh sách soát)

**Bố cục** — đúng khuôn · thứ tự khối không đổi (trừ ✚ đã duyệt) · nút nổi không che dòng cuối · lề và khoảng cách theo thang · một nút chính (tối đa 2 nút nổi bật khi hai lựa chọn ngang hàng, khác kiểu) · qua kiểm nheo mắt.
**Nội dung** — số đủ, thẳng cột · tên dài xuống dòng, không cắt chữ quan trọng · không câu giải thích · nhãn nút là động từ.
**Thành phần** — không tự dựng ô tìm / nút / sheet · không widget thô của nền tảng trộn vào · kính chỉ ở lớp nổi (thanh tab, thanh trên khi cuộn, menu / popover, khay đáy, nút trên ảnh / bản đồ).
**Trạng thái** — đủ tải / trống / lỗi / làm mới / không quyền.
**Trợ năng** — tương phản đạt ở hai giao diện (chữ 4.5:1, dấu không chữ 3:1) · nhãn trợ năng · chữ 1.3× và 200% · cử chỉ có lối một chạm · giảm chuyển động.
**Thật** — đã nhìn màn thật (thiết bị hoặc web demo; golden là ảnh test, không phải màn thật — §1) và so với artifact đã duyệt; giao diện mặc định của app trước (Tối nếu app mặc định Tối), rồi giao diện kia + chữ 1.3× và 200%; điểm chấm ≥ 80. Lỗi chỉ thấy trên app thật (chữ cắt, lệch) → test nạp phông thật.

**Khi không chụp được** (không thiết bị, web demo hỏng): chấm chế độ `code-read` (chương 11) — ghi "code-read — tạm" ở điểm, ở artifact (bên "đang chạy" = "vẽ từ code, chưa chụp") và trong trả lời. Chưa nghiệm thu; ghi việc chụp còn treo, chụp ngay khi có máy.

## 6. Rà soát nhiều màn

Bằng chứng trước, ý kiến sau.

1. **Đo** — chạy `node scripts/do-tinh-mobile.mjs <đường_dẫn>` để quét nhanh dấu hiệu lệch chuẩn theo file màn (màu mẫu `Colors.deepPurple`, `FittedBox` quanh số, `textScaleFactor` cố định, `resizeToAvoidBottomInset: false`, danh sách chưa ảo hoá, `BackdropFilter` / Liquid Glass trên nội dung, `Drawer` điều hướng, emoji, lỗi chung chung `Oops`, nhãn nút mơ hồ, hex tay, khoá xoay, `WillPopScope`, nút Apple Pay tự vẽ / glyph ``, khoá `UIScreen.main.bounds` / `Dimensions.get('screen')`…). Nhớ quét cả bề mặt WebView checkout/đăng nhập mở từ app. Chỉ là bản đồ; phải xác minh bằng mắt.
2. **Chụp màn thật** — bản web demo hoặc thiết bị; chụp theo danh sách route và kịch bản chạm (JSON: route + các bước chạm / chờ / gõ / cuộn / chụp). Toạ độ theo khung CSS 390 × 844: đo trên ảnh @2x thì chia đôi, ảnh ghép đã thu về 390 thì dùng thẳng. Chạm "không ăn" → kiểm URL hiện tại trước khi nghi app. Đóng popup trước khi đổi route. Kiểm màn mặc định: xoá đường dẫn sâu rồi tải lại. Ghép 4 màn một tấm để xem một lượt.
3. **Bảng lệch** — | Màn | file · symbol (không số dòng) | Mức | Lệch gì | Đề xuất | Bằng chứng (ảnh / code-read) |. Mức theo chương 11.
4. **Artifact** (§3) → duyệt → **sửa** thành phần chung trước, rồi màn → **chụp lại** so artifact.

| Sai | Đúng |
|---|---|
| Kết luận từ grep | Chụp màn thật; ghi `code-read` chỗ không mở được |
| Chữ màu = lỗi chắc chắn | Ứng viên: liên kết / hành động giữ chữ `accent` |
| Sửa thành phần cục bộ trong từng màn | Sửa thành phần một lần |
| Ảnh trước / sau giống hệt mà vẫn sửa | Truy nguyên nhân (vd dữ liệu demo thiếu) |

## 7. Giao việc cho agent

Nhiều mô-đun → chia agent theo **nhóm file không trùng**. Brief mỗi agent gồm:
- Repo, nhánh; **không** tạo nhánh / worktree / thư mục, không commit, không stash / reset / checkout.
- Danh sách file của agent; spec + artifact đã duyệt (mục nào); thành phần chung đã đổi chưa — chưa thì không tự vẽ lại trong màn.
- Luật tóm tắt (màu bốn nghĩa, kính, bậc nút, tiền đủ số, bo theo thang, không chữ giải thích).
- Chỉ đổi hình thức: giữ API, route, quyền, tên public; giữ khoá test, nhãn trợ năng, chữ test tìm — tìm trong test trước khi sửa; phải đổi thì sửa test, không xoá.
- Kiểm: không chạy build / test nặng song song; phân tích tĩnh thư mục của mình, có khoá file để không trùng lúc.
- Trả lời < 400 từ: file đã sửa, test đã sửa, kết quả phân tích, chỗ tự quyết, khoá / chữ test có thể vỡ.
