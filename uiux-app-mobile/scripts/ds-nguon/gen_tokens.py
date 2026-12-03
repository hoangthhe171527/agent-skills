"""tokens.json của quy chuẩn Viomni Mobile — giá trị lấy từ spec 25/11 + lớp premium + màn Ứng dụng đã duyệt;
chỗ khác code đang chạy ghi trong usage và chương 'Lệch với code'."""
import json, io, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'project', 'tokens.json')

def c(name, light, dark, usage):
    return {"name": name, "value": {"light": light, "dark": dark}, "usage": usage}

colors = [
 # nền
 c("canvas", "#f5f7fa", "#0b1422", "Nền mọi màn (scaffold). Flutter: Theme.scaffoldBackgroundColor / OmniColors.background."),
 c("card", "#ffffff", "#132033", "Thẻ, nhóm danh sách, khối tổng, ô tìm khi đứng trên ảnh. Luôn đặt trên canvas."),
 c("sheet", "#f2f4f7", "#101b2c", "Nền sheet đáy. Trong sheet, nhóm dùng card để nổi lên."),
 c("fill", "rgba(118,128,150,0.14)", "rgba(154,168,189,0.16)", "Rãnh thanh chọn, ô tìm, nút nhẹ, ô đầu dòng chưa có ảnh, nền avatar chữ cái."),
 c("fill-strong", "rgba(118,128,150,0.26)", "rgba(154,168,189,0.28)", "Rãnh thanh tiến độ, sao chưa chấm, thanh kéo sheet."),
 c("sep", "rgba(11,26,51,0.10)", "rgba(232,237,244,0.10)", "Đường kẻ giữa các dòng trong nhóm (thụt theo nội dung), viền mảnh."),
 # chữ
 c("ink", "#0b1a33", "#e8edf4", "Chữ chính: tên màn, tên dòng, số tiền. ≥ 13.9:1 trên canvas, card, sheet ở cả hai giao diện."),
 c("ink-2", "#3a4760", "#c9d3e0", "Chữ thân phụ (mô tả, nội dung thông báo), icon trong thanh trên. ≥ 8.7:1 trên canvas/card."),
 c("muted", "#56637a", "#9aa8bd", "Dòng phụ, nhãn khối tổng, đầu nhóm, giờ, ký hiệu đ. ≥ 5.5:1 trên canvas/card/sheet (sáng), ≥ 6.8:1 (tối); 5.1:1 trên fill."),
 # nhấn
 c("accent", "#0159db", "#5aaeff", "MÀU NHẤN DUY NHẤT: nút chính, nút +, icon tab đang chọn, liên kết chữ, ‹ quay lại, thanh tiến độ. Lệch code: OmniColors.primary đang là #0f6ae8."),
 c("on-accent", "#ffffff", "#0a1931", "Chữ và icon trên nền accent (nút chính, nút +). Tối dùng chữ đậm vì accent tối sáng. 6.1:1 (sáng), 7.5:1 (tối)."),
 c("accent-tint", "#e6f0ff", "rgba(90,174,255,0.16)", "Nền nút phụ, ô tab đang chọn, chip đang chọn, nhãn trạng thái xanh, avatar mình."),
 c("accent-ink", "#0147b3", "#74bdff", "Chữ trên accent-tint (nút phụ, nhãn xanh, chip đang chọn). 7.2:1 (sáng), 6.1:1 (tối) trên accent-tint."),
 # trạng thái
 c("warning-tint", "#fff4d6", "rgba(255,196,61,0.14)", "Nền nhãn cảnh báo / chưa xong (Chưa thu, Chưa kiểm)."),
 c("warning-ink", "#7a4f00", "#ffc43d", "Chữ trên warning-tint; số cảnh báo (194 ngày, 1 cây tồn lâu). 6.5:1 (sáng), 7.6:1 (tối) trên warning-tint."),
 c("warning-mark", "#c27803", "#f5b544", "Chấm tồn lâu ở góc ô đầu dòng, đoạn 'Chưa thu' trong vòng tỉ lệ. Chỉ là dấu, không dùng làm chữ."),
 c("danger-tint", "#fdecea", "rgba(240,98,90,0.16)", "Nền nhãn lỗi / quá hạn / ưu tiên cao; nền ô icon loại 'quá hạn'."),
 c("danger-ink", "#a32720", "#ff8a80", "Chữ trên danger-tint; nút chữ Xoá; dòng nguy hiểm trong menu. 6.4:1 (sáng), 5.9:1 (tối) trên danger-tint; 7.2:1 trên card."),
 c("success-tint", "#e3f5ec", "rgba(52,211,153,0.14)", "Nền nhãn hoàn tất (Đã thu đủ, Đã giao)."),
 c("success-ink", "#047857", "#34d399", "Chữ trên success-tint; 'Đã xong' trong dòng hoạt động; xu hướng tăng (+6 so với tháng 10). 4.8:1 (sáng) / 6.4:1 (tối) trên success-tint, 5.5:1 trên card."),
 c("notify-dot", "#e5484d", "#ff6369", "Chấm chưa đọc 8–9 trên chuông, số đếm đỏ của thông báo hệ điều hành. Không dùng cho huy hiệu ứng dụng (dùng badge)."),
 c("badge-bg", "#fff1d6", "rgba(245,194,107,0.18)", "Viên đếm trên ô ứng dụng và viên Cần chú ý (đồng bộ web --sidebar-badge)."),
 c("badge-ink", "#8a5a00", "#f5c26b", "Số trên badge-bg. 5.3:1 (sáng), 6.6:1 (tối)."),
 # kính & lớp phủ
 c("glass", "rgba(255,255,255,0.86)", "rgba(19,32,51,0.88)", "CHỈ thanh tab, thanh trên khi đã cuộn, menu đang mở, khay đáy. Mờ 8 + bão hoà 1.15 (đã giảm từ 22 ở bản 25/11)."),
 c("glass-edge", "rgba(11,26,51,0.06)", "rgba(255,255,255,0.08)", "Viền 1px của mọi bề mặt kính."),
 c("scrim", "rgba(11,26,51,0.30)", "rgba(0,0,0,0.50)", "Lớp phủ sau sheet và hộp thoại."),
 c("thumb", "#ffffff", "#2e3f5c", "Núm thanh chọn (segmented)."),
 # tông ứng dụng (OmniFeatureTones = --app-tone-* của web)
 c("tone-blue-bg", "#e3eafd", "rgba(147,197,253,0.18)", "Ô Bàn làm việc (màn Ứng dụng, Cần chú ý)."),
 c("tone-blue-fg", "#1d4ed8", "#93c5fd", "Icon Bàn làm việc trên tone-blue-bg."),
 c("tone-red-bg", "#fde8e8", "rgba(252,165,165,0.18)", "Ô Bán hàng."),
 c("tone-red-fg", "#b42318", "#fca5a5", "Icon Bán hàng."),
 c("tone-orange-bg", "#fdece3", "rgba(253,186,140,0.18)", "Ô Kho."),
 c("tone-orange-fg", "#9a3412", "#fdba8c", "Icon Kho."),
 c("tone-violet-bg", "#efe7fd", "rgba(196,181,253,0.18)", "Ô Công việc."),
 c("tone-violet-fg", "#5b21b6", "#c4b5fd", "Icon Công việc."),
 c("tone-teal-bg", "#e6f3f2", "rgba(127,227,218,0.18)", "Ô Tài chính."),
 c("tone-teal-fg", "#075e59", "#7fe3da", "Icon Tài chính."),
 c("tone-neutral-bg", "#eef1f5", "rgba(230,234,240,0.14)", "Ô Hệ thống."),
 c("tone-neutral-fg", "#0b1a33", "#e6eaf0", "Icon Hệ thống."),
 # chat
 c("chat-out", "{accent}", "{accent}", "Bong bóng tin gửi đi (xanh Viomni, theo luật một màu nhấn). Chữ: on-accent."),
 c("chat-in", "{card}", "{card}", "Bong bóng tin nhận. Chữ: ink."),
 c("field-edge", "#7a8392", "#7c8696", "Viền ô nhập, ô chọn, công tắc tắt — mọi thành phần cần nhận ra được. ≥ 3:1 trên card và canvas (khác sep: sep chỉ trang trí)."),
 c("focus", "#0159db", "#74bdff", "Vòng focus bàn phím / trợ năng: viền 2px đặc, cách 2px. ≥ 3:1 trên mọi nền."),
]

HC = {  # Tương phản cao: chữ ≥ 7:1, viền thay bóng, không kính
 "canvas": "#ffffff", "card": "#ffffff", "sheet": "#f4f4f4", "fill": "rgba(0,0,0,0.10)", "fill-strong": "rgba(0,0,0,0.30)",
 "sep": "rgba(0,0,0,0.55)", "ink": "#000000", "ink-2": "#1a1a1a", "muted": "#3b4250",
 "accent": "#0040a8", "on-accent": "#ffffff", "accent-tint": "#dbe7ff", "accent-ink": "#002f7a",
 "warning-tint": "#fff0c2", "warning-ink": "#4d3200", "warning-mark": "#8a5a00",
 "danger-tint": "#ffe1de", "danger-ink": "#701610", "success-tint": "#d7f2e3", "success-ink": "#03452f",
 "notify-dot": "#b3141b", "badge-bg": "#fff0c2", "badge-ink": "#4d3200",
 "glass": "#ffffff", "glass-edge": "rgba(0,0,0,0.6)", "scrim": "rgba(0,0,0,0.55)", "thumb": "#ffffff",
 "tone-blue-bg": "#dbe5fc", "tone-blue-fg": "#0b3399", "tone-red-bg": "#fcdcdc", "tone-red-fg": "#7d150d",
 "tone-orange-bg": "#fce1d2", "tone-orange-fg": "#6b2409", "tone-violet-bg": "#e6dafc", "tone-violet-fg": "#40177f",
 "tone-teal-bg": "#d6ecea", "tone-teal-fg": "#033f3b", "tone-neutral-bg": "#e4e8ee", "tone-neutral-fg": "#000000",
 "focus": "#000000", "field-edge": "#000000", "chat-out": "{accent}", "chat-in": "{card}",
}
for tok in colors:
    if tok["name"] in HC: tok["value"]["hc"] = HC[tok["name"]]
def t(name, value, usage): return {"name": name, "value": value, "usage": usage}

tokens = {
 "name": "Chuẩn Mobile UI", "version": 2,
 "meta": {"source": "Tên token = hợp đồng lõi dùng cho mọi app. Giá trị = gói tham chiếu Viomni (omni-flow-app main 1698b3c + spec 25/11/2026). App khác thay giá trị theo chương Gói thương hiệu.", "themes": "light, dark, hc (tương phản cao: chữ ≥ 7:1, không kính)"},
 "color": {"themes": [{"id": "light", "name": "Sáng"}, {"id": "dark", "name": "Tối"}, {"id": "hc", "name": "Tương phản cao"}], "tokens": colors},
 "type": {
  "fonts": [],
  "families": {"sans": "\"Be Vietnam Pro\", -apple-system, \"SF Pro Text\", \"Segoe UI\", system-ui, sans-serif"},
  "groups": [
   {"name": "Tiêu đề", "family": "sans", "styles": [
     {"name": "display", "fontSize": "30px", "lineHeight": "36px", "fontWeight": 700, "letterSpacing": "-0.6px", "sample": "Cửa hàng của bạn bán gì?", "usage": "Câu hỏi onboarding, tiêu đề paywall / chào mừng / đăng nhập. Tối đa 2 dòng, một trên màn."},
    {"name": "screen-title", "fontSize": "28px", "lineHeight": "34px", "fontWeight": 700, "letterSpacing": "-0.56px", "sample": "Đơn hàng", "usage": "Tên màn gốc tab, trái, cùng hàng chuông. Một trên một màn."},
     {"name": "greeting", "fontSize": "26px", "lineHeight": "32px", "fontWeight": 600, "letterSpacing": "-0.52px", "sample": "Chào buổi chiều, Lan", "usage": "Lời chào màn bệ phóng, căn giữa."},
     {"name": "sheet-title", "fontSize": "20px", "lineHeight": "26px", "fontWeight": 700, "sample": "Ghi thu", "usage": "Đầu sheet và hộp thoại, trái."},
     {"name": "nav-title", "fontSize": "17px", "lineHeight": "22px", "fontWeight": 700, "sample": "Phạm Minh Đức", "usage": "Tiêu đề màn con, giữa; dòng phụ dùng micro."},
     {"name": "group-label", "fontSize": "13px", "lineHeight": "18px", "fontWeight": 600, "letterSpacing": "0.39px", "sample": "TUẦN NÀY", "usage": "Đầu nhóm, CHỮ HOA, muted. Bên phải: tổng tiền nhóm hoặc hành động chữ xanh."}]},
   {"name": "Số", "family": "sans", "styles": [
     {"name": "money-sheet", "fontSize": "40px", "lineHeight": "48px", "fontWeight": 700, "letterSpacing": "-1.2px", "sample": "203.500.000đ", "usage": "Số tiền giữa sheet (Ghi thu, Ghi chi). Ký hiệu đ 0.56em muted. Số tabular."},
     {"name": "money-hero", "fontSize": "32px", "lineHeight": "38px", "fontWeight": 700, "letterSpacing": "-0.96px", "sample": "512.000.000đ", "usage": "Số chính khối tổng. Lệch code: OmniType.moneyHero 28/600."},
     {"name": "row-money", "fontSize": "15px", "lineHeight": "21px", "fontWeight": 600, "sample": "203.500.000đ", "usage": "Tiền cuối dòng, không bao giờ cắt hay rút gọn. Lệch code: OmniType.money 17/600."},
     {"name": "stat", "fontSize": "15px", "lineHeight": "21px", "fontWeight": 600, "sample": "69.223.643đ", "usage": "Số phụ trong khối tổng (tối đa 3), nhãn dưới là micro."}]},
   {"name": "Thân", "family": "sans", "styles": [
     {"name": "row-title", "fontSize": "15px", "lineHeight": "21px", "fontWeight": 600, "sample": "Trường Mầm non Hoa Sen", "usage": "Tên dòng, tối đa 2 dòng. Lệch code: OmniType.listTitle 16/500."},
     {"name": "body", "fontSize": "15px", "lineHeight": "22px", "fontWeight": 400, "sample": "Khách yêu cầu giữ nguyên màu vecni gốc.", "usage": "Đoạn mô tả, bình luận, nội dung thông báo."},
     {"name": "input", "fontSize": "16px", "lineHeight": "22px", "fontWeight": 400, "sample": "Nguyễn Văn A", "usage": "Chữ trong ô nhập. 16 để iOS không tự phóng to."},
     {"name": "row-sub", "fontSize": "13px", "lineHeight": "18px", "fontWeight": 400, "sample": "DH-2611-014 · 5 cây", "usage": "Dòng phụ dưới tên, muted, cho xuống 2 dòng nếu cần (không cắt chữ quan trọng)."},
     {"name": "label", "fontSize": "12px", "lineHeight": "16px", "fontWeight": 600, "sample": "Thu một phần", "usage": "Chữ trong nhãn trạng thái (cao 22, bo 6) và viên đếm."},
     {"name": "micro", "fontSize": "12px", "lineHeight": "16px", "fontWeight": 500, "sample": "Còn bán", "usage": "Nhãn dưới số phụ, dòng phụ dưới tiêu đề màn con."}]}]},
 "spacing": {"note": "Thang 2–32 trùng OmniSpacing. Khoảng giữa các nhóm trên trang 12; trong sheet 10–16.", "tokens": [
   t("space-2", "2px", "Khe giữa tên và dòng phụ trong một dòng."),
   t("space-4", "4px", "Khe icon–chữ trong viên đếm, giữa các ảnh nhỏ."),
   t("space-8", "8px", "Khe giữa chip, giữa ô tìm và hàng viên lọc."),
   t("space-10", "10px", "Khe ô đầu dòng → chữ; khe giữa khối trong sheet."),
   t("space-12", "12px", "Khe giữa các nhóm trên trang; đệm dọc dòng 2 hàng."),
   t("space-16", "16px", "Lề ngang trang; đệm ngang dòng và thẻ; đầu nhóm cách nhóm trên."),
   t("space-20", "20px", "Nút + cách mép phải; khe hàng lưới ứng dụng."),
   t("space-24", "24px", "Đầu nhóm cách nhóm trên khi muốn tách mạnh; đáy sheet trên vùng an toàn."),
   t("space-32", "32px", "Khe giữa các phần lớn của màn dài (báo cáo, màn Ứng dụng)."),
   t("fab-gap", "20px", "Khe nút + phía trên thanh tab (OmniFabLayer.gap = 20, chốt 25/11)."),
   t("inset-tabbar", "112px", "Đệm đáy danh sách màn tab = thanh tab + vùng an toàn + 24 (OmniFabLayer.listBottom)."),
 ]},
 "radius": {"note": "Bốn bậc, không số khác: nhãn 6 · ô nhập/chip 10 · nhóm 16 · sheet 32; nút tròn hẳn. Ngoại lệ có tên: ô ứng dụng 20.", "tokens": [
   t("radius-label", "6px", "Nhãn trạng thái."),
   t("radius-control", "10px", "Ô tìm, ô nhập, chip lựa chọn, thanh chọn (rãnh), ô đầu dòng 36, ảnh xem trước."),
   t("radius-group", "16px", "Nhóm danh sách, khối tổng, thẻ, menu bật lên."),
   t("radius-app-tile", "20px", "Ô icon ứng dụng 64 (màn Ứng dụng) — khớp web 72/22."),
   t("radius-sheet", "32px", "Hai góc trên của sheet đáy."),
   t("radius-pill", "999px", "Nút chính/phụ, nút +, thanh tab, viên lọc, viên Cần chú ý, avatar."),
 ]},
 "shadow": {"note": "Bóng chỉ để tách lớp. Thẻ dùng bóng viền rất nhẹ (premium); thứ nổi dùng raised; không bao giờ bóng màu ngoài nút chính/nút +.", "tokens": [
   {"name": "shadow-card", "value": {"light": "0 0 0 0.5px rgba(11,26,51,0.07), 0 1px 2px rgba(11,26,51,0.04), 0 8px 24px -12px rgba(11,26,51,0.10)", "dark": "0 0 0 0.5px rgba(255,255,255,0.07)"}, "usage": "Nhóm, khối tổng, thẻ (lớp premium). Lệch code: OmniShadows.card = [] (chỉ viền)."},
   {"name": "shadow-raised", "value": {"light": "0 4px 16px rgba(11,26,51,0.12)", "dark": "0 4px 16px rgba(0,0,0,0.45)"}, "usage": "Menu bật lên, popover, thanh tab, ô ứng dụng đang nhấn giữ. = OmniShadows.raised."},
   {"name": "shadow-sheet", "value": {"light": "0 -8px 32px rgba(11,26,51,0.12)", "dark": "0 -8px 32px rgba(0,0,0,0.5)"}, "usage": "Sheet đáy. = OmniShadows.sheet."},
   {"name": "shadow-primary", "value": {"light": "0 3px 10px rgba(1,89,219,0.22)", "dark": "0 3px 10px rgba(0,0,0,0.45)"}, "usage": "Chỉ nút +, và nút chính lớn ở đáy sheet."},
 ]},
 "size": {"note": "Kích thước cố định của các bộ phận.", "tokens": [
   t("size-touch", "44px", "Vùng chạm tối thiểu mọi thứ bấm được (kể cả icon 20 — bọc 44)."),
   t("size-fab", "56px", "Nút + tròn."),
   t("size-tabbar", "66px", "Cao thanh tab (viên kính, cách đáy 26–34)."),
   t("size-search", "38px", "Cao ô tìm."),
   t("size-segmented", "34px", "Cao rãnh thanh chọn."),
   t("size-button", "52px", "Cao nút chính ở đáy sheet / khay; nút trong thân 44."),
   t("size-row", "52px", "Cao tối thiểu dòng 1 hàng; dòng 2 hàng ~60."),
   t("size-label", "22px", "Cao nhãn trạng thái."),
   t("size-leading-tile", "36px", "Ô đầu dòng (vật). Avatar người 32."),
   t("size-app-tile", "64px", "Ô icon ứng dụng."),
   t("size-ring", "44px", "Vòng tỉ lệ cạnh số tổng."),
   t("size-icon-tab", "26px", "Icon thanh tab (chọn: nét 2.1)."),
   t("size-icon", "22px", "Icon thanh trên, icon trong dòng 20."),
 ]},
 "duration": {"note": "Tên trùng OmniDuration; count/fill thêm khi code lần đầu.", "tokens": [
   t("dur-fast", "120ms", "Phản hồi chạm (co 0.97), đổi màu."),
   t("dur-base", "200ms", "Đổi trạng thái, núm thanh chọn, lớp phủ hiện."),
   t("dur-slow", "320ms", "Chuyển màn tự viết (hiếm)."),
   t("dur-sheet", "380ms", "Sheet trượt lên."),
   t("dur-count", "600ms", "Số tổng đếm từ cũ tới mới (chỉ khi giá trị đổi)."),
   t("dur-fill", "800ms", "Thanh / vòng tỉ lệ lấp, trễ 90ms sau khối."),
 ]},
 "easing": {"note": "Một vốn từ đường cong (OmniCurves).", "tokens": [
   t("ease-standard", "cubic-bezier(0.2, 0.8, 0.2, 1)", "Mặc định mọi chuyển động kể chuyện."),
   t("ease-sheet", "cubic-bezier(0.2, 0.9, 0.25, 1)", "Sheet trượt lên."),
   t("ease-pop", "cubic-bezier(0.3, 1.6, 0.5, 1)", "Chỉ huy hiệu / chấm bật ra."),
 ]},
}
io.open(OUT, 'w', encoding='utf-8', newline='\n').write(json.dumps(tokens, ensure_ascii=False, indent=1))
print('tokens ok', len(colors))
