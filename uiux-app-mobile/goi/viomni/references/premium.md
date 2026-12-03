# Lớp premium Viomni — chỗ đặt trong code

Công thức, số đo, kiểm sau khi thêm, đề xuất theo loại màn, "không phải premium": `~/.claude/skills/uiux-app-mobile/references/15-lop-premium.md`. Mẫu đã duyệt: `~/.claude/skills/uiux-app-mobile/goi/viomni/kit/mau-premium.html` (Đơn hàng, Tồn kho, Dòng việc, Chi tiết việc; phone class `p pr`).

## Phần → widget (làm một lần trong widget, không từng màn)

| Phần | Code |
|---|---|
| Bóng thẻ, nhóm, khối | `OmniShadows.groupOf(context)` trong `OmniGroupSection` / `OmniTotalCard` |
| "đ" nhỏ, nhạt | `TextSpan` riêng trong `OmniTotalCard.amount`, `OmniMoneyRow.amount` |
| Số chính | `OmniType.moneyHero` (khối tổng) · `.moneySheet` (sheet) |
| Hình tỉ lệ | `OmniTotalCard(child: OmniProgressRing / OmniProgressBar)`; vòng chia phần: `CustomPainter`; luôn `Semantics(label:)` nêu số |
| Tổng đầu nhóm | `OmniGroupSection(trailingTitle:)` |
| Ô đầu dòng (vật / người) | `OmniMoneyRow(leading:)` / `OmniGroupRow(leading:)`; người: `OmniAvatar(size: 32)` |
| Cảnh báo ngầm (chấm góc ô) | `Stack` + `Positioned`; màu `warning-mark`: `references/he-thong.md` § Màu → code (giá trị lõi #c27803 Sáng); token app chưa có → `GOI.md` § Việc cho app |
| Dòng thời gian | `CustomPaint` trong item, không `Divider` |
| Ảnh xem trước | `memCacheWidth` = 72 × dpr |
| Thuộc tính màn chi tiết | `OmniGroupRow(icon:)` |
| Tiến độ việc con | `OmniProgressRing(size: 22)` |

## Đề xuất lõi → màn Viomni

| Loại màn (lõi §Đề xuất) | Màn Viomni |
|---|---|
| Sheet ghi tiền | Ghi thu / Ghi chi (chip "Còn lại …" chạm để điền) |
| Sheet "…" của một vật | Sheet "…" của đơn, cây đàn, lô (2 ô lớn: Ghi thu, Chuyển kho) |
| Nút + nhiều loại tạo | Nút + màn Kế hoạch (tạo team / kế hoạch) |
| Chi tiết hoá đơn / đơn | Chi tiết đơn |
| Hộp thư — danh sách / khung chat | Hộp thư (huy hiệu kênh Zalo, Facebook… ở góc avatar) |
| Trạng thái trống · Thông báo | `OmniEmptyState` · bảng chuông (`dong-nhat.md`) |

Học từ (Appllama): Sortly, Spendee, Buddy, Todoist, TickTick, Billdu, Wallet, WhatsApp, Wave.
