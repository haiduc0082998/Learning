"""Ôn nhanh 5 phút: vào từ Tổng quan, chơi, điểm/chuỗi, ghi L2P, hết giờ → kết quả + kỉ lục, phím tắt, điện thoại."""
import os,sys,subprocess,time,json
from playwright.sync_api import sync_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));U='http://localhost:8824/index.html';F=[]
def ok(c,m):print(('OK  ' if c else 'FAIL ')+m);(None if c else F.append(m))
srv=subprocess.Popen(['python3','-m','http.server','8824','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw in [(1280,800),(390,844)]:
        c=b.new_context(viewport={'width':vw[0],'height':vw[1]});c.route('https://**',lambda r:r.abort())
        c.add_init_script("localStorage.setItem('tlht-tl-cfg',JSON.stringify({an:true}))")
        pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(e.message));pg.on('dialog',lambda d:d.accept())
        pg.clock.install()
        pg.goto(U+'#tong-quan');pg.clock.run_for(2500)
        ok(pg.locator('#tong-quan .o5promo').count()==1,f'{vw[0]}: banner ở Tổng quan')
        pg.click('#tong-quan .o5promo');pg.clock.run_for(500);ok(pg.is_visible('#on-5p .o5mode'),'mở trang Ôn nhanh 5 phút')
        n=pg.locator('#on-5p .o5mode').count();ok(n>=4,f'có {n} chế độ')
        pg.click('#on-5p .o5mode[data-m="all"]');pg.clock.run_for(300);ok(pg.is_visible('#on-5p .o5opt') and '5:00' in pg.inner_text('#on-5p .o5time'),'bắt đầu, đồng hồ 5:00')
        # trả lời đúng 3 câu liên tiếp → ×2
        for k in range(4):
            a=pg.evaluate("(()=>{const G=L2O5.state();return G.L[G.i].ans})()");pg.click(f'#on-5p .o5opt[data-i="{a}"]');pg.clock.run_for(800)
        ok(pg.evaluate("L2O5.state().score")==10+10+10+20 and pg.inner_text('#on-5p .o5combo')=='×2','chuỗi 3 đúng → ×2 (10+10+10+20)')
        a=pg.evaluate("(()=>{const G=L2O5.state();return (G.L[G.i].ans+1)%G.L[G.i].opts.length})()");pg.click(f'#on-5p .o5opt[data-i="{a}"]');pg.clock.run_for(200)
        ok('Đáp án' in pg.inner_text('#on-5p .o5fb') and pg.inner_text('#on-5p .o5combo')=='×1','sai → hiện đáp án, mất chuỗi')
        pg.clock.run_for(2200);a=pg.evaluate("L2O5.state().L[L2O5.state().i].ans");pg.keyboard.press(str(a+1));pg.clock.run_for(800)
        ok(pg.evaluate("L2O5.state().ok")==5,'phím số chọn đáp án')
        h=pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('tlht-hist')||'{}')).length");ok(h>=1,'câu ngân hàng được ghi vào lịch sử/ôn câu sai')
        pg.clock.fast_forward(301000);pg.clock.run_for(500)
        t=pg.inner_text('#on-5p');ok('điểm' in t and 'Kỉ lục mới' in t and 'Câu làm sai (1)' in t,'hết 5 phút → kết quả, kỉ lục, câu sai')
        ok(json.loads(pg.evaluate("localStorage.getItem('tlht-5p-best')"))['all']['d']>0,'lưu kỉ lục')
        pg.click('#on-5p [data-m="all"]');pg.clock.run_for(300);ok(pg.is_visible('#on-5p .o5opt'),'chơi lại')
        pg.goto(U+'#tong-quan');pg.clock.run_for(500);ok(pg.evaluate("L2O5.state()")is None,'rời trang → dừng ván')
        pg.goto(U+'#on-5p');pg.clock.run_for(300);pg.click('#on-5p .o5mode[data-m="__vocab__"]');pg.clock.run_for(300);ok(pg.locator('#on-5p .o5w').count()==1,'chế độ từ vựng tiếng Anh')
        ok(pg.evaluate('document.documentElement.scrollWidth')<=vw[0],'không tràn ngang')
        if vw[0]==390:pg.screenshot(path=os.path.join(ROOT,'tests/e2e/out/on5p.png'))
        bad=[e for e in errs if 'textContent' not in e and 'innerHTML' not in e];ok(not bad,f'errors {bad[:2]}')
        c.close()
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
