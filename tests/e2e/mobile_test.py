"""E2E: tối ưu điện thoại (ui/mobile.js) – 360 px: mọi trang chính không tràn ngang, thanh trên một hàng và tự ẩn khi cuộn xuống/hiện khi cuộn lên,
nút 💬 lùi khi cuộn, ô nhập ≥ 16 px, chữ căn đều được chuyển căn trái; máy tính không bị ảnh hưởng."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8814','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8814/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':360,'height':740},is_mobile=True,has_touch=True);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U);pg.wait_for_timeout(2500)
    tops=pg.evaluate("[...document.querySelectorAll('.view:not(.detail)')].map(v=>v.id)")+['oj-tong-hai-so','bn-cn9-tn-1','ck1-01','ot9-van-1','nv-ck1']
    bad=[]
    for h in tops:
        pg.evaluate(f"location.hash='#{h}'");pg.wait_for_timeout(250);w=pg.evaluate('document.documentElement.scrollWidth')
        if w>360:bad.append((h,w))
    ok(not bad,f'{len(tops)} trang không tràn ngang ở 360 px {bad[:5]}')
    pg.evaluate("location.hash='#tong-quan'");pg.wait_for_timeout(300)
    hb=pg.evaluate("document.querySelector('.top').getBoundingClientRect().height");ok(hb<=110,f'thanh trên gọn ({hb:.0f} px)')
    ok(pg.evaluate("getComputedStyle(document.querySelector('#q')).fontSize")=='16px','ô tìm 16 px (iPhone không phóng to)')
    pg.evaluate("location.hash='#ot9-van-1'");pg.wait_for_timeout(500);pg.mouse.wheel(0,1200);pg.wait_for_timeout(500)
    ok(pg.evaluate("document.body.classList.contains('l2hd') && document.querySelector('.top').getBoundingClientRect().bottom<=1"),'cuộn xuống: thanh trên ẩn')
    ok(pg.evaluate("getComputedStyle(document.getElementById('aibtn')).opacity")=='0','cuộn xuống: nút 💬 lùi đi')
    pg.mouse.wheel(0,-300);pg.wait_for_timeout(500);ok(not pg.evaluate("document.body.classList.contains('l2hd')"),'cuộn lên: thanh trên hiện lại')
    ok(pg.evaluate("[...document.querySelectorAll('#ot9-van-1 p,#ot9-van-1 div')].every(e=>getComputedStyle(e).textAlign!=='justify')"),'không còn chữ căn đều trên điện thoại')
    pg.set_viewport_size({'width':1280,'height':800});pg.wait_for_timeout(300);pg.evaluate("location.hash='#tong-quan'");pg.wait_for_timeout(400)
    ok(pg.evaluate("getComputedStyle(document.querySelector('.brand span')).display")!='none','máy tính: thanh trên giữ nguyên')
    ok(not errs,f'errors {errs[:2]}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
