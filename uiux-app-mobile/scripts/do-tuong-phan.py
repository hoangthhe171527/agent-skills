"""Đo tương phản WCAG cho mọi cặp chữ/nền theo vai trò token của Chuẩn Mobile UI.

Dùng:
  python -I do-tuong-phan.py tokens.json
  python -I do-tuong-phan.py ../references/token.md
Nguồn đọc được:
  - file token của artifact Design System ({"color": {"tokens": [{"name", "value": {"light", "dark", "hc"}}]}}), hoặc
  - JSON đơn giản {"light": {"canvas": "#f5f7fa", ...}, "dark": {...}, "hc": {...}}, hoặc
  - `token.md` (bảng § Màu: | `tên` | Sáng | Tối | Tương phản cao | Dùng |).
Giá trị được: #rrggbb, rgba(r,g,b,a), hoặc bí danh "{tên-token}". Màu trong suốt được trộn với `card` của chính giao diện đó.
Ngưỡng: chữ 4.5:1 (hc 7:1); thành phần (viền ô nhập, focus) 3:1; dấu không chữ (chấm, đoạn vòng, thanh lấp — WCAG 1.4.11) 3:1 với mọi nền nó nằm.
Thoát mã 1 nếu có cặp trượt.
"""
import json, re, sys

TEXT = [('ink', 'canvas'), ('ink', 'card'), ('ink-2', 'card'), ('muted', 'card'), ('muted', 'canvas'),
        ('on-accent', 'accent'), ('accent', 'card'), ('accent-ink', 'accent-tint'),
        ('warning-ink', 'warning-tint'), ('danger-ink', 'danger-tint'), ('success-ink', 'success-tint'),
        ('badge-ink', 'badge-bg')] + [(f'tone-{t}-fg', f'tone-{t}-bg') for t in ('blue', 'red', 'orange', 'violet', 'teal', 'neutral')]
UI = [('field-edge', 'card'), ('field-edge', 'canvas'), ('focus', 'card')]
# Dấu mang nghĩa mà không kèm chữ: chấm báo, chấm tồn lâu, đoạn vòng / thanh tỉ lệ, chấm "đã bật".
MARK = [('notify-dot', 'card'), ('notify-dot', 'canvas'), ('warning-mark', 'card'), ('warning-mark', 'canvas'),
        ('accent', 'canvas'), ('success-ink', 'card'), ('danger-ink', 'card')]


def load_md(path):
    themes = {'light': {}, 'dark': {}, 'hc': {}}
    for line in open(path, encoding='utf-8'):
        m = re.match(r'\|\s*`([a-z0-9-]+)`\s*\|([^|]*)\|([^|]*)\|([^|]*)\|', line)
        if not m:
            continue
        vals = [v.strip() for v in m.group(2, 3, 4)]
        if not all(re.match(r'(#|rgba?\(|\{)', v) for v in vals):
            continue
        for th, v in zip(('light', 'dark', 'hc'), vals):
            themes[th][m.group(1)] = v
    return themes


def load(path):
    if path.endswith('.md'):
        return load_md(path)
    d = json.load(open(path, encoding='utf-8'))
    if 'color' in d:
        toks = d['color']['tokens']
        themes = sorted({k for t in toks if isinstance(t['value'], dict) for k in t['value']})
        return {th: {t['name']: (t['value'].get(th, t['value'].get('light')) if isinstance(t['value'], dict) else t['value']) for t in toks} for th in themes}
    return d


def resolve(C, name):
    v = C[name]
    seen = 0
    while v.startswith('{') and seen < 10:
        v = C[v.strip('{}')]; seen += 1
    return v


def rgb(v, under=(255, 255, 255)):
    m = re.match(r'rgba?\(([^)]*)\)', v.strip())
    if m:
        p = [float(x) for x in m.group(1).split(',')]
        a = p[3] if len(p) > 3 else 1.0
        return tuple(p[i] * a + under[i] * (1 - a) for i in range(3))
    h = v.strip().lstrip('#')
    if len(h) == 3: h = ''.join(c * 2 for c in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def lum(c):
    f = lambda x: (x / 255) / 12.92 if x / 255 <= 0.03928 else (((x / 255) + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])


def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    if len(sys.argv) < 2:
        print(__doc__); return 2
    data = load(sys.argv[1]); fail = 0
    for th, C in data.items():
        dark = th == 'dark'
        base = rgb(resolve(C, 'card'), (0, 0, 0) if dark else (255, 255, 255)) if 'card' in C else (255, 255, 255)
        need = 7.0 if th == 'hc' else 4.5
        rows = []
        for pairs, lim in ((TEXT, need), (UI, 3.0), (MARK, 3.0)):
            for f, b in pairs:
                if f not in C or b not in C: continue
                bg = rgb(resolve(C, b), base); r = ratio(rgb(resolve(C, f), bg), bg)
                ok = r >= lim; fail += not ok
                rows.append(f"  {'ĐẠT ' if ok else 'TRƯỢT'} {f} / {b}: {r:.2f} (cần {lim})")
        print(f'[{th}]'); print('\n'.join(rows))
    print('Tất cả đạt.' if not fail else f'{fail} cặp trượt.')
    return 1 if fail else 0


if __name__ == '__main__':
    sys.exit(main())
