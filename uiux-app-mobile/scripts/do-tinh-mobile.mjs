#!/usr/bin/env node
/**
 * do-tinh-mobile.mjs — Bộ quét tĩnh 0-dependency cho code mobile UI
 * Hỗ trợ: Flutter (.dart), SwiftUI/UIKit (.swift), Jetpack Compose (.kt), React Native (.tsx, .jsx)
 *
 * 21 luật kỹ thuật (Sàn / Chuẩn / Cảnh báo). Không có luật gu thẩm mỹ: hướng unslop đã bị
 * người dùng từ chối 01/12/2026 (qđ 39) — không thêm lại sparkle / gradient / copy sáo.
 *
 * Cách dùng:
 *   node scripts/do-tinh-mobile.mjs <thư_mục_hoặc_file> [--json] [--ignore-dir=build,generated]
 */

import fs from 'node:fs';
import path from 'node:path';

const EXTENSIONS = new Set(['.dart', '.swift', '.kt', '.tsx', '.jsx']);
const DEFAULT_IGNORE_DIRS = new Set([
  'node_modules', '.git', '.dart_tool', 'build', 'dist', '.next',
  'Pods', '.gradle', 'coverage', 'test', 'tests', '__tests__',
  'integration_test', 'goldens', 'l10n', 'generated'
]);

const THEME_PATH_RE = /(theme|token|palette|colors?|design_system|styles?|constants?)[/\\.]|\.(g|freezed)\.dart$/i;

const RULES = [
  {
    id: 'template-theme',
    severity: 'SAN',
    langs: ['.dart', '.kt'],
    regex: /\b(Colors\.deepPurple|Purple40|Purple80|PurpleGrey40|Pink40)\b/,
    message: 'Giữ nguyên màu tím mặc định của template Flutter/Android Studio',
    fix: 'Thay bằng màu thương hiệu từ gói token (DESIGN.md / GOI.md)'
  },
  {
    id: 'fitted-number',
    severity: 'SAN',
    langs: ['.dart', '.swift', '.tsx', '.jsx'],
    regex: /\b(FittedBox\s*\(|adjustsFontSizeToFit(?:\s*=\s*(?:true|\{\s*true\s*\})|(?=\s|\/|>))|minimumScaleFactor\s*\(|minimumFontScale\s*=)/,
    message: 'Thu nhỏ chữ tự động (FittedBox/adjustsFontSizeToFit) — dễ vi phạm luật số đủ, không thu',
    fix: 'Nếu bọc số/tiền: bỏ thu nhỏ, xếp 2 dòng (nhãn trên, số dưới) khi hẹp'
  },
  {
    id: 'fixed-text-size',
    severity: 'SAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /\b(textScaleFactor\s*:\s*1(\.0)?\b|TextScaler\.noScaling|allowFontScaling\s*=\s*\{\s*false\s*\}|maxFontSizeMultiplier\s*=\s*\{\s*1(?:\.0)?\s*\}|fontScale\s*=\s*1(?:\.0)?f\b)|\.dynamicTypeSize\s*\(\s*\.(?:xSmall|small|medium|large)\s*\)/,
    message: 'Khoá phóng chữ hệ thống — vi phạm trợ năng chữ 1.3x / 200%',
    fix: 'Bỏ khoá scale chữ; dùng layout co giãn theo cỡ chữ người dùng'
  },
  {
    id: 'blocked-paste',
    severity: 'SAN',
    langs: ['.dart', '.tsx', '.jsx'],
    regex: /\b(enableInteractiveSelection\s*:\s*false|contextMenuHidden\s*=\s*\{\s*true\s*\})/,
    message: 'Chặn chọn / dán văn bản trên ô nhập — vi phạm WCAG 3.3.8 (đăng nhập / OTP không được chặn dán)',
    fix: 'Cho phép dán và tự điền từ trình quản lý mật khẩu / SMS OTP (chương 08, co-ban/form-trang-thai.md)'
  },
  {
    id: 'keyboard-cover',
    severity: 'SAN',
    langs: ['.dart'],
    regex: /resizeToAvoidBottomInset\s*:\s*false/,
    message: 'Tắt resizeToAvoidBottomInset — bàn phím có thể che ô nhập liệu',
    fix: 'Để mặc định (true) hoặc tự đẩy nội dung theo viewInsets.bottom khi màn có TextField'
  },
  {
    id: 'glass-on-content',
    severity: 'CHUAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /\b(BackdropFilter\s*\(|ImageFilter\.blur\s*\(|BlurView\b|\.ultraThinMaterial\b)/,
    message: 'Dùng hiệu ứng kính/làm mờ — chỉ cho phép trên lớp nổi (tab bar, thanh trên khi cuộn, menu, nút trên ảnh)',
    fix: 'Kiểm tra lại: nếu nằm trên thẻ/danh sách/sheet nội dung thì đổi sang bề mặt đặc'
  },
  {
    id: 'drawer-nav',
    severity: 'CHUAN',
    langs: ['.dart', '.kt', '.tsx', '.jsx'],
    regex: /\b(drawer\s*:\s*(?:const\s+)?Drawer\s*\(|ModalNavigationDrawer\s*\(|createDrawerNavigator\s*\()/,
    message: 'Dùng Drawer / menu hamburger thay thanh tab cho điều hướng chính trên mobile',
    fix: 'Dùng thanh tab đáy cho 3–5 đích ngang cấp (chương 01)'
  },
  {
    id: 'unvirtualized-list',
    severity: 'CHUAN',
    langs: ['.dart', '.tsx', '.jsx'],
    regex: /(SingleChildScrollView[\s\S]{0,240}\.map\s*\(|ScrollView[\s\S]{0,240}\.map\s*\()/,
    message: 'Cuộn danh sách bằng ScrollView + .map() (không ảo hoá)',
    fix: 'Nếu danh sách có thể > 15 mục, đổi sang ListView.builder / SliverList / FlatList'
  },
  {
    id: 'oops-error',
    severity: 'CHUAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    trongChuoi: true,
    regex: /Oops|Something went wrong|Request failed|Đã xảy ra lỗi(?!.{10,})/i,
    message: 'Thông báo lỗi chung chung không nêu nguyên nhân và bước xử lý',
    fix: 'Nêu rõ chuyện gì xảy ra + nút "Thử lại" hoặc bước khắc phục cụ thể'
  },
  {
    id: 'vague-button',
    severity: 'CHUAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /(?:Text|label|title)\s*[:(]\s*['"`]\s*(Submit|Click here|Nhấn vào đây|Bấm vào đây)\s*['"`]/i,
    message: 'Nhãn nút mơ hồ (Submit / Nhấn vào đây)',
    fix: 'Đổi sang động từ cụ thể nói rõ kết quả (vd: "Tạo đơn", "Lưu thay đổi")'
  },
  {
    id: 'invented-stat',
    severity: 'SAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    trongChuoi: true,
    regex: /Lorem ipsum|Trusted by 10,?000|10x faster|123,456/i,
    message: 'Nội dung giữ chỗ hoặc số liệu/tuyên bố bịa đặt',
    fix: 'Dùng dữ liệu thật hoặc đánh dấu rõ [mẫu] trong bản nháp, xoá trước khi giao'
  },
  {
    id: 'emoji-icon',
    severity: 'CANH_BAO',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    motDongMotCho: true, boBieuThuc: true, // ngoài chú thích và RegExp, emoji chỉ có thể nằm trong chuỗi hoặc chữ JSX; ✓ ★ → là ký hiệu chữ
    regex: /\p{Emoji_Presentation}|\p{Emoji}\uFE0F|[\u{1F300}-\u{1FAFF}]/u,
    message: 'Dùng emoji trong chuỗi UI — tránh dùng emoji làm icon điều hướng/hàng danh sách',
    fix: 'Thay bằng icon từ một bộ thống nhất của gói (chương 18); bỏ qua khi emoji là dữ liệu (cảm xúc chat, bảng chọn emoji)'
  },
  {
    id: 'raw-hex',
    severity: 'CANH_BAO',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    skipThemeFiles: true,
    regex: /\bColor\s*\(\s*0x[0-9A-Fa-f]{8}\s*\)|['"`]#[0-9A-Fa-f]{6,8}['"`]/,
    message: 'Mã màu hex cứng nằm ngoài file theme/token',
    fix: 'Chuyển sang token màu ngữ nghĩa của hệ thống (chương 17)'
  },
  {
    id: 'fromseed-tonalspot',
    severity: 'CHUAN',
    langs: ['.dart'],
    regex: /ColorScheme\.fromSeed\s*\((?!(?:[^()]|\([^()]*\))*DynamicSchemeVariant\.(?:fidelity|content))/,
    message: 'ColorScheme.fromSeed mặc định (TonalSpot) làm nhạt sắc thương hiệu',
    fix: 'Thêm dynamicSchemeVariant: DynamicSchemeVariant.fidelity (hoặc khai ColorScheme từ token.md, chương 17 §2)'
  },
  {
    id: 'deprecated-willpop',
    severity: 'CHUAN',
    langs: ['.dart'],
    regex: /\bWillPopScope\s*\(/,
    message: 'WillPopScope đã lỗi thời và phá cử chỉ xem trước quay lại (predictive back) trên Android',
    fix: 'Đổi sang PopScope(canPop: !dirty, ...) và chỉ chặn khi có thay đổi chưa lưu (chương 10, 16-mau.md §2)'
  },
  {
    id: 'orientation-lock',
    severity: 'CHUAN',
    langs: ['.dart', '.kt', '.tsx', '.jsx'],
    regex: /\b(SystemChrome\.setPreferredOrientations\s*\(|ScreenOrientation\.lockAsync\s*\(|SCREEN_ORIENTATION_PORTRAIT\b)/,
    message: 'Khoá xoay màn hình cứng — vi phạm WCAG 1.3.4 và bị bỏ qua trên Android 16 (cửa sổ ≥ 600)',
    fix: 'Chỉ khoá trên điện thoại < 600 khi thật sự thiết yếu; cửa sổ ≥ 600 bắt buộc hỗ trợ mọi hướng (chương 10)'
  },
  {
    id: 'premature-autovalidate',
    severity: 'CANH_BAO',
    langs: ['.dart'],
    regex: /\bAutovalidateMode\.always\b/,
    message: 'AutovalidateMode.always báo lỗi trên ô bắt buộc ngay khi người dùng chưa chạm',
    fix: 'Đổi sang kiểm khi rời ô / AutovalidateMode.onUserInteraction (co-ban/form-trang-thai.md, 16-mau.md §5)'
  },
  {
    id: 'apple-pay-custom',
    severity: 'SAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /(?:(?:\uF8FF|\\u\{?[fF]8[fF]{2}\}?)\s*Pay\b|\b(?:fa-apple-pay|fa-cc-apple-pay|faApplePay|faCcApplePay|siApplepay)\b)/,
    message: 'Tự vẽ nút/biểu tượng Apple Pay hoặc dùng glyph  / icon bên thứ 3 — vi phạm App Store Guideline 4.9',
    fix: 'Dùng thành phần gốc (PayWithApplePayButton / PKPaymentButton / ApplePayButton / PlatformPayButton) và artwork gốc của Apple (chương 10)'
  },
  {
    id: 'liquid-glass-api',
    severity: 'CHUAN',
    langs: ['.swift'],
    regex: /\.glassEffect\s*\(|\b(?:UIGlassEffect|NSGlassEffectView|UIDesignRequiresCompatibility)\b/,
    message: 'Dùng API Liquid Glass hoặc cờ tạm UIDesignRequiresCompatibility — kiểm tra kỷ luật 2 lớp, GlassEffectContainer và Reduce Transparency',
    fix: 'Kính chỉ ở lớp nổi (không trên thẻ/dòng), nhóm kính kề nhau bằng GlassEffectContainer/UIGlassContainerEffect, có nhánh accessibilityReduceTransparency; gỡ UIDesignRequiresCompatibility trước SDK 27+ (chương 09, 10)'
  },
  {
    id: 'fixed-screen-bounds',
    severity: 'CHUAN',
    langs: ['.swift', '.tsx', '.jsx'],
    regex: /\bUIScreen\.main\.bounds\b|\bDimensions\.get\s*\(\s*['"]screen['"]\s*\)/,
    message: "Đọc kích thước màn hình vật lý (UIScreen.main.bounds / Dimensions.get('screen')) thay vì cửa sổ — vỡ trên màn gập / iPhone Duo / Split View",
    fix: 'Dùng kích thước cửa sổ / size class: horizontalSizeClass / GeometryReader (SwiftUI), useWindowDimensions (RN), LayoutBuilder / MediaQuery.sizeOf (Flutter) (chương 10)'
  },
  {
    id: 'destructive-primary-intent',
    severity: 'CHUAN',
    langs: ['.tsx', '.jsx'],
    regex: /<(?:Button|Pressable|TouchableOpacity)\b[^>]*\bvariant\s*=\s*["']primary["'][^>]*>\s*(?:Xoá|Xóa|Delete|Remove|Revoke|Huỷ\s+gói|Hủy\s+gói)(?=$|[\s<"'`!?.])/i,
    message: 'Nút phá huỷ gắn variant="primary" — vi phạm quy tắc màu theo ý định (Token by Intent)',
    fix: 'Đổi sang variant="destructive" / danger (hoặc nút phụ trung tính) và giữ nhất quán từ nút kích tới hộp thoại xác nhận (chương 04)'
  }
];

function parseArgs(argv) {
  let target = null;
  let asJson = false;
  const extraIgnore = new Set();

  for (const arg of argv.slice(2)) {
    if (arg === '--json') {
      asJson = true;
    } else if (arg.startsWith('--ignore-dir=')) {
      for (const d of arg.slice('--ignore-dir='.length).split(',')) {
        if (d.trim()) extraIgnore.add(d.trim());
      }
    } else if (!arg.startsWith('--') && !target) {
      target = arg;
    }
  }
  return { target, asJson, extraIgnore };
}

function collectFiles(targetPath, ignoreDirs, out = []) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    if (EXTENSIONS.has(path.extname(targetPath))) out.push(targetPath);
    return out;
  }
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && entry.name !== '.') continue;
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) {
      if (DEFAULT_IGNORE_DIRS.has(entry.name) || ignoreDirs.has(entry.name)) continue;
      collectFiles(full, ignoreDirs, out);
    } else if (entry.isFile() && EXTENSIONS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

/**
 * Tách mã nguồn, giữ nguyên độ dài và xuống dòng để vị trí không lệch:
 *   ma       = mã đã xoá trắng chú thích
 *   chuoi    = [{ dau, chu }] từng dòng chữ nằm trong chuỗi
 *   bieuThuc = [[dau, cuoi]] vùng RegExp
 */
function tach(src, ext) {
  const js = ext === '.tsx' || ext === '.jsx', nhay = ext === '.swift' ? '"' : js ? '\'"`' : '\'"';
  const ma = src.split(''), chuoi = [], bieuThuc = [];
  const xoa = (a, b) => { for (let k = a; k < b; k++) if (ma[k] !== '\n' && ma[k] !== '\r') ma[k] = ' '; };
  const truoc = (k) => { while (k > 0 && /\s/.test(src[k - 1])) k--; return k; };

  /** Đọc mã từ i; khi ở trong nội suy thì dừng ở ngoặc đóng. Trả vị trí sau khi đọc. */
  function docMa(i, dong) {
    const mo = dong === ')' ? '(' : '{'; let sau = 0;
    while (i < src.length) {
      const c = src[i], d = src[i + 1];
      if (c === '/' && d === '/' && src[i - 1] !== ':') { let e = src.indexOf('\n', i); if (e < 0) e = src.length; xoa(i, e); i = e; continue; }
      if (c === '/' && d === '*') {
        let e = i + 2, lop = 1;
        while (e < src.length && lop) { if (src.startsWith('*/', e)) { lop--; e += 2; } else if (!js && src.startsWith('/*', e)) { lop++; e += 2; } else e++; }
        xoa(i, e); i = e; continue;
      }
      if (js && c === '/') {
        const t = truoc(i), m = (/[(,=:[!&|?{};]/.test(src[t - 1] ?? '(') || /\breturn$/.test(src.slice(Math.max(0, t - 7), t))) && /^\/(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\//.exec(src.slice(i, i + 500));
        if (m) { bieuThuc.push([i, i + m[0].length]); i += m[0].length; continue; }
      }
      if (nhay.includes(c)) { i = docChuoi(i); continue; }
      if (dong) { if (c === mo) sau++; else if (c === dong && !sau--) return i + 1; }
      i++;
    }
    return i;
  }
  function docChuoi(i) {
    const c = src[i], ba = c !== '`' && src.startsWith(c.repeat(3), i), dau = ba ? c.repeat(3) : c, tho = ext === '.dart' && src[i - 1] === 'r' && !/\w/.test(src[i - 2] ?? ' ');
    const laRe = /\bRegExp\s*\(\s*r?$|\bRegex\s*\(\s*(?:pattern\s*:\s*)?$/.test(src.slice(Math.max(0, i - 40), i)), batDau = i;
    i += dau.length; let doan = i;
    const chot = (k) => { if (k > doan) chuoi.push({ dau: doan, chu: src.slice(doan, k) }); };
    while (i < src.length) {
      if (src.startsWith(dau, i)) { chot(i); i += dau.length; break; }
      if (src[i] === '\n') { chot(i); if (!ba && c !== '`') break; doan = ++i; continue; } // chuỗi một dòng không đóng (nháy đơn trong chữ JSX): dừng ở cuối dòng
      if (!tho && ext === '.swift' && src.startsWith('\\(', i)) { chot(i); i = doan = docMa(i + 2, ')'); continue; }
      if (!tho && ext !== '.swift' && src.startsWith('${', i) && (!js || c === '`')) { chot(i); i = doan = docMa(i + 2, '}'); continue; }
      i += !tho && src[i] === '\\' ? 2 : 1;
    }
    if (laRe) bieuThuc.push([batDau, i]);
    return i;
  }
  docMa(0, '');
  return { ma: ma.join(''), chuoi, bieuThuc };
}

function scanFile(filePath, rootDir) {
  const ext = path.extname(filePath);
  const relPath = path.relative(rootDir, filePath).replace(/\\/g, '/') || path.basename(filePath);
  const isThemeFile = THEME_PATH_RE.test(relPath);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const { ma, chuoi, bieuThuc } = tach(content, ext);
  const moc = [0]; for (let k = content.indexOf('\n'); k >= 0; k = content.indexOf('\n', k + 1)) moc.push(k + 1);
  const dongCua = (v) => { let a = 0, b = moc.length - 1; while (a < b) { const g = (a + b + 1) >> 1; if (moc[g] <= v) a = g; else b = g - 1; } return a + 1; };
  const findings = [];

  for (const rule of RULES) {
    if (!rule.langs.includes(ext)) continue;
    if (rule.skipThemeFiles && isThemeFile) continue;

    const re = new RegExp(rule.regex.source, rule.regex.flags.includes('g') ? rule.regex.flags : rule.regex.flags + 'g');
    let viTri = rule.trongChuoi
      ? chuoi.filter((x) => { re.lastIndex = 0; return re.test(x.chu); }).map((x) => { re.lastIndex = 0; return x.dau + re.exec(x.chu).index; })
      : [...ma.matchAll(re)].map((m) => m.index);
    if (rule.boBieuThuc) viTri = viTri.filter((v) => !bieuThuc.some(([a, b]) => v >= a && v < b));
    let dong = viTri.map(dongCua);
    if (rule.motDongMotCho) dong = [...new Set(dong)];
    for (const line of dong.slice(0, 3)) {
      findings.push({
        rule: rule.id,
        severity: rule.severity,
        file: relPath,
        line,
        soCho: dong.length,
        snippet: (lines[line - 1]?.trim() || '').slice(0, 120),
        message: rule.message,
        fix: rule.fix
      });
    }
  }
  return findings;
}

function main() {
  const { target, asJson, extraIgnore } = parseArgs(process.argv);
  if (!target) {
    console.error('Cach dung: node scripts/do-tinh-mobile.mjs <thu_muc_hoac_file> [--json]');
    process.exit(2);
  }
  const resolved = path.resolve(target);
  if (!fs.existsSync(resolved)) {
    console.error(`Khong tim thay duong dan: ${resolved}`);
    process.exit(2);
  }

  const rootDir = fs.statSync(resolved).isDirectory() ? resolved : path.dirname(resolved);
  const files = collectFiles(resolved, extraIgnore);
  const allFindings = [];
  for (const f of files) {
    allFindings.push(...scanFile(f, rootDir));
  }

  const summary = {
    filesScanned: files.length,
    totalFindings: allFindings.length,
    SAN: allFindings.filter((x) => x.severity === 'SAN').length,
    CHUAN: allFindings.filter((x) => x.severity === 'CHUAN').length,
    CANH_BAO: allFindings.filter((x) => x.severity === 'CANH_BAO').length
  };

  if (asJson) {
    console.log(JSON.stringify({ summary, findings: allFindings }, null, 2));
    return;
  }

  console.log(`Quet tinh mobile: ${summary.filesScanned} file | Tong: ${summary.totalFindings} (SAN: ${summary.SAN}, CHUAN: ${summary.CHUAN}, CANH_BAO: ${summary.CANH_BAO})`);
  if (allFindings.length === 0) {
    console.log('Khong phat hien dau hieu lech chuan tinh. (Luu y: van can kiem bang anh chup that.)');
    return;
  }

  const order = { SAN: 0, CHUAN: 1, CANH_BAO: 2 };
  allFindings.sort((a, b) => order[a.severity] - order[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);

  for (const item of allFindings) {
    console.log(`[${item.severity}] ${item.rule} @ ${item.file}:${item.line}${item.soCho > 3 ? ` (${item.soCho} cho trong file, hien 3)` : ''}`);
    console.log(`  Code: ${item.snippet}`);
    console.log(`  Sua : ${item.fix}`);
  }
}

main();
