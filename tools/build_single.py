"""Dựng bản 1 file: nhúng mọi <script src="…"> cục bộ vào index.html.
Chạy: python3 tools/build_single.py [đường_dẫn_ra]  (mặc định so-on-tap.html)"""
import re, sys, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, 'so-on-tap.html')
s = open(os.path.join(root, 'index.html'), encoding='utf-8').read()
def inline(m):
    js = open(os.path.join(root, m.group(1)), encoding='utf-8').read().replace('</script', '<\\/script')
    return '<script>\n' + js + '\n</script>'
# bộ hình trợ lý tải động trên web; bản 1 file nhúng sẵn
if 'ui/troly-skins.js' not in s: s = s.replace('<script src="ui/troly.js"></script>', '<script src="ui/troly-skins.js"></script>\n<script src="ui/troly.js"></script>', 1)
res = re.sub(r'<script src="([\w./-]+\.js)"></script>', inline, s)
assert '<script src=' not in res, 'còn script chưa nhúng'
open(out, 'w', encoding='utf-8').write(res)
print(out, len(res))
