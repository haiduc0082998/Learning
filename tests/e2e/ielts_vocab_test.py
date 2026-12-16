"""Từ vựng IELTS 7.5–9.0: 500 từ, 20 chủ đề, tra từ, kiểm tra nhanh theo nguồn, trang chủ đề."""
import os,sys,subprocess,time
from playwright.sync_api import sync_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));U='http://localhost:8823/index.html';F=[]
def ok(c,m):print(('OK  ' if c else 'FAIL ')+m);(None if c else F.append(m))
srv=subprocess.Popen(['python3','-m','http.server','8823','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#tieng-anh');pg.wait_for_timeout(2000)
    n=pg.evaluate("window.ENG.filter(l=>l.band).length");w=pg.evaluate("window.ENG.filter(l=>l.band).reduce((a,l)=>a+l.v.length,0)")
    ok(n==20 and w==500,f'20 chủ đề, 500 từ ({n},{w})')
    ok(pg.evaluate("(()=>{const k=x=>x.split('|')[0].toLowerCase();const B=window.ENG.filter(l=>l.band).flatMap(l=>l.v.map(k));const O=new Set(window.ENG.filter(l=>!l.band).flatMap(l=>l.v.map(k)));return new Set(B).size===B.length&&B.every(w=>!O.has(w))})()"),'500 từ không trùng nhau và không trùng bài cũ')
    ok(pg.evaluate("window.ENG.filter(l=>l.band).every(l=>l.v.every(x=>x.split('|').length===5))"),'mỗi từ đủ 5 trường')
    ok('Từ vựng IELTS band 7.5–9.0' in pg.inner_text('#tieng-anh'),'mục mới trên trang Tiếng Anh')
    pg.click('#qzPool [data-p="band"]');pg.wait_for_timeout(200);wq=pg.inner_text('#qzBox .qw b')
    ok(pg.evaluate(f"window.ENG.filter(l=>l.band).some(l=>l.v.some(x=>x.split('|')[0]==={wq!r}))"),'kiểm tra nhanh lấy từ bộ IELTS 7.5–9.0')
    pg.fill('#dictQ','khoảng cách số');pg.wait_for_timeout(200);ok('digital divide' in pg.inner_text('#dict'),'tra nghĩa tiếng Việt ra từ mới')
    pg.goto(U+'#ielts-v-thanh-ngu');pg.wait_for_timeout(600);ok(pg.locator('#ielts-v-thanh-ngu .vc').count()==25,'trang chủ đề có 25 thẻ')
    ok(pg.evaluate('document.documentElement.scrollWidth')<=390,'điện thoại không tràn')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
