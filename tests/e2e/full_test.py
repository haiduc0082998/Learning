import os,sys
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H in [(1280,800),(390,844)]:
        pg=b.new_page(viewport={'width':W,'height':H});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
        pg.goto('http://localhost:8765/index.html#khtn-san');pg.wait_for_timeout(700)
        pg.click('[data-mode="sbx"]');pg.click('#sbfull');pg.wait_for_timeout(400)
        bb=pg.locator('#khtn-san .sn').bounding_box();ok(bb['width']>=W-2 and bb['height']>=H-2,f'{W}: covers window {bb}')
        sx=pg.locator('#sbx').bounding_box();ok(sx['height']>160 and sx['y']+sx['height']<=H+1,f'{W}: sandbox fits {sx}')
        pg.click('[data-kw="kim loại"]');pg.wait_for_timeout(200);pg.locator('#snres [data-sp]').first.click();pg.wait_for_timeout(800)
        ok(pg.evaluate("window.SANTN.sb.b.length")==1,f'{W}: spawn in full')
        pg.screenshot(path=os.path.join(OUT,f'full-{W}.png'))
        pg.keyboard.press('Escape');pg.wait_for_timeout(200);ok(not pg.evaluate("document.querySelector('#khtn-san .sn').classList.contains('full')"),f'{W}: Esc exits')
        ok(not errs,f'{W}: errors {errs}');pg.close()
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
