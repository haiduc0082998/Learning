"""E2E: Tóm tắt – lời giải tự luận dài có khung “📌 Tóm tắt”; trang bài học có “📌 Tóm tắt trang”."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8800','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8800/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#tt-hki-b1');pg.wait_for_timeout(1200)
    ok(pg.locator('#tt-hki-b1 .l2sum li').count()==2 and '30 m' in pg.inner_text('#tt-hki-b1 .l2sum'),'Toán thực tế: tóm tắt kết quả từng ý')
    pg.goto(U+'#nh-cd-tl1');pg.wait_for_timeout(300);ok(pg.locator('#nh-cd-tl1 .l2sum li').count()>=4,'GDCD tự luận có tóm tắt')
    pg.goto(U+'#nh-kh-17');pg.wait_for_timeout(300);ok(pg.locator('#nh-kh-17 .l2sum').count()==0,'trắc nghiệm không có tóm tắt')
    pg.goto(U+'#nv30-02');pg.wait_for_timeout(500);t=pg.inner_text('#nv30-02') ;ok(pg.locator('#nv30-02 .l2sum').count()>=2 and 'Kết bài' in t,'Ngữ văn 30 đề: tóm tắt đáp án + dàn ý viết')
    # tất cả câu tự luận dài đều có tóm tắt ≥ 2 ý
    bad=pg.evaluate("()=>{const re=new RegExp('[.!?]\\s|\\n');return window.NH_ITEMS.filter(x=>x.kieu==='tl'&&String(x.sol).length>350&&String(x.sol).split(re).filter(s=>s.trim().length>15).length>=2).filter(x=>!window.L2SUM.html(x.sol)).map(x=>x.id)}")
    ok(not bad,'mọi lời giải tự luận dài đều có tóm tắt: thiếu %s'%bad[:8])
    # trang bài học
    r=pg.evaluate("""()=>{const vs=[...document.querySelectorAll('.view')];let n=0;const no=[];for(const v of vs){window.L2SUM.page(v);if(v.querySelector('details.l2sumpg'))n++;else if(v.querySelectorAll('h2,h3').length>=3)no.push(v.id)}return{n,all:vs.length,no:no.slice(0,12)}}""")
    cnt=r['n'];views=range(r['all']);print('chưa có:',r['no'])
    print('trang có tóm tắt:',cnt,'/',len(views))
    ok(cnt>=20,'nhiều trang bài học có Tóm tắt trang (%d)'%cnt)
    pg.goto(U+'#lich-su-dia-li');pg.wait_for_timeout(600);d=pg.locator('#lich-su-dia-li details.l2sumpg')
    ok(d.count()==1,'Sử – Địa có Tóm tắt trang');d.locator('summary').click();a=d.locator('[data-l2go]').nth(2);tgt=a.get_attribute('data-l2go');a.click();pg.wait_for_timeout(700)
    y=pg.evaluate(f"document.getElementById('{tgt}').getBoundingClientRect().top");ok(-5<y<200,'bấm mục → cuộn tới phần đó (%d)'%y)
    pg.goto(U+'#thi-thu');pg.on('dialog',lambda d:d.accept());pg.click('#thi-thu [data-thi="GDCD"]');pg.wait_for_timeout(300);pg.click('[data-thisubmit]');pg.wait_for_timeout(500)
    ok(pg.locator('#thi-thu .l2sum').count()>=1,'thi thử: tóm tắt ở câu tự luận sau khi nộp')
    pg.click('[data-thiquit], [data-thinew]') if pg.locator('[data-thinew]').count() else None
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#nv30-05');pg.wait_for_timeout(600)
    pg.locator('#nv30-05 .l2sum').last.scroll_into_view_if_needed();pg.screenshot(path=os.path.join(OUT,'tomtat-phone.png'))
    w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,'điện thoại không tràn %d'%w)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
