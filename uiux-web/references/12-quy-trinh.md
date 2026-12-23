# 12 · Quy trình: phân loại → hiện trạng → thương hiệu → khám phá → chọn → artifact → duyệt → code → nghiệm thu

Mục đích: 9 bước có cổng cho mọi việc giao diện web; không nhảy bước, không sửa code sản phẩm trước khi duyệt.
Đọc khi: bắt đầu bất kỳ việc giao diện nào (trang mới, làm lại, đánh bóng, rà soát), hoặc khi không chắc được bỏ bước nào.

## Luật quy trình

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Việc không phải sửa nhỏ đi đủ 9 bước theo thứ tự; bỏ bước chỉ theo bảng §Bỏ bước | 9 bước | [chung] | Chuẩn | qđ 30 |
| Chưa có logo / gói thương hiệu → dừng ở bước 2, không chọn màu, không vẽ màn | — | [chung] | Sàn | qđ 31 |
| Không sửa file sản phẩm (`.tsx` `.jsx` `.vue` `.svelte` `.css` `.scss`, file theme) trước khi artifact được duyệt, trừ khi người dùng bảo bỏ qua | — | [chung] | Sàn | qđ 30 |
| Cột "đang chạy" vẽ từ code nhánh chính hoặc ảnh người dùng gửi; không từ bản thiết kế, ảnh mẫu, kit cũ | — | [chung] | Chuẩn | số đo mobile; qđ 30 |
| Artifact dùng dữ liệu thật hoặc sát thật của ngành; không lorem, không số / lời chứng thực / logo khách bịa | — | [chung] | Sàn | qđ 27 |
| Code giữ hợp đồng nghiệp vụ: API, payload, route, tên trường form, state, `data-testid`, sự kiện analytics | 0 thay đổi ngoài phạm vi duyệt | [chung] | Sàn | an toàn dữ liệu · D |
| Nghiệm thu: cổng ĐẠT (không mức 4 / 3 / Sàn) và điểm chất lượng Q ≥ 80, chấm bằng subagent ngữ cảnh mới | ĐẠT + Q ≥ 80 | [chung] | Chuẩn | qđ 29 |
| "Đã sửa" chỉ được tính khi thấy trên ảnh chụp mới | — | [chung] | Chuẩn | rà soát ngữ cảnh mới · E |
| Chạy test chỉ trong phạm vi file vừa sửa, ≤ 2 worker; không chạy cả bộ test tại máy | `--maxWorkers=2` | [chung] | Sàn | quy định máy người dùng |
| Tối đa 2 vòng chụp-kiểm-sửa trước khi gửi; vòng xác nhận chỉ chấm các lỗi đã nêu | 2 vòng | [chung] | Hoàn thiện | E |

## Bước 0 — Phân loại việc

| | |
|---|---|
| **Đầu vào** | Yêu cầu người dùng, file / route nhắc tới |
| **Việc** | Xếp vào một loại dưới; nếu là app gốc (Flutter, SwiftUI, Jetpack Compose, React Native / Expo) → chuyển `uiux-app-mobile`, dừng skill này. Web responsive trên điện thoại vẫn ở đây |
| **Đầu ra** | Một dòng: loại việc + bước sẽ đi |
| **Cổng** | Không rõ là sửa nhỏ hay đổi bố cục → coi là đổi bố cục |

| Loại | Dấu hiệu | Đi bước |
|---|---|---|
| Sửa nhỏ | ≤ 10 dòng; lỗi rõ (tràn, che, lệch, dính, sai chữ, thay 1 icon); **không** đổi bố cục, luồng, bảng màu | Sửa thẳng → sàn kỹ thuật (`14`) → test phạm vi |
| Rà soát / chấm điểm | "rà soát", "chấm điểm", không yêu cầu code | 1 → chấm (`11`) → báo cáo; artifact chỉ khi đề xuất sửa |
| Thành phần / khối mới trong trang có sẵn | thêm bảng, form, panel, biểu đồ vào màn đang chạy | 1 → 4 → 5 → 6 → 7 → 8 (kế thừa gói hiện có, không mở lại thương hiệu) |
| Trang / luồng mới | chưa có route / màn | 0 → 8 đủ |
| Làm lại (redesign) | "làm lại", "đẹp hơn", đổi lưới / menu / theme | 0 → 8 đủ; chọn độ sâu (bảng ở Bước 7) trước khi dựng artifact |
| Thương hiệu / theme | logo mới, đổi màu, nền tối, DESIGN.md | 1 → 2 → 5 (3 trang mẫu) → 6 → 7 → 8 |

## Bước 1 — Đọc hiện trạng thật

| | |
|---|---|
| **Đầu vào** | Đường dẫn repo; route / file; ảnh người dùng gửi |
| **Việc** | `node scripts/detect-context.mjs <repo>` (không có `node` trên PATH → `"C:\Program Files\nodejs\node.exe"`). Đọc `DESIGN.md` (cả thư mục cha), `components.json`, file theme / token, thư viện thành phần (`components/ui`), màn đang chạy trên **nhánh chính**. Có trang web và app cùng màn → web là gốc nội dung |
| **Đầu ra** | Stack, nhánh bề mặt dự kiến, gói thương hiệu có / chưa, danh sách thành phần sẵn có; với trang có sẵn: chấm nhanh (`11`) + 3 thiếu sót lớn nhất bằng lời cụ thể ("ba cột KPI cùng trọng lượng, không có điểm nhìn") |
| **Cổng** | Thiếu `DESIGN.md` không có nghĩa là làm mới từ đầu: code đang chạy là bằng chứng thị giác. Không chạy được app → dùng ảnh đã commit, kiểm còn khớp token hiện hành |

## Bước 2 — Cổng thương hiệu

| | |
|---|---|
| **Đầu vào** | Kết quả bước 1 (logo, `svgColors`, `DESIGN.md`, `goi/<ten>.md`) |
| **Việc** | Có `DESIGN.md` / gói → đọc, áp. Có logo, chưa có gói → lập gói nhanh (`13` §Lập gói nhanh), đưa người dùng duyệt. **Chưa có logo** → hỏi 2–3 câu (tên, ngành + người dùng, tinh thần: tin cậy / tối giản / năng động / cao cấp), đề xuất logo + bảng màu bằng skill `brandkit`; dự án nội bộ được đưa thêm lựa chọn "gói trung tính tham chiếu" (`token.md`) — người dùng chọn, agent không tự chọn |
| **Đầu ra** | Gói thương hiệu (12 quyết định ở `13`); sau duyệt: `logo.svg` + `DESIGN.md` trong repo |
| **Cổng** | **DỪNG** chờ duyệt logo / gói. Màu logo đỏ / xanh lá / vàng → kiểm đụng màu ngữ nghĩa trước khi gửi |

## Bước 3 — Khám phá nhẹ (chỉ trang / luồng mới, đổi IA)

| | |
|---|---|
| **Đầu vào** | Spec, dữ liệu sẵn có, người dùng thật (nếu có) |
| **Việc** | Viết **brief một trang**; chọn phương pháp theo bảng dưới |
| **Đầu ra** | Brief 5 mục (dưới); đổi IA → thêm sitemap + bảng nhãn |
| **Cổng** | Mọi điều chưa kiểm phải ghi "giả định"; không có brief thì không dựng artifact trang mới |

**Brief một trang** (NN/g · B):
1. Người dùng chính (1–2 nhóm) + bối cảnh: thiết bị, tần suất, bắt buộc / tự chọn.
2. Top 3–5 tác vụ, xếp theo tần suất × tầm quan trọng.
3. Điểm đau, lỗi tốn kém (tiền, dữ liệu, pháp lý).
4. Chỉ số thành công — [app]: tỷ lệ hoàn thành, thời gian tác vụ, số lỗi; [mkt]: chuyển đổi chính + phụ.
5. Giả định chưa kiểm + bài test đề xuất.

| Tình huống | Làm tối thiểu | Cỡ | Căn cứ |
|---|---|---|---|
| Có người dùng thật, luồng mới / đổi lớn | Test định tính nói to | 5 người / nhóm / vòng, ≥ 3 vòng (3 × 5, không 1 × 15) | NN/g · B |
| Không có người dùng | **Nghiên cứu bàn giấy**: rút tác vụ từ spec / dữ liệu → xem 2–4 sản phẩm cùng loại → cây tác vụ top 5 → chấm heuristic 3 lượt (`11`) → ghi giả định + đề xuất bài test 5 người | — | NN/g · B |
| Màn nghiệp vụ phức tạp (sổ, kho, duyệt) | Phân tích tác vụ từ spec + quan sát | top 5 tác vụ | NN/g · B |
| Đổi IA: site ≥ 30 trang, app ≥ 5 khu vực | Kiểm kê nội dung → card sort mở → nháp cây → tree test | card sort ≥ 15 người, 30–50 thẻ | NN/g · B |
| Làm lại IA đang chạy | Tree test cây cũ làm mốc → sửa → tree test cây mới (mỗi người một cây) | vài người (định tính) | NN/g · B |
| Thêm 1 khu vực vào app | Tree test nhẹ cho vị trí + nhãn mới | vài người | NN/g · B |
| Landing / site ≤ 10 trang | Danh mục nội dung + sitemap 1–2 tầng; không card sort | — | NN/g · B |

Tree test: nhiệm vụ không dùng đúng chữ trên nhãn; đo tỷ lệ thành công + đi thẳng hay quay lui; ngưỡng đạt gợi ý ≥ 70–80% nhiệm vụ chính (E — người dùng chốt). Đầu ra IA: danh mục nội dung · sitemap ≤ 4 tầng · mô hình điều hướng (→ `01`) · bảng nhãn (nhãn chốt, từ đồng nghĩa cho tìm kiếm / Ctrl+K, nhãn cấm) · bằng chứng hoặc "chưa kiểm, rủi ro".

**Câu hỏi phỏng vấn** (mở, hỏi việc đã xảy ra, không dẫn dắt):
- "Anh/chị kể giúp lần gần nhất anh/chị [làm việc X] — bắt đầu từ đâu?"
- "Hôm đó mất bao lâu? Đoạn nào lâu / khó nhất?"
- "Lúc đó anh/chị dùng thêm gì (Excel, Zalo, giấy)? Vì sao?"
- "Lần trước gặp chuyện này anh/chị xử lý thế nào?"
- "Kể thêm về chỗ đó…" · "Vì sao điều đó quan trọng?"
- Tránh: "Anh/chị có thích tính năng X không?", "Anh/chị có dùng nếu…?"

Nhiệm vụ test viết như tình huống thật, không chứa chữ trên nút: "Khách vừa chuyển 12.500.000 cho đơn tuần trước — hãy ghi nhận khoản đó" (không "bấm Ghi thu").

## Bước 4 — Chọn nhánh, khuôn, mẫu, gói ngành

| | |
|---|---|
| **Đầu vào** | Brief / hiện trạng; gói thương hiệu |
| **Việc** | Chọn nhánh theo **bề mặt** ([app] / [mkt] / [nd]; một sản phẩm có thể có cả ba) → khuôn trang (`02`) → mẫu tương tác liên màn (`16`) → gói ngành (`nganh/README.md`; app lai: gói chính quyết điều hướng, mỗi màn theo đối tượng chính) |
| **Đầu ra** | Một dòng mở đầu artifact: "Đọc việc này là: <loại trang> cho <người dùng>, nhánh <…>, khuôn <…>, gói ngành <…>" |
| **Cổng** | Không dùng luật [mkt] (eyebrow, hero, phông hiển thị) cho bề mặt [app] và ngược lại (→ `14`) |

## Bước 5 — Artifact

| | |
|---|---|
| **Đầu vào** | Bước 1–4; `so-do-kit.md` |
| **Việc** | **Chọn bố cục** (`so-do-kit.md` §Chọn bố cục): việc chính → khối đứng đầu → kiểu của sản phẩm, ghi vào `bo-cuc:`. Viết phần thân màn, ghép bằng `scripts/dung-artifact.mjs` (không vẽ khung từ đầu, không đọc `khung.html`). Trang có sẵn → cột **đang chạy** vẽ trung thực từ code (đủ trường, hành động, trạng thái, chữ thật) + **3 điểm bản cũ phải giữ** + cột **đề xuất**. Trang mới → chỉ cột đề xuất. Khổ 1440 + 768 / 390; Sáng / Tối; công tắc trạng thái tải / trống / lỗi / không quyền (+ đủ dữ liệu, chữ dài). Lớp phủ (modal, panel, menu) mở được bằng JS thuần |
| **Đầu ra** | Artifact claude.ai (tiêu đề 2–4 chữ; sửa thì đăng lại cùng file để giữ URL) |
| **Cổng** | Chụp kiểm trước khi gửi (soát dưới); sửa một lượt |

**3 điểm bản cũ phải giữ** (làm trước khi vẽ cột đề xuất)
- Dùng thử màn đang chạy trên code rồi ghi 3 điều người dùng đang quen hoặc đang làm nhanh nhờ nó: vị trí nút hay bấm, thứ tự cột / trường, số nhìn một cái là thấy, phím tắt, số cú bấm. Người dùng từng khen gì về màn này thì điều đó đứng đầu.
- Ghi vào `<template id="giu">`, gắn `data-giu="1"`, `"2"`, `"3"` lên đúng chỗ trong bản đề xuất. Lệnh ghép không chạy khi thiếu.
- Muốn bỏ một điểm mạnh → không tự bỏ, đưa vào "Cần chốt".

**Dựng đúng**
- Đề xuất **giữ bố cục gốc** khi việc là đổi lớp áo / đánh bóng: giữ thứ tự khối, dữ liệu, thao tác. Khối thêm / dời đánh dấu ✚ "phần thêm", đưa vào "Cần chốt", không tự áp.
- Đề xuất nâng cấp (nhiều hướng) dùng **identity lock** + biến thể theo trục khác nhau (→ `15`).
- "Cần chốt" ≤ 3 câu, mỗi câu một quyết định, đánh số.
- Ghi chú ngoài khung ≤ 3 ý mỗi cột, mỗi ý ≤ 7 chữ; không chữ giải thích trong khung trang.
- Token đúng gói (`--goi=`); icon viết `{{ten-icon}}`, không emoji / ký tự Unicode làm icon; ảnh nhúng base64.
- Dữ liệu: tên người Việt, tiền đủ số (`12.500.000 ₫`), ngày `DD/MM/YYYY`, trạng thái thật của ngành; tổng cộng phải đúng.
- [mkt] trang mới: được dựng ảnh mẫu mỗi section trước khi dựng artifact (tuỳ chọn, E).

**Soát ảnh chụp trước khi gửi**

| Soát | Lỗi điển hình |
|---|---|
| 390: trang tràn ngang? thanh công cụ / tab vỡ dòng? | bảng đẩy khung, nút "Thêm" rơi xuống dòng riêng |
| 768: sidebar thành drawer? panel che hết bảng? | — |
| Tối: màu nào chỉ đúng ở Sáng? viền / chữ phụ còn đọc được? | chip trạng thái mất nền |
| Chữ trong chip / nút / ô bảng xuống dòng hoặc "…" không cần? | "Đã thanh toán" bị cắt |
| Tiền, ngày, mã bị cắt? số thẳng cột? | — |
| Lưới có ô mồ côi? thẻ cùng hàng lệch đáy? | — |
| Mỗi trạng thái trong công tắc có nội dung đúng bố cục? | khung xương khác bố cục thật |
| Nheo mắt: `blur(8px)` mắt rơi đúng điểm chính? `blur(20px)` còn đốm màu ngoài nút chính / dữ liệu? | chip lọc nổi hơn nút chính |
| Chữ 200%: nội dung, nút còn đủ? | — |

## Bước 6 — DỪNG chờ duyệt

| | |
|---|---|
| **Đầu vào** | Link artifact |
| **Việc** | Trả lời người dùng: đã chụp kiểm ở khổ nào, đổi gì (gạch đầu dòng), câu "Cần chốt" đánh số — không dán hex, không tên phông |
| **Đầu ra** | Duyệt / sửa / bỏ; duyệt xong lưu HTML cạnh spec trong repo + ghi đường dẫn vào spec |
| **Cổng** | **Không** sửa file sản phẩm cho tới khi duyệt, trừ khi người dùng bảo bỏ qua (vẫn đi bước 8) |

| Lý do hay tự đưa ra | Đúng |
|---|---|
| "Gấp, code luôn cho nhanh" | Artifact ~15 phút rẻ hơn một vòng sửa code |
| "Chỉ đổi màu thôi" | Đổi bảng màu = việc thương hiệu, có artifact |
| "Người dùng đã nói rõ rồi" | Lời nói ≠ bố cục; vẫn cần duyệt hình |
| "Thành phần nhỏ" | Thành phần dùng chung lan ra nhiều màn → artifact |

## Bước 7 — Code 1:1

| | |
|---|---|
| **Đầu vào** | Artifact đã duyệt + "Cần chốt" đã trả lời |
| **Việc** | Sửa **thành phần dùng chung trước** (token, Button, Sidebar, Topbar, Table, Badge…), rồi từng trang. Chỉ token (không hex, không `text-[13px]`, `bg-[#..]`, `z-[..]` trong component). Màn chỉ ghép thành phần thư viện; thiếu thì thêm vào thư viện trước. Đổi giá trị mặc định → tìm test ghim giá trị cũ, sửa test theo hành vi mới, không xoá test |
| **Đầu ra** | Diff đúng phạm vi duyệt |
| **Cổng** | Ghi danh sách "trước" (link, form, trường, handler, route, `data-testid`, analytics) trước khi sửa; sau khi sửa so lại — mất mục nào là lỗi Sàn |

**Phân mức can thiệp (Triage) khi làm lại màn có sẵn — gọi đúng mức trước khi vẽ artifact:**

| Mức | Dấu hiệu | Cách xử lý |
|---|---|---|
| **Nặng** | Lỗi slop diện rộng (`14` §1–§4), sai khuôn / luồng, hoặc lỗi mức 3–4 ở tác vụ chính / trung thực dữ liệu | Đi đủ quy trình 0 → 8; chọn độ sâu ở bảng dưới |
| **Nhẹ** | Màn đã có thiết kế rõ ràng, chỉ sót vài lỗi cục bộ | Chỉ vá đúng lỗi tìm thấy; giữ nguyên bảng màu, phông, bố cục. Ý tưởng lớn hơn ghi mục đề xuất, không tự áp |
| **Đạt sẵn (Healthy)** | Đã đạt cổng + Q ≥ 80, đúng bản sắc | Nói thẳng là màn đã ổn; gợi ý 2–3 tinh chỉnh nhỏ có số đo và chỉ sửa nếu người dùng đồng ý. **Không sửa màn đã tốt chỉ để trông khác đi** |

**Redesign có 3 độ sâu — chọn một, không trộn:**

| Độ sâu | Đổi | Giữ |
|---|---|---|
| Toàn phần | hệ thị giác + bố cục | nội dung, dây nối nghiệp vụ, file / route (không xoá khi chưa duyệt kế hoạch), thương hiệu đã chọn |
| Đổi lớp áo | màu, chữ, bo, bóng, chuyển động, kiểu control | bố cục, thứ tự khối + mọi thứ ở trên |
| Đánh bóng | chỉ các lỗi chấm điểm chỉ ra | mọi thứ khác; gặp lỗi cấu trúc → ghi ra, không tự làm lại |

**Thang chi phí sửa (Fix-cost ladder — luôn chọn bậc thấp nhất giải quyết được lỗi):**
1. **Xoá bớt** (code chết, chữ giải thích lặp, lớp bọc thừa) → 2. **Dùng phần tử gốc trình duyệt** (`button`, `a`, `dialog`, `select`) → 3. **Tái dùng token sẵn có** → 4. **Sửa giá trị** → 5. **Cuối cùng mới thêm token hoặc wrapper mới**. Thêm code ở chỗ xoá là xong cũng là một lỗi.

Đòn bẩy theo thứ tự rủi ro tăng dần: chữ → màu → khung / nhịp → trạng thái → thay thành phần.

## Bước 8 — Nghiệm thu

| | |
|---|---|
| **Đầu vào** | Code đã sửa chạy được (dev server / bản demo); artifact đã duyệt |
| **Việc** | (1) **Kiểm máy**: `scripts/do-tinh.ps1 -Nhanh app\|mkt\|nd` · `scripts/kiem-token.cjs` · `scripts/chup-do.ps1` ở 1440 / 1280 / 768 / 390, Sáng / Tối · `chup-do/ban-phim.mjs` (Tab). Trang cần đăng nhập: `chup-do/dang-nhap.mjs` một lần → `-Phien` cho mọi lệnh; app SPA: `do-tinh -Path <url> -Phien` (mã nguồn `.tsx` gần như mù); theme bằng lớp `.dark`: `-JsToi`; ảnh trạng thái: `--trang-thai trong\|loi\|khong-quyen\|tai --api <mẫu>`. Tuần tự, một Chrome; ~5 phút / trang (`scripts/README.md`). (2) **Chấm điểm** theo `11` bằng subagent ngữ cảnh mới. (3) **So ảnh** trang thật với artifact đã duyệt, từng khối. (4) **Test phạm vi**: chỉ file test liên quan file vừa sửa — vitest `node ./node_modules/vitest/vitest.mjs related <file> --run --maxWorkers=2` |
| **Đầu ra** | Bảng: cổng, Q, lỗi còn lại theo mức, ảnh trước / sau, kết quả test |
| **Cổng** | Cổng ĐẠT và Q ≥ 80 → giao. Còn mức 4 → CHẶN, không giao. Còn mức 3 / Sàn → SỬA. Cổng ĐẠT nhưng Q < 80 → SỬA (→ `11` §3) |

**Gói giao cho subagent chấm** (không kế thừa hội thoại dựng): link artifact đã duyệt · ảnh chụp mới (đủ khổ + theme + trạng thái; đường dẫn tuyệt đối từng file, kể cả tờ ghép `-page-NN` của app shell) · danh sách file đã sửa · chương `11` · lượt C thêm `report-ban-phim.json` + ảnh `focus-NN`. Subagent **chỉ đọc** ảnh / báo cáo — không tự mở Chrome, không chạy test (máy chỉ một Chrome, test phạm vi do phiên chính). Kết quả `chup-do` / `do-tinh` đưa sau khi lượt mắt đã ghi (11 §6). Chép ảnh sang thư mục riêng trước khi giao: `chup-do` xoá ảnh cũ trong `--out` mỗi lần chạy lại. Kết luận một trong bốn, theo thứ tự ưu tiên: **chụp lại** (ảnh thiếu / hỏng) > **làm lại** (lệch cấu trúc so bản duyệt) > **sửa** (≤ 8 lỗi, mỗi lỗi một dòng) > **giao**. Phải so ba hàng: tính cách chữ · chất liệu bề mặt · nhiệt độ nền (hay trôi về kem ấm hoặc xanh đen).

Ảnh chụp hợp lệ: chờ xong animation vào trang, chụp từ đỉnh, mở lại từng file kiểm (không đen / trắng, đúng trang). Kiểm cả trạng thái tương tác: mở / đóng lớp phủ, hover, focus, lỗi, trống, chữ quá dài.

## Vòng sửa sau rà soát

1. **Phân loại lệch** trước khi sửa, sửa ở tầng hẹp nhất đúng: thiếu token → sửa token · triển khai lẻ (nên dùng thành phần chung) → thay bằng thành phần · lệch khái niệm (IA, luồng) → quay lại bước 5 · lỗi cục bộ → sửa tại chỗ.
2. **Thứ tự sửa**: (1) việc hỏng / mất dữ liệu / không truy cập được → (2) thiếu trạng thái tải / trống / lỗi / không quyền / tắt → (3) luồng, phân cấp, responsive, lệch gói → (4) thị giác, chuyển động → (5) dọn code.
3. Gom hết lỗi một lượt rồi mới chụp lại; tối đa 2 vòng.
4. Vòng xác nhận chỉ chấm các lỗi đã nêu (đã giải / một phần / chưa), ghi tối đa 3 hồi quy mới; không đi săn lỗi mới.
5. Sau khi giao: trang đầu tiên của một hệ mới hoặc ≥ 2 trang cùng hệ → cập nhật `DESIGN.md` từ code đã chạy (`13` §DESIGN.md).

## Bỏ bước

| Tình huống | Bỏ | Không được bỏ |
|---|---|---|
| Sửa nhỏ (bước 0) | 1–6, chấm điểm | sàn kỹ thuật `14`, test phạm vi |
| Đã có `DESIGN.md` / gói | 2 (chỉ đọc) | — |
| Thành phần / khối mới trong trang có sẵn | 2, 3 | 5, 6, 8 |
| Trang có sẵn, đổi lớp áo / đánh bóng | 3 | cột "đang chạy" ở 5 |
| Rà soát không code | 2–7 | 1, kiểm máy của 8 (ảnh cho bước 0 của `11`, kể cả ảnh trạng thái giả lập), chấm điểm ngữ cảnh mới |
| Người dùng bảo bỏ qua duyệt | 6 | 5 (vẫn dựng nếu đổi bố cục, để lưu), 8 |
| Landing ≤ 10 trang | card sort / tree test | brief một trang |
| Không có người dùng thật | test 5 người | nghiên cứu bàn giấy + ghi giả định |

## Soát nhanh

- Đã phân loại việc; app gốc đã chuyển `uiux-app-mobile`.
- Đã chạy `detect-context.mjs`, đọc code nhánh chính + `DESIGN.md`.
- Có gói thương hiệu đã duyệt (hoặc đang DỪNG chờ).
- Trang mới có brief một trang, giả định được ghi.
- Artifact: đang chạy ↔ đề xuất, 1440 + 768 / 390, Sáng / Tối, đủ trạng thái, ✚, "Cần chốt" ≤ 3, đã chụp kiểm.
- Không sửa file sản phẩm trước khi duyệt.
- Code: thành phần chung trước, chỉ token, hợp đồng nghiệp vụ còn nguyên.
- Nghiệm thu: kiểm máy + cổng ĐẠT + Q ≥ 80 (subagent mới) + so ảnh thật + test phạm vi `--maxWorkers=2`.
