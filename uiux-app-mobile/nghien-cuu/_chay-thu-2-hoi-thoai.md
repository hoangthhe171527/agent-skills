# Chạy thử 2 — màn Hội thoại (Hộp thư) Viomni, 2026-11-27, skill 2.4.1

Việc: artifact "đang chạy | đề xuất" màn Hội thoại. Đường đọc (a) rà soát + (g) làm lại, màn chat nên thay mục 5–9 của (g) bằng thẻ đường (d). Code `omni-flow-app` origin/main 29af736 (cùng commit chạy thử 1). Không sửa code app, không sửa skill.

Artifact: `scratchpad/chay-thu-2/hoi-thoai.html` (140 KB, không doctype/html/head/body; nguồn `hoi-thoai.src.html`, bộ sinh `gen.py`).

## File đã đọc (≈ KB)

| Nhóm | File · mục | KB |
|---|---|---|
| Lõi | SKILL.md 13.4 · 00-duong-doc 13.1 | 26.5 |
| Đầu vào | `_chay-thu-1-hoi-thoai.md` | 3.3 |
| (a)+(g) | 12-quy-trinh (Khi nào · §1 · §3 · §5) 6 · 11-cham-diem cả file 10.4 · 02 §9 + Kiểm khuôn 2 · nganh/README Chọn gói + Thứ tự 4.7 · 03-bo-cuc 6.9 · 05 (Thang chữ · Số · Ngày giờ · Trống/lỗi) 5 · 07 (Năm trạng thái · Phản hồi) 2.5 · 08 (Bắt buộc · Lối thay cử chỉ) 2.4 · 15 (Công thức · Đề xuất theo loại màn) 4 · token (chat-*, Chữ → Kích thước) 7 | 51 |
| Thay mục 5–9 bằng (d) | xa-hoi-chat §1–§8 + "Áp cho hộp thư…" 18 · mo-rong/giao-tiep 19.7 · co-ban/du-lieu (SwipeRow · StatusLabel · Badge · Avatar · ChatBubble) 7 · co-ban/hanh-dong (ActionMenu · Sheet · Toast) 6.6 · co-ban/dieu-huong (TopBar · SearchBar · Segmented) 6 · mo-rong/media (MediaGallery · DocViewer) 8.3 · 16-mau (đầu + §2 §3 §7 §10) 8 | 74 |
| Gói Viomni | GOI.md 8.4 · he-thong 16.9 · dong-nhat 7.3 · artifact 4.8 · ra-soat 5.0 · premium 2.3 · bo-cuc 4.0 | 48.7 |
| Kit + script | mau-chat.src 11.8 · template.src 4.7 · kit.css (token + .th-* + sheet + trang, grep) ~15 · kit.js 3.7 · build.mjs 1.5 · shoot-artifact.ps1 2 · shoot-screens.mjs (đầu) 6 · check-touch (dòng prof) | ~45 |

Tổng ≈ 250 KB (lõi + gói ≈ 205, kit/script ≈ 45). Trần đường (g) ghi ≤ 130 KB — vượt vì (a)+(g)+(d) chồng nhau và gói Viomni không tính trong trần.

## Chụp màn thật: KHÔNG được (~10 phút)

- Kho đang ở nhánh `feat/bot-kinh-mo-2` (197ec2c, có sửa dở) của phiên khác → không checkout main.
- Xuất `git archive origin/main` ra scratchpad + `.env.example` → `flutter build web --dart-define=DEMO_MODE=true`: pub get xong rồi dừng "Building with plugins requires symlink support — enable Developer Mode". Bản cũ trong kho: `build/web-audit` 26/11 (trước PR #119 iMessage), `build/web-local` cần đăng nhập dữ liệu thật.
- → cột "đang chạy" vẽ từ code (`code-read`), ghi trên trang.

## Điểm

68/100 `code-read — tạm` (giữ chạy thử 1; cùng commit). Ước sau đề xuất ≈ 84 (tiêu chí 8: 0 → 8 nhờ C1/C2/C6 + lối "…"; 5 +2 nếu chọn C5-A; 7 +2 nháp; 10 +2 bỏ `chatPrimary`). Thêm 2 phát hiện mới so với chạy thử 1:
- **C6** `_MetaLine` (`message_bubble.dart`): chữ "Gửi lỗi" dùng `scheme.error` #C8322A — Tối trên đen 3,95:1 (< 4.5). Nên `dangerTextOf`.
- **C7** `_MessageText`: link trong tin nhận `chatPrimary` #0068FF trên #EDEFF3 = 4,12:1 (< 4.5) ở Sáng. Gộp vào C4.
- Bong bóng gửi lỗi = `errorContainer` không khai → rơi về `error` (#C8322A đặc chữ trắng) ở cả hai giao diện.

## Vướng của skill

### Chặn
1. **Kit không có khung cố định Sáng/Tối.** Biến `--a-*` chỉ trên `:root` theo theme trang; yêu cầu "mỗi khung tự mang chế độ, Tối trước rồi Sáng" phải tự chép khối token vào `.phone.fx-l` / `.phone.fx-d` (gen.py). Sync script không sinh khối này → lần sau lệch token.
2. **`shoot-artifact.ps1` chỉ chụp 1280 × 1400 và iframe 390 × 2400** → khung thứ 3–4 (Sáng) và mục C5, Cần chốt không bao giờ vào ảnh. Phải gọi Edge tay cao 4300 + cắt PIL. Cần `-Height` hoặc chụp toàn trang.
3. **Build demo từ origin/main không làm được khi kho đang ở nhánh khác**: `ra-soat.md` chỉ có lệnh build trong kho; không nói cách dựng từ snapshot, không nhắc Developer Mode/symlink.

### Nên
4. Đường đọc chồng: (a) và (g) gần trùng, (g) bảo "màn chat thay mục 5–9 bằng đường d", nhưng (d) lại có bảng riêng → không rõ cộng đường nào, trần KB nào. GOI § Đường đọc cũng phải hợp (a) + (g) + (d) tay.
5. (g) mục 16 `templates/mobile-frame.html` — với Viomni kit thay thế, nhưng 00-duong-doc không nói bỏ.
6. **Kit vẽ "theo luật" nhưng `.th-row.out .th-q` vẫn là màu code** (trắng .85 trên trắng .16 = 3,0–3,5:1, C2) và `.p .shd` để ✕ bên phải (lệch lõi #8) — trái `artifact.md` §6 "kit vẽ theo luật". Không có class đề xuất cho trích, sheet ✕ trái, tin gửi lỗi, toast, ô tìm trong hội thoại, trang Thông tin.
7. **icons.svg thiếu**: "…", ▾/▲, user, user-x, phone, tag, archive/đóng, alert-circle, pin, external-link (đã tự thêm `x-*`).
8. `check-touch.mjs` để lại `.prof-check-<port>` cạnh file HTML; không tự xoá. `shoot-screens.mjs` để `.profile` trong outDir và không có tham số Sáng/Tối (chỉ `cdp-steps` có `DARK`).
9. Thiếu lối hiện cho thao tác tin (C3): lõi nói "nút '…'" (08 · ChatBubble · ReactionBar) nhưng không vẽ chỗ đặt "…" trong luồng chat (sau khi chạm tin? luôn hiện?). Tôi chọn: chạm tin → nút "…" 30 (vùng 44) cạnh bong bóng — suy luận.
10. Tin gửi lỗi: lõi "! + Chạm để gửi lại", Viomni code có "Gửi lại · Bỏ"; lõi không nói giữ màu bong bóng hay đổi đỏ. Tôi chọn giữ xanh + "!" trái (iMessage).
11. AssigneePicker: không nói chỗ cho "Ghi chú bàn giao" (code có) — giữ nguyên vị trí theo "giữ bố cục gốc".

### Nhỏ
12. `artifact.md` không ghi kit tự kèm `<title>` + link Google Fonts trước `<style>`; ràng buộc "title → meta → style" phải dùng `@import`.
13. Màu ✚ đánh dấu không có trong kit (tự đặt `--x-mark` tím); kiểm nheo 20px thấy chấm tím — cần quy ước màu đánh dấu không lẫn UI.
14. `kit.js` chỉ gắn ghi chú (`KIT_POINTS`) vào một cặp `data-pts`; nhiều cặp khung trên trang thì phải gom ghi chú xuống dưới.
15. `.th-body` không có biến thể neo đáy (chat thật neo tin mới ở đáy) — tự thêm `justify-content:flex-end`.

## So với chạy thử 1 (vướng nào đã hết)

Đã hết: bậc "quyết định đã duyệt" (D1–D14 trong `he-thong.md`); D2 bỏ ghi chú đã ghi; chế độ `code-read` (#34); trỏ symbol thay số dòng; ánh xạ Composer/MessageCard/AssigneePicker → widget; đường đọc theo việc (00-duong-doc); kit có khối `.th-*` + `.th-day.now`; lõi chat thống nhất (#36: cụm 5 phút, mốc > 60 phút, nút gửi theo kênh, nhận `fill`, sàn 11, bo 18–20); chương 11 có lỗi chức năng + "nhấn giữ" (#35); `sync-kit-tokens.py --check` chạy được, trả 0.
Còn: kit thiếu icon (đã thêm một số, vẫn thiếu); C5 vẫn chờ người dùng.
Mới: các mục 1–3, 6, 8 ở trên.

## Cần chốt (trên artifact)
1. C5: A (dòng phụ "Zalo · Giao: Lan ▾" + "Đóng" đầu màn — Giao 2 chạm, Đóng 1) hay B (giữ trong ⓘ — Giao 3, Đóng 2)?
2. Thêm mốc giờ khi hai tin cách > 60 phút (#36) hay giữ một mốc / ngày?
3. "Lưu trữ hội thoại" → "Đóng hội thoại" + trạng thái "Chờ khách"?
