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
    browser.close()
finally:
    srv.shutdown()
print(f"All {passed} Shimeji checks passed.")
