import os,sys
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8765/index.html#lich-su-dia-li');pg.wait_for_timeout(800)
    ok(pg.is_visible('#lich-su-dia-li h1'),'view visible')
    ok(pg.locator('#tabs a[data-v="lich-su-dia-li"][aria-current=page]').count()==1,'tab active')
    ok(pg.locator('[id^="ld-p1-"]').count()==24,'24 MCQ')
    pg.click('[data-ldall="1"]');ok(pg.is_visible('#ld-p1-14 .an') and '544' in pg.inner_text('#ld-p1-14'),'reveal all')
    sec=pg.locator('#ld-p2-1')
    for i,v in enumerate(['1','0','1','1']): sec.locator('tr').nth(i).locator(f'button[data-v="{v}"]').click()
    sec.locator('[data-ldcham]').click();ok('3/4' in sec.inner_text(),'Đ–S grading 3/4')
    t=pg.inner_text('#ld-grdp-a') if pg.locator('#ld-grdp-a[open]').count() else ''
    pg.click('#ld-grdp-a summary');pg.click('#ld-grdp-b summary');pg.click('#ld-grdp-c summary');pg.wait_for_timeout(200)
    a=pg.inner_text('#ld-grdp-a');ok(all(x in a for x in ['22,0','27,8','37,3','12,9','15,6','40','36,3','8,1']),'GRDP % correct')
    c=pg.inner_text('#ld-grdp-c');ok('4,8 lần' in c and '1049,9' in c and '12,2 điểm %' in c,'nhận xét: '+c[:150].replace('\n',' '))
    ok(pg.locator('#ld-grdp-b svg.ldpies path').count()==8,'pie paths')
    pg.locator('#ld-p4-3').screenshot(path=os.path.join(OUT,'grdp.png'))
    pg.click('#q');pg.fill('#cmdq','Ga-ga-rin');pg.wait_for_timeout(600);ok('Ga-ga-rin' in pg.inner_text('#cmdl'),'global search finds (bảng lệnh)');pg.keyboard.press('Escape')
    pg.goto('http://localhost:8765/index.html#ld-p1-10');pg.wait_for_timeout(500);ok(pg.is_visible('#ld-p1-10 .an'),'deep link opens')
    pg.goto('http://localhost:8765/index.html#ghi-nho');pg.wait_for_timeout(400);ok('Sử – Địa' in pg.inner_text('#ghi-nho'),'flashcards subject')
    pg.set_viewport_size({'width':390,'height':844})
    for v in ['lich-su-dia-li','ghi-nho','tong-quan']:
        pg.goto(f'http://localhost:8765/index.html#{v}');pg.reload();pg.wait_for_timeout(600)
        if v=='lich-su-dia-li':pg.click('[data-ldall="1"]');pg.click('#ld-grdp-b summary');pg.click('#ld-grdp-a summary')
        w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'phone {v}={w}')
    pg.goto('http://localhost:8765/index.html#lich-su-dia-li');pg.wait_for_timeout(400);pg.screenshot(path=os.path.join(OUT,'lsdl-phone.png'))
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
