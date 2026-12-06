import os,sys
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':1000});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8765/index.html#khtn-game');pg.wait_for_timeout(600)
    for x in ['H','H','O']: pg.click(f'#khtn-game [data-add="{x}"]')
    pg.click('#grun');pg.wait_for_timeout(200)
    pg.goto('http://localhost:8765/index.html#khtn-san');pg.wait_for_timeout(600)
    ok(pg.locator('#snmine [data-sp="local:water"]').count()==1 and 'Phòng TN ảo' in pg.inner_text('#snmine'),'old-game discovery in Chất của tôi')
    pg.click('[data-mode="sbx"]');pg.wait_for_timeout(200);ok(pg.is_visible('#sbx'),'sandbox visible')
    names=lambda: pg.evaluate("window.SANTN.sb.b.map(b=>b.rec.id)")
    # Zn + HCl collide
    pg.evaluate("""async()=>{const S=window.SANTN;await S.spawn('local:zinc');await S.spawn('local:hydrochloric-acid');const B=S.sb.b;B[0].x=100;B[0].y=300;B[0].vx=0;B[1].x=100;B[1].y=200;B[1].vx=0;}""")
    pg.wait_for_timeout(1500);n=names();ok('local:zinc-chloride' in n and 'local:hydrogen' in n,'Zn + HCl → ZnCl2 + H2: '+str(n)+' | '+pg.inner_text('#sbout')[:80])
    pg.click('#sbclr')
    # Na into pool
    pg.evaluate("""async()=>{const S=window.SANTN;const b=await S.spawn('local:sodium');b.x=document.getElementById('sbx').clientWidth*.85;b.y=60;b.vx=0}""")
    pg.wait_for_timeout(1800);n=names();ok('local:sodium-hydroxide' in n,'Na into water → NaOH: '+str(n))
    pg.click('#sbclr')
    # H2 + O2 needs heat: first touch hint, then heat
    pg.evaluate("""async()=>{const S=window.SANTN;await S.spawn('local:calcium-carbonate');const b=S.sb.b[0];b.x=150;b.y=380}""")
    pg.wait_for_timeout(400);pg.click('[data-sbt="dun"]');pg.locator('#sbx .bd').first.click();pg.wait_for_timeout(600);n=names();ok('local:calcium-oxide' in n and 'local:carbon-dioxide' in n,'heat CaCO3 → CaO + CO2: '+str(n))
    pg.click('[data-sbt="tay"]')
    # NH3 + HCl
    pg.click('#sbclr');pg.evaluate("""async()=>{const S=window.SANTN;await S.spawn('local:ammonia');await S.spawn('local:hydrogen-chloride');const B=S.sb.b;B[0].x=300;B[0].y=200;B[1].x=310;B[1].y=205}""")
    pg.wait_for_timeout(800);ok('local:ammonium-chloride' in names(),'NH3 + HCl → NH4Cl')
    # throw drag
    pg.click('#sbclr');pg.evaluate("async()=>{await window.SANTN.spawn('local:sodium-chloride')}");pg.wait_for_timeout(1200)
    bb=pg.locator('#sbx .bd').first.bounding_box();x,y=bb['x']+bb['width']/2,bb['y']+bb['height']/2
    pg.mouse.move(x,y);pg.mouse.down();
    for i in range(1,6): pg.mouse.move(x-60*i,y-30*i,steps=1);pg.wait_for_timeout(12)
    pg.mouse.up();pg.wait_for_timeout(900);ok('🤾' in pg.inner_text('#sbout'),'throw → nem result: '+pg.inner_text('#sbout')[:80])
    pg.wait_for_timeout(500);ok(pg.locator('#snmine [data-sp="local:zinc-chloride"]').count()==1,'sandbox products saved to Chất của tôi')
    pg.screenshot(path=os.path.join(OUT,'sbx.png'))
    pg.set_viewport_size({'width':390,'height':900});pg.reload();pg.wait_for_timeout(700);pg.click('[data-mode="sbx"]');w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'phone {w}')
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
