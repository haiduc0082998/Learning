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
    pg.click('#aipanel [data-bot="chatgpt"]');ok(pg.inner_text('#aisend')=='Chép & mở ChatGPT','chọn ChatGPT')
    pg.evaluate("window.open=u=>{window.__open=u}");pg.fill('#aiq','Hỏi ChatGPT');pg.click('#aisend');pg.wait_for_timeout(200)
    u=pg.evaluate('window.__open');ok(u.startswith('https://chatgpt.com/?q='),'mở ChatGPT điền sẵn: '+u[:30])
    pg.click('#aipanel [data-bot="gemini"]');pg.fill('#aiq','Hỏi Gemini');pg.click('#aisend');pg.wait_for_timeout(200)
    ok(pg.evaluate('window.__open')=='https://gemini.google.com/app','mở Gemini')
    ok('Hỏi Gemini' in pg.evaluate('navigator.clipboard.readText()'),'Gemini: đã chép để dán')
    pg.reload();pg.wait_for_timeout(1200);pg.click('#aibtn');ok(pg.get_attribute('#aipanel [data-bot="gemini"]','aria-pressed')=='true','nhớ lựa chọn AI')
    pg.click('#aipanel [data-bot="claude"]')
    # Botpress (giả lập cdn của Botpress): mặc định đã có bot của chủ trang (ai-config.js, cấu hình JSON v3.7)
    def bpstub(r):
        u=r.request.url
        if u.endswith('/inject.js'): r.fulfill(status=200,content_type='text/javascript',body="window.botpress={on(e,f){window.__on=f},init(c){window.__init=c;setTimeout(()=>window.__on&&window.__on(),50)},open(){window.__bpo=1},sendMessage(m){window.__bpm=m;return Promise.resolve()}}")
        elif u.endswith('.json'): r.fulfill(status=200,content_type='application/json',headers={'Access-Control-Allow-Origin':'*'},body='{"botId":"2f0578e5-d86c-491f-8c69-64bc86057aba","configuration":{"website":{}},"clientId":"7294d0fb-838c-44c9-a8ca-fcc5a56534e1"}')
        else: r.fulfill(status=200,content_type='text/javascript',body="")
    ctx.route('https://cdn.botpress.cloud/**',bpstub);ctx.route('https://files.bpcontent.cloud/**',bpstub)
    pg.click('#aipanel [data-bot="botpress"]');ok(not pg.is_disabled('#aisend') and pg.inner_text('#aisend')=='Gửi tới Botpress','Botpress dùng sẵn bot mặc định')
    pg.fill('#aiq','Hàm số bậc nhất là gì?');pg.click('#aisend');pg.wait_for_timeout(1500)
    ini=pg.evaluate('window.__init');ok(ini and ini['botId'].startswith('2f0578e5') and ini['clientId'].startswith('7294'),'init Botpress từ cấu hình JSON')
    ok(pg.evaluate('window.__bpo')==1 and 'Hàm số bậc nhất' in (pg.evaluate('window.__bpm') or ''),'mở Botpress và gửi câu hỏi')
    # dán link chia sẻ / mã sai
    pg.evaluate("localStorage.removeItem('tlht-ai-botpress')");pg.reload();pg.wait_for_timeout(1200);pg.click('#aibtn')
    r=pg.evaluate('''()=>{const t=document.getElementById('aibpcode');return !!t}''');ok(r,'có ô dán mã')
    # dự phòng: không tải được inject.js → mở link chia sẻ
    p3=ctx.new_page();p3.route('https://cdn.botpress.cloud/**',lambda r:r.abort());p3.goto(U+'#bai-tap');p3.wait_for_timeout(1200)
    p3.evaluate("window.open=u=>{window.__open=u}");p3.click('#aibtn');p3.click('#aipanel [data-bot="botpress"]');p3.fill('#aiq','Hỏi bot');p3.click('#aisend');p3.wait_for_timeout(1500)
    ok((p3.evaluate('window.__open') or '').startswith('https://cdn.botpress.cloud/webchat/v3.7/shareable.html?configUrl='),'bị chặn → mở link chia sẻ Botpress')
    p3.evaluate("localStorage.setItem('tlht-ai-bot','claude')");p3.close()
    pg.evaluate("localStorage.setItem('tlht-ai-bot','claude')")
    # chế độ hỏi trực tiếp
    p2=b.new_page(viewport={'width':390,'height':844});p2.add_init_script(MOCK);p2.route('https://**',lambda r:r.abort());e2=[];p2.on('pageerror',lambda e:e2.append(str(e)))
    p2.goto(U+'#nh-kh-17');p2.wait_for_timeout(1500);p2.click('#aibtn');p2.wait_for_timeout(300)
    ok(p2.inner_text('#aisend')=='Gửi','có sample → hỏi trực tiếp');p2.click('#aipanel [data-bot="chatgpt"]');ok('ChatGPT' in p2.inner_text('#aisend') and not p2.is_visible('#aiimgwrap label'),'trong claude.ai chọn ChatGPT → chép & mở');p2.click('#aipanel [data-bot="claude"]');ok(p2.is_visible('#aiimgwrap label'),'nút đính ảnh khi hỗ trợ ảnh')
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
