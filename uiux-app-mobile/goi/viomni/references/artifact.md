# Artifact Viomni — kit + chụp kiểm

Quy trình artifact, dựng chỉn chu, bảng soát ảnh chụp, đăng: `~/.claude/skills/uiux-app-mobile/references/12-quy-trinh.md` §2–3 (nghiên cứu Appllama: §2, + skill `appllama-usage`). File này chỉ ghi kit, lệnh và chỗ lưu của Viomni.

Thư mục gói: `~/.claude/skills/uiux-app-mobile/goi/viomni/` (dưới đây gọi đủ đường dẫn).

## Trước khi dựng: kit khớp code chưa

```powershell
python -I "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/sync-kit-tokens.py" --check
```
- Trả 0 = khối token trong `kit/kit.css` khớp code. Lệch → chạy lại không `--check` (thêm `--fetch` để kéo `origin/main` mới).
- Tuỳ chọn: `--repo D:/_omnicrm/omni-flow-app` (hoặc biến `$VIOMNI_APP_REPO`), `--ref origin/main`.
- Script đọc 12 file Dart, sinh khối biến Sáng / Tối giữa `token:start` / `token:end`. **Không sửa tay khối này.** Script báo không đọc được mẫu → sửa script.

## Dựng

1. **Bản đang chạy**: chụp màn thật (`ra-soat.md` § Chụp) hoặc đọc code màn trên `origin/main` (ghi `code-read`, lõi #34). Golden chỉ để tham khảo: `omni-flow-app/test/_screenshots/goldens/*.png` — có thể cũ.
2. **Khởi đầu từ kit** (`~/.claude/skills/uiux-app-mobile/goi/viomni/kit/`):
   - `template.src.html` — khung so sánh: trái hiện tại, phải đề xuất. **Cả hai điện thoại dùng `.phone.p`**; bản hiện tại dựng lại từ code main bằng khối `.p`, chỉ khác chỗ đang sai.
   - `mau-da-duyet` — Ứng dụng, Đơn hàng, Ghi thu, Kho, Chi tiết đơn.
   - `mau-premium` — lớp premium (`.pr`, Dòng việc, Chi tiết việc; phone thêm class `pr`).
   - `mau-chat` — hội thoại (khối `.th-*`): màn Hội thoại, Nhóm · kênh chỉ đọc.
   - Mỗi mẫu có nguồn `*.src.html`; sửa nguồn, không sửa `.html` đã dựng. Mẫu cho mượn **khối**, không cho mượn bố cục: thứ tự và loại khối chọn theo khuôn + việc của màn.
3. Dựng (chạy trong thư mục kit, hoặc đưa đường dẫn đủ):
   ```powershell
   cd "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/kit"
   & "C:/Program Files/nodejs/node.exe" build.mjs <src.html> <out.html>
   ```
   Thay `{{KIT}}`, `{{ICONS}}`, `{{KITJS}}`; nhúng `{{IMG:…}}` thành base64. Dựng lại 3 mẫu sau khi kit đổi: `build.mjs mau-chat.src.html mau-chat.html` (tương tự `mau-premium`, `mau-da-duyet`).
   Kit này là ảnh tĩnh. Cần xem thanh kính, thanh tab thu gọn lúc cuộn: `uiux-web/references/so-do-may.md` (`--may=app`), gói màu chép giá trị `--a-canvas`, `--a-card`, `--a-ink`… sang tên không có `a-`.
4. Kit đã có sẵn luật hình (khung 410 × 864, lớp, `nowrap`, mép mờ màn tab, icon `<symbol>` trong `kit/icons.svg`). Đừng phá; class mới đặt tên riêng (`.lead` từng trùng `.p .r .lead` → icon bị tô đỏ). Ghi chú ngoài khung qua `window.KIT_POINTS`.
5. Dữ liệu: tên, mã đơn, số tiền lấy từ demo / code; tên công ty, người là mẫu — nói rõ.
6. Kit vẽ theo luật + giá trị ở `he-thong.md`. Chỗ code chưa theo luật: kit vẽ theo luật, ghi lệch ở `dong-nhat.md` / `GOI.md` § Việc cho app.

## Class kit

| Việc | Class |
|---|---|
| Huy hiệu điều hướng (tab, ô Ứng dụng, chuông) | `<i class="ndot"></i>` — chấm, không số |
| Số trong nội dung (thanh chọn, chip) | `.chipn` |
| Mục thanh tab | `<span><i class="ti"><svg class="tb"><use href="#t-…"/></svg></i>Nhãn</span>`; mục chọn: `class="on"` + `#t-…-f` (đặc) |
| Icon | `t-*` = Phosphor, **chỉ** thanh tab; thân màn `i-*` = Lucide |
| Hội thoại | `.th-*`: `.th-head`, `.th-day` (đề xuất; `.th-day.now` = màu code cho cột "đang chạy"), `.th-b` (bong bóng), `.th-q` (trích), `.th-file`, `.th-comp` / `.th-reply`, `.th-nosend` |
| Mẫu lịch sử (trước 25/11) | `.o` — không dùng cho bản hiện tại |

Đã bỏ: `.cnt` (số trên điều hướng).

## Chụp kiểm (bắt buộc, một lượt)

```powershell
powershell -ExecutionPolicy Bypass -File "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/shoot-artifact.ps1" -Html <file.html> -Hashes don-light,don-dark,thu-light
```
Ra `wide-<hash>.png` (1280) và `narrow.png` (mỗi hash một iframe 390 — Edge ẩn không mở cửa sổ < ~500px). Đọc ảnh, soát theo bảng lõi §3, sửa một lượt, rồi đăng. Tối trước (app mặc định Tối, D3).

Soát máy thêm: `node "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/check-touch.mjs" <file.html>` — khối dính (< 6px), chồng, chữ bị cắt trong từng khung máy.

## Đăng và lưu

- Cập nhật cùng file path để giữ URL.
- Duyệt xong: lưu HTML vào `omni-flow-app/docs/superpowers/specs/<chủ đề>/` cạnh spec; quyết định mới → thêm dòng vào `he-thong.md` § Quyết định đã duyệt (ngày, phạm vi, người duyệt).
