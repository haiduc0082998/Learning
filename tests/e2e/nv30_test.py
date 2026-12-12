"""E2E: Ngữ văn – Bộ 30 đề cuối HKI: lối vào, danh sách + lọc, trang đề, không chép văn bản, ô dán văn bản, đáp án, ngân hàng."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8793','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8793/index.html'
data=open(os.path.join(ROOT,'nv30-data.js')).read()
ok('Thầy hiệu trưởng từ trong văn phòng bước ra' not in data and 'Nó là chiếc cặp duy nhất trên đời này' not in data,'không chép truyện có bản quyền (đề 01)')
ok('Một đám cưới là một trong những truyện ngắn xuất sắc nhất' not in data,'không chép văn bản đọc hiểu (đề 01)')
ok(not any(x in data for x in ['0,25 điểm)','– 4,0 điểm']),'đã bỏ biểu điểm')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#ngu-van');pg.wait_for_timeout(800)
    ok(pg.locator('#ngu-van a[href="#nv30"]').count()==1 and pg.locator('#ngu-van a[href="#nv-ck1"]').count()==1,'lối vào 30 đề (và Ôn tập CK I vẫn còn)')
    pg.click('#ngu-van a[href="#nv30"]');pg.wait_for_timeout(300)
    ok(pg.locator('#nv30 .nhcard').count()==30,'30 đề')
    pg.click('#nv30 [data-k30="Bi kịch"]');ok(pg.locator('#nv30 .nhcard:visible').count()==10,'lọc bi kịch: 10')
    pg.click('#nv30 [data-k30=""]');pg.click('#nv30 a[href="#nv30-01"]');pg.wait_for_timeout(300)
    t=pg.inner_text('#nv30-01')
    ok(pg.is_visible('#nv30-01') and 'Xác định luận đề' in t and 'Nguyễn Đăng Mạnh' in t,'trang đề 01: câu hỏi + nguồn')
    ok(pg.locator('#nv30-01 .cau').count()==6,'6 câu đọc hiểu')
    pg.click('#nv30-01-c1 summary');ok('Luận đề' in pg.inner_text('#nv30-01-c1'),'đáp án câu 1')
    pg.click('#nv30-01-v summary:has-text("Hướng dẫn chấm")');ok('Mở bài' in pg.inner_text('#nv30-01-v'),'dàn ý phần viết')
    pg.click('#nv30-01-vb summary');pg.fill('textarea[data-k="nv30-01-vb"]','văn bản thử');pg.fill('textarea[data-k="nv30-01-c1"]','trả lời thử')
    pg.fill('textarea[data-k="nv30-01-v"]','một hai ba bốn năm');pg.wait_for_timeout(200);ok('5 chữ' in pg.inner_text('#nv30-01-v'),'đếm chữ bài viết')
    pg.reload();pg.wait_for_timeout(800);ok(pg.input_value('textarea[data-k="nv30-01-vb"]')=='văn bản thử' and pg.input_value('textarea[data-k="nv30-01-c1"]')=='trả lời thử','văn bản dán + câu trả lời được lưu')
    pg.goto(U+'#nv30');pg.wait_for_timeout(300);ok('2/7 đã làm' in pg.inner_text('#nv30 a[href="#nv30-01"]'),'tiến độ đề')
    pg.goto(U+'#nv30-23');pg.wait_for_timeout(300);ok('Romeo' in pg.inner_text('#nv30-23') and 'tin giả' in pg.inner_text('#nv30-23'),'đề 23 bi kịch + NLXH')
    pg.goto(U+'#ngan-hang');pg.wait_for_timeout(400);pg.fill('#ngan-hang .nhq','Romeo Juliet');pg.wait_for_timeout(300);n=pg.locator('#ngan-hang .nhrow').count();ok(n>=3,f'ngân hàng tìm “Romeo Juliet”: {n}')
    r=pg.locator('#ngan-hang .nhrow').first;r.locator('summary').click();pg.wait_for_timeout(200);href=r.locator('a.btn').get_attribute('href');ok(href.startswith('#nv30-23'),'Làm bài → trỏ về trang đề')
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#nv30-05');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'nv30-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
