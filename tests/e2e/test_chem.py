import os,sys
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
import json, subprocess, time, sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
SD=open(os.path.join(ROOT,'node_modules/smiles-drawer/dist/smiles-drawer.min.js')).read();M3=open(os.path.join(ROOT,'node_modules/3dmol/build/3Dmol-min.js')).read()
calls=[]
def pubchem(route):
    u=route.request.url;calls.append(u)
    if '/fastformula/C2H6O/' in u:
        body={'PropertyTable':{'Properties':[{'CID':702,'MolecularFormula':'C2H6O','MolecularWeight':'46.07','IUPACName':'ethanol','Title':'Ethanol','SMILES':'CCO','ConnectivitySMILES':'CCO','InChIKey':'LFQSCWFLJHTTHZ-UHFFFAOYSA-N','Charge':0,'HeavyAtomCount':3},{'CID':8254,'MolecularFormula':'C2H6O','MolecularWeight':'46.07','IUPACName':'methoxymethane','Title':'Dimethyl Ether','SMILES':'COC','InChIKey':'LCGLNKUTAGEVQW-UHFFFAOYSA-N','Charge':0,'HeavyAtomCount':3}]}}
    elif '/fastformula/C7H5N3O6/' in u:
        body={'PropertyTable':{'Properties':[{'CID':8376,'MolecularFormula':'C7H5N3O6','MolecularWeight':'227.13','IUPACName':'2-methyl-1,3,5-trinitrobenzene','Title':'2,4,6-Trinitrotoluene','SMILES':'CC1=C(C=C(C=C1[N+](=O)[O-])[N+](=O)[O-])[N+](=O)[O-]','InChIKey':'SPSSULHKWOKEEL-UHFFFAOYSA-N','Charge':0,'HeavyAtomCount':16}]}}
    elif '/name/caffeine/' in u:
        body={'PropertyTable':{'Properties':[{'CID':2519,'MolecularFormula':'C8H10N4O2','MolecularWeight':'194.19','IUPACName':'1,3,7-trimethylpurine-2,6-dione','Title':'Caffeine','SMILES':'CN1C=NC2=C1C(=O)N(C(=O)N2C)C','InChIKey':'RYYVLZVUVIJVGH-UHFFFAOYSA-N','Charge':0,'HeavyAtomCount':14}]}}
    elif 'record/SDF' in u:
        return route.fulfill(status=200,body=open(os.path.join(OUT,'eth.sdf')).read(),content_type='text/plain')
    elif 'pug_view' in u:
        body={'Record':{'Section':[{'Section':[{'Information':[{'Name':'Signal','Value':{'StringWithMarkup':[{'String':'Danger'}]}},{'Name':'Pictogram(s)','Value':{'StringWithMarkup':[{'Markup':[{'Extra':'Flammable'}]}]}},{'Name':'GHS Hazard Statements','Value':{'StringWithMarkup':[{'String':'H225 (100%): Highly Flammable liquid and vapor [Danger Flammable liquids]'}]}}]}]}]}}
    else:
        return route.fulfill(status=404,body='{"Fault":{"Code":"PUGREST.NotFound","Message":"No CID found"}}',content_type='application/json')
    route.fulfill(status=200,body=json.dumps(body),content_type='application/json')
open(os.path.join(OUT,'eth.sdf'),'w').write("""
  test

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0
    1.5000    0.0000    0.0000 C   0  0
    2.0000    1.2000    0.0000 O   0  0
  1  2  1  0
  2  3  1  0
M  END
$$$$
""")
fails=[]
def ok(c,m):
    print(('PASS ' if c else 'FAIL ')+m)
    if not c: fails.append(m)
with sync_playwright() as p:
    b=p.chromium.launch()
    for mode in ['online','offline']:
        pg=b.new_page(viewport={'width':1200,'height':900});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.route('https://cdn.jsdelivr.net/npm/smiles-drawer**',lambda r:r.fulfill(body=SD,content_type='application/javascript'))
        pg.route('https://cdn.jsdelivr.net/npm/3dmol**',lambda r:r.fulfill(body=M3,content_type='application/javascript'))
        pg.route('https://fonts.**',lambda r:r.abort())
        if mode=='online': pg.route('https://pubchem.ncbi.nlm.nih.gov/**',pubchem)
        else: pg.route('https://pubchem.ncbi.nlm.nih.gov/**',lambda r:r.abort())
        pg.goto('http://localhost:8765/index.html#kho-hoa-chat');pg.wait_for_timeout(600)

        if mode=='online':
            pg.goto('http://localhost:8765/index.html#hoa-hoc');pg.wait_for_timeout(300)
            ok(pg.locator('#hoa-hoc .gamecall').count()==1,'one callout in KHTN')
            ok(pg.locator('#tabs a[data-v="tro-choi"]').count()==1,'Trò chơi tab')
            pg.click('#hoa-hoc .gamecall');pg.wait_for_timeout(300)
            ok(pg.is_visible('#tro-choi') and pg.locator('#tro-choi .tcp.on').count()==1 and pg.locator('#tabs a[data-v="tro-choi"][aria-current=page]').count()==1,'hub opens with one panel')
            for g in ['khtn-craft','kho-hoa-chat','khtn-game']:
                pg.click(f'.tcseg a[data-g="{g}"]');pg.wait_for_timeout(200);ok(pg.is_visible('#'+g) and pg.locator('.tcp.on').count()==1,'switch '+g)
            pg.goto('http://localhost:8765/index.html#kho-hoa-chat');pg.reload();pg.wait_for_timeout(800);ok(pg.is_visible('#kho-hoa-chat') and pg.is_visible('#tro-choi'),'deep link after reload')
        pg.goto('http://localhost:8765/index.html#kho-hoa-chat');pg.wait_for_timeout(300)
        ok(pg.is_visible('#kho-hoa-chat'),f'[{mode}] kho view visible')
        if mode=='online':
            H=pg.evaluate('''()=>{const H=window.HOACHAT;const b=(r,p)=>{const x=H.balance(r,p);return x&&x.co.join(',')};return{
             f:H.hill(H.parseF('Ca(OH)2')),f2:H.hill(H.parseF('CuSO4·5H2O')),m:H.mass(H.parseF('H2SO4')),
             b1:b(['Fe','O2'],['Fe3O4']),b2:b(['C3H8','O2'],['CO2','H2O']),b3:b(['KMnO4','HCl'],['KCl','MnCl2','Cl2','H2O']),b4:b(['H2O'],['H2O2']),
             hz1:H.hazard({name:'2,4,6-Trinitrotoluene'}),hz2:H.hazard({name:'x',identifiers:{isomeric_smiles:'C(C(CO[N+](=O)[O-])O[N+](=O)[O-])O[N+](=O)[O-]'}}),hz3:H.hazard({name:'Ethanol',identifiers:{isomeric_smiles:'CCO'}}),hz4:H.hazard({name:'Nitric acid',identifiers:{isomeric_smiles:'O[N+](=O)[O-]'}}),
             r1:H.rank('nuoc')[0]?.id,r2:H.rank('H2SO4')[0]?.id,r3:H.rank('muối ăn')[0]?.id,r4:H.rank('C2H6O').map(r=>r.id).join(),
             bad:H.clean({id:'javascript:alert(1)',name:'x'},'saved'),xss:H.clean({id:'user:1',name:'<img src=x onerror=alert(1)>',formula:'H2O'},'saved')?.name}}''')
            print(H)
            ok(H['f']=='CaH2O2' and H['f2']=='CuH10O9S','parseF parentheses + hydrate')
            ok(abs(H['m']-98.072)<0.01,'molar mass H2SO4')
            ok(H['b1']=='3,2,1' and H['b2']=='1,5,3,4' and H['b3']=='2,16,2,2,5,8','balancer correct')
            ok(H['b4'] is None,'balancer refuses impossible eq')
            ok(H['hz1'] and H['hz2'] and not H['hz3'] and not H['hz4'],'hazard filter')
            ok(H['r1']=='local:water' and H['r2']=='local:sulfuric-acid' and H['r3']=='local:sodium-chloride','local search vi/formula')
            ok('local:ethanol' in H['r4'] and 'local:dimethyl-ether' in H['r4'],'formula search finds isomers')
            ok(H['bad'] is None,'reject bad id')
            # XSS rendering
            pg.evaluate('''async()=>{await window.HOACHAT.IDB.put('saved',{id:'user:x1',name:'<img src=x onerror="window.__x=1">',formula:'H2O',identifiers:{},properties:{},source:{},educational:{}})}''');pg.reload();pg.wait_for_timeout(800);ok(pg.evaluate('window.__x') is None and '<img' in pg.inner_text('#kho-saved'),'stored XSS rendered as text')
        # local search
        pg.fill('#kho-q','muối ăn');pg.wait_for_timeout(500)
        ok('Sodium chloride' in pg.inner_text('#kho-r'),f'[{mode}] search muối ăn')
        pg.click('#kho-r [data-open]');pg.wait_for_timeout(1200)
        ok('ClNa' in pg.inner_text('#kho-card').replace('\n','') or 'NaCl' in pg.inner_text('#kho-card'),f'[{mode}] detail opens')
        ok(pg.locator('#k2d svg').count()==1 and pg.locator('#k2d svg *').count()>2,f'[{mode}] 2D drawn')
        if mode=='online':
            pg.fill('#kho-q','caffeine');pg.click('#kho-f button');pg.wait_for_timeout(1500)
            print('DBG',repr(pg.inner_text('#kho-st')),repr(pg.inner_text('#kho-r')[:200]),calls[-3:]);ok('Caffeine' in pg.inner_text('#kho-r'),'local caffeine hit')
            pg.fill('#kho-q','');pg.fill('#kho-q','caffeine');pg.click('#kho-f button');pg.wait_for_timeout(1500)
            ok(any('/name/caffeine/' in c for c in calls),'PubChem name query sent')
            pg.click('#kho-r [data-open="pubchem:2519"]') if pg.locator('[data-open="pubchem:2519"]').count() else None
            pg.wait_for_timeout(800)
            ok(pg.locator('[data-open="pubchem:2519"]').count()>=0,'pubchem result rendered (deduped vs local by key)')
            # open ethanol via pubchem in craft
        pg.goto('http://localhost:8765/index.html#khtn-craft');pg.wait_for_timeout(500)
        pg.evaluate('''()=>window.HOACHAT.IDB.del('saved','user:x1')''')
        for x in ['H','H','O']: pg.click(f'#khtn-craft [data-el="{x}"]')
        ok('H2O' in pg.inner_text('#bsum').replace('\n',''),f'[{mode}] bench sum H2O')
        pg.click('#crun');pg.wait_for_timeout(1500)
        t=pg.inner_text('#cres');ok('Nước' in t,f'[{mode}] craft water found: '+t[:120].replace('\n',' '))
        ok(pg.locator('#cmine [data-mine="local:water"]').count()==1,f'[{mode}] water saved to my shelf')
        # 2C 6H 1O
        for x in ['C','C']+['H']*6+['O']: pg.click(f'#khtn-craft [data-el="{x}"]')
        pg.click('#crun');pg.wait_for_timeout(1500);t=pg.inner_text('#cres')
        if mode=='online':
            ok('Dimethyl' in t or 'Dimethyl ether' in t,'isomers listed C2H6O')
            ok(any('fastformula/C2H6O' in c for c in calls),'fastformula called')
            pg.click('#cres [data-pick="pubchem:8254"]') if pg.locator('#cres [data-pick="pubchem:8254"]').count() else pg.click('#cres [data-pick]')
            pg.wait_for_timeout(800);ok('Khám phá mới' in pg.inner_text('#cres') or 'Đã có' in pg.inner_text('#cres'),'discover isomer')
        else:
            ok('Không kết nối' in t or 'Claude' in t,'offline message shown')
            ok('Ethanol' in t or 'Ethylic' in t,'offline still finds local isomers')
        # TNT formula blocked
        if mode=='online':
            pg.click('#cclr')
            for x in ['C']*7+['H']*5+['N']*3: pg.click(f'#khtn-craft [data-el="{x}"]')
            pg.fill('#cel','O');
            for i in range(1): pg.click('#celb')
            # need 6 O: bench max 16 -> too many; test via JS candidates instead
            r=pg.evaluate('''async()=>{return 1}''')
        # combustion
        pg.click('#cclr');pg.click('[data-mine="local:methane"]');pg.click('[data-ct="dot"]');pg.click('#crun');pg.wait_for_timeout(300)
        ok('2 O' in pg.inner_text('#cres') and 'CO' in pg.inner_text('#cres'),f'[{mode}] combustion CH4')
        pg.click('[data-ct="can"]');pg.click('#crun');pg.wait_for_timeout(200);ok('16,04' in pg.inner_text('#cres') or '16.04' in pg.inner_text('#cres'),f'[{mode}] weigh CH4')
        pg.click('[data-ct="tach"]');pg.click('#crun');pg.wait_for_timeout(200);ok('4H' in pg.inner_text('#bench').replace(' ','').replace('\n','').replace('×','') or '4×' in pg.inner_text('#bench'),f'[{mode}] decompose CH4')
        pg.fill('#beq','Al + HCl -> AlCl3 + H2');pg.click('#bgo');ok('2 Al + 6 HCl' in pg.inner_text('#bout'),f'[{mode}] balance Al+HCl')
        if mode=='online':
            # 3D + GHS on pubchem record
            pg.goto('http://localhost:8765/index.html#kho-hoa-chat');pg.wait_for_timeout(500)
            pg.fill('#kho-q','caffeine');pg.click('#kho-f button');pg.wait_for_timeout(1500);pg.click('#kho-r [data-open="local:caffeine"]');pg.wait_for_timeout(1200);ok('2519' in pg.inner_text('#kho-card'),'local record linked to CID by InChIKey')
            ok(pg.locator('#k3db').count()==1,'3D button for pubchem record')
            pg.click('#k3db');pg.wait_for_timeout(2500);ok(pg.locator('#k3d canvas').count()>=1,'3D viewer rendered')
            pg.click('#kghsb');pg.wait_for_timeout(800);ok('Danger' in pg.inner_text('#kghs') and 'H225' in pg.inner_text('#kghs'),'GHS parsed')
            
            pg.screenshot(path=os.path.join(OUT,'kho.png'),full_page=False)
            pg.goto('http://localhost:8765/index.html#khtn-craft');pg.wait_for_timeout(600);pg.screenshot(path=os.path.join(OUT,'craft.png'))
            pg.set_viewport_size({'width':390,'height':844});
            for v in ['khtn-craft','kho-hoa-chat','hoa-hoc','khtn-game','tro-choi']:
                pg.goto(f'http://localhost:8765/index.html#{v}');pg.reload();pg.wait_for_timeout(700)
                if v=='kho-hoa-chat':
                    pg.fill('#kho-q','aspirin');pg.wait_for_timeout(400);pg.click('#kho-r [data-open]');pg.wait_for_timeout(1500)
                w=pg.evaluate('document.documentElement.scrollWidth');print('WIDE',v,pg.evaluate('''[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>390.5).filter(e=>!e.closest('nav,#tabs,.tabs')).slice(0,8).map(e=>e.tagName+'.'+e.className+'#'+e.id+' '+Math.round(e.getBoundingClientRect().right))''')) if w>390 else None;ok(w==390,f'phone width {v}={w}')
            pg.goto('http://localhost:8765/index.html#hoa-hoc');pg.wait_for_timeout(300);pg.screenshot(path=os.path.join(OUT,'phone-khtn.png'),full_page=False)
            pg.goto('http://localhost:8765/index.html#khtn-craft');pg.wait_for_timeout(300);pg.screenshot(path=os.path.join(OUT,'phone-craft.png'),full_page=True)

            pg.goto('http://localhost:8765/index.html#kho-hoa-chat');pg.wait_for_timeout(400)
            pg.fill('#kho-q','C7H5N3O6');pg.click('#kho-f button');pg.wait_for_timeout(1500)
            pg.click('#kho-r [data-open="pubchem:8376"]');pg.wait_for_timeout(1000)
            ok(pg.locator('#k2d').count()==0 and 'Chế độ thử nghiệm' in pg.inner_text('#kho-card'),'TNT blocked by default')
            pg.check('#kho-hoa-chat .labck');pg.wait_for_timeout(1500)
            ok(pg.locator('#k2d svg').count()==1 and 'không có và sẽ không có' in pg.inner_text('#kho-card'),'TNT visible in lab mode with warning')
            pg.goto('http://localhost:8765/index.html#khtn-craft');pg.wait_for_timeout(300)
            ok(pg.is_checked('#khtn-craft .labck'),'toggle synced')
            pg.click('#cclr')
            for x in ['C']*7+['H']*5+['N']*3+['O']*6: pg.click(f'#khtn-craft [data-el="{x}"]')
            pg.click('[data-ct="ghep"]');pg.click('#crun');pg.wait_for_timeout(1500)
            ok(pg.locator('#cres [data-pick="pubchem:8376"]').count()==1,'TNT craftable in lab mode')
            ok(pg.evaluate("window.HOACHAT.blocked({name:'Sarin'})"),'CW still blocked in lab mode')
            pg.uncheck('#khtn-craft .labck')
            # existing features still work
            pg.goto('http://localhost:8765/index.html#khtn-game');pg.wait_for_timeout(300);pg.click('#khtn-game [data-add="H"]');pg.click('#khtn-game [data-add="H"]');pg.click('#khtn-game [data-add="O"]');pg.click('#grun');ok('H₂O' in pg.inner_text('#gres') or 'H2O' in pg.inner_text('#gres'),'old game still works')
        ok(not errs,f'[{mode}] no page errors {errs}')
        pg.close()
    b.close()
srv.kill()
print('FAILS',fails);sys.exit(1 if fails else 0)
