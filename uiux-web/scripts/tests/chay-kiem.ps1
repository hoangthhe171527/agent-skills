<#
  chay-kiem.ps1 — kiểm hồi quy các script của uiux-web trên fixture nhỏ (thêm sau thử thật omni-flow 27/11).
    powershell -ExecutionPolicy Bypass -File scripts\tests\chay-kiem.ps1            # kiem-token + do-tinh (vài giây, không Chrome)
    powershell -ExecutionPolicy Bypass -File scripts\tests\chay-kiem.ps1 -Chrome    # thêm chup-do + ban-phim trên fixture (mở MỘT Chrome, tuần tự)
    -Phan tinh | chup | kinh                                                       # chỉ một phần, để chạy ba phần cùng lúc (~30 giây thay vì ~65)
  Exit: 0 mọi ca đạt · 1 có ca trượt.
  Sửa luật của một script → thêm / sửa ca ở đây cùng lúc (mỗi báo nhầm / bỏ sót thật = một dòng fixture).
#>
[CmdletBinding()]
param([switch]$Chrome, [ValidateSet('het', 'tinh', 'chup', 'kinh')][string]$Phan = 'het')
if ($Phan -in 'chup', 'kinh') { $Chrome = $true }
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = 'Stop'
$here = $PSScriptRoot; $scripts = Split-Path $here -Parent; $fx = Join-Path $here 'fixtures'
$node = 'C:\Program Files\nodejs\node.exe'; if (-not (Test-Path $node)) { $node = (Get-Command node).Source }
$tong = 0; $truot = 0
function Test-Ca([string]$ten, [bool]$dat, [string]$chiTiet = '') {
  $script:tong++
  if ($dat) { Write-Output "  ĐẠT   $ten" } else { $script:truot++; Write-Output "  TRƯỢT $ten  $chiTiet" }
}

if ($Phan -in 'het', 'tinh') {
# ---------- kiem-token ----------
Write-Output 'kiem-token'
$kt = & $node (Join-Path $scripts 'kiem-token.cjs') (Join-Path $fx 'kiem-token\src') --json | Out-String | ConvertFrom-Json
$thay = @($kt.phatHien | ForEach-Object { "$($_.luat) $($_.file):$($_.dong)" }) | Sort-Object
$can = @('mau-tho Bad.tsx:5', 'tw-mau-tuy-y Bad.tsx:6', 'tw-co-tuy-y Bad.tsx:7', 'tw-co-tuy-y Bad.tsx:8', 'tw-z-tuy-y Bad.tsx:9',
  'tw-mau-bang Bad.tsx:10', 'transition-all Bad.tsx:11', 'outline-none Bad.tsx:12', 'mau-tho styles.css:19',
  'chu-alpha Alpha.tsx:4', 'chu-alpha Alpha.tsx:5', 'chu-alpha phong.css:10', 'phong-khong-tai phong.css:7',
  'forced-color-none Modern.css:2', 'oklch-neutral-mix Modern.css:3', 'break-all Modern.css:4', 'reduced-motion-001ms Modern.css:6',
  'viewport-khoa-zoom Modern.html:4', 'intent-pha-huy Bad.tsx:13') | Sort-Object
foreach ($c in $can) { Test-Ca "bắt: $c" ($thay -contains $c) }
$thua = @($thay | Where-Object { $can -notcontains $_ })
Test-Ca 'không báo nhầm (Ok.tsx, BrandMark.tsx, khai báo token, outline có :focus-visible, @media print, text-sm/6, disabled:opacity, phông tải, oklab mix, forced-color-ok, code break-all)' ($thua.Count -eq 0) ($thua -join '; ')
Test-Ca 'nhận ra dự án có token (≥ 10 biến CSS)' ([bool]$kt.coToken)

# ---------- đường đọc + dung lượng SKILL.md ----------
Write-Output 'doc-muc'
$dd = & $node --test --test-reporter=tap (Join-Path $here 'duong-doc.test.mjs') (Join-Path $here 'kit.test.mjs') (Join-Path $here 'may.test.mjs') | Out-String
Test-Ca 'đường đọc: mục có thật, đúng trần KB, đủ cổng và luật cứng · kit: bố cục theo luật, bắt lỗi, 3 điểm giữ · khung điện thoại + kính' ($LASTEXITCODE -eq 0) (($dd -split "`n" | Where-Object { $_ -match '^not ok' }) -join '; ')

# ---------- do-tuong-phan ----------
Write-Output 'do-tuong-phan'
$dtp = Join-Path $scripts 'do-tuong-phan.mjs'
$rTok = & $node $dtp (Join-Path (Split-Path $scripts -Parent) 'references\token.md') --json | Out-String | ConvertFrom-Json
$failTok = @($rTok.rows | Where-Object { $_.ok -eq $false -or $_.thieu }).Count
Test-Ca 'token.md: 0 cặp trượt ở cả 4 theme' ($failTok -eq 0) "trượt=$failTok"
$rLd = & $node $dtp (Join-Path $fx 'do-tuong-phan\light-dark.css') --theme light,dark --json | Out-String | ConvertFrom-Json
$failLd = @($rLd.rows | Where-Object { $_.ok -eq $false -or $_.thieu }).Count
Test-Ca 'CSS light-dark(): giải đúng Sáng + Tối, 0 cặp trượt' ($failLd -eq 0 -and $rLd.rows.Count -ge 150) "rows=$($rLd.rows.Count) trượt=$failLd"

# ---------- do-tinh ----------
Write-Output 'do-tinh'
$dt = Join-Path $scripts 'do-tinh.ps1'
foreach ($n in 'app', 'mkt') {
  $r = & powershell -NoProfile -ExecutionPolicy Bypass -File $dt -Path (Join-Path $fx 'do-tinh') -Nhanh $n -Json | Out-String | ConvertFrom-Json
  $loi = @($r.phatHien | Where-Object { $_.muc -eq 'loi' } | ForEach-Object { $_.luat })
  $goi = @($r.phatHien | Where-Object { $_.muc -eq 'goi-y' } | ForEach-Object { $_.luat })
  foreach ($c in 'low-contrast', 'side-tab', 'gradient-text', 'ai-color-palette') { Test-Ca "[$n] lỗi: $c" ($loi -contains $c) }
  Test-Ca "[$n] tương phản là LỖI, không phải gợi ý (Sàn)" ($goi -notcontains 'low-contrast')
  if ($n -eq 'app') { Test-Ca '[app] lọc overused-font (gu [mkt], qđ 2)' (($loi + $goi) -notcontains 'overused-font' -and $r.boLoc -ge 1) }
  else { Test-Ca '[mkt] overused-font chỉ là gợi ý' ($goi -contains 'overused-font' -and $loi -notcontains 'overused-font') }
}

}

# ---------- chup-do + ban-phim (Chrome) ----------
if ($Chrome -and $Phan -in 'het', 'chup') {
  Write-Output 'chup-do (Chrome, khổ 768 Sáng)'
  $out = Join-Path ([IO.Path]::GetTempPath()) ('uiux-kiem-' + [guid]::NewGuid().ToString('N'))
  $j = & $node (Join-Path $scripts 'chup-do\chup-do.mjs') (Join-Path $fx 'chup-do\app-shell.html') --kho 768 --theme light --out $out --cho-ms 3000 --json | Out-String | ConvertFrom-Json
  $ids = @($j.findings | ForEach-Object { $_.id })
  $vp = $j.viewports[0].do
  foreach ($c in 'cat-mep', 'vung-bam-sat', 'contrast', 'cuon-hai-lop', 'chu-tran-khung', 'chu-chong', 'tien-rut-gon') { Test-Ca "bắt: $c" ($ids -contains $c) }
  Test-Ca 'cat-mep chỉ ra nút "Sắp xếp" (combobox), không ra ô trong bảng' (($vp.catMepMau -join ' ') -match 'Sắp xếp' -and ($vp.catMepMau -join ' ') -notmatch 'Mở đơn')
  Test-Ca 'không đếm link "Bỏ qua điều hướng" 1x1' (($vp.bamNhoMau -join ' ') -notmatch 'Bỏ qua')
  Test-Ca 'chữ tắt avatar 9.5px không tính chữ nhỏ' ($vp.chuAvatar -ge 1 -and $vp.chuDuoi11 -eq 0)
  Test-Ca 'checkbox 16px đứng riêng: nhỏ nhưng không "sát" (đạt 2.5.8)' ($vp.bamSatNhau -eq 2)
  Test-Ca 'không edge-text cho chữ đo ngoài màn (span đo chữ kiểu Recharts, top -20000)' ((@($j.findings | Where-Object { $_.id -eq 'edge-text' }) | ForEach-Object { $_.message }) -notmatch '240 tr')
  $ch = (@($j.findings | Where-Object { $_.id -eq 'chu-chong' }) | ForEach-Object { $_.message }) -join ' '
  Test-Ca 'chu-chong là FAIL, chỉ ra đúng khối đè nhau; bỏ qua chữ cắt "…", menu nền đặc, sr-only' ($ch -match 'gam Đô trưởng' -and $ch -notmatch 'Cột kế bên|menu nổi|18\.500|Bỏ qua' -and @($j.findings | Where-Object { $_.id -eq 'chu-chong' -and $_.level -eq 'FAIL' }).Count -eq 1)
  Test-Ca 'contrast là FAIL (Sàn)' (@($j.findings | Where-Object { $_.id -eq 'contrast' -and $_.level -eq 'FAIL' }).Count -ge 1)
  Test-Ca 'luật taste FAIL được hạ WARN (exit chỉ vì Sàn)' (@($j.findings | Where-Object { $_.level -eq 'FAIL' -and $_.id -notin @('cat-mep', 'vung-bam-sat', 'contrast', 'overflow', 'covered-text', 'clipped-text', 'broken-image', 'anh-khong-hop-le', 'chu-tran-khung', 'chu-chong', 'reduced-hidden', 'placeholder-data', 'sidebar-phone', 'script-error', 'thieu-lang', 'viewport-khoa-zoom') }).Count -eq 0)
  # artifact so sánh: h1 của cột "đang chạy" bị ẩn, phải đọc h1 của bản đề xuất
  $ss = Join-Path $out 'so-sanh.html'
  $in = & $node (Join-Path $scripts 'dung-artifact.mjs') (Join-Path $scripts '..\templates\kit\tham-khao-viomni\danh-sach.html') "--ra=$ss" | Out-String
  $url = [regex]::Match($in, 'chup-do\.mjs" "([^"]+)"').Groups[1].Value   # đúng địa chỉ mà lệnh ghép bảo chụp
  $k = & $node (Join-Path $scripts 'chup-do\chup-do.mjs') $url --kho 1440,390 --theme light --man 2 --out $out --json | Out-String | ConvertFrom-Json
  Test-Ca 'artifact so sánh: đọc h1 đang hiện, không báo thiếu tiêu đề' ($k.viewports.Count -ge 1 -and @($k.findings | Where-Object { $_.id -eq 'no-title' }).Count -eq 0)
  Test-Ca 'artifact so sánh ở 1440 và 390: khung tự chọn khổ, 0 FAIL' ($k.viewports.Count -eq 2 -and @($k.findings | Where-Object { $_.level -eq 'FAIL' }).Count -eq 0)
  Remove-Item -Recurse -Force $out -ErrorAction SilentlyContinue
}
if ($Chrome -and $Phan -in 'het', 'kinh') {
  Write-Output 'kính + khung điện thoại (Chrome)'
  $kk = & $node --test --test-reporter=tap (Join-Path $here 'kinh.chrome.test.mjs') | Out-String
  Test-Ca 'kính: đo chữ khi cuộn, không báo nhầm chữ trôi dưới kính, khung điện thoại sạch' ($LASTEXITCODE -eq 0) (($kk -split "`n" | Where-Object { $_ -match '^not ok' }) -join '; ')
}

Write-Output ''
Write-Output ("KẾT QUẢ: {0}/{1} ca đạt" -f ($tong - $truot), $tong)
exit $(if ($truot) { 1 } else { 0 })
