// Đếm dấu hiệu giao diện kiểu cũ trong mọi file presentation của omni-flow-app.
// Từ 25/11/2026 kính tự vẽ cũng là dấu hiệu cũ (chỉ thanh tab, thanh trên khi cuộn, menu được giữ kính).
// Thang bo góc hợp lệ: 6 (nhãn) · 10 (ô nhập, chip) · 16 (nhóm, thẻ) · 32 (sheet) · tròn hẳn.
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
const out = process.argv[3];
const signals = {
  whitePage: /Scaffold\([^)]*?backgroundColor:\s*scheme\.surface\b/gs,
  sheetBg: /show\w*Sheet[^;]*?backgroundColor:/gs,
  ownHandle: /OmniSheetHandle\(/g,
  oldSheetPad: /fromLTRB\(16,\s*8,\s*16,\s*30\)/g,
  materialChip: /\b(ChoiceChip|FilterChip|InputChip|ActionChip)\(/g,
  materialDialog: /\b(AlertDialog|SimpleDialog|showDialog<?)\b/g,
  listTile: /\b(ListTile|CheckboxListTile|RadioListTile|SwitchListTile|ExpansionTile)\(/g,
  rawDivider: /\bDivider\(/g,
  offScaleRadius: /BorderRadius\.circular\((8|12|14|18|20|22|24|30)\)/g,
  hexColor: /Color\(0x[0-9A-Fa-f]{8}\)/g,
  materialMisc: /\b(DropdownButton|PopupMenuButton|Card\(|Checkbox\(|Radio<|Stepper\(|DataTable\()/g,
  textBtnIcon: /TextButton\.icon\(/g,
  plainAppBar: /\bAppBar\(/g,
  ownGlass: /\bOmniGlass\(|_Glass\w+\(/g,
  blur: /\bBackdropFilter\(|ImageFilter\.blur/g,
  glassButton: /OmniGlass\.buttonDecoration/g,
  whiteSelect: /OmniGlass\.selectionOf/g,
  logo: /\b(OmniBrandMark|BrandAnchor)\(/g,
  statusText: /color:\s*(scheme\.primary|OmniColors\.(warning|success|destructive|danger)\w*)/g,
};
const good = {
  flatGroup: /OmniCard\([^)]*flat:\s*true/gs,
  groupSection: /OmniGroupSection\(/g,
};

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.dart') && (p.includes('presentation') || p.includes(path.join('app', 'shell')))) files.push(p);
  }
})(root);

const rows = [];
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  const r = { file: path.relative(root, f).replaceAll('\\', '/'), lines: src.split('\n').length };
  let bad = 0;
  for (const [k, re] of Object.entries(signals)) { const n = (src.match(re) || []).length; if (n) { r[k] = n; bad += n; } }
  for (const [k, re] of Object.entries(good)) { const n = (src.match(re) || []).length; if (n) r[k] = n; }
  r.isPage = /class \w+ extends .*State|Scaffold\(/.test(src) && /Scaffold\(/.test(src);
  r.isSheet = /show\w*Sheet|OmniGlassSheet|Sheet extends/.test(src);
  r.bad = bad;
  rows.push(r);
}
rows.sort((a, b) => b.bad - a.bad);
fs.writeFileSync(out, JSON.stringify(rows, null, 1));
const byMod = {};
for (const r of rows) { const m = r.file.split('/').slice(0, 2).join('/'); byMod[m] ??= { files: 0, bad: 0, lines: 0 }; byMod[m].files++; byMod[m].bad += r.bad; byMod[m].lines += r.lines; }
console.log('files', rows.length);
console.table(byMod);
for (const r of rows.slice(0, 45)) {
  const { file, lines, bad, isPage, isSheet, ...rest } = r;
  console.log(String(bad).padStart(3), (isPage ? 'P' : '-') + (isSheet ? 'S' : '-'), file, lines, JSON.stringify(rest));
}
