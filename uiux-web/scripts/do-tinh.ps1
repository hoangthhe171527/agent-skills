<#
  do-tinh.ps1 — bộ dò tĩnh của uiux-web (qđ 32b).
  Gọi scripts\bin\impeccable.exe detect (62 luật, offline, không cần Node),
  lọc luật theo nhánh bề mặt, in tiếng Việt gọn.

  Tham số:
    -Path   file / thư mục / URL (nhiều giá trị, cách nhau dấu phẩy)
    -Nhanh  app (mặc định) | mkt | nd   — nhánh bề mặt (qđ "Ba tầng + hai nhánh")
    -Json   in JSON đã lọc ra stdout thay vì bản chữ
    -Phien  (chỉ khi -Path là một URL) file phiên từ chup-do\dang-nhap.mjs: mở trang đã đăng nhập bằng
            chup-do\mo-trang.mjs rồi quét qua cổng DevTools (engine --cdp). Thử thật 27/11: quét MÃ NGUỒN .tsx chỉ bắt
            vài mẫu slop (gradient-text, ai-color-palette…); luật chất lượng (tương phản, chữ nhỏ, heading, chữ tràn)
            chỉ chạy trên HTML / trang render — với app React / Vue hãy quét URL.
    -Kho    bề ngang khi quét URL có phiên (mặc định 1440)
    -JsToi  JS ép theme tối khi quét URL (như chup-do -JsToi); kèm -Theme dark
  Exit: 0 sạch (chỉ còn gợi ý) · 2 có lỗi chính · 1 không quét được / thiếu exe.

  ── Danh sách lọc theo nhánh (xác định từ scripts\luat-do-tinh.json) ──
  [app] bỏ hẳn:
    overused-font                  qđ 2: "phông quá phổ biến" (phạt Inter/Roboto/Geist/Plus Jakarta) chỉ là gu [mkt];
                                   Sàn ở web là phông có subset vietnamese, đứng trên mọi danh sách cấm.
    hero-eyebrow-chip              qđ 27: eyebrow / kicker là luật [mkt], không áp vào [app].
    kicker-above-heading           qđ 27: như trên; nhãn đầu nhóm form / danh sách nhóm là hợp lệ.
    numbered-section-labels        qđ 27: "giàn giáo biên tập" của landing; ở [app] số bước wizard / nhóm là hợp lệ.
    first-viewport-column-overflow luật "section mở đầu nhiều cột" của landing; ở [app] khuôn danh sách | chi tiết
                                   (cột dài cuộn riêng, cột ngắn đứng yên) là đúng chuẩn (→ 02 khuôn trang).
  [nd]  bỏ hẳn: overused-font, hero-eyebrow-chip, kicker-above-heading, numbered-section-labels
                (nhãn chuyên mục trên tiêu đề bài và số chương tài liệu là quy ước biên tập hợp lệ — qđ 27).
  [mkt] không bỏ luật nào; overused-font hạ xuống "gợi ý" (gu, qđ 2) — không tính lỗi, không đổi exit code.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true, Position = 0)][string[]]$Path,
  [ValidateSet('app', 'mkt', 'nd')][string]$Nhanh = 'app',
  [switch]$Json,
  [string]$Phien,
  [int]$Kho = 1440,
  [ValidateSet('light', 'dark')][string]$Theme = 'light',
  [string]$JsToi
)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$LocBo = @{
  app = @('overused-font', 'hero-eyebrow-chip', 'kicker-above-heading', 'numbered-section-labels', 'first-viewport-column-overflow')
  nd  = @('overused-font', 'hero-eyebrow-chip', 'kicker-above-heading', 'numbered-section-labels')
  mkt = @()
}
$HaThanhGoiY = @{ app = @(); nd = @(); mkt = @('overused-font') }
# Sàn: engine đánh "advisory" cho tương phản khi quét URL (thử thật 27/11: 4.3:1 ra "gợi ý") — WCAG 1.4.3 là Sàn, luôn là lỗi.
$LuonLaLoi = @('low-contrast', 'gray-on-color', 'broken-image', 'text-occlusion')

# Tên tiếng Việt ngắn cho 62 luật (id giữ nguyên để tra luat-do-tinh.json).
$TenVi = @{
  'side-tab' = 'Viền nhấn dày một bên thẻ'; 'border-accent-on-rounded' = 'Viền nhấn dày trên thẻ bo góc'
  'overused-font' = 'Phông quá phổ biến (gu)'; 'flat-type-hierarchy' = 'Phân cấp cỡ chữ phẳng (< 1.25x)'
  'gradient-text' = 'Chữ gradient'; 'ai-color-palette' = 'Gradient tím / xanh lơ trên nền tối'
  'cream-palette' = 'Nền kem / be theo phản xạ'; 'nested-cards' = 'Thẻ lồng thẻ'
  'monotonous-spacing' = 'Khoảng cách đơn điệu'; 'bounce-easing' = 'Easing nảy / đàn hồi'
  'pulsing-dot' = 'Chấm nhấp nháy trang trí'; 'blinking-cursor' = 'Con trỏ nhấp nháy giả gõ'
  'shape-assembled-illustration' = 'Minh hoạ ghép từ hình khối'; 'organic-clip-path' = 'clip-path hình hữu cơ'
  'buried-raster' = 'Ảnh bị phủ kín / gần trong suốt'; 'hard-offset-shadow' = 'Bóng lệch cứng'
  'dark-glow' = 'Quầng sáng màu'; 'radial-halo' = 'Quầng radial trang trí'
  'radial-spotlight-glow' = 'Đèn rọi radial sau hero'; 'marquee' = 'Chữ / logo chạy liên tục'
  'icon-tile-stack' = 'Ô icon bo vuông trên tiêu đề'; 'italic-serif-display' = 'Serif nghiêng cỡ lớn ở hero'
  'hero-eyebrow-chip' = 'Eyebrow / chip trên tiêu đề hero'; 'kicker-above-heading' = 'Kicker chữ hoa trên tiêu đề'
  'numbered-section-labels' = 'Số thứ tự section'; 'em-dash-overuse' = 'Lạm dụng gạch dài'
  'marketing-buzzword' = 'Từ sáo marketing'; 'aphoristic-cadence' = 'Câu châm ngôn đối lặp'
  'oversized-h1' = 'H1 cả câu ở cỡ display'; 'extreme-negative-tracking' = 'Giãn chữ âm quá mức'
  'broken-image' = 'Ảnh hỏng / thiếu src'; 'script-error' = 'Lỗi script khi tải trang'
  'content-hidden-at-rest' = 'Nội dung ẩn (reveal hỏng)'; 'edge-flush-cards' = 'Thẻ dính mép khung cuộn'
  'text-occlusion' = 'Chữ bị che'; 'first-viewport-column-overflow' = 'Cột mở đầu tràn màn đầu'
  'gray-on-color' = 'Chữ xám trên nền màu'; 'low-contrast' = 'Tương phản dưới AA'
  'line-length' = 'Dòng quá dài (> ~80 ký tự)'; 'cramped-padding' = 'Chữ sát mép khung'
  'body-text-viewport-edge' = 'Đoạn văn sát mép màn'; 'tight-leading' = 'Line-height < 1.3'
  'skipped-heading' = 'Nhảy cấp heading'; 'heading-rhythm' = 'Khoảng trên heading <= khoảng dưới'
  'justified-text' = 'Căn đều hai bên trong cột hẹp'; 'straggler' = 'Dòng cuối một chữ'
  'unbalanced-heading' = 'Tiêu đề xuống dòng lệch'; 'tiny-text' = 'Chữ thân < 12px'
  'undersized-ui-text' = 'Chữ chức năng < 11px'; 'all-caps-body' = 'Đoạn dài chữ hoa'
  'wide-tracking' = 'Giãn chữ rộng ở chữ thân'; 'text-overflow' = 'Chữ tràn khung'
  'repeated-container-text' = 'Lặp cùng chữ >= 3 lần trong thẻ'; 'clipped-overflow-container' = 'Khung overflow cắt popover'
  'design-system-font' = 'Phông ngoài DESIGN.md'; 'design-system-color' = 'Màu ngoài DESIGN.md'
  'design-system-radius' = 'Bo góc ngoài DESIGN.md'; 'design-system-font-size' = 'Cỡ chữ ngoài thang DESIGN.md'
  'gpt-thin-border-wide-shadow' = 'Viền mảnh + bóng rộng mọi thẻ'; 'repeating-stripes-gradient' = 'Sọc gradient trang trí'
  'codex-grid-background' = 'Nền lưới kẻ trang trí'; 'theater-slop-phrase' = 'Cụm "theater" sáo rỗng'
}

# powershell -File truyền "a,b" thành một chuỗi — tự tách.
$Path = @($Path | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
$exe = Join-Path $PSScriptRoot 'bin\impeccable.exe'
if (-not (Test-Path $exe)) { [Console]::Error.WriteLine("Không thấy $exe"); exit 1 }

if ($Phien) {
  if ($Path.Count -ne 1 -or $Path[0] -notmatch '^https?://') { [Console]::Error.WriteLine('-Phien chỉ dùng với đúng một URL.'); exit 1 }
  $node = 'C:\Program Files\nodejs\node.exe'
  if (-not (Test-Path $node)) { $c = Get-Command node -ErrorAction SilentlyContinue; if ($c) { $node = $c.Source } else { [Console]::Error.WriteLine('Không thấy Node 22+.'); exit 1 } }
  $tmp = Join-Path ([IO.Path]::GetTempPath()) ("uiux-dotinh-" + [guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Force $tmp | Out-Null
  $ready = Join-Path $tmp 'cong.txt'; $stop = Join-Path $tmp 'dung.txt'
  $na = @((Join-Path $PSScriptRoot 'chup-do\mo-trang.mjs'), $Path[0], '--phien', $Phien, '--kho', $Kho, '--theme', $Theme, '--cho-het', '.animate-pulse,[aria-busy=true]', '--san-sang', $ready, '--dung', $stop) | ForEach-Object { if ("$_" -match '\s') { '"' + $_ + '"' } else { "$_" } }
  if ($JsToi) { $na += @('--js-toi', ('"' + $JsToi.Replace('"', '\"') + '"')) }
  $proc = Start-Process -FilePath $node -ArgumentList $na -PassThru -WindowStyle Hidden
  $end = (Get-Date).AddSeconds(60)
  while (-not (Test-Path $ready) -and (Get-Date) -lt $end -and -not $proc.HasExited) { Start-Sleep -Milliseconds 300 }
  if (-not (Test-Path $ready)) { [Console]::Error.WriteLine('mo-trang.mjs không mở được trang.'); try { $proc.Kill() } catch {}; exit 1 }
  $port = (Get-Content $ready -Raw).Trim()
  $raw = & $exe detect --json --cdp $port --target ([uri]$Path[0]).AbsolutePath
  $code = $LASTEXITCODE
  Set-Content $stop 'x'
  $null = $proc.WaitForExit(15000)
  Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
} else {
  $raw = & $exe detect --json @Path
  $code = $LASTEXITCODE
}
$text = ($raw | Out-String).Trim()
if ($code -eq 1 -or -not $text.StartsWith('[')) {
  [Console]::Error.WriteLine("Không quét được (exit $code). Kiểm lại đường dẫn: $($Path -join ', ')")
  if ($text) { [Console]::Error.WriteLine($text) }
  exit 1
}

$all = @($text | ConvertFrom-Json) | Where-Object { $_ -ne $null }
$bo = $LocBo[$Nhanh]; $ha = $HaThanhGoiY[$Nhanh]
$giu = @(); $soLoc = 0
foreach ($f in $all) {
  if ($bo -contains $f.antipattern) { $soLoc++; continue }
  $goiY = ([bool]$f.advisory -or ($ha -contains $f.antipattern)) -and -not ($LuonLaLoi -contains $f.antipattern)
  $giu += [pscustomobject]@{
    luat = $f.antipattern; ten = $TenVi[$f.antipattern]; muc = $(if ($goiY) { 'goi-y' } else { 'loi' })
    file = $f.file; dong = $f.line; doan = $f.snippet
  }
}
$loi = @($giu | Where-Object { $_.muc -eq 'loi' })
$goi = @($giu | Where-Object { $_.muc -eq 'goi-y' })
$exitCode = $(if ($loi.Count -gt 0) { 2 } else { 0 })

if ($Json) {
  [pscustomobject]@{ nhanh = $Nhanh; loi = $loi.Count; goiY = $goi.Count; boLoc = $soLoc; phatHien = $giu } |
    ConvertTo-Json -Depth 4
  exit $exitCode
}

$cwd = (Get-Location).Path
foreach ($grp in ($giu | Sort-Object @{e = 'muc'; Descending = $true }, file, dong | Group-Object file)) {
  $rel = $grp.Name
  if ($rel -and $rel.StartsWith($cwd, [StringComparison]::OrdinalIgnoreCase)) { $rel = $rel.Substring($cwd.Length).TrimStart('\') }
  Write-Output $rel
  # Quét URL không có số dòng: gộp phát hiện trùng luật + đoạn (thử thật 27/11: "Card inside card" lặp 9 dòng)
  foreach ($g2 in ($grp.Group | Group-Object { "$($_.muc)|$($_.dong)|$($_.luat)|$($_.doan)" })) {
    $x = $g2.Group[0]
    $tag = $(if ($x.muc -eq 'loi') { 'LOI ' } else { 'goiy' })
    $snip = "$($x.doan)"; if ($snip.Length -gt 70) { $snip = $snip.Substring(0, 67) + '...' }
    $lan = $(if ($g2.Count -gt 1) { " x$($g2.Count)" } else { '' })
    Write-Output ("  {0} d{1,-5} {2} ({3}){4}  {5}" -f $tag, $(if ($x.dong) { $x.dong } else { "-" }), $x.ten, $x.luat, $lan, $snip)
  }
}
Write-Output ("Nhánh [{0}]: {1} lỗi · {2} gợi ý · {3} bị lọc theo nhánh. Tra luật: scripts\luat-do-tinh.json" -f $Nhanh, $loi.Count, $goi.Count, $soLoc)
exit $exitCode
