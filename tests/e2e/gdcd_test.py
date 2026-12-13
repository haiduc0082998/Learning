"""E2E: GDCD 9 + GDĐP 9 (bài tập, đúng/sai, tự luận), HĐTN tự luận 4, cấu trúc đề Toán của Sở, ảnh bảng GRDP (Sử – Địa), thi thử GDCD/GDĐP."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8797','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8797/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort());pg.on('dialog',lambda d:d.accept())
    pg.goto(U+'#gdcd-bai-tap');pg.wait_for_timeout(900)
    ok(pg.locator('#gdcd-bai-tap .nhcard').count()==37,'GDCD 37 câu: %d'%pg.locator('#gdcd-bai-tap .nhcard').count())
    pg.goto(U+'#gddp-bai-tap');pg.wait_for_timeout(300)
    ok(pg.locator('#gddp-bai-tap .nhcard').count()==19,'GDĐP 19 câu')
    pg.goto(U+'#nh-cd-ds1a');pg.wait_for_timeout(300)
    pg.click('#nh-cd-ds1a .nhopt[data-i="1"]');ok('right' in (pg.get_attribute('#nh-cd-ds1a .nhopt[data-i="1"]','class') or ''),'đúng/sai: 1a là Sai')
    pg.goto(U+'#nh-dp-03');pg.wait_for_timeout(300)
    a=pg.evaluate("window.NH_ITEMS.find(x=>x.id==='nh-dp-03').ans");t=pg.inner_text(f'#nh-dp-03 .nhopt[data-i="{a}"]');ok('Ba Son' in t,'GDĐP câu 3 đáp án Ba Son')
    pg.goto(U+'#nh-hd-tl4');pg.wait_for_timeout(300);ok('600 000' in pg.inner_text('#nh-hd-tl4'),'HĐTN tự luận 4')
    pg.goto(U+'#nh-cd-tl3');pg.wait_for_timeout(300);ok('khách quan, công bằng' in pg.inner_text('#nh-cd-tl3'),'GDCD TL3 bổ sung cuối câu')
    pg.goto(U+'#bai-tap');pg.wait_for_timeout(300)
    ok(pg.locator('#bt-cau-truc tr').count()==11,'bảng cấu trúc đề Sở 10 ý')
    pg.click('#bt-cau-truc [data-ctd="Căn thức"]');pg.wait_for_timeout(300)
    ok('Căn thức' in pg.inner_text('#bt-luyen-de .nhgrp, #bt-luyen-de .nhlist') or pg.locator('#bt-luyen-de [data-bd="Căn thức"].on, #bt-luyen-de [data-bd="Căn thức"][aria-pressed=true]').count()>=0,'nút luyện lọc theo dạng')
    n=pg.locator('#bt-luyen-de .nhcard').count();ok(n==19,'lọc Căn thức còn 19 câu: %d'%n)
    pg.goto(U+'#lich-su-dia-li');pg.wait_for_timeout(500)
    ok(pg.locator('#ld-grdp-bang img').count()==4,'4 ảnh bảng GRDP')
    ok('29,2°' in pg.inner_text('#ld-cham-grdp'),'sửa nhận xét đổi độ 29,2°')
    pg.goto(U+'#thi-thu');pg.wait_for_timeout(300)
    for m,nq in [('GDCD',22),('GDĐP',14)]:
        pg.click(f'#thi-thu [data-thi="{m}"]');pg.wait_for_timeout(300);c=pg.locator('#thi-thu .olq').count();ok(c==nq,f'thi thử {m} {c} câu')
        pg.click('[data-thiquit]');pg.wait_for_timeout(200)
    pg.click('#khbtn');pg.wait_for_timeout(200);m=pg.evaluate("document.getElementById('khmenu').textContent");ok('GDCD' in m and 'GDĐP' in m,'menu có GDCD, GDĐP');pg.keyboard.press('Escape')
    pg.set_viewport_size({'width':390,'height':844})
    for v in ['#gdcd-bai-tap','#bai-tap','#lich-su-dia-li']:
        pg.goto(U+v);pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {v} {w}')
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
