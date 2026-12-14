"""E2E: 7 đề tham khảo cuối kì I Toán 9 – danh sách, trang đề, hình, lời giải, tự lưu."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8780','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8780/index.html#de-thi');pg.wait_for_timeout(800)
    ok(pg.locator('#ck1-list a.tile').count()==8,'8 đề trong Đề ôn thi')
    for i in range(1,8):
        v=f'#ck1-0{i}';pg.goto(f'http://localhost:8780/index.html{v}');pg.wait_for_timeout(150);ok(pg.is_visible(v) and pg.locator(v+' section.cau').count()==6,f'đề 0{i}: 6 bài')
    pg.evaluate("document.querySelectorAll('[id^=ck1-] .ck1img').forEach(i=>i.loading='eager')");pg.wait_for_timeout(800);ok(pg.evaluate("[...document.querySelectorAll('[id^=ck1-] .ck1img')].every(i=>i.complete&&i.naturalWidth>50)"),'hình hiển thị')
    pg.goto('http://localhost:8780/index.html#ck1-05');pg.wait_for_timeout(200);pg.click('#ck1-05-b4 summary');ok('512 (cm²)' in pg.inner_text('#ck1-05-b4'),'lời giải đề 05 câu 4')
    ok(pg.locator('#ck1-05-b1 .fr').count()>=2,'phân số hiển thị dạng phân số')
    pg.fill('#ck1-05 textarea[data-k="ck1-05-b1"]','A = 2/(x-1)');pg.reload();pg.wait_for_timeout(700);ok(pg.input_value('#ck1-05 textarea[data-k="ck1-05-b1"]')=='A = 2/(x-1)','bài làm tự lưu')
    pg.keyboard.press('/');pg.keyboard.type('hai dang 42');pg.wait_for_timeout(400);ok('Đề 05' in pg.inner_text('#cmdl') or 'hải đăng' in pg.inner_text('#cmdl').lower(),'tìm kiếm thấy đề');pg.keyboard.press('Escape')
    pg.set_viewport_size({'width':390,'height':844});pg.goto('http://localhost:8780/index.html#ck1-04');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'ck1-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
