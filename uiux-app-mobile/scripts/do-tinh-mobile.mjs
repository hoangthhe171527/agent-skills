#!/usr/bin/env node
/**
 * do-tinh-mobile.mjs — Bộ quét tĩnh 0-dependency cho code mobile UI
 * Hỗ trợ: Flutter (.dart), SwiftUI/UIKit (.swift), Jetpack Compose (.kt), React Native (.tsx, .jsx)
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
    id: 'sparkle-icon',
    severity: 'CHUAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /\b(Icons\.auto_awesome|Icons\.auto_fix_high|sparkles|Sparkles|Wand2)\b/,
    message: 'Icon tia sáng (sparkle) kiểu AI slop — hay chiếm chỗ tác vụ chính',
    fix: 'Đổi sang icon mô tả đúng hành động hoặc bỏ nếu chỉ trang trí'
  },
  {
    id: 'slop-gradient',
    severity: 'CHUAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /(LinearGradient|linear-gradient|Brush\.linearGradient)[\s\S]{0,160}(purple|indigo|pink|violet|0xFF[6789A-F][0-9A-F][0-5][0-9A-F][C-F][0-9A-F]|#(?:6366f1|8b5cf6|a855f7|ec4899))/i,
    message: 'Gradient tím/indigo/hồng kiểu AI slop',
    fix: 'Dùng bề mặt đặc từ token; nhấn bằng phân cấp chữ và một màu nhấn'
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
    regex: /['"`][^'"`]*(Oops|Something went wrong|Request failed|Đã xảy ra lỗi(?![^'"`]{10,}))[^'"`]*['"`]/i,
    message: 'Thông báo lỗi chung chung không nêu nguyên nhân và bước xử lý',
    fix: 'Nêu rõ chuyện gì xảy ra + nút "Thử lại" hoặc bước khắc phục cụ thể'
  },
  {
    id: 'welcome-back',
    severity: 'CHUAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /['"`][^'"`]*(Welcome back|Chào mừng trở lại|Xin chào trở lại)[^'"`]*['"`]/i,
    message: 'Lời chào "Chào mừng trở lại" chiếm vùng tiêu đề chính',
    fix: 'Dùng tiêu đề danh từ của màn hoặc thông tin hữu ích nhất của người dùng'
  },
  {
    id: 'buzzword-copy',
    severity: 'CHUAN',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /['"`][^'"`]*\b(seamless|supercharge|unlock your potential|effortless|all in one place|liền mạch|nâng tầm|đột phá)\b[^'"`]*['"`]/i,
    message: 'Câu chữ sáo rỗng kiểu marketing AI',
    fix: 'Viết thẳng bằng danh từ và động từ nghiệp vụ của sản phẩm'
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
    regex: /['"`][^'"`]*(Lorem ipsum|Trusted by 10,?000|10x faster|123,456)[^'"`]*['"`]/i,
    message: 'Nội dung giữ chỗ hoặc số liệu/tuyên bố bịa đặt',
    fix: 'Dùng dữ liệu thật hoặc đánh dấu rõ [mẫu] trong bản nháp, xoá trước khi giao'
  },
  {
    id: 'emoji-icon',
    severity: 'CANH_BAO',
    langs: ['.dart', '.swift', '.kt', '.tsx', '.jsx'],
    regex: /['"`][^'"`]*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}][^'"`]*['"`]/u,
    message: 'Dùng emoji trong chuỗi UI — tránh dùng emoji làm icon điều hướng/hàng danh sách',
    fix: 'Thay bằng icon từ một bộ thống nhất của gói (chương 18)'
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

function lineNumberAt(content, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (content.charCodeAt(i) === 10) line++;
  }
  return line;
}

function scanFile(filePath, rootDir) {
  const ext = path.extname(filePath);
  const relPath = path.relative(rootDir, filePath).replace(/\\/g, '/') || path.basename(filePath);
  const isThemeFile = THEME_PATH_RE.test(relPath);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const findings = [];

  for (const rule of RULES) {
    if (!rule.langs.includes(ext)) continue;
    if (rule.skipThemeFiles && isThemeFile) continue;

    const flags = rule.regex.flags.includes('g') ? rule.regex.flags : rule.regex.flags + 'g';
    const re = new RegExp(rule.regex.source, flags);
    let match;
    let countInFile = 0;

    while ((match = re.exec(content)) !== null) {
      const line = lineNumberAt(content, match.index);
      const lineText = lines[line - 1]?.trim() || '';
      if (lineText.startsWith('//') || lineText.startsWith('*') || lineText.startsWith('/*')) {
        continue;
      }
      countInFile++;
      if (countInFile <= 3) {
        findings.push({
          rule: rule.id,
          severity: rule.severity,
          file: relPath,
          line,
          snippet: lineText.slice(0, 120),
          message: rule.message,
          fix: rule.fix
        });
      }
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
    console.log(`[${item.severity}] ${item.rule} @ ${item.file}:${item.line}`);
    console.log(`  Code: ${item.snippet}`);
    console.log(`  Sua : ${item.fix}`);
  }
}

main();
