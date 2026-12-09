"""E2E: Sổ tay LTTĐ trong tab C++ – mục lục 30 chương, trang chương, code mẫu, lời giải CSES, đánh dấu học xong, điện thoại."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8782','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8782/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#cpp');pg.wait_for_timeout(800)
    ok(pg.locator('#cph a.cphcard').count()==30,'30 chương trong mục lục')
    ok(pg.locator('#cpp .cppcard').count()>=4,'bài trên lớp vẫn còn')
    pg.click('#cph a[href="#cph-07"]');pg.wait_for_timeout(300)
    ok(pg.is_visible('#cph-07') and 'Quy hoạch động' in pg.inner_text('#cph-07 h1'),'mở chương 7')
    ok(pg.locator('#cph-07 .cphbai').count()==5,'chương 7 có 5 bài')
    ok(pg.locator('#cph-07 .cppcode .kw').count()>5,'code được tô màu')
    pg.click('#cph-07-b5 summary');ok('d[i - 1][j - 1]' in pg.inner_text('#cph-07-b5'),'lời giải Edit Distance')
    ok(pg.get_attribute('#cph-07-b1 h3 a','href')=='https://cses.fi/problemset/task/1633','liên kết CSES')
    pg.check('#cph-07 [data-cphdone]');pg.reload();pg.wait_for_timeout(800)
    ok('1/30' in pg.inner_text('#cph') and pg.locator('#cph a.cphcard.ok').count()==1,'đánh dấu học xong được lưu')
    pg.goto(U+'#cph-30');pg.wait_for_timeout(300);ok(pg.is_visible('#cph-30') and 'Chương 29' in pg.inner_text('#cph-30 .pn'),'chương 30, liên kết chương trước')
    pg.goto(U+'#cph');pg.wait_for_timeout(400);ok(pg.is_visible('#cpp') and pg.is_visible('#cph'),'liên kết #cph mở tab C++')
    pg.keyboard.press('/');pg.keyboard.type('Dijkstra');pg.wait_for_timeout(500);ok('Đường đi ngắn nhất' in pg.inner_text('#cmdl') or 'Shortest' in pg.inner_text('#cmdl'),'tìm kiếm thấy chương');pg.keyboard.press('Escape')
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#cph-13');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'cph-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
