param(
  [Parameter(Mandatory)][string]$Html,          # file artifact (không có <!doctype>, như khi publish)
  [string[]]$Hashes = @('light', 'dark'),       # vd: don-light, thu-dark (theo #<màn>-<giao diện> của kit.js)
  [string]$OutDir = (Join-Path (Split-Path $Html) 'shots')
)
# Chụp kiểm artifact trước khi publish: khổ rộng 1280 và khổ điện thoại 390 (qua iframe vì Edge ẩn
# không cho cửa sổ hẹp dưới ~500px). Xem ảnh, sửa một lượt, rồi publish.
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Không thấy Edge/Chrome.' }
$Hashes = @($Hashes | ForEach-Object { $_ -split ',' } | Where-Object { $_ })   # -File gộp mảng thành một chuỗi
New-Item -ItemType Directory -Force $OutDir | Out-Null
$src = [IO.File]::ReadAllText($Html, [Text.Encoding]::UTF8)
$page = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0}[hidden]{display:none!important}</style></head><body>' + $src + '</body></html>'
[IO.File]::WriteAllText("$OutDir\_page.html", $page, [Text.UTF8Encoding]::new($false))
$frames = ($Hashes | ForEach-Object { "<iframe src=""_page.html#$_"" style=""width:390px;height:2400px;border:0;background:#fff""></iframe>" }) -join ''
[IO.File]::WriteAllText("$OutDir\_narrow.html", "<!doctype html><html><body style=""margin:0;display:flex;gap:16px;background:#888"">$frames</body></html>", [Text.UTF8Encoding]::new($false))
$u = ([Uri]"$OutDir\_page.html").AbsoluteUri
foreach ($h in $Hashes) {
  & $edge --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=5000 --window-size=1280,1400 --screenshot="$OutDir\wide-$h.png" "$u#$h" 2>$null | Out-Null
}
$w = 406 * $Hashes.Count
& $edge --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=6000 --window-size="$w,2400" --screenshot="$OutDir\narrow.png" (([Uri]"$OutDir\_narrow.html").AbsoluteUri) 2>$null | Out-Null
Get-ChildItem $OutDir -Filter *.png | ForEach-Object { $_.FullName }
