"""E2E: Ngữ văn 9 – Ôn tập cuối kì I: lối vào trong tab Ngữ văn, dàn ý, kiến thức, bài tập luyện, ngân hàng."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8790','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8790/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#ngu-van');pg.wait_for_timeout(800)
    ok(pg.locator('#ngu-van a[href="#nv-ck1"]').count()==1,'lối vào Ôn tập cuối kì I trong Ngữ văn')
    ok(pg.locator('#ngu-van a[href="#nv-kttx3"]').count()==1 and pg.locator('#ngu-van a[href="#nv-tho"]').count()>=1,'nội dung Ngữ văn cũ vẫn còn')
    pg.click('#ngu-van a[href="#nv-ck1"]');pg.wait_for_timeout(300)
    t=pg.inner_text('#nv-ck1')+pg.evaluate("document.getElementById('nv-ck1').textContent")
    for w in ['Truyện truyền kì','song thất lục bát','gặp gỡ – lưu lạc – đoàn tụ','Điệp thanh','Chơi chữ','Lời dẫn trực tiếp','Nghị luận xã hội','Đầu lòng hai ả tố nga','bì bạch','Chị lấy cho em cái nón','Tường đông ong bướm','Luận điểm 2','luận đề']:ok(w in t,'có mục: '+w)
    pg.click('#nv-ck1 summary:has-text("Ảnh bảng")');ok(pg.evaluate("[...document.querySelectorAll('#nv-ck1-dy img')].length==6"),'6 ảnh bảng')
    ok(pg.locator('#nv-ck1-luyen .nhcard').count()==24,'24 câu luyện')
    pg.click('#nv-ck1-luyen [data-bd="Chơi chữ"]');ok(pg.locator('#nv-ck1-luyen .nhcard').count()==4,'lọc dạng chơi chữ')
    pg.goto(U+'#nh-nv-05');pg.wait_for_timeout(300);ok(pg.is_visible('#nh-nv-05') and 'Ôn tập cuối kì I' in pg.inner_text('#nh-nv-05 .back'),'trang luyện thuộc Ngữ văn')
    pg.click('#nh-nv-05 .nhopt[data-i="0"]');ok('Đúng rồi' in pg.inner_text('#nh-nv-05 .nhres'),'trắc nghiệm luật lục bát')
    pg.goto(U+'#nh-nv-tl1');pg.wait_for_timeout(300);pg.click('#nh-nv-tl1 summary');ok('hôm sau' in pg.inner_text('#nh-nv-tl1'),'tự luận lời dẫn')
    pg.goto(U+'#ngan-hang');pg.wait_for_timeout(400);pg.click('#ngan-hang [data-nm="Ngữ văn"]');ok(pg.locator('#ngan-hang .nhrow').count()==234+pg.evaluate("(window.L2_BAINHAP||[]).filter(b=>b.mon==='Ngữ văn').reduce((a,b)=>a+b.q.length,0)"),'ngân hàng có môn Ngữ văn (gồm 30 đề)')
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#nv-ck1');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'nvck1-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
