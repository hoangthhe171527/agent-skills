#!/usr/bin/env python3
"""Đồng bộ token Viomni từ code Flutter vào kit artifact.

Đọc các file token Dart của omni-flow-app (mặc định `git show origin/main:...`)
rồi sinh lại khối biến CSS (Sáng + Tối) nằm giữa hai dấu
`/* === token:start === */` … `/* === token:end === */` trong `../kit/kit.css`
(tính theo vị trí file này — gói có thể nằm ở bất kỳ đâu).

Chạy:
    python -I sync-kit-tokens.py                       # git show origin/main (repo mặc định)
    python -I sync-kit-tokens.py --fetch               # git fetch origin main trước
    python -I sync-kit-tokens.py --repo D:/x/omni-flow-app --ref origin/main
    python -I sync-kit-tokens.py --src D:/thu-muc/lib-copy   # đọc file đã chép (giữ cây lib/... hoặc chỉ tên file)
    python -I sync-kit-tokens.py --check               # chỉ kiểm: lệch thì thoát 1, không ghi

Không thư viện ngoài. Mẫu nào trong code đổi dạng đến mức không đọc được thì
script DỪNG và nói rõ file / mẫu — sửa script, đừng sửa tay khối token.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import os
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path

HERE = Path(__file__).resolve().parent
KIT_CSS = HERE.parent / 'kit' / 'kit.css'
START = '/* === token:start === */'
END = '/* === token:end === */'
DEFAULT_REPO = os.environ.get('VIOMNI_APP_REPO', 'd:/_omnicrm/omni-flow-app')

F_COLORS = 'lib/design/tokens/omni_colors.dart'
F_SPACING = 'lib/design/tokens/omni_spacing.dart'
F_TYPE = 'lib/design/tokens/omni_typography.dart'
F_MOTION = 'lib/design/tokens/omni_motion.dart'
F_TONES = 'lib/design/tokens/omni_feature_tones.dart'
F_LABEL = 'lib/design/tokens/omni_label_colors.dart'
F_GLASS = 'lib/design/components/omni_glass.dart'
F_SEG = 'lib/design/components/omni_segmented.dart'
F_FAB = 'lib/design/components/omni_liquid_fab.dart'
F_BUBBLE = 'lib/modules/inbox/presentation/widgets/message_bubble.dart'
F_COMPOSER = 'lib/modules/inbox/presentation/widgets/message_composer.dart'
F_PARTS = 'lib/modules/inbox/presentation/widgets/message_composer_parts.dart'
FILES = [F_COLORS, F_SPACING, F_TYPE, F_MOTION, F_TONES, F_LABEL, F_GLASS, F_SEG, F_FAB, F_BUBBLE, F_COMPOSER, F_PARTS]


class SyncError(Exception):
    pass


# ---------------------------------------------------------------- nguồn ----
class Source:
    def __init__(self, args):
        self.repo, self.ref, self.src = args.repo, args.ref, args.src
        self.label = ''
        if self.src:
            self.label = 'thư mục ' + str(Path(self.src).resolve())
        else:
            if args.fetch:
                remote, _, branch = self.ref.partition('/')
                subprocess.run(['git', '-C', self.repo, 'fetch', '-q', remote, branch or 'main'], check=True)
            h = self._git('rev-parse', '--short', self.ref).strip()
            d = self._git('log', '-1', '--format=%cs', self.ref).strip()
            self.label = f'omni-flow-app {self.ref} @ {h} ({d})'

    def _git(self, *a) -> str:
        r = subprocess.run(['git', '-C', self.repo, *a], capture_output=True)
        if r.returncode:
            raise SyncError(f'git {" ".join(a)} lỗi: {r.stderr.decode("utf8", "replace").strip()}')
        return r.stdout.decode('utf8')

    def read(self, rel: str) -> str:
        if self.src:
            base = Path(self.src)
            for p in (base / rel, base / Path(rel).name):
                if p.is_file():
                    return p.read_text(encoding='utf8')
            raise SyncError(f'không thấy {rel} trong {base}')
        return self._git('show', f'{self.ref}:{rel}')


# ------------------------------------------------------------- phân tích ----
def css_color(argb: int, alpha: float | None = None) -> str:
    a = ((argb >> 24) & 0xFF) / 255
    r, g, b = (argb >> 16) & 0xFF, (argb >> 8) & 0xFF, argb & 0xFF
    if alpha is not None:
        a = alpha
    if a >= 0.999:
        return f'#{r:02X}{g:02X}{b:02X}'
    return f'rgba({r},{g},{b},{_num(round(a, 3))})'


def _num(v) -> str:
    s = ('%.4f' % float(v)).rstrip('0').rstrip('.')
    if s.startswith('0.'):
        s = s[1:]
    elif s.startswith('-0.'):
        s = '-' + s[2:]
    return s or '0'


def kebab(name: str) -> str:
    return re.sub(r'(?<=[a-z0-9])([A-Z])', r'-\1', name).lower()


def class_body(text: str, cls: str, file: str) -> str:
    m = re.search(r'abstract final class ' + cls + r'\s*\{', text)
    if not m:
        raise SyncError(f'{file}: không thấy class {cls}')
    i, depth = m.end(), 1
    while depth and i < len(text):
        depth += {'{': 1, '}': -1}.get(text[i], 0)
        i += 1
    return text[m.end():i - 1]


def parse_colors(text: str) -> dict[str, int]:
    body = class_body(text, 'OmniColors', F_COLORS)
    out: dict[str, int] = {}
    for m in re.finditer(r'static const (\w+)\s*=\s*Color\(0x([0-9A-Fa-f]{8})\)\s*;', body):
        out[m.group(1)] = int(m.group(2), 16)
    for m in re.finditer(r'static const (\w+)\s*=\s*([a-z]\w*)\s*;', body):
        if m.group(2) in out:
            out[m.group(1)] = out[m.group(2)]
    if 'primary' not in out or 'darkBackground' not in out:
        raise SyncError(f'{F_COLORS}: đọc được {len(out)} màu, thiếu primary/darkBackground')
    return out


def parse_doubles(text: str, cls: str, file: str) -> dict[str, float]:
    body = class_body(text, cls, file)
    out: dict[str, float] = {}
    for m in re.finditer(r'static const (?:double )?(\w+)\s*=\s*([\d.]+)\s*;', body):
        out[m.group(1)] = float(m.group(2))
    for m in re.finditer(r'static const (?:double )?(\w+)\s*=\s*([a-z]\w*)\s*;', body):
        if m.group(2) in out:
            out[m.group(1)] = out[m.group(2)]
    if not out:
        raise SyncError(f'{file}: {cls} rỗng')
    return out


def _shadow(chunk: str) -> str:
    c = re.search(r'Color\(0x([0-9A-Fa-f]{8})\)', chunk)
    if not c:
        raise SyncError('BoxShadow không có Color(0x…)')
    blur = re.search(r'blurRadius:\s*([\d.]+)', chunk)
    spread = re.search(r'spreadRadius:\s*(-?[\d.]+)', chunk)
    off = re.search(r'Offset\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)', chunk)
    x, y = (off.group(1), off.group(2)) if off else ('0', '0')
    parts = [f'{_num(x)}px' if float(x) else '0', f'{_num(y)}px' if float(y) else '0',
             f'{_num(blur.group(1))}px' if blur else '0']
    if spread:
        parts.append(f'{_num(spread.group(1))}px')
    return ' '.join(parts) + ' ' + css_color(int(c.group(1), 16))


def parse_shadows(text: str) -> dict[str, str]:
    body = class_body(text, 'OmniShadows', F_SPACING)
    out = {}
    for m in re.finditer(r'static const List<BoxShadow> (\w+)\s*=\s*\[(.*?)\];', body, re.S):
        items = re.findall(r'BoxShadow\((.*?)\)\s*,?\s*(?=BoxShadow|$)', m.group(2).strip(), re.S)
        out[m.group(1)] = ','.join(_shadow(i) for i in items) if items else 'none'
    for need in ('groupLight', 'groupDark', 'raised', 'sheet'):
        if need not in out:
            raise SyncError(f'{F_SPACING}: thiếu OmniShadows.{need}')
    return out


def _frac(expr: str) -> float:
    expr = expr.strip()
    if not re.fullmatch(r'[\d.\s/]+', expr):
        raise SyncError(f'height không đọc được: {expr!r}')
    parts = [Fraction(p.strip()) for p in expr.split('/')]
    v = parts[0]
    for p in parts[1:]:
        v /= p
    return float(v)


def parse_type(text: str, cls: str, prefix: str) -> dict[str, dict]:
    body = class_body(text, cls, F_TYPE)
    out = {}
    for m in re.finditer(r'static const TextStyle (\w+)\s*=\s*TextStyle\((.*?)\);', body, re.S):
        a = m.group(2)
        size = re.search(r'fontSize:\s*([\d.]+)', a)
        if not size or 'fontFamily' not in a:
            continue  # emoji: không phải chữ của giao diện
        w = re.search(r'FontWeight\.w(\d00)', a)
        h = re.search(r'height:\s*([^,\n]+)', a)
        ls = re.search(r'letterSpacing:\s*(-?[\d.]+)', a)
        out[prefix + kebab(m.group(1))] = {
            'size': float(size.group(1)),
            'weight': int(w.group(1)) if w else 400,
            'height': _frac(h.group(1)) if h else 1.4,
            'ls': float(ls.group(1)) if ls else 0.0,
            'italic': 'FontStyle.italic' in a,
        }
    if not out:
        raise SyncError(f'{F_TYPE}: {cls} không có TextStyle')
    return out


def parse_motion(text: str):
    dur = {m.group(1): int(m.group(2)) for m in re.finditer(
        r'static const (\w+)\s*=\s*Duration\(milliseconds:\s*(\d+)\)', class_body(text, 'OmniDuration', F_MOTION))}
    curves = {m.group(1): tuple(m.group(i) for i in range(2, 6)) for m in re.finditer(
        r'static const (\w+)\s*=\s*Cubic\(([\d.\-]+),\s*([\d.\-]+),\s*([\d.\-]+),\s*([\d.\-]+)\)',
        class_body(text, 'OmniCurves', F_MOTION))}
    icons = parse_doubles(text, 'OmniIconSize', F_MOTION)
    if 'base' not in dur or 'standard' not in curves:
        raise SyncError(f'{F_MOTION}: thiếu OmniDuration.base / OmniCurves.standard')
    return dur, curves, icons


def parse_solid_tones(text: str) -> dict[str, tuple[int, int]]:
    m = re.search(r'solid\(OmniHue hue\)\s*=>\s*switch[^{]*\{(.*?)\};', text, re.S)
    if not m:
        raise SyncError(f'{F_TONES}: không thấy OmniFeatureTones.solid')
    out = {}
    for t in re.finditer(r'OmniHue\.(\w+)\s*=>\s*\(\s*const Color\(0x(\w{8})\),\s*const Color\(0x(\w{8})\)', m.group(1)):
        out[t.group(1)] = (int(t.group(2), 16), int(t.group(3), 16))
    if len(out) < 6:
        raise SyncError(f'{F_TONES}: solid() chỉ đọc được {len(out)} tông')
    return out


def need(rx: str, text: str, file: str, what: str, flags=re.S) -> re.Match:
    m = re.search(rx, text, flags)
    if not m:
        raise SyncError(f'{file}: không đọc được {what} (mẫu {rx!r}) — code đổi dạng, sửa script')
    return m


def _stops(s: str) -> list[float]:
    return [float(x) for x in re.findall(r'[\d.]+', s)]


def _grad(angle: str, cols: list[str], stops: list[float]) -> str:
    if len(cols) != len(stops):
        raise SyncError(f'{F_FAB}: gradient {len(cols)} màu nhưng {len(stops)} stops')
    return f'linear-gradient({angle},' + ','.join(f'{c} {_num(s * 100)}%' for c, s in zip(cols, stops)) + ')'


def parse_fab(t: str) -> dict:
    """Nút + "Cobalt 3D" (D15, PR #125): lõi gradient 3 màu + viền sáng (rim) + vệt sáng đỉnh + 2 lớp bóng."""
    ex = {}
    # Cả lõi lẫn viền đều topLeft → bottomRight = 135deg trên hình vuông.
    if len(re.findall(r'begin: Alignment\.topLeft,\s*end: Alignment\.bottomRight', t)) < 2:
        raise SyncError(f'{F_FAB}: gradient lõi/viền nút + không còn topLeft→bottomRight — sửa script')
    m = need(r'colors: \[\s*((?:Color\(0x\w{8}\),?\s*){2,})\],\s*stops: \[([\d.,\s]+)\]', t, F_FAB, 'gradient lõi nút +')
    core = [css_color(int(h, 16)) for h in re.findall(r'Color\(0x(\w{8})\)', m.group(1))]
    ex['fabCore'] = _grad('135deg', core, _stops(m.group(2)))
    m = need(r'colors: \[\s*(Colors\.white\.withValues\(alpha: [\d.]+\),\s*'
             r'(?:const Color\(0x\w{8}\)\.withValues\(alpha: [\d.]+\),?\s*)+)\],\s*stops: const \[([\d.,\s]+)\]',
             t, F_FAB, 'gradient viền sáng nút +')
    rim = []
    for c in re.finditer(r'(?:Colors\.white|Color\(0x(\w{8})\))\.withValues\(alpha: ([\d.]+)\)', m.group(1)):
        rim.append(css_color(int(c.group(1), 16) if c.group(1) else 0xFFFFFFFF, float(c.group(2))))
    ex['fabRim'] = _grad('135deg', rim, _stops(m.group(2)))
    ex['fabRimW'] = float(need(r'padding: const EdgeInsets\.all\(([\d.]+)\),\s*child: ClipOval', t, F_FAB,
                               'độ dày viền sáng').group(1))
    m = need(r'EdgeInsets\.only\(top: ([\d.]+), left: ([\d.]+), right: ([\d.]+)\),\s*height: ([\d.]+),', t, F_FAB,
             'khung vệt sáng đỉnh')
    ex['fabSpecBox'] = tuple(float(m.group(i)) for i in range(1, 5))  # top, left, right, height
    m = need(r'Colors\.white\.withValues\(alpha: ([\d.]+)\),\s*Colors\.white\.withValues\(alpha: ([\d.]+)\),\s*\]',
             t, F_FAB, 'màu vệt sáng đỉnh')
    ex['fabSpec'] = f'linear-gradient(180deg,{css_color(0xFFFFFFFF, float(m.group(1)))},{css_color(0xFFFFFFFF, float(m.group(2)))})'
    # Bóng: mỗi BoxShadow trong boxShadow: [...] → (màu sáng, màu tối, alpha sáng, alpha tối, blur, x, y).
    box = need(r'boxShadow: \[(.*?)\n\s*\],', t, F_FAB, 'boxShadow nút +').group(1)
    sh = []
    for chunk in re.split(r'BoxShadow\(', box)[1:]:
        cd = re.search(r'dark \? Colors\.(black|white) : const Color\(0x(\w{8})\)', chunk)
        if cd:
            light_c, dark_c = int(cd.group(2), 16), 0xFF000000 if cd.group(1) == 'black' else 0xFFFFFFFF
        else:
            c1 = re.search(r'Color\(\s*0x(\w{8}),?\s*\)', chunk)
            if not c1:
                raise SyncError(f'{F_FAB}: lớp bóng nút + không có màu đọc được')
            light_c = dark_c = int(c1.group(1), 16)
        a = re.search(r'alpha: dark \? ([\d.]+) : ([\d.]+)', chunk)
        b = re.search(r'blurRadius: ([\d.]+)', chunk)
        o = re.search(r'Offset\((-?[\d.]+), (-?[\d.]+)\)', chunk)
        if not (a and b and o):
            raise SyncError(f'{F_FAB}: lớp bóng nút + thiếu alpha/blurRadius/offset')
        sh.append((light_c, dark_c, float(a.group(2)), float(a.group(1)), b.group(1), o.group(1), o.group(2)))
    if len(sh) < 2:
        raise SyncError(f'{F_FAB}: không đọc được 2 lớp bóng nút + (đọc được {len(sh)})')
    ex['fabShadow'] = sh
    return ex


def parse_extras(src: Source, colors: dict[str, int]) -> dict:
    ex = {}
    t = src.read(F_LABEL)
    ex['labelFallback'] = int(need(r'static const fallback = Color\(0x(\w{8})\)', t, F_LABEL, 'fallback').group(1), 16)
    t = src.read(F_GLASS)
    m = need(r'Color\(0x(\w{8})\)\.withValues\(alpha: ([\d.]+)\)\s*:\s*Colors\.white\.withValues\(alpha: ([\d.]+)\)',
             t, F_GLASS, 'nền kính tối/sáng')
    ex['glassDark'] = (int(m.group(1), 16), float(m.group(2)))
    ex['glassLight'] = (0xFFFFFFFF, float(m.group(3)))
    m = need(r'Colors\.white\.withValues\(alpha: ([\d.]+)\)\s*:\s*OmniColors\.ink\.withValues\(alpha: ([\d.]+)\)',
             t, F_GLASS, 'viền kính')
    ex['edgeDark'] = (0xFFFFFFFF, float(m.group(1)))
    ex['edgeLight'] = (colors['ink'], float(m.group(2)))
    m = need(r'alpha: dark \? ([\d.]+) : \(opaque \? ([\d.]+) : ([\d.]+)\),\s*\),\s*blurRadius: opaque \? (\d+) : (\d+),\s*'
             r'offset: Offset\(0, opaque \? (\d+) : (\d+)\)', t, F_GLASS, 'bóng kính')
    ex['glassShadow'] = {k: m.group(i) for i, k in enumerate(
        ['dark', 'opaque', 'glass', 'blurOpaque', 'blurGlass', 'yOpaque', 'yGlass'], 1)}
    t = src.read(F_SEG)
    ex['darkThumb'] = int(need(r'_darkThumb = Color\(0x(\w{8})\)', t, F_SEG, '_darkThumb').group(1), 16)
    t = src.read(F_FAB)
    ex['fabSize'] = float(need(r'static const double size = ([\d.]+);', t, F_FAB, 'size').group(1))
    ex.update(parse_fab(t))
    t = src.read(F_BUBBLE)
    ex['chatInLight'] = int(need(r'const _inboundLight = Color\(0x(\w{8})\)', t, F_BUBBLE, '_inboundLight').group(1), 16)
    ex['bubbleRound'] = float(need(r'const round = Radius\.circular\(([\d.]+)\)', t, F_BUBBLE, 'bo bong bóng').group(1))
    m = need(r'tailBottom = Radius\.circular\(isLastInGroup \? ([\d.]+) : ([\d.]+)\)', t, F_BUBBLE, 'đuôi bong bóng')
    ex['bubbleTail'], ex['bubbleTailMid'] = float(m.group(1)), float(m.group(2))
    ex['bubbleMax'] = float(need(r'width \* ([\d.]+), (\d+)\)', t, F_BUBBLE, 'maxWidth bong bóng').group(1))
    m = need(r'EdgeInsets\.symmetric\(horizontal: (\d+), vertical: (\d+)\),\s*decoration: BoxDecoration\(\s*color: bubbleColor',
             t, F_BUBBLE, 'đệm bong bóng')
    ex['bubblePad'] = (float(m.group(1)), float(m.group(2)))
    t = src.read(F_COMPOSER)
    ex['composerRadius'] = float(need(r'Ô nhập bo (\d+)', t, F_COMPOSER, 'bo ô soạn').group(1))
    m = need(r'OmniColors\.ink\.withValues\(alpha: ([\d.]+)\),\s*Colors\.white\.withValues\(alpha: ([\d.]+)\)',
             t, F_COMPOSER, 'viền ô soạn')
    ex['composerEdge'] = (float(m.group(1)), float(m.group(2)))
    t = src.read(F_PARTS)
    m = need(r'onSurfaceVariant\.withValues\(alpha: dark \? ([\d.]+) : ([\d.]+)\)', t, F_PARTS, 'nền nút ⊕')
    ex['addBg'] = (float(m.group(2)), float(m.group(1)))
    return ex


# --------------------------------------------------------------- sinh CSS ----
def build_block(src: Source) -> str:
    C = parse_colors(src.read(F_COLORS))
    sp_text = src.read(F_SPACING)
    space = parse_doubles(sp_text, 'OmniSpacing', F_SPACING)
    radius = parse_doubles(sp_text, 'OmniRadius', F_SPACING)
    shadows = parse_shadows(sp_text)
    ty_text = src.read(F_TYPE)
    types = {**parse_type(ty_text, 'OmniType', ''), **parse_type(ty_text, 'OmniChatType', 'chat-')}
    dur, curves, icons = parse_motion(src.read(F_MOTION))
    tones = parse_solid_tones(src.read(F_TONES))
    ex = parse_extras(src, C)

    def c(name, alpha=None):
        if name not in C:
            raise SyncError(f'{F_COLORS}: thiếu OmniColors.{name}')
        return css_color(C[name], alpha)

    # chat* = bảng Zalo cũ (chatPrimary #0068FF…) — còn trong code nhưng là cờ đỏ, không đưa vào kit.
    raw = [f'--oc-{kebab(k)}:{css_color(v)}' for k, v in C.items() if not k.startswith('chat')]

    # Kit token → (Sáng, Tối). Tên bên phải là tên trong code.
    gs = ex['glassShadow']
    fab = ex['fabShadow']
    def px(v):
        return f'{_num(v)}px' if float(v) else '0'

    fab_l = ','.join(f'{px(x)} {px(y)} {px(b)} {css_color(lc, al)}' for lc, dc, al, ad, b, x, y in fab)
    fab_d = ','.join(f'{px(x)} {px(y)} {px(b)} {css_color(dc, ad)}' for lc, dc, al, ad, b, x, y in fab)
    sem = [
        ('canvas', c('background'), c('darkBackground'), 'nền trang'),
        ('card', c('card'), c('darkCard'), 'thẻ, nhóm, sheet (scheme.surface)'),
        ('fill', c('muted'), c('darkMuted'), 'rãnh, ô tìm, nút tròn xám'),
        ('fill2', c('controlBorder'), c('darkBorderInteractive'), 'thanh kéo, đoạn còn lại'),
        ('sep', c('divider'), c('darkBorder'), 'kẻ trong thẻ'),
        ('border', c('border'), c('darkBorder'), 'viền trang trí, kẻ thanh trên/dưới'),
        ('field-edge', c('borderInteractive'), c('darkBorderInteractive'), 'viền ô nhập'),
        ('ink', c('foreground'), c('darkForeground'), 'chữ chính; ĐANG CHỌN'),
        ('ink2', c('secondaryForeground'), c('darkMutedForeground'), 'chữ cấp 2'),
        ('muted', c('mutedForeground'), c('darkMutedForeground'), 'chữ phụ'),
        ('blue', c('primary'), c('darkPrimary'), 'chữ / icon nhấn (link, ‹)'),
        ('blue-fill', c('primary'), c('darkPrimaryFill'), 'nền nút chính, bong bóng gửi (nút +: --fab-*)'),
        ('on-blue', c('primaryForeground'), '#FFFFFF', 'chữ trên blue-fill'),
        ('blue-tint', c('accent'), c('darkAccent'), 'nền nhạt nhấn (OmniColors.accent)'),
        ('blue-ink', c('primaryPressed'), c('darkAccentForeground'), 'chữ trên blue-tint'),
        ('amber-tint', c('warningSoft'), c('darkWarningSoft'), 'nhãn cảnh báo'),
        ('amber-ink', c('warningText'), c('warningTextDark'), 'chữ cảnh báo'),
        ('red-tint', c('dangerSoft'), css_color(C['dangerTextDark'], 0.16), 'nhãn / chip số nguy'),
        ('red-ink', c('dangerText'), c('dangerTextDark'), 'chữ nguy'),
        ('green-ink', c('successText'), c('successTextDark'), 'chữ xong'),
        ('dot', c('attentionDot'), c('darkAttentionDot'), 'chấm đỏ điều hướng'),
        ('switch-on', c('switchOn'), c('darkSwitchOn'), 'công tắc bật'),
        ('thumb', '#FFFFFF', css_color(ex['darkThumb']), 'núm thanh chọn (OmniSegmented)'),
        ('tab-icon', c('tabInactiveIcon'), c('darkTabInactiveIcon'), 'icon tab chưa chọn'),
        ('tab-label', c('tabInactiveLabel'), c('darkTabInactiveLabel'), 'nhãn tab chưa chọn'),
        ('glass', css_color(*ex['glassLight']), css_color(*ex['glassDark']), 'kính: tab, thanh trên khi cuộn, chọn nhiều'),
        ('glass-edge', css_color(*ex['edgeLight']), css_color(*ex['edgeDark']), 'viền kính'),
        ('sheet', c('card'), c('darkCard'), 'sheet / menu / popover: nền ĐẶC'),
        ('scrim', 'rgba(0,0,0,.54)', 'rgba(0,0,0,.54)', 'lớp phủ showOmniSheet (Flutter mặc định)'),
        ('scrim-dialog', c('ink', 0.28), c('ink', 0.28), 'lớp phủ hộp thoại'),
        # Mốc giờ: kit dựng ĐỀ XUẤT theo luật chữ ≥ 4.5:1 → dùng `muted` của gói. Code `_DaySeparator`
        # (OmniLabelColors.fallback #8A95A8, 3,02:1 trên trắng) giữ ở day-stamp-now để vẽ cột "đang chạy".
        # Lệch C1: references/dong-nhat.md § Lệch.
        ('day-stamp', c('mutedForeground'), c('darkMutedForeground'), 'mốc giờ giữa hội thoại (đề xuất: muted)'),
        ('day-stamp-now', css_color(ex['labelFallback']), c('darkMutedForeground'), 'mốc giờ theo code (.th-day.now)'),
        ('thread-bg', c('card'), c('darkBackground'), 'nền màn hội thoại'),
        ('chat-in', css_color(ex['chatInLight']), c('darkMuted'), 'bong bóng nhận'),
        ('chat-out', c('primary'), c('darkPrimaryFill'), 'bong bóng gửi'),
        ('chat-quote-in', c('ink', 0.06), 'rgba(255,255,255,.06)', 'nền trích dẫn / tệp trong bong bóng nhận'),
        ('avatar-bg', c('avatarSurface'), c('darkAvatarSurface'), 'avatar chữ tắt (nền)'),
        ('avatar-fg', c('avatarForeground'), c('darkAvatarForeground'), 'avatar chữ tắt (chữ)'),
        ('add-bg', c('mutedForeground', ex['addBg'][0]), c('darkMutedForeground', ex['addBg'][1]), 'nút ⊕ ô soạn'),
        ('composer-edge', c('ink', ex['composerEdge'][0]), css_color(0xFFFFFFFF, ex['composerEdge'][1]), 'viền ô soạn'),
        ('shadow-group', shadows['groupLight'], shadows['groupDark'], 'OmniShadows.groupOf'),
        ('shadow-raised', shadows['raised'],
         f'0 {gs["yOpaque"]}px {gs["blurOpaque"]}px rgba(0,0,0,{_num(gs["dark"])})', 'menu, popover (nền đặc)'),
        ('shadow-sheet', shadows['sheet'], shadows['sheet'], 'sheet'),
        ('shadow-glass', f'0 {gs["yGlass"]}px {gs["blurGlass"]}px rgba(0,0,0,{_num(gs["glass"])})',
         f'0 {gs["yGlass"]}px {gs["blurGlass"]}px rgba(0,0,0,{_num(gs["dark"])})', 'bóng viên kính'),
        ('shadow-fab', fab_l, fab_d, 'nút + Cobalt 3D: bóng xanh loang + bóng tối sát (D15)'),
    ]
    tone_names = {'blue': 'blue', 'red': 'red', 'orange': 'orange', 'violet': 'violet', 'teal': 'teal',
                  'sky': 'sky', 'neutral': 'neutral'}
    fixed = []
    for hue, (a, b) in tones.items():
        n = tone_names.get(hue, hue)
        fixed += [f'--tone-{n}-1:{css_color(a)}', f'--tone-{n}-2:{css_color(b)}']
    for k, v in space.items():
        fixed.append(f'--sp-{kebab(k)}:{_num(v)}px')
    for k, v in radius.items():
        fixed.append(f'--r-{kebab(k)}:{_num(v)}px')
    for k, v in icons.items():
        fixed.append(f'--ic-{kebab(k)}:{_num(v)}px')
    for k, v in dur.items():
        fixed.append(f'--dur-{kebab(k)}:{v}ms')
    for k, v in curves.items():
        fixed.append(f'--ease-{kebab(k)}:cubic-bezier({",".join(_num(x) for x in v)})')
    for k, t in types.items():
        style = 'italic ' if t['italic'] else ''
        fixed.append(f'--t-{k}:{style}{t["weight"]} {_num(t["size"])}px/{_num(round(t["height"], 4))} var(--font)')
        if t['ls']:
            fixed.append(f'--t-{k}-ls:{_num(round(t["ls"] / t["size"], 4))}em')
    fixed += [
        f'--fab-size:{_num(ex["fabSize"])}px',
        f'--fab-core:{ex["fabCore"]}', f'--fab-rim:{ex["fabRim"]}', f'--fab-rim-w:{_num(ex["fabRimW"])}px',
        f'--fab-spec:{ex["fabSpec"]}', f'--fab-spec-top:{_num(ex["fabSpecBox"][0])}px',
        f'--fab-spec-x:{_num(ex["fabSpecBox"][1])}px', f'--fab-spec-h:{_num(ex["fabSpecBox"][3])}px',
        f'--bubble-r:{_num(ex["bubbleRound"])}px', f'--bubble-tail:{_num(ex["bubbleTail"])}px',
        f'--bubble-tail-mid:{_num(ex["bubbleTailMid"])}px', f'--bubble-max:{_num(ex["bubbleMax"] * 100)}%',
        f'--bubble-pad:{_num(ex["bubblePad"][1])}px {_num(ex["bubblePad"][0])}px',
        f'--composer-r:{_num(ex["composerRadius"])}px',
    ]

    def lines(items, indent='  '):
        out, row = [], []
        for it in items:
            row.append(it)
            if sum(len(x) + 1 for x in row) > 110:
                out.append(indent + ';'.join(row) + ';')
                row = []
        if row:
            out.append(indent + ';'.join(row) + ';')
        return '\n'.join(out)

    light = [f'--a-{k}:{l}' for k, l, d, _ in sem]
    dark = [f'--a-{k}:{d}' for k, l, d, _ in sem]
    legend = '\n'.join(f'   --a-{k:<14}{why}' for k, l, d, why in sem)
    stamp = _dt.date.today().isoformat()
    return f"""{START}
/* SINH BỞI scripts/sync-kit-tokens.py ({stamp}) — ĐỪNG SỬA TAY khối này; code đổi thì chạy lại script.
   Nguồn: {src.label}
   File: {', '.join(Path(f).name for f in FILES)}
   --oc-*  = OmniColors nguyên bản · --a-* = vai trong kit (Sáng/Tối) · --t-* = OmniType / OmniChatType
   --sp-* OmniSpacing · --r-* OmniRadius · --ic-* OmniIconSize · --dur-* / --ease-* OmniDuration / OmniCurves
   --tone-<sắc>-1/2 = OmniFeatureTones.solid (ô Ứng dụng, giống nhau Sáng/Tối)
{legend} */
:root{{
{lines(raw)}
{lines(fixed)}
{lines(light)}
}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{
{lines(dark)}
  color-scheme:dark;
}}}}
:root[data-theme="dark"]{{
{lines(dark)}
  color-scheme:dark;
}}
{END}"""


def main() -> int:
    for stream in (sys.stdout, sys.stderr):  # console Windows cp1252 không in được tiếng Việt
        try:
            stream.reconfigure(encoding='utf-8', errors='replace')
        except (AttributeError, ValueError):
            pass
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--repo', default=DEFAULT_REPO, help='kho omni-flow-app (mặc định %(default)s hoặc $VIOMNI_APP_REPO)')
    ap.add_argument('--ref', default='origin/main')
    ap.add_argument('--src', help='đọc file từ thư mục này thay vì git show')
    ap.add_argument('--fetch', action='store_true', help='git fetch trước khi đọc')
    ap.add_argument('--css', default=str(KIT_CSS), help='file kit.css (mặc định ../kit/kit.css cạnh script)')
    ap.add_argument('--check', action='store_true', help='chỉ so sánh, lệch thì thoát 1')
    args = ap.parse_args()
    try:
        block = build_block(Source(args))
    except (SyncError, subprocess.CalledProcessError) as e:
        print('LỖI:', e, file=sys.stderr)
        return 2
    css_path = Path(args.css)
    css = css_path.read_text(encoding='utf8')
    i, j = css.find(START), css.find(END)
    if i < 0 or j < i:
        print(f'LỖI: {css_path} thiếu cặp dấu {START} … {END}', file=sys.stderr)
        return 2
    old = css[i:j + len(END)]
    strip = lambda s: re.sub(r'SINH BỞI scripts/sync-kit-tokens\.py \([\d-]+\)', '', s)
    if strip(old) == strip(block):
        print('kit.css đã khớp code:', block.split('\n')[2].strip())
        return 0
    if args.check:
        print('LỆCH: kit.css chưa khớp code — chạy lại không có --check', file=sys.stderr)
        return 1
    css_path.write_text(css[:i] + block + css[j + len(END):], encoding='utf8', newline='\n')
    n = block.count('--')
    print(f'Đã ghi {n} biến vào {css_path}')
    print(block.split('\n')[2].strip())
    return 0


if __name__ == '__main__':
    sys.exit(main())
