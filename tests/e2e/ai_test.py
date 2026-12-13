"""E2E: Hỏi AI – chế độ chép & mở Claude (không có claude.use) và chế độ hỏi trực tiếp qua khả năng `sample` (giả lập)."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8798','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8798/index.html'
MOCK="""window.__calls=[];window.claude={use:async n=>{if(n!=='sample')return null;const f=async(msgs,o)=>{window.__calls.push(msgs);const t='Trả lời: <b>không phải HTML</b> '+msgs.length;o&&o.onText&&o.onText({text:t.slice(0,8),delta:''});return{text:t,truncated:false}};f.limits=async()=>({images:true});return f}};"""
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':1280,'height':900},permissions=['clipboard-read','clipboard-write']);pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));ctx.route('https://**',lambda r:r.abort())
    pg.goto(U+'#nh-kh-17');pg.wait_for_timeout(1500)
    pg.click('#aibtn');ok(pg.is_visible('#aipanel'),'mở khung Hỏi AI')
    ok('Chép & mở Claude' in pg.inner_text('#aisend'),'không có claude.use → chế độ chép & mở')
    pg.fill('#aiq','Giải thích câu này')
    with ctx.expect_page() as np: pg.click('#aisend')
    nu=np.value.url;ok(nu.startswith('https://claude.ai/new'),'mở tab claude.ai: '+nu[:40])
    clip=pg.evaluate('navigator.clipboard.readText()');ok('Giải thích câu này' in clip and 'nh-kh-17' in clip,'đã chép câu hỏi kèm nội dung trang')
    ok(pg.locator('#aipanel .aim.u').count()==1,'hiện câu hỏi trong khung')
    # chế độ hỏi trực tiếp
    p2=b.new_page(viewport={'width':390,'height':844});p2.add_init_script(MOCK);p2.route('https://**',lambda r:r.abort());e2=[];p2.on('pageerror',lambda e:e2.append(str(e)))
    p2.goto(U+'#nh-kh-17');p2.wait_for_timeout(1500);p2.click('#aibtn');p2.wait_for_timeout(300)
    ok(p2.inner_text('#aisend')=='Gửi','có sample → hỏi trực tiếp');ok(p2.is_visible('#aiimgwrap label'),'nút đính ảnh khi hỗ trợ ảnh')
    p2.click('#aipanel [data-q^="Gợi ý"]');p2.wait_for_timeout(500)
    a=p2.locator('#aipanel .aim.a').last;ok('<b>' in a.inner_text() and a.locator('b').count()==0,'câu trả lời hiển thị dạng chữ, không chèn HTML')
    c=p2.evaluate('window.__calls[0]');ok('NỘI DUNG TRANG' in c[-1]['content'] and 'nh-kh-17' in c[-1]['content'],'gửi kèm nội dung trang')
    p2.fill('#aiq','Hỏi tiếp');p2.keyboard.press('Enter');p2.wait_for_timeout(400)
    c2=p2.evaluate('window.__calls[1]');ok(len(c2)==5,'giữ lịch sử hội thoại (%d tin)'%len(c2))
    w=p2.evaluate('document.documentElement.scrollWidth');ok(w==390,'điện thoại không tràn %d'%w)
    bx=p2.locator('#aipanel').bounding_box();ok(bx['x']>=0 and bx['x']+bx['width']<=390,'khung vừa màn hình điện thoại')
    p2.screenshot(path=os.path.join(OUT,'ai-phone.png'))
    p2.click('[data-ai="new"]');ok(p2.locator('#aipanel .aim').count()==1,'cuộc trò chuyện mới')
    ok(not errs and not e2,f'errors {errs} {e2}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
