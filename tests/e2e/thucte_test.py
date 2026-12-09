"""E2E: Toán thực tế ôn HKI – danh sách trong Đề ôn thi, trang 17 bài, hình, lời giải, tự lưu, điện thoại."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8781','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8781/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#de-thi');pg.wait_for_timeout(800)
    ok(pg.locator('#tt-list a.tile').count()==1,'thẻ Toán thực tế trong Đề ôn thi')
    pg.goto(U+'#tt-hki');pg.wait_for_timeout(300)
    ok(pg.is_visible('#tt-hki') and pg.locator('#tt-hki section.cau').count()==17,'17 bài')
    for k in range(9):pg.locator('#tt-hki .ck1img').nth(k).scroll_into_view_if_needed();pg.wait_for_timeout(80)
    ok(pg.locator('#tt-hki .ck1img').count()==9 and pg.evaluate("[...document.querySelectorAll('#tt-hki .ck1img')].every(i=>i.complete&&i.naturalWidth>100)"),'9 hình hiển thị')
    for j,t in [(1,'30 m'),(3,'200 chiếc'),(6,'1,5 dm'),(7,'AB = 60 km'),(11,'128 (cm³)'),(16,'dài 20 m')]:
        pg.click(f'#tt-hki-b{j} summary');ok(t in pg.inner_text(f'#tt-hki-b{j}'),f'lời giải bài {j}')
    pg.fill('textarea[data-k="tt-hki-b2"]','x = 5');pg.reload();pg.wait_for_timeout(700);ok(pg.input_value('textarea[data-k="tt-hki-b2"]')=='x = 5','bài làm tự lưu')
    pg.goto(U+'#tt-hki-b9');pg.wait_for_timeout(400);ok(pg.is_visible('#tt-hki'),'liên kết thẳng tới một bài')
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#tt-hki');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'thucte-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
