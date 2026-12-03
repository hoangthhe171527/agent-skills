// node build.mjs <src.html> <out.html> [imgRoot]
// Thay {{KIT}} bằng kit.css, {{ICONS}} bằng icons.svg, {{KITJS}} bằng kit.js (cùng thư mục script),
// {{IMG:đường/dẫn.png}} bằng data URI. Đường dẫn ảnh tính từ [imgRoot] (mặc định: thư mục chứa src.html).
// Nhúng ảnh base64 vì Artifact không đọc được file kèm từ thư mục tạm.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [src, out, imgRootArg] = process.argv.slice(2);
if (!src || !out) {
  console.error('Cách dùng: node build.mjs <src.html> <out.html> [imgRoot]');
  process.exit(1);
}
const read = (f) => fs.readFileSync(path.join(here, f), 'utf8');
const imgRoot = path.resolve(imgRootArg || path.dirname(src));
let h = fs.readFileSync(src, 'utf8');
h = h.replace('{{KIT}}', read('kit.css')).replace('{{ICONS}}', read('icons.svg')).replace('{{KITJS}}', read('kit.js'));
const missing = [];
h = h.replace(/\{\{IMG:([^}]+)\}\}/g, (m, f) => {
  const p = path.join(imgRoot, f);
  if (!fs.existsSync(p)) { missing.push(f); return ''; }
  return 'data:image/png;base64,' + fs.readFileSync(p).toString('base64');
});
fs.writeFileSync(out, h);
const left = h.match(/\{\{[A-Z]+[^}]*\}\}/g);
console.log((h.length / 1e6).toFixed(2) + ' MB', missing.length ? 'THIẾU ẢNH: ' + missing.join(', ') : 'đủ ảnh', left ? 'CHƯA THAY: ' + left.join(', ') : '');
