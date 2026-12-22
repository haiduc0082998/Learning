"""Tạo ilow/ilow-embed.css: CSS của ILOW chỉ áp dụng trong <div id="ilow-root"> khi ILOW chạy bên trong Sổ ôn tập.
Chạy lại mỗi khi sửa ilow/assets/css/style.css:  python3 tools/ilow_embed.py
Quy tắc: :root / html / body → #ilow-root (giữ class, thuộc tính đi kèm); [data-…] đầu bộ chọn → #ilow-root[data-…];
mọi bộ chọn khác → "#ilow-root <bộ chọn>". @keyframes được đổi tên thêm tiền tố ilow- để không trùng với Learning."""
import os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'ilow', 'assets', 'css', 'style.css')
OUT = os.path.join(ROOT, 'ilow', 'ilow-embed.css')
P = '#ilow-root'

def strip_comments(s):
    return re.sub(r'/\*.*?\*/', '', s, flags=re.S)

def scope_sel(sel):
    sel = sel.strip()
    if not sel:
        return sel
    m = re.match(r'^(:root|html|body)((?:[.\[:#][^\s>+~]*)?)(.*)$', sel)
    if m:
        rest = m.group(2) or ''
        if rest.startswith(':') and not rest.startswith(':not') and m.group(1) == ':root':
            pass
        return P + rest + m.group(3)
    if sel.startswith('['):
        m = re.match(r'^((?:\[[^\]]*\])+)(.*)$', sel)
        return P + m.group(1) + m.group(2)
    if sel.startswith('*'):
        return P + ' ' + sel
    return P + ' ' + sel

def split_top(s, ch=','):
    out, depth, cur = [], 0, ''
    for c in s:
        if c in '([':
            depth += 1
        elif c in ')]':
            depth -= 1
        if c == ch and depth == 0:
            out.append(cur); cur = ''
        else:
            cur += c
    out.append(cur)
    return out

def parse_block(s, i):
    """Trả về (danh sách mục, vị trí sau '}') – mục là (prelude, body|list)."""
    items = []
    n = len(s)
    while i < n:
        while i < n and s[i] in ' \t\r\n;':
            i += 1
        if i >= n or s[i] == '}':
            return items, i + 1
        j = i
        depth = 0
        while j < n and not (s[j] in '{;' and depth == 0):
            if s[j] == '(':
                depth += 1
            elif s[j] == ')':
                depth -= 1
            j += 1
        prelude = s[i:j].strip()
        if j >= n:
            break
        if s[j] == ';':
            items.append((prelude, None)); i = j + 1; continue
        if prelude.startswith('@media') or prelude.startswith('@supports') or prelude.startswith('@layer') or prelude.startswith('@container'):
            sub, i = parse_block(s, j + 1)
            items.append((prelude, sub))
        else:
            k = j + 1; d = 1
            while k < n and d:
                if s[k] == '{':
                    d += 1
                elif s[k] == '}':
                    d -= 1
                k += 1
            items.append((prelude, s[j + 1:k - 1]))
            i = k
    return items, i

def emit(items, kf):
    out = []
    for pre, body in items:
        if body is None:
            if not pre.startswith('@import') and not pre.startswith('@charset'):
                out.append(pre + ';')
            continue
        if isinstance(body, list):
            out.append(pre + '{' + emit(body, kf) + '}')
        elif pre.startswith('@keyframes') or pre.startswith('@-webkit-keyframes'):
            name = pre.split(None, 1)[1].strip()
            out.append(pre.split()[0] + ' ilow-' + name + '{' + body + '}')
        elif pre.startswith('@font-face') or pre.startswith('@page'):
            out.append(pre + '{' + body + '}')
        else:
            sels = ','.join(scope_sel(x) for x in split_top(pre))
            out.append(sels + '{' + body + '}')
    return '\n'.join(out)

def rename_anim(css, names):
    for nm in sorted(names, key=len, reverse=True):
        css = re.sub(r'(animation(?:-name)?\s*:[^;}]*?)\b' + re.escape(nm) + r'\b', lambda m: m.group(1) + 'ilow-' + nm, css)
    return css

def main():
    src = strip_comments(open(SRC, encoding='utf-8').read())
    kf = set(re.findall(r'@(?:-webkit-)?keyframes\s+([\w-]+)', src))
    items, _ = parse_block(src + '}', 0)
    css = emit(items, kf)
    css = rename_anim(css, kf)
    head = ('/* TỰ SINH bởi tools/ilow_embed.py từ ilow/assets/css/style.css – đừng sửa tay. */\n'
            f'{P}{{display:block;position:relative;isolation:isolate;background:var(--bg-body);color:var(--text);font-family:"Be Vietnam Pro","Noto Sans",system-ui,sans-serif;border-radius:16px;overflow:hidden;min-height:70vh}}\n'
            )
    tail = (f'\n/* Trong Sổ ôn tập: thanh trên của ILOW không dính đầu màn hình (tránh chồng lên thanh menu Learning) */\n'
            f'{P} > header{{position:relative!important;top:auto!important;z-index:2}}\n'
            '/* ILOW tách thành các trang riêng của Learning: bỏ logo, menu và thanh dưới của ILOW (đã có menu Khóa học), chỉ giữ hàng nút công cụ */\n'
            f'{P}.il-split > header{{justify-content:flex-end;padding:8px 12px;min-height:0;background:transparent;border:0;box-shadow:none}}\n'
            f'{P}.il-split > header .logo,{P}.il-split > header .nav,{P}.il-split .tabbar,{P}.il-split #portal-section{{display:none!important}}\n'
            f'{P}.il-split{{border-radius:16px;min-height:50vh}}\n')
    open(OUT, 'w', encoding='utf-8').write(head + css + tail)
    print('đã ghi', os.path.relpath(OUT, ROOT), len(css), 'ký tự,', len(kf), 'keyframes')

if __name__ == '__main__':
    main()
