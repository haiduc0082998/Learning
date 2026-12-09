"""E2E: Ngân hàng bài tập (Toán) – mục riêng trong khóa Toán, 16 bài toán thực tế, lọc theo dạng, mỗi bài một trang, hình, lời giải, tự lưu, đường dẫn cũ, điện thoại."""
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
    ok(pg.locator('#tt-list').count()==0,'không còn nằm trong Đề ôn thi')
    pg.click('#khbtn' if pg.locator('#khbtn').count() else 'text=Khóa học');pg.wait_for_timeout(200)
    ok('Ngân hàng bài tập' in pg.inner_text('#tabs'),'có mục Ngân hàng bài tập trong khóa Toán')
    pg.goto(U+'#ngan-hang');pg.wait_for_timeout(400)
    ok(pg.is_visible('#ngan-hang') and pg.locator('#ngan-hang .nhcard').count()==16,'16 bài trong ngân hàng')
    pg.click('#ngan-hang [data-nh="cd"]');ok(pg.locator('#ngan-hang .nhcard').count()==2,'lọc dạng chuyển động')
    pg.click('#ngan-hang [data-nh="dt"]');ok(pg.locator('#ngan-hang .nhcard').count()==7,'lọc dạng diện tích')
    pg.click('#ngan-hang [data-nh=""]');pg.click('#ngan-hang a[href="#tt-hki-b6"]');pg.wait_for_timeout(300)
    ok(pg.is_visible('#tt-hki-b6') and not pg.is_visible('#tt-hki-b7'),'mỗi bài một trang')
    pg.locator('#tt-hki-b6 .ck1img').scroll_into_view_if_needed();pg.wait_for_timeout(200)
    ok(pg.evaluate("(()=>{const i=document.querySelector('#tt-hki-b6 .ck1img');return i.complete&&i.naturalWidth>100})()"),'hình hiển thị')
    for j,t in [(1,'30 m'),(3,'200 chiếc'),(6,'1,5 dm'),(7,'AB = 60 km'),(11,'128 (cm³)'),(16,'dài 20 m')]:
        pg.goto(U+f'#tt-hki-b{j}');pg.wait_for_timeout(150);pg.click(f'#tt-hki-b{j} summary');ok(t in pg.inner_text(f'#tt-hki-b{j}'),f'lời giải bài {j}')
    pg.goto(U+'#tt-hki-b2');pg.wait_for_timeout(200);pg.fill('textarea[data-k="tt-hki-b2"]','x = 5');pg.reload();pg.wait_for_timeout(700);ok(pg.input_value('textarea[data-k="tt-hki-b2"]')=='x = 5','bài làm tự lưu')
    pg.goto(U+'#ngan-hang');pg.wait_for_timeout(300);ok('đã làm' in pg.inner_text('#ngan-hang a[href="#tt-hki-b2"]'),'bài đã làm có dấu ✓')
    pg.goto(U+'#tt-hki');pg.wait_for_timeout(500);ok(pg.is_visible('#ngan-hang'),'đường dẫn cũ #tt-hki chuyển về ngân hàng')
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#ngan-hang');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'nganhang-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
