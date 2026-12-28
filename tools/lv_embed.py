"""Tạo lv/lv-embed.css: CSS của LearnVerse (ELW) chỉ áp dụng trong <div id="lv-root"> khi chạy trong Sổ ôn tập.
Chạy lại mỗi khi sửa lv/CSS/style.css:  python3 tools/lv_embed.py
Quy tắc: :root / html / body → #lv-root; [data-theme…] đầu bộ chọn → #lv-root[data-theme…];
mọi bộ chọn khác → "#lv-root <bộ chọn>". @keyframes đổi tên thêm tiền tố lv-. Dùng lại bộ phân tích CSS của tools/ilow_embed.py."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from ilow_embed import strip_comments, split_top, parse_block
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'lv', 'CSS', 'style.css')
OUT = os.path.join(ROOT, 'lv', 'lv-embed.css')
P = '#lv-root'

def scope_sel(sel):
    sel = sel.strip()
    if not sel:
        return sel
    m = re.match(r'^(:root|html|body)((?:[.\[][^\s>+~]*)?)(.*)$', sel)
    if m:
        return P + (m.group(2) or '') + m.group(3)
    if sel.startswith('[data-theme'):
        m = re.match(r'^((?:\[[^\]]*\])+)(.*)$', sel)
        return P + m.group(1) + m.group(2)
    return P + ' ' + sel

def emit(items):
    out = []
    for pre, body in items:
        if body is None:
            if not pre.startswith('@import') and not pre.startswith('@charset'):
                out.append(pre + ';')
            continue
        if isinstance(body, list):
            out.append(pre + '{' + emit(body) + '}')
        elif pre.startswith('@keyframes') or pre.startswith('@-webkit-keyframes'):
            out.append(pre.split()[0] + ' lv-' + pre.split(None, 1)[1].strip() + '{' + body + '}')
        elif pre.startswith('@font-face') or pre.startswith('@page'):
            out.append(pre + '{' + body + '}')
        else:
            out.append(','.join(scope_sel(x) for x in split_top(pre)) + '{' + body + '}')
    return '\n'.join(out)

def main():
    src = strip_comments(open(SRC, encoding='utf-8').read())
    kf = set(re.findall(r'@(?:-webkit-)?keyframes\s+([\w-]+)', src))
    items, _ = parse_block(src + '}', 0)
    css = emit(items)
    for nm in sorted(kf, key=len, reverse=True):
        css = re.sub(r'(animation(?:-name)?\s*:[^;}]*?)\b' + re.escape(nm) + r'\b', lambda m: m.group(1) + 'lv-' + nm, css)
    head = ('/* TỰ SINH bởi tools/lv_embed.py từ lv/CSS/style.css – đừng sửa tay. */\n'
            f'{P}{{display:block;position:relative;isolation:isolate;border-radius:16px;overflow:hidden;min-height:50vh}}\n')
    tail = ('\n/* Trong Sổ ôn tập: LearnVerse tách thành các trang riêng → ẩn thanh trên, thanh bên của LearnVerse (đã có menu Khóa học) */\n'
            f'{P} .topbar,{P} .sidebar,{P} .bottom-nav{{display:none!important}}\n'
            f'{P} .layout{{display:block!important;min-height:0!important}}\n'
            f'{P} .content{{padding:14px!important;max-width:none!important;margin:0!important}}\n'
            f'{P} .mod-head{{margin-top:0}}\n'
            f'{P}{{min-height:50vh!important}}\n')
    open(OUT, 'w', encoding='utf-8').write(head + css + tail)
    print('đã ghi', os.path.relpath(OUT, ROOT), len(css), 'ký tự,', len(kf), 'keyframes')

if __name__ == '__main__':
    main()
