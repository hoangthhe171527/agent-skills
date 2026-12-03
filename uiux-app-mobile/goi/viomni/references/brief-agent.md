# Brief cho agent sửa màn Viomni (mẫu)

Khung brief chung: `~/.claude/skills/uiux-app-mobile/references/12-quy-trinh.md` §7. Thay `<…>` trước khi giao. Mỗi agent MỘT nhóm file không trùng agent khác.

---

Repo `d:\_omnicrm\omni-flow-app`, nhánh `<nhánh>`. KHÔNG tạo nhánh / worktree / thư mục mới, KHÔNG commit, KHÔNG `git stash/reset/checkout`.

## Việc
Áp `<bản duyệt>` cho các file: `<danh sách file>`.
- Nạp skill `uiux-app-mobile`: đọc SKILL.md lõi, rồi gói Viomni `~/.claude/skills/uiux-app-mobile/goi/viomni/GOI.md`. Widget: `~/.claude/skills/uiux-app-mobile/goi/viomni/references/thanh-phan.md`. Không làm trái bảng "Quyết định đã duyệt" (`goi/viomni/references/he-thong.md`).
- Chỉ chỗ sửa theo symbol (class / hàm + file), không số dòng.
- Bản duyệt: `<artifact url hoặc đường dẫn html>` — mục `<tên màn>`.
- Mã việc từng file (nếu có): `docs/superpowers/specs/phong-cach-ios/dot-3-tung-man.md`.

## Luật (tóm)
- Chỉ widget `Omni*` + nút theme (`FilledButton` chính · `OutlinedButton` phụ · `TextButton` chữ); không `styleFrom` màu / viền / nền; không hex, `fontSize:`, `Duration(` tay.
- Kính chỉ ở thanh tab, thanh trên khi cuộn, thanh chọn nhiều. Bỏ `OmniGlass(` không `opaque` / `BackdropFilter` / `buttonDecoration` / `selectionOf` trong màn.
- Trạng thái = `OmniStatusLabel`. Tiền đủ số, tên dài 2 dòng.
- Chỉ đổi HÌNH THỨC: giữ API, provider, route, quyền, tên public.
- Giữ mọi `Key(...)`, nhãn Semantics, chữ test tìm: grep `test/` trước khi sửa; phải đổi thì sửa test, không xoá.
- Ghi file bằng Write / Edit (không `Set-Content`).

## Kiểm (máy yếu)
- KHÔNG chạy `flutter test`, `flutter build`, `flutter run`.
- Được `dart format <file>` và `flutter analyze <thư mục của bạn>`, giữ khoá:
  ```powershell
  $lock="<SCRATCH>\analyze.lock"; while ($true) { try { New-Item -ItemType File $lock -ErrorAction Stop | Out-Null; break } catch { Start-Sleep 10 } }
  try { $env:PATH="D:\_tools\flutter\bin;$env:PATH"; cd d:\_omnicrm\omni-flow-app; flutter analyze <đường dẫn> } finally { Remove-Item $lock -Force }
  ```
  Mục tiêu: `No issues found!`.

## Trả lời cuối (dưới 400 từ)
File đã sửa (theo mục artifact), test đã sửa, kết quả analyze, chỗ chưa làm / tự quyết, Key / chữ test có thể vỡ.
