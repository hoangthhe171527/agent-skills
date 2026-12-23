// Ca kiểm do-tinh-mobile.mjs: mỗi luật một ca phải bắt + ca không được báo nhầm (Đợt 3, 23/12/2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'do-tinh-mobile.mjs');
const quet = (ten, ma) => {
  const f = join(mkdtempSync(join(tmpdir(), 'dtm-')), ten); writeFileSync(f, ma);
  return JSON.parse(spawnSync(process.execPath, [SCRIPT, f, '--json'], { encoding: 'utf8' }).stdout).findings;
};
const luat = (ten, ma) => quet(ten, ma).map((x) => `${x.rule}:${x.line}`);

const BAT = [
  ['template-theme', 'a.dart', 'final c = Colors.deepPurple;'], ['fitted-number', 'a.dart', 'FittedBox(child: Text(tien))'],
  ['fixed-text-size', 'a.dart', 'textScaler: TextScaler.noScaling,'], ['blocked-paste', 'a.tsx', '<TextInput contextMenuHidden={true} />'],
  ['keyboard-cover', 'a.dart', 'resizeToAvoidBottomInset: false,'], ['glass-on-content', 'a.dart', 'BackdropFilter(filter: f)'],
  ['drawer-nav', 'a.dart', 'drawer: Drawer(child: x)'], ['unvirtualized-list', 'a.tsx', '<ScrollView>\n{ds.map((x) => <Dong />)}\n</ScrollView>'],
  ['oops-error', 'a.dart', "Text('Something went wrong')"], ['vague-button', 'a.dart', "Text('Submit')"],
  ['invented-stat', 'a.dart', "Text('Lorem ipsum dolor')"], ['emoji-icon', 'a.dart', "Text('🚀 Bắt đầu')"],
  ['raw-hex', 'a.dart', 'final c = Color(0xFF112233);'], ['fromseed-tonalspot', 'a.dart', 'ColorScheme.fromSeed(seedColor: c)'],
  ['deprecated-willpop', 'a.dart', 'WillPopScope(child: x)'], ['orientation-lock', 'a.dart', 'SystemChrome.setPreferredOrientations([a]);'],
  ['premature-autovalidate', 'a.dart', 'mode: AutovalidateMode.always,'], ['apple-pay-custom', 'a.tsx', 'icon={faApplePay}'],
  ['liquid-glass-api', 'a.swift', 'x.glassEffect(.regular)'], ['fixed-screen-bounds', 'a.swift', 'let w = UIScreen.main.bounds.width'],
  ['destructive-primary-intent', 'a.tsx', '<Button variant="primary">Xoá</Button>'],
];
test('mỗi luật bắt đúng dòng', () => { for (const [id, f, ma] of BAT) assert.ok(luat(f, `\n${ma}`).includes(`${id}:2`), id); });
test('emoji: báo đúng dòng có emoji, kể cả chuỗi nhiều dòng và nháy lẫn nhau', () => {
  assert.deepEqual(luat('a.dart', "final a = 'x';\nfinal b = 'y'; // ghi chú\nfinal c = '🎉';\n"), ['emoji-icon:3']);
  assert.deepEqual(luat('a.dart', "final t = '''\nDòng một\n🎯 Mục tiêu\n''';\n"), ['emoji-icon:3']);
  assert.deepEqual(luat('a.tsx', 'const a = "l\'ami ✨";\n'), ['emoji-icon:1']);
  assert.deepEqual(luat('a.tsx', '<Text>\n  🎉 Xong\n</Text>\n'), ['emoji-icon:2']);
});
test('emoji: không báo nhầm chú thích, ký hiệu chữ, biểu thức', () => {
  for (const [f, ma] of [
    ['a.dart', "final a = 'x'; // ✅ đã xong\nfinal b = 'y';"], ['a.dart', "final a = 'x';\n/* ⚠️ lưu ý\n 🚀 */\nfinal b = 'y';"],
    ['a.dart', "final a = 'x';\n/// Ví dụ: 🎉\nfinal b = 'y';"], ['a.dart', "Text('Đã lưu ✓ · ★ 4,5 → xem')"], ['a.dart', "final u = 'https://a.vn/x'; final r = RegExp(r'[☀-➿]');"],
    ['a.dart', "final r = RegExp(r'[\\u{1F300}-\\u{1FAFF}]', unicode: true);"],
  ]) assert.deepEqual(luat(f, ma), [], ma);
});
test('tách đúng chuỗi lồng, nội suy, biểu thức, đường dẫn', () => {
  assert.deepEqual(luat('a.dart', "final a = '${m['k']} x'; // 🎉\nfinal b = '🚀';"), ['emoji-icon:2']);
  assert.deepEqual(luat('a.dart', "final a = r'C:\\'; // 🎉\nfinal b = '${f(\"}\")} 🚀';"), ['emoji-icon:2']);
  assert.deepEqual(luat('a.swift', 'let a = "\\(m["k"]!) x" // 🎉\nlet b = "🚀"'), ['emoji-icon:2']);
  assert.deepEqual(luat('a.kt', 'val a = "${m["k"]}" /* ngoài /* trong 🎉 */ 🎉 */\nval b = "🚀"'), ['emoji-icon:2']);
  assert.deepEqual(luat('a.tsx', "const r = /['\"🎉]/u; // 🎉\nconst u = <Text>https://a.vn 🚀</Text>;"), ['emoji-icon:2']);
  assert.deepEqual(luat('a.dart', 'final c = Colors.deepPurple; // Colors.deepPurple\n// Color(0xFF112233)'), ['template-theme:1']);
});
test('luật chuỗi khác không chạy xuyên dòng', () => {
  assert.deepEqual(luat('a.dart', "final a = 'x';\n// Something went wrong khi tải\nfinal b = 'y';"), []);
  assert.deepEqual(luat('a.dart', "final a = 'x';\nfinal loremIpsum = 1; // Lorem ipsum\nfinal b = 'y';"), []);
});
test('quá 3 chỗ một luật trong một file: vẫn báo tổng số thật', () => {
  const r = quet('a.dart', Array.from({ length: 5 }, (_, i) => `final c${i} = '🎉';`).join('\n'));
  assert.equal(r.length, 3); assert.equal(r[0].soCho, 5);
});
