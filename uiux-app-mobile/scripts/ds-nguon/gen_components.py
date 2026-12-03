import io, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'project', 'components')
P = {  # Lucide paths
 'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 'sliders': '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
 'x': '<path d="M18 6 6 18M6 6l12 12"/>',
 'plus': '<path d="M5 12h14M12 5v14"/>',
 'chev-l': '<path d="m15 18-6-6 6-6"/>',
 'chev-r': '<path d="m9 18 6-6-6-6"/>',
 'chev-d': '<path d="m6 9 6 6 6-6"/>',
 'more': '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
 'inbox': '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
 'file': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',
 'package': '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
 'kanban': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 7v7M12 7v4M16 7v9"/>',
 'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
 'monitor': '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
 'bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
 'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 'settings': '<circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
 'piano': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18M8 12v8M13 12v8M17 12v8"/><path d="M7 12V9.5M11.5 12V9.5M15.5 12V9.5" stroke-width="2.6"/>',
 'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
 'pencil': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 'trash': '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 'cash': '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
 'alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
 'wifi-off': '<path d="M12 20h.01M8.5 16.43a5 5 0 0 1 7 0M2 8.82a15 15 0 0 1 4.17-2.65M10.66 5c4.01-.36 8.14.9 11.34 3.76M16.85 11.25a10 10 0 0 1 2.22 1.68M5 13a10 10 0 0 1 5.24-2.76M2 2l20 20"/>',
 'check': '<path d="M20 6 9 17l-5-5"/>',
 'trend': '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
 'alarm': '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>',
}
def I(n, cls='i'): return f'<svg class="{cls}" viewBox="0 0 24 24">{P[n]}</svg>'

C = []
def comp(name, group, height, readme, body):
    C.append((name, group, height, readme.strip() + '\n', body.strip()))

# ---------------- KHUNG ----------------
comp('TopBar', 'Khung', 220, f'''
# TopBar

Thanh trên của màn: tên màn gốc tab với chuông, hoặc ‹ + tiêu đề cho màn con; trong suốt ở đầu trang, kính khi đã cuộn.

## Khi dùng
- **Gốc tab** (màn có trong thanh tab): tên màn `screen-title` trái + chuông (`notify-dot` khi có chưa đọc) + avatar nếu là màn cá nhân.
- **Màn con**: ‹ `accent` nét 2.4 trái · tiêu đề `nav-title` giữa (+ dòng phụ `micro`, ví dụ mã đơn) · phải tối đa 1 icon + "…".
- **Form**: ✕ trái · tiêu đề · "Lưu" chữ `accent` phải (mờ khi chưa hợp lệ).

## Số đo
Gốc tab cao 48, màn con 44, lề 16, vùng chạm icon 44, icon 22. Thanh trên ≥ 12 trên khối đầu (`OmniTopBarOverlap.of(context) + 8`).

## Flutter
`OmniTopBar(semanticsTitle:, actions: [OmniTopBarAction(...)], searchBottom:)` cho gốc tab; `OmniAppBar(title:, subtitle:)` cho màn con. Ô tìm gắn qua `searchBottom` / `bottom`.

## Nên / không nên
- Nên: tên màn là chữ, không logo; mọi thao tác phụ vào "…".
- Không: nhiều icon rời trên thanh (Bảng kế hoạch đang có 9 lối vào màn con); câu giải thích dưới tiêu đề; nút chính đặt trên thanh của màn dữ liệu.
''', f'''
<div class="vx vx-stage">
 <span class="vx-cap">Gốc tab</span>
 <div class="vx-top"><span class="t">Đơn hàng</span><span class="vx-ib" aria-label="Thông báo">{I('bell')}<i class="dot"></i></span></div>
 <span class="vx-cap">Màn con</span>
 <div class="vx-nav"><span class="vx-ib b" aria-label="Quay lại">{I('chev-l')}</span><span class="t">Phạm Minh Đức<small>DH-2611-014</small></span><span class="vx-ib" aria-label="Thêm">{I('more')}</span></div>
 <span class="vx-cap">Đã cuộn — kính</span>
 <div class="vx-nav vx-glassbar"><span class="vx-ib b">{I('chev-l')}</span><span class="t">Chi tiết lô</span><span class="vx-ib">{I('more')}</span></div>
</div>''')

comp('TabBar', 'Khung', 160, f'''
# TabBar

Thanh tab viên kính ở đáy, chỉ icon, chọn = ô tròn `accent-tint` + icon `accent`.

## Số đo
Cao `size-tabbar` 66, lề 16, cách đáy 26–34 (trên vùng an toàn), 5 ô 52 × 44 chia đều, icon `size-icon-tab` 26 nét 1.85 (chọn 2.1). Nền `glass` + viền `glass-edge` + `shadow-raised`.

## Luật
- Không chữ dưới icon; mỗi tab có nhãn trợ năng.
- Nhấn giữ thanh tab = sửa thanh tab (không gán việc khác).
- Đổi tab không trượt, giữ vị trí cuộn từng tab.
- Nội dung dưới thanh tab mờ dần bằng gradient màu nền, không blur thêm.

## Flutter
`AppShell` (`app/shell/app_shell.dart`), `ShellTabRoutes`, đệm đáy `ShellBarInset.of(context)`.

## Nên / không nên
- Nên: 5 tab, nhãn ngắn trong trợ năng.
- Không: nút + nằm cùng hàng thanh tab; chữ dưới icon; thanh tab đục hoàn toàn.
''', f'''
<div class="vx vx-phone" style="height:150px">
 <div class="vx-tabs"><span aria-label="Hộp thư">{I('inbox')}</span><span class="on" aria-label="Đơn hàng">{I('file')}</span><span aria-label="Tồn kho">{I('package')}</span><span aria-label="Dòng việc">{I('kanban')}</span><span aria-label="Ứng dụng">{I('grid')}</span></div>
</div>''')

comp('BottomDock', 'Khung', 230, f'''
# BottomDock

Khay kính ở đáy màn chi tiết / form, chứa MỘT nút chính cho việc tiếp theo trên đối tượng đang xem.

## Khi dùng
- Thao tác trên đối tượng đang mở: Ghi thu (Chi tiết đơn), Nhận (Nhận hàng), Bắt đầu / Chốt / Duyệt (Kiểm kê), Lưu (form dài).
- Không dùng để tạo đối tượng mới của danh sách — đó là `Fab`.

## Số đo
Đệm 10 / 16 / vùng an toàn + 12; nút `size-button` 52 full ngang, `radius-pill`. Nền `glass`. Danh sách phía trên chừa `OmniDockLayer.listBottom(context)`.

## Flutter
`OmniDockLayer(dock: OmniBottomDock(action: FilledButton(...)), body:)`.

## Nên / không nên
- Nên: một nút; có thể thêm một nút nhẹ trái ("Huỷ") khi là form.
- Không: hai nút `accent`; khay che dòng cuối khi chưa cuộn.
''', f'''
<div class="vx vx-phone" style="height:210px">
 <div class="vx-lines"><i></i><i></i></div>
 <div class="vx-dock"><button class="vx-btn primary lg">Ghi thu</button></div>
</div>''')

# ---------------- TÌM & LỌC ----------------
comp('SearchBar', 'Tìm & lọc', 210, f'''
# SearchBar

Ô tìm gắn dưới thanh trên của mọi màn danh sách, có nút lọc trong ô và viên lọc đang áp ngay dưới.

## Khi dùng
Mọi màn khuôn Danh sách có hơn ~10 mục (hiện còn thiếu ở Đang giữ, Nhân viên, Việc đã lưu trữ, Việc theo người).

## Giải phẫu
1. Ô cao `size-search` 38, bo `radius-control`, nền `fill`, kính lúp 18 `muted`, gợi ý nói tìm theo gì ("Tìm khách, mã đơn").
2. Nút lọc: icon sliders 20 `accent` trong ô, mở `FilterSheet`. Khi có lọc đang áp, icon có chấm `accent`.
3. Viên lọc đang áp: `accent-tint` / `accent-ink`, cao 30, ✕ bỏ từng điều kiện; cuộn ngang nếu nhiều.

## Flutter
`OmniSearchBottom(hint:, onChanged:, trailing: <nút lọc>)` gắn vào `OmniTopBar`. Tìm có độ trễ 350ms sẵn. Trong sheet chọn dùng `OmniSearchField`.

## Nên / không nên
- Nên: giữ chữ đã gõ khi quay lại màn; tìm cả mã, tên, số điện thoại.
- Không: `TextField` tự viền (Khách, Cơ hội, Hộp thư, Sổ chi phí, Bảng kế hoạch, Việc theo tổ đang dùng); ô tìm ở màn riêng khi danh sách tìm được tại chỗ.

## Học từ
Invoice Fly · Clients (ô tìm + lọc một hàng); StrengthLog (viên lọc dưới ô tìm).
''', f'''
<div class="vx vx-stage">
 <div class="vx-search">{I('search')}<span>Tìm khách, mã đơn</span><span class="flt" aria-label="Lọc">{I('sliders')}</span></div>
 <div class="vx-row"><span class="vx-pill">Chưa thu<span class="x">{I('x')}</span></span><span class="vx-pill">Tháng 11<span class="x">{I('x')}</span></span></div>
</div>''')

comp('FilterSheet', 'Tìm & lọc', 380, f'''
# FilterSheet

Một sheet lọc dùng chung cho mọi danh sách, thay bốn hệ lọc đang có.

## Giải phẫu
1. Đầu: "Lọc" `sheet-title` + "Xoá hết" chữ `accent` phải.
2. Nhóm: tiêu đề `group-label`; lựa chọn là `Chip` bo `radius-control` cao 44 (chọn: `accent-tint` + viền trong 1.5 `accent`), chia đều hàng, xuống hàng khi nhiều.
3. Khoảng ngày / kỳ: dòng mở `PeriodPicker`.
4. Đáy: nút chính "Xem 24 đơn" có số kết quả cập nhật sống.

## Luật
- Lọc áp khi bấm nút đáy; sheet kéo xuống = huỷ thay đổi.
- Sắp xếp là một nhóm trong sheet này (không nút riêng) trừ khi màn cần đổi sắp xếp thường xuyên.
- Tối đa 4 nhóm; nhiều hơn → danh sách lọc chi tiết dạng dòng có ›.

## Flutter
`showOmniSheet(builder: (_) => OmniSheetBody(header: OmniSheetHeader(title: 'Lọc', trailing: …), children: [...], footer: FilledButton(...)))` + `OmniChoicePill`. Cần dựng thành phần dùng chung (Đợt A).

## Học từ
Invoice Fly · Filters (Clear all + nhóm + Apply); Noji · Filter cards.
''', f'''
<div class="vx vx-scrim"><div class="vx-sheet">
 <div class="vx-grab"></div>
 <div class="vx-shd"><b>Lọc</b><span class="vx-btn text">Xoá hết</span></div>
 <div class="vx-gl" style="padding:0">Trạng thái</div>
 <div class="vx-row"><span class="vx-chip on">Chưa thu</span><span class="vx-chip">Thu một phần</span><span class="vx-chip">Đã thu</span></div>
 <div class="vx-gl" style="padding:0">Người phụ trách</div>
 <div class="vx-row"><span class="vx-chip">Hằng Ni</span><span class="vx-chip on">Tuấn</span><span class="vx-chip">Minh</span></div>
 <button class="vx-btn primary lg">Xem 24 đơn</button>
</div></div>''')

comp('SegmentedControl', 'Tìm & lọc', 150, f'''
# SegmentedControl

Thanh chọn chia một danh sách theo 2–4 trạng thái, số đếm cùng hàng.

## Số đo
Rãnh `fill` cao `size-segmented` 34, bo `radius-control`, đệm 2; núm `thumb` bo 8, bóng `0 3 8 rgba(0,0,0,.12)`; chữ 14 (chọn 600); số 12, núm chọn số màu `accent`.

## Luật
- Chỉ để chia trạng thái hoặc phần của một đối tượng (Cần thu · Đang xử lý · Tất cả; Cây đàn · Hoạt động).
- Không dùng chọn kỳ (dùng `PeriodPicker`), không dùng chọn một giá trị form (dùng `Chip`).
- Chữ và số không bao giờ tách hai dòng — rút gọn nhãn.

## Flutter
`OmniSegmented(labels:, counts:, index:, onChanged:)`; số đếm là chữ riêng (test tìm `find.bySemanticsLabel('Cần thu 2')`). `OmniTabStrip` chỉ cho Việc của tôi (đang lệch — đưa về `OmniSegmented`).
''', f'''
<div class="vx vx-stage">
 <div class="vx-seg"><span class="on">Cần thu<em>4</em></span><span>Đang xử lý<em>2</em></span><span>Tất cả</span></div>
 <div class="vx-seg"><span>Cây đàn<em>5</em></span><span class="on">Hoạt động</span></div>
</div>''')

comp('PeriodPicker', 'Tìm & lọc', 140, f'''
# PeriodPicker

Bộ chọn kỳ duy nhất cho báo cáo và danh sách theo tháng: ‹ Tháng 11/2026 ›.

## Giải phẫu
Tên kỳ `nav-title`-cỡ 17/600 giữa hoặc trái; hai nút tròn 32 `fill` (vùng chạm 44). Chạm tên kỳ mở sheet chọn Tháng · Quý · Năm. Kỳ tương lai: nút › mờ.

## Thay cho
Thanh chọn Tháng/Quý/Năm (Tổng hợp chi phí), sheet chọn tháng (Phiếu lương), popover (Sổ chi phí), hai nút rời (Dòng việc).

## Flutter
Chưa có thành phần — dựng ở `lib/design` (Đợt A), nội dung chọn dùng `pickOmniDate` / sheet.

## Học từ
Buddy · New transaction (ngày ‹ ›); Wallet (kỳ trên đầu báo cáo).
''', f'''
<div class="vx vx-stage">
 <div class="vx-period"><b>Tháng 11/2026</b><span class="vx-row" style="gap:8px"><span class="pb" aria-label="Kỳ trước">{I('chev-l')}</span><span class="pb" aria-label="Kỳ sau">{I('chev-r')}</span></span></div>
</div>''')

# ---------------- DỮ LIỆU ----------------
comp('TotalCard', 'Dữ liệu', 330, f'''
# TotalCard

Khối tổng: một số chính và tối đa ba số phụ trong một thẻ, kèm hình tỉ lệ.

## Giải phẫu
1. Nhãn `13/500 muted` trái + phụ phải ("4 đơn").
2. Số chính `money-hero` 32/700, đ 0.56em `muted`.
3. Hình tỉ lệ: màn có `Fab` → vòng `size-ring` 44 cạnh số (không thêm chiều cao); màn không có → thanh 8 dưới số. Màu = màu nhãn trạng thái tương ứng, không chú thích chữ khi màu khớp nhãn.
4. Số phụ: lưới 1.4fr 1fr 1fr sau đường kẻ `sep`, số `stat`, nhãn `micro`.

## Luật
- Một khối tổng một màn. Không dải ô KPI rời.
- Số chính đếm sang số mới khi giá trị đổi (`dur-count`).
- Vòng / thanh có `Semantics(label:)` đọc đủ số.

## Flutter
`OmniTotalCard(label:, trailingLabel:, amount:, stats: [OmniTotalStat(...)], child: <vòng/thanh>)`.

## Học từ
Billdu · Overview; Wallet · Balance trend.
''', f'''
<div class="vx vx-stage">
 <div class="vx-card vx-total"><div class="lb"><span>Còn phải thu</span><span>4 đơn</span></div>
  <div class="vr"><span class="v">512.000.000<i>đ</i></span><span class="vx-ring" role="img" aria-label="Thu một phần 389.500.000đ, chưa thu 122.500.000đ"></span></div></div>
 <div class="vx-card vx-total"><div class="lb"><span>Niêm yết</span></div><span class="v">102.900.000<i>đ</i></span>
  <div class="vx-bar"><i style="flex:69.2;background:var(--accent)"></i><i style="flex:33.7;background:var(--accent-tint)"></i></div>
  <div class="vx-stats"><div><b class="m">69.223.643<i>đ</i></b><span>Vốn</span></div><div><b>4 cây</b><span>Còn bán</span></div><div><b style="color:var(--warning-ink)">1 cây</b><span>Tồn lâu</span></div></div></div>
</div>''')

comp('GroupList', 'Dữ liệu', 420, f'''
# GroupList

Nhóm danh sách: đầu nhóm CHỮ HOA + tổng bên phải, các dòng trong một thẻ.

## Bốn kiểu dòng
| Kiểu | Đầu dòng | Phải | Ví dụ |
|---|---|---|---|
| Tiền | không | tiền `row-money` + nhãn | đơn hàng, khoản chi |
| Vật | ô `size-leading-tile` 36 bo 10 (ảnh thật hoặc icon loại), chấm `warning-mark` khi cần chú ý | tiền + nhãn | cây đàn, lô |
| Người | avatar 32 (mình: `accent-tint`) | giờ / vai trò | nhân viên, hoạt động |
| Thuộc tính | icon 20 `muted` | giá trị `muted` + › | chi tiết việc, cài đặt |

## Số đo
Dòng ≥ `size-row` 52 (2 hàng ~60), đệm 11/16, kẻ thụt theo chữ (16 · 62 · 48). Tên `row-title` tối đa 2 dòng; dòng phụ `row-sub` được xuống 2 dòng — không cắt giờ, ngày, trạng thái.

## Flutter
`OmniGroupSection(title:, trailingTitle:, children:)` + `OmniMoneyRow(title:, amount:, subtitle:, status:, leading:)` hoặc `OmniGroupRow(title:, subtitle:, icon:, leading:, value:, trailing:)`.

## Nên / không nên
- Nên: tổng đầu nhóm cộng đúng; dòng chạm đổi nền, không co.
- Không: `ListTile`; một thẻ viền cho từng mục; ô đầu dòng cho dòng tiền (làm tên xuống dòng).

## Học từ
Sortly · Items; Spendee · Home; WhatsApp · Chats.
''', f'''
<div class="vx vx-stage">
 <div class="vx-gl"><span>Tuần này</span><span class="s">447.500.000đ</span></div>
 <div class="vx-card">
  <div class="vx-r nolead"><span class="n">Phạm Minh Đức</span><span class="a m">203.500.000<i>đ</i></span><span class="s">DH-2611-014 · 5 cây</span><span class="p vx-label blue">Thu một phần</span></div>
  <div class="vx-r nolead"><span class="n">Trường Mầm non Hoa Sen</span><span class="a m">186.000.000<i>đ</i></span><span class="s">DH-2611-010 · 3 cây</span><span class="p vx-label amber">Chưa thu</span></div>
 </div>
 <div class="vx-gl"><span>Piano Upright cũ · 2 cây</span><span class="s">64.400.000đ</span></div>
 <div class="vx-card">
  <div class="vx-r l"><span class="lead vx-tile">{I('piano')}</span><span class="n">YAMAHA U3H</span><span class="a m">35.500.000<i>đ</i></span><span class="s">2076942 · Ep 61 · 87 ngày</span><span class="p vx-label gray">Chưa kiểm</span></div>
  <div class="vx-r l"><span class="lead vx-tile">{I('piano')}<i class="old"></i></span><span class="n">YAMAHA U1H</span><span class="a m">28.900.000<i>đ</i></span><span class="s">4410023 · Ep 61 · <b style="color:var(--warning-ink)">194 ngày</b></span><span class="p vx-label gray">Chưa kiểm</span></div>
 </div>
 <div class="vx-card">
  <div class="vx-kv"><span class="k">{I('users')}Người làm</span><span class="val">Hằng Ni, Luận</span></div>
  <div class="vx-kv"><span class="k">{I('calendar')}Thời gian</span><span class="vx-label red">Quá hạn 3 ngày</span></div>
  <div class="vx-kv"><span class="k">{I('flag')}Ưu tiên</span><span class="val">Cao {I('chev-r')}</span></div>
 </div>
</div>''')

comp('StatusLabel', 'Dữ liệu', 120, f'''
# StatusLabel

Nhãn trạng thái có nền: cao `size-label` 22, đệm 8, bo `radius-label` 6, chữ `label` 12/600.

## Bảng tông
| Tông | Nền / chữ | Nghĩa |
|---|---|---|
| blue | `accent-tint` / `accent-ink` | đang tiến hành (Thu một phần, Đang về, 10/10) |
| amber | `warning-tint` / `warning-ink` | cần chú ý, chưa xong (Chưa thu, 6/10) |
| red | `danger-tint` / `danger-ink` | lỗi, quá hạn, ưu tiên cao |
| green | `success-tint` / `success-ink` | hoàn tất (Đã thu đủ, Đã giao) |
| gray | `fill` / `ink-2` | trung tính (Chưa kiểm, ngày) |

## Luật
Luôn có chữ; không chỉ đổi màu chữ. Tối đa một nhãn mỗi dòng. Đổi trạng thái: đổi màu tại chỗ (`dur-base`).

## Flutter
`OmniStatusLabel(label:, tone: OmniTone.*)`.
''', '''
<div class="vx vx-stage"><div class="vx-row">
 <span class="vx-label blue">Thu một phần</span><span class="vx-label amber">Chưa thu</span><span class="vx-label red">Quá hạn 3 ngày</span><span class="vx-label green">Đã thu đủ</span><span class="vx-label gray">Chưa kiểm</span>
</div></div>''')

comp('Badge', 'Dữ liệu', 120, f'''
# Badge

Viên đếm vàng nhạt (`badge-bg` / `badge-ink`) trên ô ứng dụng và viên Cần chú ý; chấm đỏ `notify-dot` chỉ trên chuông.

## Số đo
Viên cao 20, tối thiểu 20 rộng, đệm 6, chữ 11.5/600 tabular, viền nền 3 khi nằm trên ô; > 99 hiện "99+". Chấm 9 viền nền 2.

## Luật
- Đồng bộ web (`--sidebar-badge`). Không dùng viên đỏ cho số đếm ứng dụng.
- Số đổi tại chỗ, không nảy; lần đầu xuất hiện bật ra (`ease-pop`).
''', f'''
<div class="vx vx-stage"><div class="vx-row" style="gap:16px">
 <span class="vx-badge">3</span><span class="vx-badge">22</span><span class="vx-badge">99+</span>
 <span class="vx-ib" aria-label="Thông báo, có tin chưa đọc">{I('bell')}<i class="dot"></i></span>
</div></div>''')

comp('Avatar', 'Dữ liệu', 110, '''
# Avatar

Ảnh hoặc chữ cái đầu của người: tròn, 32 trong dòng, 36 trên thanh trên, 52 trong hộp thư, 64 trong hồ sơ.

## Luật
- Chữ cái: hai chữ đầu tên (Hằng Ni → HN), 12–13/600, nền `fill` chữ `ink-2`; chính mình: `accent-tint` / `accent-ink`.
- Có kênh (Zalo, Facebook): huy hiệu tròn 16 góc dưới phải, viền nền 2.
- Nhóm người: chồng 28 lệch −6, tối đa 3 + "+2".

## Flutter
`OmniAvatar(name:, imageUrl:, size:)`.
''', '''
<div class="vx vx-stage"><div class="vx-row">
 <span class="vx-av">HN</span><span class="vx-av me">TU</span><span class="vx-av" style="width:36px;height:36px">MI</span><span class="vx-av" style="width:52px;height:52px;font-size:16px">NB</span>
</div></div>''')

comp('Progress', 'Dữ liệu', 170, '''
# Progress

Thanh và vòng tiến độ: tới mốc, việc con, giai đoạn.

## Kiểu
- Thanh 8 bo 4: rãnh `fill-strong`, phần đã đạt `accent`; nhãn 13 dưới ("28/35 tới mốc · Thưởng 5.000.000đ").
- Vòng 22 nét 3 cạnh số đếm ("2/4 việc con").
- Thanh nhiều đoạn 6 (giai đoạn đàn trong đơn): mỗi đoạn một màu trạng thái, khe 3.

## Luật
Lấp từ 0 lần đầu (`dur-fill`, trễ 90ms). Có `Semantics` đọc tỉ lệ.

## Flutter
`OmniProgressBar(value:)`, `OmniProgressRing(percent:, color:, size:)`.
''', '''
<div class="vx vx-stage">
 <div class="vx-prog"><i style="width:80%"></i></div>
 <div class="vx-row" style="justify-content:space-between;font-size:13px;color:var(--muted)"><span><b style="color:var(--ink)">28/35</b> tới mốc</span><span>Thưởng <b style="color:var(--ink)">5.000.000đ</b></span></div>
 <div class="vx-segs"><i style="background:var(--muted)"></i><i style="background:var(--success-ink)"></i><i style="background:var(--danger-ink)"></i><i style="background:var(--accent)"></i><i style="background:var(--fill-strong)"></i></div>
</div>''')

comp('Timeline', 'Dữ liệu', 300, f'''
# Timeline

Dòng hoạt động theo giờ: avatar, tên, giờ, nội dung, ảnh xem trước; đường nối giữa các dòng của một chuỗi việc.

## Số đo
Lưới 32 | nội dung, khe 12; đường nối 2px `sep` từ dưới avatar tới avatar kế; ảnh 72 bo 10, tối đa 3 + "+n". Nhóm theo ngày bằng `group-label`.

## Luật
- Chưa đọc (thông báo): chấm `accent` 8 đầu dòng, tên đậm, giờ `accent`; đã đọc: chữ `muted`, không nối đường.
- "Đã xong" dùng ✓ + chữ `success-ink`.
''', f'''
<div class="vx vx-stage"><div class="vx-card">
 <div class="vx-fd"><span class="vx-av me">HN</span><div><div class="h"><b>Hằng Ni</b><time>13:34</time></div><p>Body ngoài · KAWAI HAT-5 · 2308512</p><small>Phục chế tháng 9</small><div><span class="vx-ph"></span><span class="vx-ph"></span></div></div></div>
 <div class="vx-fd"><span class="vx-av">TU</span><div><div class="h"><b>Tuấn</b><time>12:34</time></div><p><b style="color:var(--success-ink)">✓ Đã xong</b> · YAMAHA U3 · 4402881</p><small>Phục chế tháng 9</small></div></div>
</div></div>''')

comp('ChatBubble', 'Dữ liệu', 230, '''
# ChatBubble

Bong bóng hội thoại trong Hộp thư.

## Luật
- Gửi đi: `chat-out` (= `accent`) chữ `on-accent`, góc dưới phải 6. Nhận: `chat-in` (= `card`) + `shadow-card`, góc dưới trái 6. Lệch code: `OmniColors.chatOutbound` #cfe9ff.
- Giờ 11 tabular nằm trong góc bong bóng, kèm ✓✓ khi đã nhận.
- Chip ngày dính đầu khi cuộn ("06:03, Hôm nay").
- Ô soạn: + trái (đính kèm), ô bo 20, gửi / camera phải; nút ↓ về tin mới nhất khi đang đọc tin cũ.

## Học từ
WhatsApp · Thread.
''', '''
<div class="vx vx-stage"><div class="vx-chat">
 <span class="vx-daychip">06:03, Hôm nay</span>
 <div class="vx-bub in">Hàng mới hay đã qua sd ạ<time>22:57</time></div>
 <div class="vx-bub out">Dạ mình để lại sdt liên hệ nhé<time>09:44</time></div>
 <div class="vx-bub out">Nhân viên sẽ liên hệ tư vấn cho mình ạ<time>09:45 ✓✓</time></div>
</div></div>''')

# ---------------- HÀNH ĐỘNG ----------------
comp('Button', 'Hành động', 260, '''
# Button

Năm bậc nút, viên thuốc, cao 44 (52 ở đáy sheet / khay).

| Bậc | Nền / chữ | Dùng |
|---|---|---|
| Chính | `accent` / `on-accent` + `shadow-primary` khi ở đáy | Việc chính — MỘT trên màn hay sheet |
| Phụ | `accent-tint` / `accent-ink` | Việc thứ hai (Gửi báo giá) |
| Nhẹ | `fill` / `ink` | Huỷ, Lưu nháp |
| Chữ | trong / `accent` | Xem tất cả, Chọn, Xoá hết |
| Xoá | trong / `danger-ink` | Xoá đơn, Đăng xuất |

## Trạng thái
Nhấn: co 0.97 `dur-fast`. Khoá: độ đục 40%, vẫn đọc được. Đang chạy: vòng nhỏ trong nút, nhãn giữ nguyên.

## Flutter
`FilledButton` (chính), `OutlinedButton` (phụ — theme vẽ thành nền nhạt), `TextButton`. Không `styleFrom(backgroundColor:)` trong module.
''', '''
<div class="vx vx-stage">
 <div class="vx-row"><button class="vx-btn primary">Ghi thu</button><button class="vx-btn secondary">Gửi báo giá</button><button class="vx-btn quiet">Huỷ</button></div>
 <div class="vx-row"><button class="vx-btn text">Xem tất cả</button><button class="vx-btn danger">Xoá đơn</button><button class="vx-btn primary dis">Lưu</button></div>
 <button class="vx-btn primary lg">Ghi thu</button>
</div>''')

comp('Fab', 'Hành động', 330, f'''
# Fab

Nút + tròn tạo đối tượng mới của danh sách, nổi phía trên thanh tab.

## Số đo
Tròn `size-fab` 56, nền `accent`, icon + 24 nét 2.2 `on-accent`, bóng `shadow-primary`. Phải 20; khe trên thanh tab `fab-gap` 20.

## Khi dùng
Danh sách tạo được mục mới: Đơn hàng, Hàng sắp về, Khách, Cơ hội, Sổ chi phí, Danh mục chi, Đơn từ, Nhân viên, Kênh (đang có); Nhà cung cấp, Danh mục hàng (cần thêm). Nhiều loại tạo → mở sheet nhỏ liệt kê loại.

## Luật
- Không che số tiền / nhãn dòng cuối khi chưa cuộn (xem Bố cục → Kiểm dòng cuối).
- Không đặt cùng hàng thanh tab; không `FloatingActionButton`.

## Flutter
`OmniFabLayer(fab: OmniLiquidFab(tooltip:, onPressed:), body:)`; đệm đáy `OmniFabLayer.listBottom(context)`.
''', f'''
<div class="vx vx-phone">
 <div class="vx-lines"><i></i><i></i><i></i></div>
 <div class="vx-fab" style="bottom:102px" aria-label="Tạo đơn">{I('plus')}</div>
 <div class="vx-tabs"><span>{I('inbox')}</span><span class="on">{I('file')}</span><span>{I('package')}</span><span>{I('kanban')}</span><span>{I('grid')}</span></div>
</div>''')

comp('ActionMenu', 'Hành động', 300, f'''
# ActionMenu

Menu "…" neo vào nút: nơi duy nhất cho mọi thao tác phụ của một màn hay một dòng.

## Giải phẫu
Kính, bo `radius-group`, rộng ~240, mục cao 44: icon 20 + nhãn; nhóm cách bằng dải 6 `fill`; mục nguy hiểm chữ `danger-ink` ở nhóm cuối.

## Biến thể sheet thao tác
Khi đối tượng có ≥ 6 thao tác: sheet có đầu là chính đối tượng (ô hình + tên + số), 2 ô thao tác lớn hay dùng nhất, rồi dòng có icon (Sortly · Item actions).

## Luật
Nở từ góc nút 0.95→1 trong 180ms. Thay cho: icon rời trên thanh trên, 15 sheet rời ở Chi tiết việc, 9 lối vào màn con ở Bảng kế hoạch.

## Flutter
`showOmniAnchoredMenu(context: context, anchor: <Rect của nút>, builder: (_) => Column(children: [OmniAnchoredMenuItem(...), ...]))`.
''', f'''
<div class="vx vx-stage" style="align-items:flex-end">
 <div class="vx-menu">
  <div>{I('pencil')}Sửa kế hoạch</div><div>{I('users')}Thành viên</div><div>{I('file')}Tệp đính kèm</div>
  <div class="sep"></div><div class="red">{I('trash')}Xoá kế hoạch</div>
 </div>
</div>''')

comp('AppTile', 'Hành động', 330, f'''
# AppTile

Ô ứng dụng trên màn Ứng dụng (giống trang /apps của web) và viên "Cần chú ý".

## Ô
Ô `size-app-tile` 64 bo `radius-app-tile` 20, nền `tone-*-bg`, viền 1px, bóng `0 6 16 -8` theo màu tông, vệt sáng trên; icon Lucide 30 nét 1.7 `tone-*-fg`. Dưới: tên 15/600 + mô tả 12 `muted` ≤ 2 dòng (`nav.appDesc` của web). Huy hiệu `Badge` góc trên phải.

## Màn Ứng dụng
Hàng đầu (ô chữ cái công ty + tên ⌃⌄ · chuông · avatar) → lời chào theo buổi `greeting` căn giữa + ngày → ô tìm "Tìm ứng dụng hoặc màn…" → lưới 3 × 2, Bàn làm việc là ô đầu → "CẦN CHÚ Ý" dạng viên.

## Viên Cần chú ý
Cao 40 bo tròn, vòng tông 28 + icon mục 14 + tên mục + `Badge`; xuống hàng khi nhiều.

## Luật
Tông và icon khớp web 1:1: Bàn làm việc (blue, Monitor), Bán hàng (red, ShoppingBag), Kho (orange, Package), Công việc (violet, SquareKanban), Tài chính (teal, Wallet), Hệ thống (neutral, Settings). Chạm: co 0.97; nhấn giữ: lối tắt (đề xuất).
''', f'''
<div class="vx vx-stage">
 <div class="vx-apps">
  <div class="vx-app"><span class="ic tb">{I('monitor')}<span class="vx-badge">3</span></span><span><b>Bàn làm việc</b><small>Việc cần làm, lịch nhắc</small></span></div>
  <div class="vx-app"><span class="ic tr">{I('bag')}<span class="vx-badge">22</span></span><span><b>Bán hàng</b><small>Hộp thư, khách, đơn hàng</small></span></div>
  <div class="vx-app"><span class="ic to">{I('package')}</span><span><b>Kho</b><small>Lô, tồn kho, kiểm kê</small></span></div>
 </div>
 <div class="vx-row"><span class="vx-att"><span class="ci tr">{I('inbox')}</span>Hộp thư<span class="vx-badge">22</span></span><span class="vx-att"><span class="ci tb">{I('alarm')}</span>Lịch nhắc<span class="vx-badge">3</span></span></div>
</div>''')

# ---------------- LỚP PHỦ ----------------
comp('Sheet', 'Lớp phủ', 420, f'''
# Sheet

Sheet đáy cho thao tác ngắn trên một đối tượng: Ghi thu, chọn, lọc, sửa một giá trị.

## Giải phẫu
1. Thanh kéo 36 × 5 `fill-strong`.
2. Đầu: tiêu đề `sheet-title` + dòng phụ 14 `muted` trái; ✕ tròn 32 nền `fill` phải.
3. Thân: khối cách 10–16; số tiền `money-sheet` giữa khi là sheet tiền; nhóm `card` trên nền `sheet`.
4. Đáy: MỘT nút chính `size-button` 52 full ngang, trên vùng an toàn.

## Số đo
Nền `sheet`, bo trên `radius-sheet` 32, sát mép dưới, `shadow-sheet`; lớp phủ `scrim`.

## Luật
- Một việc một sheet. Sheet trong sheet tối đa một tầng (chọn ngày, chọn người).
- Kéo xuống hoặc chạm lớp phủ = huỷ; form có thay đổi → hỏi lại.

## Flutter
`showOmniSheet(builder: (_) => OmniSheetBody(header: OmniSheetHeader(title:, subtitle:), children: [...], footer: FilledButton(...)))`. Không `showModalBottomSheet` thô.
''', f'''
<div class="vx vx-scrim"><div class="vx-sheet">
 <div class="vx-grab"></div>
 <div class="vx-shd"><b>Ghi thu<small>DH-2611-014</small></b><span class="vx-close" aria-label="Đóng">{I('x')}</span></div>
 <div style="text-align:center;font-size:40px;font-weight:700;letter-spacing:-.03em" class="m">203.500.000<i style="font-size:.56em">đ</i></div>
 <div class="vx-row eq"><span class="vx-chip">Tiền mặt</span><span class="vx-chip on">Chuyển khoản</span><span class="vx-chip">Thẻ</span></div>
 <div class="vx-card"><div class="vx-kv"><span class="k">{I('calendar')}Ngày thu</span><span class="val">Hôm nay, 12/11 {I('chev-r')}</span></div></div>
 <button class="vx-btn primary lg">Ghi thu</button>
</div></div>''')

comp('ConfirmDialog', 'Lớp phủ', 230, '''
# ConfirmDialog

Hộp thoại hỏi lại trước việc không hoàn tác được.

## Luật
- Tiêu đề là câu hỏi ("Xoá khoản này?"); thân nói hệ quả cụ thể ("Khoản 3.200.000đ sẽ biến mất khỏi sổ tháng 11.").
- Hai nút: hành động nguy hiểm chữ `danger-ink` + "Huỷ" nhẹ. Không "OK / Cancel".
- Việc hoàn tác được (xoá dòng, lưu trữ) → không hỏi, cho "Hoàn tác" 5 giây.
- Nhập một dòng: `showOmniPrompt` cùng khuôn.

## Flutter
`showOmniConfirm(context: context, title:, message:, confirmLabel: 'Xoá', destructive: true)` (cancelLabel mặc định 'Huỷ'); nhập một dòng: `showOmniPrompt(context:, title:, confirmLabel:)`. Không `AlertDialog`.
''', '''
<div class="vx vx-stage" style="background:var(--scrim);align-items:center;padding:24px">
 <div class="vx-dialog"><b>Xoá vĩnh viễn khoản này?</b><p>Khoản 3.200.000đ trong thùng rác sẽ mất hẳn, không khôi phục được.</p>
  <div class="acts"><button class="vx-btn quiet">Huỷ</button><button class="vx-btn quiet" style="color:var(--danger-ink)">Xoá</button></div></div>
</div>''')

# ---------------- TRẠNG THÁI ----------------
comp('EmptyState', 'Trạng thái', 270, f'''
# EmptyState

Màn hoặc khối không có dữ liệu.

## Hai kiểu
- **Trống thật:** ô icon 64 bo 16 `accent-tint` + tiêu đề 17/600 một câu + nút chính nếu tạo được ("Thêm khoản chi").
- **Trống do lọc / tìm:** một câu "Không có đơn khớp bộ lọc" + nút chữ "Bỏ lọc", không icon lớn.

## Luật
Không đoạn giải thích tính năng, không hình minh hoạ lớn. Một dòng chữ tự dựng trong nhóm ("Không có đơn nào") không đạt.

## Flutter
`OmniEmptyState(title:, icon:, actionLabel:, onAction:)`; biến thể gọn cần thêm (Đợt A).

## Học từ
Todoist · Today; Wave · Invoices.
''', f'''
<div class="vx vx-stage">
 <div class="vx-card vx-empty"><span class="ic">{I('cash')}</span><b>Chưa có khoản chi tháng này</b><button class="vx-btn primary">Thêm khoản chi</button></div>
 <div class="vx-card vx-empty" style="padding:16px"><span style="color:var(--ink-2)">Không có đơn khớp bộ lọc</span><button class="vx-btn text">Bỏ lọc</button></div>
</div>''')

comp('StateViews', 'Trạng thái', 300, f'''
# StateViews

Đang tải và lỗi — hai trạng thái còn lại mọi màn dữ liệu phải có.

## Đang tải
Khung xương đúng hình khối thật (khối tổng + 4–5 dòng), nền `fill`, không vòng quay giữa màn. Làm mới: kéo xuống (`RefreshIndicator`), giữ dữ liệu cũ.

## Lỗi
Icon 30 `muted` + câu nói chuyện gì + cách sửa + "Thử lại" (nút phụ). Có dữ liệu cũ: giữ, báo nhỏ "Chưa cập nhật được" ở đầu.

## Flutter
`OmniAsyncView(value:, data:, loading:, empty:, onRetry:)`, `OmniSkeletonList(count:, height:)`, `OmniErrorView(error:, onRetry:)`.
''', f'''
<div class="vx vx-stage">
 <div class="vx-card" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px"><span class="vx-sk" style="width:40%;height:12px"></span><span class="vx-sk" style="width:70%;height:28px"></span></div>
 <div class="vx-card" style="padding:12px 16px;display:flex;flex-direction:column;gap:14px"><span class="vx-sk" style="height:16px"></span><span class="vx-sk" style="height:16px;width:85%"></span></div>
 <div class="vx-card vx-empty" style="padding:18px"><span style="color:var(--muted)">{I('wifi-off')}</span><span style="color:var(--ink-2)">Không tải được đơn hàng. Kiểm tra mạng rồi thử lại.</span><button class="vx-btn secondary">Thử lại</button></div>
</div>''')

# ---------------- NHẬP LIỆU ----------------
comp('FormField', 'Nhập liệu', 360, f'''
# FormField

Ô nhập trong nhóm thẻ: nhãn nằm trong ô, chữ 16, lỗi ngay dưới.

## Giải phẫu
- Ô cao ≥ 52, đệm 16; nhãn 12/500 `muted` phía trên giá trị khi đã có giá trị, là gợi ý khi trống.
- Nhóm theo ý trong một `card` bo 16, kẻ thụt 16.
- Dòng thêm: "+ Thêm số điện thoại" chữ `accent` thay vì để sẵn ô trống.
- Đang nhập: vòng `focus` 2px. Lỗi: nhãn `danger-ink` + câu 13 dưới ô, hiện khi rời ô.
- Chọn giá trị (khách, ngày, người): dòng có › mở sheet, không `DropdownButton`.

## Luật
Bàn phím đúng loại (số, điện thoại, email); "Tiếp" nhảy ô kế; Lưu khoá đến khi hợp lệ.

## Flutter
`OmniField` + nhóm thẻ — cần thành phần `FormField` chung thay ~100 `TextField` tự dựng (Đợt A).

## Học từ
Invoice Fly · New Client.
''', f'''
<div class="vx vx-stage">
 <div class="vx-card"><div class="vx-field"><small>Tên khách</small><span>Phạm Minh Đức</span></div><div class="vx-field ph"><span>Công ty</span></div></div>
 <div class="vx-card"><div class="vx-field focus"><small>Số điện thoại</small><span>0912 345 678</span></div><div class="vx-field add">{I('plus')}Thêm email</div></div>
 <div class="vx-card"><div class="vx-field err"><small>Email</small><span>minhduc@</span><span class="msg">Thiếu tên miền sau @, ví dụ minhduc@gmail.com</span></div></div>
</div>''')

comp('Chip', 'Nhập liệu', 130, '''
# Chip

Lựa chọn một hoặc nhiều giá trị trong sheet và form (phương thức thu, nhóm lọc).

## Số đo
Cao 44, đệm 12, bo `radius-control` 10, nền `card` (trong sheet) chữ 14/600 `ink-2`; chọn: `accent-tint` + `accent-ink` + viền trong 1.5 `accent`. Chia đều một hàng khi ≤ 4.

## Phân biệt
- Chia trạng thái danh sách → `SegmentedControl`.
- Điều kiện lọc đang áp (bỏ được) → viên lọc trong `SearchBar`.

## Flutter
`OmniChoicePill(label:, selected:, onTap:)`. Không `ChoiceChip`, `FilterChip`.
''', '''
<div class="vx vx-stage" style="background:var(--sheet)"><div class="vx-row eq">
 <span class="vx-chip">Tiền mặt</span><span class="vx-chip on">Chuyển khoản</span><span class="vx-chip">Thẻ</span><span class="vx-chip">Khác</span>
</div></div>''')

for name, group, height, readme, body in C:
    d = os.path.join(ROOT, name); os.makedirs(d, exist_ok=True)
    io.open(os.path.join(d, 'README.md'), 'w', encoding='utf-8', newline='\n').write(readme)
    html = (f'<!-- @dsCard group="{group}" height={height} -->\n<!doctype html>\n<html>\n<head><meta charset="utf-8"><title>{name}</title>'
            f'<style>html,body{{margin:0;background:var(--canvas)}}</style></head>\n<body>\n{body}\n</body>\n</html>\n')
    io.open(os.path.join(d, 'preview.html'), 'w', encoding='utf-8', newline='\n').write(html)
print('components', len(C))
