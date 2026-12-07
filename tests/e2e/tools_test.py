"""E2E: Tính nhanh + Đồ thị trong từng trang bài (Toán) và công thức trong trang bài KHTN."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8778','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
def setv(pg,sel,v):pg.fill(sel,v)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8778/index.html#lt9-pt-bac-hai');pg.wait_for_timeout(900)
    ok(pg.locator('#lt9-pt-bac-hai .tsec').count()==2,'bài PT bậc hai có Tính nhanh + Đồ thị')
    t=pg.inner_text('#lt9-pt-bac-hai [data-tool="bac2"] .tout');ok('Δ' in t and '3' in t and '2' in t,'bậc hai mặc định x²−5x+6: '+t.replace('\n',' ')[:80])
    pg.fill('#lt9-pt-bac-hai [data-tool="bac2"] [data-k="b"]','2');pg.fill('#lt9-pt-bac-hai [data-tool="bac2"] [data-k="c"]','5');ok('vô nghiệm' in pg.inner_text('#lt9-pt-bac-hai [data-tool="bac2"] .tout'),'Δ < 0 → vô nghiệm')
    ok(pg.locator('#lt9-pt-bac-hai [data-graph="bac2"] svg path.gc').count()==1,'vẽ parabol')
    ok('Δ = 16' in pg.inner_text('#lt9-pt-bac-hai [data-graph="bac2"] .tout'),'đồ thị y = x² − 2x − 3: Δ = 16')
    c='#lt9-pt-bac-hai .tcalc';pg.fill(c+' input','2√18 − 3√8 + 5');ok(pg.inner_text(c+' .tout').strip().endswith('5'),'máy tính: 2√18 − 3√8 + 5 = 5')
    pg.fill(c+' input','');pg.click(c+' [data-key="√("]');pg.keyboard.type('49)');ok('7' in pg.inner_text(c+' .tout'),'phím √(')
    pg.fill(c+' input','2+');ok('chưa xong' in pg.inner_text(c+' .tout'),'báo lỗi biểu thức')
    pg.fill('#lt9-pt-bac-hai [data-graph="tuy"] [data-k="e"]','x^3');pg.wait_for_timeout(100);ok(pg.locator('#lt9-pt-bac-hai [data-graph="tuy"] path.gc').get_attribute('d').count('L')>100,'vẽ đồ thị tuỳ ý')
    pg.goto('http://localhost:8778/index.html#lt6-ucln-bcnn');pg.wait_for_timeout(300);t=pg.inner_text('#lt6-ucln-bcnn [data-tool="ucln"] .tout');ok('ƯCLN = 6' in t and 'BCNN = 180' in t,'ƯCLN/BCNN 12 18 30')
    pg.goto('http://localhost:8778/index.html#lt9-he-pt');pg.wait_for_timeout(300);ok('(2; 1)' in pg.inner_text('#lt9-he-pt [data-tool="he2"] .tout'),'hệ 2x+y=5, x−y=1 → (2; 1)')
    ok('(2; 1)' in pg.inner_text('#lt9-he-pt [data-graph="he2"] .tout'),'đồ thị hai đường cắt tại (2; 1)')
    pg.goto('http://localhost:8778/index.html#lt8-pythagore');pg.wait_for_timeout(300);ok('= 5' in pg.inner_text('#lt8-pythagore [data-tool="pytago"] .tout'),'Pythagore 3, 4 → 5')
    pg.goto('http://localhost:8778/index.html#lt9-tan-so');pg.wait_for_timeout(300);t=pg.inner_text('#lt9-tan-so [data-tool="thongke"] .tout');ok('7,875' in t and 'Mốt: 8' in t.replace('\n',' '),'thống kê trung bình 7,875, mốt 8')
    pg.goto('http://localhost:8778/index.html#lt6-doi-xung');pg.wait_for_timeout(300);ok(pg.locator('#lt6-doi-xung .tcalc').count()==1,'bài không có công cụ riêng vẫn có máy tính')
    # KHTN
    pg.goto('http://localhost:8778/index.html#kb-9-11');pg.wait_for_timeout(300);k='#kb-9-11 .kform[data-cf="ohm"]';ok(pg.locator(k).count()==1,'KHTN 9-11 có công thức Ohm')
    pg.select_option(k+' [data-t]','I');pg.fill(k+' [data-x="U"]','12');pg.fill(k+' [data-x="R"]','24');ok('0,5' in pg.inner_text(k+' .tout'),'I = 12/24 = 0,5 A')
    pg.goto('http://localhost:8778/index.html#kb-8-3');pg.wait_for_timeout(300);ok(pg.locator('#kb-8-3 .kform').count()==4,'KHTN 8-3 có 4 công thức mol')
    pg.goto('http://localhost:8778/index.html#kb-6-30');pg.wait_for_timeout(300);ok(pg.locator('#kb-6-30 .tcalc').count()==1,'mọi bài KHTN có máy tính nhanh')
    pg.set_viewport_size({'width':390,'height':844})
    for v in ('lt9-pt-bac-hai','kb-8-4','lt7-lang-tru'):
        pg.goto(f'http://localhost:8778/index.html#{v}');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {v}={w}')
    pg.goto('http://localhost:8778/index.html#lt9-pt-bac-hai-do-thi');pg.wait_for_timeout(500);pg.screenshot(path=os.path.join(OUT,'tools-phone.png'))
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
