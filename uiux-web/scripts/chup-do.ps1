<#
  chup-do.ps1 — bọc scripts\chup-do\chup-do.mjs (chụp + đo trên Chrome thật, qđ 32c).
  Tham số:
    -Url    http(s)://… hoặc đường dẫn file .html
    -Out    thư mục ảnh + report.json (mặc định .uiux-web\chup-do trong thư mục hiện tại)
    -Kho    "1440,1280,768,390" (qđ 17)
    -Theme  "light,dark"
    -Nhanh  app (mặc định) | mkt | nd
    -Gu     bật lại luật gu của bản gốc (mặc định tắt)
    -Json   in report JSON ra stdout
    -Phien  file phiên từ chup-do\dang-nhap.mjs (trang cần đăng nhập)
    -Cho    selector phải có trước khi chụp (vd "table tbody tr")
    -ChoHet selector phải biến mất trước khi chụp (vd ".animate-pulse,[aria-busy=true]")
    -ChoMs  thời gian chờ tối đa mỗi trang (mặc định 15000)
    -TrangThai tai | trong | loi | khong-quyen — giả lập trạng thái bằng chặn API (lib\gia-lap.mjs); dùng -Out riêng
    -Api    mẫu URL API bị chặn (mặc định "*/api/*"; nên thu hẹp, vd "*/api/v1/orders*")
    -JsToi  JS chạy ở lượt Tối khi trang không theo prefers-color-scheme (vd "document.documentElement.classList.add('dark')")
  Exit: 0 không FAIL · 1 có FAIL · 2 sai tham số / không có Node 22+ / không mở được Chrome.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true, Position = 0)][string]$Url,
  [string]$Out = '.uiux-web\chup-do',
  [string]$Kho = '1440,1280,768,390',
  [string]$Theme = 'light,dark',
  [ValidateSet('app', 'mkt', 'nd')][string]$Nhanh = 'app',
  [switch]$Gu,
  [switch]$Json,
  [string]$Phien,
  [string]$Cho,
  [string]$ChoHet,
  [int]$ChoMs = 15000,
  [string]$JsToi,
  [ValidateSet('', 'tai', 'trong', 'loi', 'khong-quyen')][string]$TrangThai = '',
  [string]$Api
)
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$node = 'C:\Program Files\nodejs\node.exe'
if (-not (Test-Path $node)) {
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if ($cmd) { $node = $cmd.Source } else { [Console]::Error.WriteLine('Không thấy Node (cần 22+).'); exit 2 }
}
$script = Join-Path $PSScriptRoot 'chup-do\chup-do.mjs'
$a = @($script, $Url, '--out', $Out, '--kho', $Kho, '--theme', $Theme, '--nhanh', $Nhanh)
if ($Gu) { $a += '--gu' }
if ($Json) { $a += '--json' }
if ($Phien) { $a += @('--phien', $Phien) }
if ($Cho) { $a += @('--cho', $Cho) }
if ($ChoHet) { $a += @('--cho-het', $ChoHet) }
$a += @('--cho-ms', $ChoMs)
if ($JsToi) { $a += @('--js-toi', $JsToi) }
if ($TrangThai) { $a += @('--trang-thai', $TrangThai) }
if ($Api) { $a += @('--api', $Api) }
& $node @a
exit $LASTEXITCODE
