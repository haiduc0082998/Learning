import os,sys
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
import subprocess,time,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':1000});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8765/index.html#khtn-san');pg.wait_for_timeout(900)
    ok(pg.is_visible('#khtn-san') and pg.locator('.tcseg a[data-g="khtn-san"][aria-current=true]').count()==1,'panel visible + nav')
    bad=pg.evaluate('window.SANTN.check()');ok(bad==[],f'all {pg.evaluate("window.SANTN.count")} equations balanced; bad={bad}')
    src=open(os.path.join(ROOT,'santhunghiem.js')).read()
    import re
    keys=re.findall(r"\n ('?[a-z0-9-]+'?):\{st:",src)
    missing=pg.evaluate("ks=>ks.filter(k=>!window.HOACHAT.byId.has('local:'+k))",[k.strip("'") for k in keys]);ok(missing==[],f'{len(keys)} curated ids exist; missing={missing}')
    pg.click('[data-kw="nước"]');pg.wait_for_timeout(300);ok(pg.locator('#snres [data-sp="local:water"]').count()==1,'keyword nước')
    pg.click('#snres [data-sp="local:water"]');pg.wait_for_timeout(300)
    pg.click('[data-sa="dien"]');pg.wait_for_timeout(300);t=pg.inner_text('#snout');ok('2H' in t.replace(' ','') and 'O' in t,'water electrolysis eq: '+t[:120].replace('\n',' '))
    pg.click('[data-kw="không khí"]');pg.wait_for_timeout(300);pg.click('#snres [data-sp="mix:khong-khi"]');pg.click('[data-sa="dot"]');pg.wait_for_timeout(300);ok('duy trì' in pg.inner_text('#snout'),'air burn')
    pg.click('[data-kw="xăng"]');pg.wait_for_timeout(300);pg.click('#snres [data-sp="mix:xang"]');pg.click('[data-sa="dot"]');pg.wait_for_timeout(300);ok('25' in pg.inner_text('#snout'),'gasoline combustion eq')
    pg.fill('#snq','sodium');pg.wait_for_timeout(400);pg.click('#snres [data-sp="local:sodium"]');pg.click('[data-sa="nuoc"]');pg.wait_for_timeout(400);ok('NaOH' in pg.inner_text('#snout') and pg.locator('#snfx .boomc').count()==1,'Na + water boom')
    pg.fill('#snq','caffeine');pg.wait_for_timeout(400);pg.click('#snres [data-sp="local:caffeine"]');pg.click('[data-sa="dot"]');pg.wait_for_timeout(300);t=pg.inner_text('#snout');ok('dự đoán' in t and 'CO' in t,'predicted caffeine combustion: '+t[:160].replace('\n',' '))
    pg.click('[data-sa="nem"]');pg.wait_for_timeout(200)
    pg.click('[data-kw="thuốc nổ"]');pg.wait_for_timeout(500);ok('Chế độ thử nghiệm' in pg.inner_text('#sninfo') and pg.locator('#snres [data-sp]').count()==0,'explosives keyword lab off')
    # lab on + saved TNT
    pg.evaluate("""async()=>{await window.HOACHAT.IDB.put('saved',{id:'pubchem:8376',name:'2,4,6-Trinitrotoluene',formula:'C7H5N3O6',identifiers:{pubchem_cid:8376,isomeric_smiles:'CC1=C(C=C(C=C1[N+](=O)[O-])[N+](=O)[O-])[N+](=O)[O-]'},properties:{molecular_weight:227.13},source:{provider:'PubChem'},educational:{}});localStorage.setItem('tlht-chem-lab','1')}""")
    pg.reload();pg.wait_for_timeout(900)
    pg.click('[data-kw="thuốc nổ"]');pg.wait_for_timeout(500);ok(pg.locator('#snres [data-sp="pubchem:8376"]').count()==1,'TNT listed in lab mode')
    pg.click('#snres [data-sp="pubchem:8376"]');pg.wait_for_timeout(500);pg.click('[data-sa="nem"]');pg.wait_for_timeout(300);t=pg.inner_text('#snout');ok('mô phỏng' in t and pg.locator('#snfx .boomc').count()==1,'TNT boom sim')
    ok(not any(w in t.lower() for w in ['điều chế bằng','trộn','tỉ lệ']),'no operational text')
    pg.screenshot(path=os.path.join(OUT,'san.png'))
    pg.set_viewport_size({'width':390,'height':900});pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'phone {w}')
    pg.screenshot(path=os.path.join(OUT,'san-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
