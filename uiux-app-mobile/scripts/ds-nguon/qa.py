"""Dựng trang xem thử tại máy: tokens.css biên từ tokens.json + bundle.css + mọi preview, hai cột Sáng / Tối."""
import io, os, json, re, glob
B = os.path.dirname(os.path.abspath(__file__))
T = json.load(io.open(os.path.join(B, 'project', 'tokens.json'), encoding='utf-8'))
def val(v, th):
    if isinstance(v, str): x = v
    else: x = v.get(th, v.get('light'))
    m = re.fullmatch(r'\{(.+)\}', x)
    return f'var(--{m.group(1)})' if m else x
css = []
for th in ('light', 'dark', 'hc'):
    sel = ':root, [data-theme="light"]' if th == 'light' else f'[data-theme="{th}"]'
    decl = [f'--{t["name"]}:{val(t["value"], th)}' for t in T['color']['tokens']]
    decl += [f'--{t["name"]}:{val(t["value"], th)}' for t in T['shadow']['tokens']]
    css.append(sel + '{' + ';'.join(decl) + '}')
other = []
for fam in ('spacing', 'radius', 'size', 'duration', 'easing'):
    other += [f'--{t["name"]}:{t["value"]}' for t in T[fam]['tokens']]
other += [f'--font-{k}:{v}' for k, v in T['type']['families'].items()]
css.append(':root{' + ';'.join(other) + '}')
tokens_css = '\n'.join(css)
bundle = io.open(os.path.join(B, 'project', 'components', 'bundle.css'), encoding='utf-8').read()
cards = []
import sys
ONLY = set(sys.argv[1].split(',')) if len(sys.argv) > 1 else None
for f in sorted(glob.glob(os.path.join(B, 'project', 'components', '*', 'preview.html'))):
    name = os.path.basename(os.path.dirname(f))
    if ONLY and name not in ONLY: continue
    h = io.open(f, encoding='utf-8').read()
    body = re.search(r'<body>(.*)</body>', h, re.S).group(1)
    style = ''.join(re.findall(r'<style>(.*?)</style>', h, re.S)).replace('html,body{margin:0;background:var(--canvas)}', '')
    cards.append((name, style, body))
def col(th):
    out = []
    for n, st, b in cards:
        out.append(f'<section data-theme="{th}" class="qc"><h4>{n} · {th}</h4><div class="qb" style="background:var(--canvas)">{b}</div></section>')
    return ''.join(out)
styles = ''.join(st for _, st, _ in cards)
page = f'''<!doctype html><html><head><meta charset="utf-8"><style>{bundle}
{tokens_css}
body{{margin:0;font-family:sans-serif;background:#888}}
.grid{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;padding:12px}}
.qc{{background:var(--canvas);color:var(--ink);border-radius:8px;overflow:hidden}}
.qc h4{{margin:0;padding:6px 10px;font:600 12px monospace;background:#222;color:#fff}}
.qb{{overflow:hidden}}
.cv{{transform:scale(.55);transform-origin:0 0;height:160px!important}}
{styles}</style></head><body><div class="grid"><div>{col("light")}</div><div>{col("dark")}</div><div>{col("hc")}</div></div></body></html>'''
io.open(os.path.join(B, 'qa.html'), 'w', encoding='utf-8').write(page)
print('qa', len(cards))
