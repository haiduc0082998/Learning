"""E2E: bộ Ôn tập lớp 9 (on-tap-lop9.js, lấy từ bản claude.ai) – 26 trang, danh sách ở Đề ôn thi, ảnh gốc thiếu được ẩn gọn."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8812','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8812/index.html#ot9-list');pg.wait_for_timeout(2000)
    ids=pg.evaluate("[...document.querySelectorAll('.view')].map(v=>v.id).filter(i=>i.startsWith('ot9-'))");ok(len(ids)==26,'26 trang Ôn tập lớp 9')
    ok(pg.locator('#ot9-list a').count()>=26,'danh sách trong Đề ôn thi')
    pg.goto('http://localhost:8812/index.html#ot9-van-1');pg.wait_for_timeout(800);pg.evaluate("document.querySelectorAll('#ot9-van-1 .ot-gal img').forEach(i=>i.loading='eager')");pg.wait_for_timeout(1500)
    ok(pg.evaluate("[...document.querySelectorAll('#ot9-van-1 .ot-gal img')].some(i=>i.naturalWidth>0)"),'ảnh gốc có sẵn hiển thị')
    ok(pg.evaluate("[...document.querySelectorAll('#ot9-van-1 .ot-gal img')].every(i=>i.naturalWidth>0||(i.closest('a')||i).hidden)"),'ảnh thiếu được ẩn')
    ok(pg.evaluate('document.documentElement.scrollWidth')==390,'điện thoại không tràn');ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
