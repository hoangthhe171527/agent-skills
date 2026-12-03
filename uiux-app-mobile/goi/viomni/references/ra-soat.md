# Rà soát nhiều màn Viomni — script + lệnh

Quy trình (đo → chụp → bảng lệch → artifact → sửa → chụp lại), bảng "sai / đúng": `~/.claude/skills/uiux-app-mobile/references/12-quy-trinh.md` §6. Mức lỗi, lỗi chức năng (#35), chấm `code-read` (#34): `~/.claude/skills/uiux-app-mobile/references/11-cham-diem.md`. File này chỉ ghi script, lệnh, id demo và tiêu chí riêng Viomni. Bảng lệch ghi chỗ theo symbol (class / hàm + file), không số dòng.

Script: `~/.claude/skills/uiux-app-mobile/goi/viomni/scripts/`. Lệnh dưới viết cho **PowerShell** (Windows), đường dẫn tuyệt đối; app ở `d:/_omnicrm/omni-flow-app`. `node`, `flutter` không trên PATH → gọi đủ `& "C:/Program Files/nodejs/node.exe"`, `& "D:/_tools/flutter/bin/flutter.bat"`. Biến môi trường: `$env:TEN=giá_trị;` trước lệnh (không dùng `TEN=1 lệnh` kiểu bash).

## Đo (bản đồ — phải xác minh bằng mắt)

- Bảng việc theo file, mã K/N/C/T/S/F/L/M/A (định nghĩa: `d:/_omnicrm/omni-flow-app/docs/superpowers/specs/phong-cach-ios/dot-3-tung-man.md`). Hai file `.ps1` cần BOM UTF-8:
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/scan-screens.ps1" -Out screens.csv
  powershell -ExecutionPolicy Bypass -File "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/gen-dot3.ps1" -Csv screens.csv -Out bang.md
  ```
- Đếm dấu hiệu cũ theo file (kính tự vẽ, mờ, logo, Material thô, bo lệch thang, hex):
  ```powershell
  & "C:/Program Files/nodejs/node.exe" "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/scan-old-ui.mjs" d:/_omnicrm/omni-flow-app/lib out.json
  ```
- Tương phản token (script lõi):
  ```powershell
  $env:PYTHONIOENCODING='utf-8'; python -I "$HOME/.claude/skills/uiux-app-mobile/scripts/do-tuong-phan.py" "$HOME/.claude/skills/uiux-app-mobile/references/token.md"
  ```

## Chụp

- **Demo** (~2–3 phút), rồi chụp 26 route hoặc kịch bản `.json`:
  ```powershell
  Set-Location d:/_omnicrm/omni-flow-app
  & "D:/_tools/flutter/bin/flutter.bat" build web --dart-define=DEMO_MODE=true --no-tree-shake-icons -o build/web-audit
  & "C:/Program Files/nodejs/node.exe" "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/shoot-screens.mjs" d:/_omnicrm/omni-flow-app/build/web-audit <outDir>
  ```
  Kịch bản: `[{"name":"plan-menu","route":"/teams","steps":[{"tap":[200,200]},{"wait":800},{"shot":"buoc"}]}]`.
- Id demo: kế hoạch `01900000-0000-7000-8000-00000000b001..b004`, việc `…e001`, hội thoại `…0000000c0001`.
- **Dữ liệu thật, theo luồng**:
  ```powershell
  Set-Location d:/_omnicrm/omni-flow-app
  & "D:/_tools/flutter/bin/flutter.bat" build web --no-tree-shake-icons -o build/web-local
  & "C:/Program Files/nodejs/node.exe" "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/serve-web.mjs" d:/_omnicrm/omni-flow-app/build/web-local 8092
  # cửa sổ khác:
  $env:DARK=1; $env:CDP_PORT=9351; & "C:/Program Files/nodejs/node.exe" "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/cdp-steps.mjs" http://localhost:8092/ <outDir> steps.json
  ```
  Bước: `{wait}` `{hash:"#/inbox"}` `{tap:[x,y]}` `{type:"…"}` `{key:"Enter"}` `{scroll:[x,y,dy]}` `{reload:1}` `{eval:"location.href"}` `{touch:[x,y]}` `{shot:"ten"}` (`$env:LOGC=1` in console). Sáng: bỏ `$env:DARK` (`Remove-Item Env:DARK`).
- Xem tại máy → http://127.0.0.1:8090/#/home (DevTools 390 × 844):
  ```powershell
  & "C:/Program Files/nodejs/node.exe" "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/serve-web.mjs" d:/_omnicrm/omni-flow-app/build/web-audit 8090
  ```
- Không chụp được → chấm `code-read` (lõi #34): điểm "tạm", không nghiệm thu.

## Tiêu chí riêng Viomni (thêm vào bảng lõi)

**Cao**: `OmniGlass(` không `opaque` / `BackdropFilter` ngoài lớp điều hướng · logo ngoài đăng nhập / khởi động · màn gốc tab không tên màn · Material thô (`ListTile`, `ChoiceChip`, `AlertDialog`, `showDatePicker`, `DropdownButton`, `PopupMenuButton`, `Card(`) · `OmniCountBadge` ở điều hướng · nền Tối có ánh xanh (`#0B1422`, `#132033`, `#2E3F5C`) · trái một quyết định đã duyệt (`he-thong.md`).

**Vừa**: bo ngoài 6 / 10 / 16 / 32 / tròn · sheet tự đặt `backgroundColor` · `TextButton.icon('Thêm …')` cuối danh sách · `TextField` tự dựng · widget một thẻ dựng riêng ở ≥ 2 module (gộp vào `lib/design/components`).

**Thấp**: hex có lý do (màu nhãn, bìa, ô Ứng dụng).

## Kiểm sau khi sửa

`dart format <file đã sửa>` + `flutter analyze <thư mục>`; test đúng thư mục `--concurrency=2`; build web, chụp lại, so artifact. Lỗi chỉ thấy trên app thật → test nạp phông thật (`FontLoader('Be Vietnam Pro')`). Chia agent: `brief-agent.md`.
