"""Isolated real-browser tests for Shimeji. Uses production scripts and real sprite data."""
import os, sys, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(os.environ.get("SHIMEJI_TEST_ROOT", Path(__file__).resolve().parents[2]))
FIXTURE = """<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>body{margin:0;font:20px Arial;min-height:1700px}
#text{position:absolute;left:80px;top:240px;width:240px;margin:0}
#timer{position:absolute;left:390px;top:330px;width:120px;height:54px;background:#eee}
#geometry{position:absolute;left:570px;top:440px;width:180px;height:130px}
@media(max-width:720px){#text{left:30px;top:260px}#timer{left:70px;top:430px}#geometry{left:100px;top:570px}}</style>
<div class="view on"><p id="text"><span>Học sinh</span> đang học <strong>Toán</strong> và ôn tập.</p>
<div id="timer" class="timer">25:00</div>
<svg id="geometry" viewBox="0 0 180 130"><path d="M10 120 L90 5 170 120 Z" fill="none" stroke="black"/></svg></div>
<div class="view" hidden><button>Hidden</button></div>
<script>Math.random=()=>.5;window.L2Acc={user:()=>null,isStaff:()=>false,canManage:()=>false}</script>
<script src="/ui/troly.js"></script>"""

GAME_FIXTURE = """<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>body{margin:0;padding:10px;font:16px Arial;--ink:#192b2a;--bg:#fff;--line:#ced8dc;--soft:#f2f6f6;--mut:#556565;--acc:#326eaf;--okInk:#176743;--tint:#e2ecea}*{box-sizing:border-box}button{cursor:pointer}</style>
<main><div class="view on" id="tro-choi"></div></main>
<script>
window.NH_ITEMS=Array.from({length:8},(_,i)=>({id:'q'+i,mon:'Toán',kieu:'tn',de:'Câu thử '+i,opts:['1','2','3','4'],ans:0,sol:'Giải'}));
window.ENG=[];
const game=window.__gameTest={docs:{},writes:[],listeners:[],legacy:false};
const snap=ref=>({id:ref.split('/').pop(),exists:()=>!!game.docs[ref],data:()=>game.docs[ref]});
const collect=ref=>{let a=Object.keys(game.docs).filter(k=>k.startsWith(ref+'/')&&!k.slice(ref.length+1).includes('/')).map(snap);return {size:a.length,forEach:cb=>a.forEach(cb)}};
const current=ref=>ref.endsWith('/players')||ref==='gameMaps'?collect(ref):snap(ref);
const notify=()=>game.listeners.forEach(x=>queueMicrotask(()=>x.cb(current(x.ref))));
const deny=()=>{let e=new Error('legacy rules');e.code='permission-denied';throw e};
const F={doc:(_, ...p)=>p.join('/'),collection:(_, ...p)=>p.join('/'),serverTimestamp:()=>1,
 getDoc:async ref=>snap(ref),getDocs:async ref=>collect(ref),
 setDoc:async(ref,d)=>{game.writes.push({op:'set',ref,d});if(game.legacy&&'avatarSkin' in d)deny();game.docs[ref]={...d};notify()},
 updateDoc:async(ref,d)=>{game.writes.push({op:'update',ref,d});if(game.legacy&&'avatarSkin' in d)deny();game.docs[ref]={...game.docs[ref],...d};notify()},
 onSnapshot:(ref,cb)=>{let x={ref,cb};game.listeners.push(x);queueMicrotask(()=>cb(current(ref)));return ()=>game.listeners=game.listeners.filter(y=>y!==x)}};
game.play=()=>{let key=Object.keys(game.docs).find(k=>k.startsWith('gameRooms/')&&k.split('/').length===2);game.docs[key]={...game.docs[key],status:'playing'};game.docs[key+'/players/u2'].score=300;notify()};
game.other=(skin)=>{let key=Object.keys(game.docs).find(k=>k.startsWith('gameRooms/')&&k.split('/').length===2);game.docs[key+'/players/u2']={uid:'u2',name:'Bạn chơi',score:0,answer:-1,avatarSkin:skin};notify()};
window.L2Acc={user:()=>({uid:'u1',displayName:'Test'}),name:()=> 'Test',fb:()=>({F,db:{}}),isStaff:()=>false,canManage:()=>false};
</script>
<script src="/ui/game-arena.js"></script><script src="/ui/on5p.js"></script><script src="/ui/troly.js"></script>"""
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{srv.server_address[1]}/__shimeji_fixture__"
passed = 0
def check(value, title):
    global passed
    assert value, title
    passed += 1
    print("PASS", title, flush=True)
def page(context, fail_extra=False):
    p = context.new_page()
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.route("**/__shimeji_fixture__", lambda r:r.fulfill(body=FIXTURE, content_type="text/html"))
    if fail_extra:
        p.route("**/troly-skins-extra.js?*", lambda r:r.abort())
    p.goto(URL)
    p.wait_for_function("!!window.L2TL")
    return p, errors
def floor(p):
    p.evaluate("L2TL.apG({...L2TL.G(),dau:false});L2TL.S.x=18;L2TL.S.y=0;L2TL.S.vx=L2TL.S.vy=0;L2TL.setSt('fall')")
    p.wait_for_function("Math.abs(L2TL.S.y-(innerHeight-document.querySelector('#tlpet').offsetHeight-(innerWidth<=720?8:6)))<1 && L2TL.S.st!=='fall'")
def drop(p, sel, offset=0):
    p.evaluate("L2TL.apG({...L2TL.G(),dau:true});L2TL.setSt('sit',1e9)")
    box=p.locator("#tlpet").bounding_box()
    target=p.evaluate("""sel=>{const e=document.querySelector(sel);let r=e.getBoundingClientRect();
      if(e.tagName==='P'){const range=document.createRange();range.selectNodeContents(e.querySelector('span'));r=range.getBoundingClientRect()}
      return {x:(r.left+r.right)/2,y:r.top}}""",sel)
    # Initial pointer at the center, feet at platform top (or slightly below).
    p.mouse.move(box["x"]+box["width"]/2,box["y"]+box["height"]/2)
    p.mouse.down()
    p.mouse.move(target["x"],target["y"]-box["height"]/2+offset, steps=8)
    p.wait_for_timeout(130)
    p.mouse.up()
    p.wait_for_timeout(200)
    check(abs(p.locator("#tlpet").bounding_box()["y"]+box["height"]-target["y"])<5, "drop onto "+sel)
    return target
try:
  with sync_playwright() as pw:
    args={"headless":True}
    if os.environ.get("CHROMIUM_PATH"): args["executable_path"]=os.environ["CHROMIUM_PATH"]
    browser=pw.chromium.launch(**args)
    context=browser.new_context(viewport={"width":1000,"height":800})
    p, errors=page(context,True)
    check(p.evaluate("!window.TL_SKINS"),"default avatar lazily loads no image bundle")
    p.evaluate("L2TL.openPanel('skin')")
    check(p.locator('[name="tl-skin"]').count()==16,"16 visible catalog choices immediately")
    p.wait_for_function("document.querySelectorAll('[name=tl-skin]:not(:disabled)').length===16")
    check(p.locator("#tl-skin-status").inner_text().startswith("16 / 16"),"all base assets usable even if refresh bundle fails")
    p.wait_for_selector('[data-a="skinretry"]')
    p.unroute("**/troly-skins-extra.js?*")
    p.click('[data-a="skinretry"]')
    p.wait_for_function("window.TL_SKINS_EXTRA_READY===true")
    p.click('label[data-skin-card="femme"]')
    check(p.evaluate("L2TL.G().skin")== "femme","member chooses personal avatar")
    p.reload()
    p.wait_for_function("window.L2TL && L2TL.G().skin==='femme' && document.querySelector('#tlpet img')?.naturalWidth>0")
    check(True,"personal selection survives reload")
    p.evaluate("L2TL.openPanel('skin')")
    p.click('[data-a="personreset"]')
    check(p.evaluate("L2TL.G().skin")== "so","restore shared default")
    p.evaluate("L2TL.closePanel()")
    check(p.evaluate("""async()=>{await L2TL.loadSkins();const keys=Object.keys(TL_SKINS);
      for(const k of keys){L2TL.apG({...L2TL.G(),skin:k,dau:false});for(const st of ['idle','walk','sit','sleep','drag','fall','jump','climb','happy','alert','love','tired','sad','click','slide','peek','carry','lie','hide']){L2TL.setSt(st,1e9);const img=document.querySelector('#tlpet img');if(!img||!img.src.startsWith('data:image/webp')||img.dataset.skin!==k)return false}}
      return keys.length===15}"""),"all 15 sprite skins x 19 states use valid image references")
    p.evaluate("L2TL.apG({...L2TL.G(),skin:'so'});")
    floor(p)
    check(True,"gravity returns character to floor with platforms off")
    drop(p,"#text",8)
    p.evaluate("window.scrollBy(0,70)")
    p.wait_for_timeout(220)
    y=p.locator("#tlpet").bounding_box()["y"]
    line=p.evaluate("()=>{const r=document.createRange();r.selectNodeContents(document.querySelector('#text span'));return r.getBoundingClientRect().top}")
    check(abs(y+p.locator('#tlpet').bounding_box()["height"]-line)<5,"character follows scrolling text")
    p.evaluate("window.scrollTo(0,0)")
    p.wait_for_timeout(150)
    drop(p,"#timer")
    p.evaluate("document.querySelector('#timer').style.top='360px'")
    p.wait_for_timeout(150)
    check(abs(p.locator('#tlpet').bounding_box()["y"]+p.locator('#tlpet').bounding_box()["height"]-360)<5,"character follows moving timer")
    drop(p,"#geometry")
    p.evaluate("document.querySelector('#geometry').remove()")
    p.wait_for_timeout(1400)
    check(p.evaluate("L2TL.S.y>660"),"removed surface causes fall")
    # V4: real lesson images, ballistic jumps, parking and focus mode.
    p.evaluate("""()=>{const img=document.createElement('img');img.id='lessonimg';img.style.cssText='position:absolute;left:82px;top:650px;width:210px;height:65px';img.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 210 65%22%3E%3Cpath d=%22M0 60L70 0L210 60Z%22 fill=%22none%22 stroke=%22black%22/%3E%3C/svg%3E';document.querySelector('.view.on').append(img)}""")
    floor(p)
    p.evaluate("L2TL.apG({...L2TL.G(),dau:true});L2TL.S.x=95;L2TL.setSt('sit',1e9);L2TL.openPanel('skin')")
    p.click('[data-a="petjump"]')
    p.wait_for_function("Math.abs(L2TL.S.y+document.querySelector('#tlpet').offsetHeight-650)<5 && !['jump','fall'].includes(L2TL.S.st)",timeout=4000)
    check(True,"jump button lands on lesson image edge")
    p.evaluate("L2TL.openPanel('skin')")
    p.click('[data-a="petpark"]')
    check(p.evaluate("L2TL.S.park && document.querySelector('#tlpet').classList.contains('parked')"),"park action holds position")
    oldx=p.evaluate("L2TL.S.x")
    p.evaluate("L2TL.S.until=0")
    p.wait_for_timeout(700)
    check(abs(p.evaluate("L2TL.S.x")-oldx)<1,"park prevents autonomous wandering")
    p.evaluate("document.querySelector('#lessonimg').style.top='610px'")
    p.wait_for_timeout(200)
    check(abs(p.locator('#tlpet').bounding_box()['y']+p.locator('#tlpet').bounding_box()['height']-610)<5,"parked avatar follows moving image")
    p.evaluate("L2TL.openPanel('skin')")
    p.click('[data-a="petrecall"]')
    check(p.evaluate("!L2TL.S.park && L2TL.S.x>850 && L2TL.S.y>700"),"recall clears park and returns to bottom corner")
    p.evaluate("L2TL.apG({...L2TL.G(),dau:false});L2TL.setSt('sit',1e9)")
    box=p.locator('#tlpet').bounding_box()
    x,y=box['x']+box['width']/2,box['y']+box['height']/2
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-10,y-85,steps=3);p.mouse.up()
    check(p.evaluate("L2TL.S.st==='jump' && L2TL.S.vy<0"),"upward throw preserves vertical momentum")
    p.wait_for_function("L2TL.S.st!=='jump' && L2TL.S.st!=='fall'",timeout=4000)
    p.evaluate("L2TL.recallPet();L2TL.apG({...L2TL.G(),yen:true});L2TL.batPomo(1);L2TL.setSt('walk',5000)")
    p.wait_for_function("L2TL.S.quiet && L2TL.S.st!=='walk'")
    oldx=p.evaluate("L2TL.S.x")
    p.wait_for_timeout(500)
    check(abs(p.evaluate("L2TL.S.x")-oldx)<1,"focus mode stops autonomous motion")
    p.evaluate("L2TL.openPanel('gio')")
    p.click('[data-a="dung"]')
    p.evaluate("L2TL.closePanel()")
    p.wait_for_function("!L2TL.S.quiet")
    check(True,"stopping Pomodoro resumes movement")
    check(not errors, f"desktop page errors: {errors}")
    context.close()
    context=browser.new_context(viewport={"width":390,"height":780},is_mobile=True,has_touch=True)
    p,errors=page(context)
    floor(p)
    p.evaluate("L2TL.apG({...L2TL.G(),dau:true});L2TL.setSt('sit',1e9)")
    bb=p.locator('#tlpet').bounding_box()
    # Chromium CDP touch events exercise actual pointer capture and touch movement.
    cdp=context.new_cdp_session(p)
    x,y=bb["x"]+bb["width"]/2,bb["y"]+bb["height"]/2
    endx,endy=130,430-bb["height"]/2
    cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x,"y":y}]})
    for i in range(1,9):
        cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x+(endx-x)*i/8,"y":y+(endy-y)*i/8}]})
    p.wait_for_timeout(120)
    cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
    p.wait_for_timeout(200)
    bb=p.locator('#tlpet').bounding_box()
    check(abs(bb["y"]+bb["height"]-430)<5,"mobile touch drop onto timer")
    p.evaluate("L2TL.openPanel('skin')")
    p.wait_for_function("document.querySelectorAll('[name=tl-skin]:not(:disabled)').length===16")
    check(p.evaluate("document.documentElement.scrollWidth===innerWidth"),"mobile catalog fits viewport")
    check(p.locator('#tl-nhay').is_checked() and p.locator('#tl-yen').is_checked(),"mobile V4 settings available")
    p.locator('#tl-nhay').uncheck()
    p.reload()
    p.wait_for_function("window.L2TL && L2TL.G().nhay===false")
    check(True,"personal auto-jump preference persists")
    check(not errors,f"mobile page errors: {errors}")
    # V5: real games and a minimal Firestore mock (no external account or writes).
    context.close()
    context=browser.new_context(viewport={"width":1000,"height":820})
    p=context.new_page()
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.route("**/__shimeji_fixture__",lambda r:r.fulfill(body=GAME_FIXTURE,content_type="text/html"))
    p.goto(URL)
    p.wait_for_function("!!window.L2TL && document.querySelector('.ga-hero-avatar')?.dataset.avatarSkin==='so'")
    check(p.locator(".ga-hero-avatar svg").count()==1,"default Shimeji is the Game Arena portrait")
    p.click('[data-play="sky-run"]')
    p.wait_for_selector('.ga-board-avatar svg')
    prompt=p.locator('#ga-panel h2').inner_text()
    p.click('[data-a="avatar"]')
    p.wait_for_function("document.querySelectorAll('[name=tl-skin]:not(:disabled)').length===16")
    p.click('label[data-skin-card="femme"]')
    p.evaluate("L2TL.closePanel()")
    p.wait_for_function("Array.from(document.querySelectorAll('#ga-root [data-l2-avatar=self]')).every(el=>el.dataset.avatarSkin==='femme'&&el.querySelector('img')?.naturalWidth>0)")
    check(p.locator('#ga-panel h2').inner_text()==prompt,"changing Shimeji updates game portrait without restarting round")
    check(p.locator('.ga-adventure [data-checkpoint]').count()==16,"V6 map has start and 15 checkpoints")
    check(p.locator('.ga-map-actor').get_attribute('data-step')=='0',"V6 actor starts at first checkpoint")
    p.click('[data-solo="0"]')
    check(p.locator('.ga-map-actor').get_attribute('data-step')=='1',"V6 actor moves on answer")
    reaction='happy' if 'right' in (p.locator('[data-solo="0"]').get_attribute('class') or '') else 'sad'
    check(p.locator('.ga-board-avatar').get_attribute('data-avatar-pose')==reaction,"V6 sprite reacts to correct or wrong answer")
    p.click('[data-a="solo-next"]')
    check(p.locator('.ga-map-actor').get_attribute('data-step')=='1' and p.locator('.ga-board-avatar').get_attribute('data-avatar-pose') is None,"next question preserves checkpoint and restores neutral sprite")
    for mode in ['deep-sea','neon-city','forest-temple']:
        p.click('[data-play="'+mode+'"]')
        p.wait_for_selector('.ga-board-avatar[data-avatar-skin="femme"] img')
    check(True,"all four maps use the chosen Shimeji as their board token")
    p.click('[data-a="host-panel"]')
    p.click('[data-a="host"]')
    p.wait_for_selector('.ga-roster .ga-small-avatar[data-avatar-skin="femme"] img')
    check(p.evaluate("__gameTest.writes.some(x=>x.op==='set'&&x.ref.endsWith('/players/u1')&&x.d.avatarSkin==='femme'&&!JSON.stringify(x.d).includes('data:image'))"),"multiplayer join stores only bundled skin ID")
    p.evaluate("__gameTest.other('gojo')")
    p.wait_for_selector('.ga-roster [data-avatar-skin="gojo"] img')
    check(True,"other players render their own Shimeji portraits")
    p.evaluate("L2TL.openPanel('skin')")
    p.click('label[data-skin-card="bee"]')
    p.evaluate("L2TL.closePanel()")
    p.wait_for_function("__gameTest.writes.some(x=>x.op==='update'&&x.d.avatarSkin==='bee'&&Object.keys(x.d).length===1)")
    check(True,"avatar change syncs one field only, never name or score")
    p.evaluate("__gameTest.other('https://invalid.example/avatar.jpg')")
    p.wait_for_selector('.ga-roster [data-avatar-skin="so"] svg')
    check(True,"unrecognized remote skin falls back to the default")
    p.evaluate("__gameTest.other('gojo');__gameTest.play()")
    p.wait_for_selector('.ga-race-token [data-avatar-skin="gojo"] img')
    check(p.locator('.ga-race-token').count()==2 and p.locator('.ga-race-token').first.get_attribute('style')=='--race-pct:20%',"V6 multiplayer avatar marks score-based race position")
    p.evaluate("L2O5.start('all')")
    p.wait_for_selector('.o5top [data-avatar-skin="bee"] img')
    check(True,"quick quiz also uses personal Shimeji")
    p.click('.o5opt[data-i="'+str(p.evaluate("L2O5.state().L[0].ans"))+'"]')
    check(p.locator('.o5top [data-l2-avatar]').get_attribute('data-avatar-pose')=='happy',"V6 quick quiz celebrates correct answer")
    check(not errors,f"game page errors: {errors}")
    context.close()
    context=browser.new_context(viewport={"width":390,"height":780},is_mobile=True,has_touch=True)
    p=context.new_page()
    p.route("**/__shimeji_fixture__",lambda r:r.fulfill(body=GAME_FIXTURE,content_type="text/html"))
    p.goto(URL)
    p.wait_for_function("!!window.L2TL")
    p.evaluate("__gameTest.legacy=true")
    p.click('[data-a="host-panel"]')
    p.click('[data-a="host"]')
    p.wait_for_selector('.ga-roster [data-avatar-skin="so"] svg')
    check(p.evaluate("__gameTest.writes.filter(x=>x.op==='set'&&x.ref.endsWith('/players/u1')).length===2 && Object.values(__gameTest.docs).some(x=>x.uid==='u1'&&!('avatarSkin' in x))"),"old Firestore rules do not block creating a game room")
    check(p.locator('.ga-profile').is_visible() and p.evaluate("document.documentElement.scrollWidth===innerWidth"),"game avatar profile fits mobile")
    context.close()
    browser.close()
finally:
    srv.shutdown()
print(f"All {passed} Shimeji checks passed.")
