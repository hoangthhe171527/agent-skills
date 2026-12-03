# Gói ngành: Năng suất (việc · ghi chú · lịch)

Trạng thái: **Thử** (Appllama 2026-11, ~108 màn / 15 app, chỉ ảnh iOS; nhánh nhóm thiếu app lớn → nhiều chỗ **chưa kiểm**; + WCAG 1.4.1, 2.5.7, qđ 4, 5, 8, 17, 20). Khung 390. Lõi mở rộng chỉ trỏ tên.

## 1. Nhận diện + nhánh

Dùng khi việc chính là **sắp xếp việc, thời gian và chữ** của một người hoặc một nhóm nhỏ.

| Nhánh | Dấu hiệu | Đơn vị · màn trung tâm | Khác biệt |
|---|---|---|---|
| **A. Việc cá nhân** | Việc cần làm, hạn, nhắc, Hộp vào | Việc · Hôm nay | Tạo nhanh 2 chạm + gõ; chi tiết sheet lớn (mục 7) |
| **B. Việc nhóm / dự án** | Người làm, bình luận, @nhắc, bảng Kanban | Việc có người · Dự án / Bảng | Chi tiết đẩy màn; tab Hoạt động; phần lớn **chưa kiểm** |
| **C. Ghi chú / tài liệu** | Trang, sổ, khối, định dạng, quét | Trang · Trình soạn | Tự lưu; thanh soạn trên bàn phím; ngoại tuyến từng trang |
| **D. Lịch** | Sự kiện có giờ, nhiều lịch, người tham gia | Ngày · Agenda + dải tuần | Tháng chỉ là bộ chọn; vạch giờ hiện tại |

App lai: điều hướng theo nhánh của tab đầu; tab lịch trong app việc theo D.

## 2. Điều hướng

- 3–5 tab có nhãn (9/12 app có thanh tab; 4 tab 5/9). **Luôn có một tab thời gian** (Sắp tới · Lịch · Kế hoạch — 8/9). App có ghi nhanh: **Hộp vào** (5/12) là tab hoặc dòng đầu màn Duyệt. Tab đầu: Hôm nay (A) · Trang chủ (C) · Lịch (D). Tab cuối: Duyệt / Tài khoản (5/9). Nhánh B thêm tab **Hoạt động** (2/2).
- Danh sách, dự án, nhãn, bộ lọc: màn **Duyệt** (dòng có đếm phải). Ngăn kéo trái là lựa chọn (1/12), không mặc định.
- Việc chính = tạo: **Fab +** phải dưới, trên thanh tab 16 (8/11, qđ 15). Danh sách một loại đối tượng (mua sắm, thẻ Hộp vào): ô gõ dính đáy luôn hiện (3/11) = Composer (tạo nhanh) gập — lựa chọn.
- Ô tìm: nhánh C (tìm là lối vào chính) → ô tìm đầu Trang chủ hoặc dưới đáy (chương 01); A, D → kính lúp / dòng Tìm trong Duyệt → khuôn 6. Đáy 5/11 vs đầu 3/11 — phân kỳ.
- ContextSwitcher cho không gian nhóm; "Tất cả lịch ▾" cho D.
- Chi tiết việc nhóm có Composer (bình luận) dính đáy → ô soạn là khay việc chính → ẩn thanh tab (chương 01, như màn chat `xa-hoi-chat`).
- Sáng / Tối theo hệ thống (qđ 22).

## 3. Màn chủ chốt

### Danh sách việc (Hôm nay · Hộp vào · danh sách) → khuôn 2
- Thanh trên: ≤ 2 icon phải (Hiển thị · "…") → `screen-title` → (Banner mẹo có ✕, lần đầu Hộp vào) → đầu nhóm 13/600 theo hạn "Quá hạn · Hôm nay · Ngày mai · Sắp tới" hoặc theo ngày "Ngày mai · Thứ Ba 9/6"; nhóm có đếm + ⌄ (Accordion) → TaskRow × n → nhóm **"Đã xong 3 ⌄" thu gọn cuối** (3/4) → Fab 56–60.
- "Hiển thị" → sheet: Bố cục Danh sách · Bảng · Lịch (bảng là bố cục của cùng danh sách) · Sắp xếp · Nhóm theo.
- Trạng thái: trống → ô icon + một câu (07), **không** thêm nút trùng Fab; quá hạn → meta "Quá hạn 3 ngày" `danger-ink`; ngoại tuyến → 16-mau §10.

### Tạo nhanh việc → khuôn 5 · Composer (tạo nhanh)
- Sheet bám mép trên bàn phím, ô tên 17 tự focus, placeholder là câu mẫu "Gọi anh An mai 9h".
- Token nhận ra tô nền `accent-tint` trong ô + thành chip (4/6). Chip thuộc tính (5/6): Hạn · Ưu tiên · Nhắc · Nhãn (hình 32, vùng 44; đã đặt → chữ `accent`). Đích "Hộp vào ▾" trái (3/6, mặc định = danh sách đang xem) · gửi ↑ phải, khoá khi trống.
- Chạm chip → sheet / popover **thay** sheet tạo nhanh (qđ 8), xong quay lại, giữ chữ. Sheet hạn (DateTimePicker): chip Hôm nay · Ngày mai · Cuối tuần · Không hạn → lịch tháng ô 44 → "Thêm giờ" · "Lặp" → "Đặt hạn". Chưa có hạn → chạm Nhắc mở thẳng bộ chọn hạn (qđ 17).
- Đối tượng có ≥ 2 trường bắt buộc khác tên → form khuôn 4, không dùng sheet này.

### Chi tiết việc → khuôn 3 (đẩy màn; sheet lớn chỉ theo mục 7)
- Dòng ngữ cảnh 13 `muted` "Dự án › Danh sách ⌃" (chạm = MoveToSheet) → ô tick 24 (vùng 44) + tên 22–24 ≤ 3 dòng, không cắt (02 §3) → PropertyList → "VIỆC CON 1/3" + ⌄ → dòng ô tick 20 (vùng 44) → "+ Thêm việc con" → mô tả 17 tự cao.
- Nhánh B: "Người làm" trong PropertyList (AssigneePicker); dưới cùng Bình luận + Hoạt động, Composer (bình luận) dính đáy; "Đã tạo 13:37 8/6" 13 `muted`.
- "…": Nhân bản · Sao link · Chuyển tới… · Xem hoạt động · kẻ · **Xoá** (đỏ, cuối, tách nhóm).
- Trạng thái: xong (ô đặc + tên gạch + "Mở lại"); thuộc tính chưa đặt là chip (3/4); chỉ đọc (B) → mục 9.

### Bảng Kanban → khuôn 10
- **Một cột mỗi trang**: rộng 358 (390 − 32), lộ mép cột sau 24; vuốt ngang + chấm trang đáy giữa (1/1). Chuyển cột một chạm: SegmentedControl có đếm khi ≤ 4 cột, ScrollTabs khi > 4.
- BoardColumn; cột gắn **nghĩa trạng thái** (chờ · đang làm · xong), chọn khi tạo cột (1/1).
- Kéo thả: nhấn giữ + rung (khuôn 10). **MoveToSheet bắt buộc**: "…" trên thẻ → "Chuyển tới…"; mỗi thẻ có hành động trợ năng "Chuyển sang <cột kế>" (qđ 20, WCAG 2.5.7).

### Sắp tới / Agenda → khuôn 10 (lịch)
- Thanh trên: "Tháng 6 ▾" (mở lịch tháng = DateTimePicker, chỉ để **chọn**) · phải: chế độ xem ▾ (Agenda · Ngày · 3 ngày · Tuần — 4/4 app lịch) + "Hôm nay".
- WeekStrip → danh sách theo ngày, đầu ngày 13/600 "Ngày mai · Thứ Ba 9/6".
- **Ngày rỗng vẫn hiện** đầu `muted`, chạm để thêm vào ngày đó (4/5). Không câu "Chưa có kế hoạch" lặp mỗi ngày.
- Sự kiện: vạch màu lịch 4 trái + "9:30–10:15" 13 chữ số đều + tên 15. Việc: TaskRow. Agenda + dải tuần là mặc định (6/7).

### Lưới giờ (ngày · tuần) → khuôn 10 · TimeGrid
- WeekStrip → TimeGrid; **vạch giờ hiện tại** `danger-ink` + nhãn giờ trong cột giờ (3/3). Tuần: 7 cột hẹp, chạm khối → sheet xem trước. Tạo: Fab luôn có; nhấn giữ ô trống → mục 9. Lựa chọn (1/1): khoảng trống gọi tên "Còn 8 giờ 40 phút trống" + "Thêm việc".

### Tạo / sửa sự kiện → khuôn 5 (nhanh) → khuôn 4 (đủ)
- Nhanh: Composer (tạo nhanh) với ô câu "Ăn trưa thứ Sáu 12:30" + SegmentedControl Sự kiện | Việc; "Thêm" phải thanh (khoá khi trống); "Thêm chi tiết" mở form.
- Form: Tên · Cả ngày (công tắc) · Bắt đầu "Thứ Ba 16/6/2026 · 10:00" · Kết thúc · Lặp › · Nhắc › · Lịch (chấm màu + tên) · Người tham gia. Địa điểm, ghi chú sau "+ Thêm …". Múi giờ chỉ khi khác múi máy (16-mau §9).
- Form > 5 trường → nút "Thêm sự kiện" dính đáy theo bàn phím, thanh trên chỉ ✕ (S17, 16-mau §5).

### Trang / ghi chú → **KHUÔN MỚI: Trình soạn**
```
▭ [‹ 44 | (↶ ↷) | chia sẻ · "…"]      — không nút Lưu
↓ [Dòng ngữ cảnh 13 muted: sổ / không gian ▾ · "+ Nhãn"]
↓ [Tiêu đề screen-title, placeholder "Tiêu đề" muted]
↓ (PropertyList — trang có trường: Hạn · Xong · "+ Thêm thuộc tính")
↓ [Thân body-long 17, placeholder "Bắt đầu viết"; cột ≤ 560 (qđ 12)]
▭ [EditorToolbar 44 trên bàn phím — chỉ khi đang gõ]
```
- **Tự lưu** (3/3) → đóng không hỏi (qđ 6). ↶ ↷ trên thanh là lựa chọn (2/4).
- Trang trống: chip mẫu dưới tiêu đề, mất khi gõ.
- Khối: + chèn khối; dời khối = nhấn giữ kéo **và** "Chuyển lên / xuống" trong menu khối (qđ 20).
- "…": Thông tin ("Số từ: 81 · Sửa lần cuối bởi Lan · 14:13") · **Có sẵn ngoại tuyến** (công tắc từng trang, 2/2 app tài liệu) · Khoá trang · Chuyển tới… · Xoá (đỏ, cuối).

### Chia sẻ (khuôn 5) · Hoạt động (khuôn 8) — B, C
- Chia sẻ: ô "Thêm email hoặc tên" → người có quyền (Avatar 32 + tên + vai trò ▾) → "Ai có link: Chỉ người được mời ▾" → hai nút viền "Sao link" · "Chia sẻ link". Gỡ người: làm ngay + Hoàn tác.
- Hoạt động: phân đoạn Tất cả · @Nhắc tôi · Được giao; trống "Bạn đã xem hết" + "Đổi bộ lọc".

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A. Ghi nhanh** (2 chạm + gõ) | Fab → **sheet** Composer (tạo nhanh) → gõ, token thành chip (cùng sheet) → (chip → **sheet** ngày thay chỗ, xong quay lại) → ↑ → việc vào đích | Không |
| **B. Đặt / đổi hạn** (3) | Dòng việc → chi tiết (**đẩy** / **sheet** theo mục 7) → dòng Hạn → **sheet** DateTimePicker → "Đặt hạn". Tắt: vuốt trái dòng → 📅 (luôn kèm "…", qđ 20) | Không |
| **C. Chuyển việc / thẻ** (3) | "…" → "Chuyển tới…" → **sheet** MoveToSheet (không gian → danh sách → vị trí) → "Chuyển" → toast "Đã chuyển sang Đang làm · Hoàn tác" | Không |
| **D. Tạo sự kiện** (2–4) | Fab tab lịch → **sheet** nhanh → "Thêm" **hoặc** "Thêm chi tiết" → **modal** form → "Thêm sự kiện" | Không |
| **E. Quét tài liệu** (3) | + → **modal** ScanView (nút chụp mang số trang) → **modal** xem lại (cắt · xoay · bộ lọc) → "Lưu 3 trang"; tên tự đặt "20/9/2026 21:39" | Không |
| **F. Đánh dấu xong** (1) | Chạm ô tick → đặc + gạch → rơi vào "Đã xong". Bỏ tick = đảo, không toast | Không |

**Xác nhận (qđ 4):** xoá một việc / trang → làm ngay + Hoàn tác; xoá danh sách có việc, xoá hàng loạt → hộp thoại nêu số việc ("Xoá 12 việc").

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **Composer (tạo nhanh, bình luận) · MoveToSheet · AssigneePicker · DateTimePicker · BulkActionBar · Accordion · ScrollTabs · ContextSwitcher · ScanView · DocViewer**. Lõi 37: GroupList · SwipeRow · Fab · Chip · Sheet · Timeline · Avatar · ActionMenu.

**TaskRow** — ô tick tròn 22 (vuông cho checklist), vùng 44 tách khỏi vùng mở dòng · tên 15–17 ≤ 2 dòng · meta 13 `muted`: hạn (`danger-ink` khi quá hạn), dự án phải, "1/5", icon nhắc / lặp; B: Avatar 24 phải. Cao 44–52; 60–64 có meta. **Ưu tiên = cờ + chữ**, màu ô tick chỉ là lớp thêm (WCAG 1.4.1). Trạng thái: chưa xong · xong (đặc + gạch) · quá hạn · chọn nhiều · đang kéo (`shadow-raised`). Không cho dòng có tiền / số lượng.

**PropertyList** — đã đặt → dòng 44–52 (icon 20 + nhãn 15 + giá trị phải); chưa đặt → chip "+ Tên thuộc tính" gói dòng. Cho đối tượng nhiều trường tuỳ chọn; không cho form có trường bắt buộc.

**WeekStrip** — 7 cột đều ≈ 51; thứ 11 `muted` (T2 … CN) trên, số 17–20 dưới; đang chọn = tròn đặc 32 (`ink`), hôm nay chưa chọn = số `accent`; dấu mật độ dưới số: chấm 4 (≥ 3:1, qđ 19) — lựa chọn (3/7). Vuốt ngang đổi tuần, luôn có ‹ › hoặc chạm tên tháng (qđ 20). Trợ năng: mỗi ngày là nút "Thứ Tư 17 tháng 6, 3 sự kiện".

**TimeGrid** — cột giờ 40 (nhãn 11 `muted`, chữ số đều); hàng 1 giờ 52; khối sự kiện bo 6, nền `tone-*-bg` + vạch trái 2 màu lịch + chữ 13; vạch giờ hiện tại. Khối < 30 phút: một dòng tên. Không chữ dưới 11.

**BoardColumn** — đầu cột: tên 17/600 + đếm 15 `muted` + "…" → thẻ: tên 15 ≤ 2 dòng + meta 13 (hạn, Avatar 24, "1/5", nhãn màu luôn kèm chữ) bo `radius-control`, khe 8 → "+ Thêm thẻ". Thẻ có hành động trợ năng "Chuyển tới…".

**EditorToolbar** — cao 44, nền `card`, kẻ `sep` trên; icon 24 vùng 44; cuộn ngang khi > 8 nút; cuối cố định "⌄ ẩn bàn phím". Một hàng (4/6): + chèn · ảnh · tệp · ☑ · danh sách · thụt · @ · Aa; "Aa" mở bảng định dạng thay bàn phím. Không cho ô một dòng.

## 6. Dữ liệu & nội dung

- **Ngày** theo độ gần (05): "Hôm nay", "Ngày mai", "Hôm nay 15:00", "Thứ Sáu", "16/6", "16/6/2027". Đầu nhóm "Ngày mai · Thứ Ba 9/6". Không viết tắt tháng kiểu "8 Th6".
- **Hạn:** "Quá hạn 3 ngày" `danger-ink`; "Còn 2 ngày" (05). **Khoảng giờ:** "13:30–13:45 · 15 phút"; "1 giờ 30 phút"; "Còn 8 giờ 40 phút trống".
- **Đếm:** việc con "1/3"; đầu nhóm "6"; mục tiêu ngày "3/5 việc".
- **Ưu tiên:** "Ưu tiên 1–4" có cờ, hoặc Cao · Vừa · Thấp. **Cột:** Chờ · Đang làm · Xong (StatusLabel chữ thường, S6).
- **Placeholder** là câu mẫu: "Gọi anh An mai 9h", "Họp nhóm thứ Sáu 14:00", "Bắt đầu viết".
- **Chữ nút:** Thêm việc · + Thêm việc con · Đặt hạn · Thêm giờ · Chuyển · Sao link · Chia sẻ link · Thêm sự kiện · Thêm chi tiết · Lưu 3 trang · Quét tài liệu đầu tiên · Mở lại · Đổi bộ lọc.

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Chi tiết = màn đẩy; nội dung xem lâu không vào sheet (01) | Chi tiết việc mở **sheet lớn** (nấc vừa ~60% → kéo lên lớn), ✕ trái, "…" phải | Việc **cá nhân** (A), ≤ 8 thuộc tính, không bình luận nhiều người, không luồng hoạt động. Có người làm khác / bình luận / trang dài → đẩy màn | 4/6 app việc cá nhân; app nhóm / tài liệu đẩy màn 2/2 |
| Không nút hành động trong dòng (khuôn 2) | Ô tick trong TaskRow | Dòng việc; ô tick vùng 44 tách khỏi vùng mở dòng; ẩn khi đang chọn nhiều | 12/12 app |

Không nhận: thanh tab chỉ icon trên thanh phẳng (1/9, chương 01); ưu tiên chỉ bằng màu (WCAG 1.4.1); nút Lưu ở thanh trên form sự kiện dài (3/3, S17); chữ dưới 11 trong lưới giờ (S6).

## 8. Mẫu xấu

- Ưu tiên chỉ bằng màu viền ô tick — người mù màu không phân được P1 / P2 (WCAG 1.4.1).
- Giờ nhắc ~8 trong viên chữ.
- "Lắc để xoá việc đã xong" là lối duy nhất (qđ 20, WCAG 2.5.4). Kanban chỉ kéo thả, không "Chuyển tới…" (WCAG 2.5.7).
- Lỗi "Phải đặt tên" hiện trước khi người dùng gõ.
- Nút "Xoá việc" ngay trong form tạo việc mới.
- "Chưa có kế hoạch · Chạm để tạo" lặp ở mọi ngày.
- "Chuyển vào Thùng rác" đỏ kẹp giữa nhóm hành động thường.
- Băng nâng cấp đè giữa danh sách việc; chế độ "Tháng 🔒" trong phân đoạn xem (khoá điều hướng cơ bản).
- Chấm đỏ đánh dấu mục trả phí (chấm đỏ = việc cần xử lý, qđ 3).

## 9. Chưa kiểm

Mọi dòng là **đề xuất**.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Bình luận + hoạt động trong chi tiết việc nhóm | SegmentedControl "Bình luận · Hoạt động" cuối chi tiết + Composer (bình luận); theo chi tiết chứng từ `erp-b2b` (Hoạt động · Chi tiết) + Timeline |
| @nhắc, giao việc | Gõ "@" → danh sách người nổi trên ô soạn, chọn → chip tên; giao việc = AssigneePicker (nhiều người → chọn nhiều + "Xong") |
| Trùng giờ | Lưới: hai khối chia đôi ngang. Form: dòng 13 `warning-ink` "Trùng Họp nhóm 10:00–11:00" trên nút; không khoá lưu (qđ 17) |
| Quyền chỉ đọc (B) | Ẩn nút sửa (qđ 17); dòng "Bạn chỉ xem được · Xin quyền sửa" (16-mau §4) |
| Kéo thả chi tiết | Nhấn giữ ~0,5 s + rung, tự cuộn ngang khi chạm mép 24; "Chuyển tới…" luôn có |
| Tạo trên lưới giờ | Nhấn giữ ô trống → khối nháp 1 giờ kéo dài được → sheet nhanh điền sẵn giờ; Fab vẫn là lối chính |
| Ngôn ngữ tự nhiên tiếng Việt | Bộ token "mai 9h", "chiều nay", "thứ 6 tới", "hằng tuần"; mơ hồ → chọn lần gần nhất phía trước, chip hiện ngày đủ "Thứ Sáu 12/6"; chạm token → "Bỏ nhận diện" |
| Sau khi gửi tạo nhanh | Giữ sheet mở, ô trống lại, focus giữ + toast "Đã thêm vào <đích> · Mở" (qđ 5); ✕ / vuốt xuống đóng |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Danh sách việc:** `572688855/oth_qlw7c` Todoist · Today · `497328576/oth_bj4uc` Any.do · nhóm ngày
- **Tạo nhanh:** `572688855/oth_dws5o` Todoist · Quick Add · `626144601/oth_nz4j4` TickTick · New Task
- **Chi tiết việc:** `572688855/oth_eu6fo` Todoist · Task Details · `497328576/oth_56uvb` Any.do · Task
- **Kanban:** `1502903102/oth_118ji` Tasks · cột + chấm trang · `572688855/oth_1g6u6` Todoist · Display
- **Chuyển tới:** `461504587/oth_nfwkm` Trello · Choose location · `1232780281/oth_s5ql9` Notion · Actions
- **Agenda:** `572688855/oth_1bcpq` Todoist · Upcoming · `718043190/oth_syzgo` Fantastical · agenda
- **Lưới giờ:** `718043190/oth_rs4uf` Fantastical · Day · `1499198946/oth_xnbyf` Structured · Timeline
- **Sự kiện, hạn:** `718043190/oth_qlcv8` Fantastical · New Event · `281796108/oth_0vg7c` Evernote · Due Date
- **Trình soạn:** `281796108/oth_cdmmm` Evernote · editor · `1232780281/oth_fc85a` Notion · New page
- **Chia sẻ, hoạt động:** `281796108/oth_ppn0i` Evernote · Sharing · `461504587/oth_ilnba` Trello · Activity · `1232780281/oth_6g4x3` Notion · Inbox

## Áp cho mảng Công việc của app CRM/ERP tiếng Việt

Chỉ điều có căn cứ.

1. **Danh sách việc** = TaskRow + nhóm theo hạn (Quá hạn · Hôm nay · Ngày mai · Sắp tới) + "Đã xong" thu gọn cuối (3/4). Đếm "Quá hạn 3" đặt trong chip của màn, tab chỉ chấm (qđ 3).
2. **Tạo nhanh** = Composer (tạo nhanh); đích ▾ = dự án / khách hàng. Token tiếng Việt: **chưa kiểm**.
3. **Kanban** = một cột mỗi trang + **MoveToSheet bắt buộc** (khuôn 10, qđ 20); cột là trạng thái có nghĩa; kéo thả không bao giờ là lối duy nhất.
4. **Chi tiết việc** có người làm khác hoặc bình luận → đẩy màn (mục 7); gán người = AssigneePicker.
5. **Ưu tiên** luôn có chữ / cờ, không chỉ màu (WCAG 1.4.1).
6. **Lịch hẹn khách** = nhánh D: agenda + WeekStrip, tháng chỉ là bộ chọn, vạch giờ hiện tại.
7. Việc gắn đơn / khách: nhóm liên quan trong chi tiết đối tượng (`erp-b2b`, khuôn 3); mở ra là chi tiết việc của gói này.
