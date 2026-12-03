"""Chép chương std/ vào ds/project/ và skill/references/, gộp thẻ thành phần + bảng token cho skill."""
import io, os, glob, json, re, shutil, sys
sys.stdout.reconfigure(encoding='utf-8')
# Từ 2026-11-27 references/*.md của skill là NGUỒN SỰ THẬT (đã sửa tay sau lần sinh đầu).
# Không ghi đè chương, thanh-phan-37.md, token.md trừ khi chạy với --force sau khi đã chép ngược mọi sửa đổi vào std/ và tokens.json.
if '--force' not in sys.argv:
    sys.exit('Dừng: references/*.md là nguồn sự thật. Xem README.md trước khi chạy với --force.')
B = os.path.dirname(os.path.abspath(__file__))
STD, PRJ, REF = os.path.join(B, 'std'), os.path.join(B, 'ds', 'project'), os.path.join(B, 'skill', 'uiux-app-mobile', 'references')
for f in glob.glob(os.path.join(STD, '*.md')):
    shutil.copy(f, PRJ)
    if not f.endswith('README.md'):
        shutil.copy(f, REF)
order = ['TopBar', 'TabBar', 'BottomDock', 'SearchBar', 'SearchScreen', 'FilterSheet', 'SegmentedControl', 'PeriodPicker', 'TotalCard', 'ChartCard', 'GroupList', 'SwipeRow', 'StatusLabel', 'Badge', 'Avatar', 'Progress', 'Timeline', 'ChatBubble', 'ProfileHeader', 'Button', 'Fab', 'ActionMenu', 'AppTile', 'Sheet', 'ConfirmDialog', 'Toast', 'Banner', 'EmptyState', 'StateViews', 'FormField', 'Chip', 'SettingsRow', 'OtpField', 'Stepper', 'OnboardingStep', 'PermissionPrimer', 'Paywall']
have = sorted(os.path.basename(os.path.dirname(f)) for f in glob.glob(os.path.join(PRJ, 'components', '*', 'README.md')))
assert sorted(order) == have, set(order) ^ set(have)
out = ['# Thành phần — 37 thẻ\n\nGộp từ README từng thành phần của bộ chuẩn (artifact Design System). Mỗi thẻ: khi dùng, giải phẫu và số đo, trạng thái, trợ năng, ánh xạ Flutter / SwiftUI / Compose / React Native, nên / không, app thật đã học, dòng gói Viomni.\n',
       'Mục lục: ' + ' · '.join(order) + '\n']
for n in order:
    t = io.open(os.path.join(PRJ, 'components', n, 'README.md'), encoding='utf-8').read().strip()
    out.append(t.replace('\n## ', '\n### ').replace('# ' + n, '## ' + n, 1) + '\n')
io.open(os.path.join(REF, 'thanh-phan-37.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(out))
T = json.load(io.open(os.path.join(PRJ, 'tokens.json'), encoding='utf-8'))
L = ['# Token — tên vai trò (lõi) + giá trị gói tham chiếu\n',
     'Tên là hợp đồng dùng cho mọi app; giá trị dưới đây là **gói Viomni**. Ghi chú "Lệch code", `Omni…`, `OmniFabLayer` thuộc gói Viomni. App khác giữ tên, thay giá trị (chương 13; bắt đầu nhanh: chỉ thay 4 token `accent*`). Ba giao diện: light, dark, hc (tương phản cao).\n',
     '## Màu\n', '| Token | Sáng | Tối | Tương phản cao | Dùng |', '|---|---|---|---|---|']
for t in T['color']['tokens']:
    v = t['value']
    L.append(f"| `{t['name']}` | {v.get('light', '')} | {v.get('dark', '')} | {v.get('hc', '')} | {t.get('usage', '').replace('|', '/')} |")
L.append('\n## Chữ\n\n| Kiểu | Cỡ / dòng / đậm | Dùng |\n|---|---|---|')
for g in T['type']['groups']:
    for s in g['styles']:
        L.append(f"| `{s['name']}` | {s['fontSize']} / {s['lineHeight']} / {s['fontWeight']} | {s.get('usage', '')} |")
for fam, title in [('spacing', 'Khoảng cách'), ('radius', 'Bo góc'), ('size', 'Kích thước'), ('duration', 'Thời lượng'), ('easing', 'Đường cong')]:
    L.append(f'\n## {title}\n\n| Token | Giá trị | Dùng |\n|---|---|---|')
    for t in T[fam]['tokens']:
        L.append(f"| `{t['name']}` | {t['value']} | {t.get('usage', '')} |")
L.append('\n## Bóng\n\n| Token | Dùng |\n|---|---|')
for t in T['shadow']['tokens']:
    L.append(f"| `{t['name']}` | {t.get('usage', '')} |")
io.open(os.path.join(REF, 'token.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(L) + '\n')
bad = []
for f in glob.glob(os.path.join(PRJ, '**', '*.md'), recursive=True) + glob.glob(os.path.join(REF, '*.md')):
    t = io.open(f, encoding='utf-8').read()
    for pat in [r'\d đ\b', 'Xoá khoản này\\?', '90–100', 'tooltip đủ số']:
        if re.search(pat, t):
            bad.append((os.path.relpath(f, B), pat))
print('refs ok', len(order), 'BAD:', bad)
