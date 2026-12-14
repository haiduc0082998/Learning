"""E2E: KHTN 9 – Ôn tập cuối kì I: lối vào trong tab KHTN, 6 chương + hóa trị, bài tập luyện, ngân hàng, điện thoại."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8792','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8792/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#hoa-hoc');pg.wait_for_timeout(800)
    ok(pg.locator('#hoa-hoc a[href="#khtn-ck1"]').count()==1,'lối vào Ôn tập cuối kì I trong KHTN')
    ok(pg.locator('#hoa-hoc #khtn-mon').count()==1 and pg.locator('#hoa-hoc .gamecall').count()==1,'nội dung KHTN cũ vẫn còn')
    pg.click('#hoa-hoc a[href="#khtn-ck1"]');pg.wait_for_timeout(300)
    t=pg.inner_text('#khtn-ck1')
    for w in ['W_đ = ½mv²','sin i_gh','f = L/4','G = 25/f','R_tđ = R₁ + R₂','3,6·10⁶ J','Dòng điện cảm ứng','K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au','phosphate']:ok(w in t,'có: '+w)
    ok(pg.locator('#khtn-ck1 section.cppsec').count()==8,'6 chương + hóa trị + bài tập')
    ok(pg.locator('#khtn-ck1-luyen .nhcard').count()==31,'31 câu luyện')
    pg.click('#khtn-ck1-luyen [data-bd="Kim loại"]');ok(pg.locator('#khtn-ck1-luyen .nhcard').count()==5,'lọc dạng kim loại')
    pg.goto(U+'#nh-kh-17');pg.wait_for_timeout(300);ok(pg.is_visible('#nh-kh-17') and 'KHTN' in pg.inner_text('#nh-kh-17 .back'),'trang luyện thuộc KHTN')
    pg.click('#nh-kh-17 .nhopt[data-i="3"]');ok('Đúng rồi' in pg.inner_text('#nh-kh-17 .nhres'),'Cu không tác dụng HCl')
    pg.goto(U+'#nh-kh-tl2');pg.wait_for_timeout(300);pg.click('#nh-kh-tl2 summary');ok('không thay đổi' in pg.inner_text('#nh-kh-tl2'),'Câu 11 nam châm')
    pg.goto(U+'#nh-kh-tl7');pg.wait_for_timeout(300);pg.click('#nh-kh-tl7 summary');ok('2,479' in pg.inner_text('#nh-kh-tl7') and '12,7' in pg.inner_text('#nh-kh-tl7'),'bài Fe + HCl')
    pg.goto(U+'#ngan-hang');pg.wait_for_timeout(400);pg.click('#ngan-hang [data-nm="KHTN"]');ok(pg.locator('#ngan-hang .nhrow').count()==31+pg.evaluate("(window.L2_BAINHAP||[]).filter(b=>b.mon==='KHTN').reduce((a,b)=>a+b.q.length,0)"),'ngân hàng có môn KHTN')
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#khtn-ck1');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.goto(U+'#khtn-ck1-c3');pg.wait_for_timeout(400);pg.screenshot(path=os.path.join(OUT,'khtnck1-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
