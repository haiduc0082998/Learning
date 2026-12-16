"""E2E: trợ lý học tập Sổ (ui/troly.js) – nhân vật shimeji (rơi xuống, đi lại, kéo thả, ngủ), bảng trợ lý (kế hoạch, nhắc nhở, lịch tuần,
Pomodoro, trò chuyện bằng luật), nhắc nhở kêu đúng giờ (đồng hồ giả), nút 💬 cũ ẩn nhưng vẫn gọi được Botpress/AI qua trợ lý."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8815','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8815/index.html'
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H,mob in [(1280,800,False),(390,780,True)]:
        c=b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob);pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
        pg.clock.install(time=time.mktime((2026,12,15,10,0,0,0,0,-1)))
        pg.add_init_script('Math.random=()=>0.5');pg.goto(U+'#tong-quan');pg.wait_for_timeout(300);pg.clock.run_for(4000)
        tag=f'[{W}px] '
        ok(pg.locator('#tlpet').is_visible(),tag+'nhân vật xuất hiện')
        y=pg.evaluate('L2TL.S.y');G=pg.evaluate(f'innerHeight-{52 if mob else 64}-{8 if mob else 6}');ok(abs(y-G)<2,tag+f'rơi xuống chạm đáy ({y:.0f}/{G})')
        ok(not pg.locator('#aibtn').is_visible(),tag+'nút 💬 cũ được ẩn')
        if not mob:
            pg.evaluate("L2TL.S.dir=1;L2TL.S.x=300;document.getElementById('tlpet').className='walk';L2TL.S.st='walk';L2TL.S.until=performance.now()+5000");x0=pg.evaluate('L2TL.S.x');pg.clock.run_for(1500);x1=pg.evaluate('L2TL.S.x');ok(x1>x0+10,tag+f'đi bộ ({x0:.0f}→{x1:.0f})')
            pg.evaluate("L2TL.S.st='sit';L2TL.S.until=performance.now()+1e6");pg.clock.run_for(100);bx=pg.locator('#tlpet').bounding_box();pg.mouse.move(bx['x']+30,bx['y']+30);pg.mouse.down();pg.mouse.move(600,250,steps=8);pg.clock.run_for(100)
            st=pg.evaluate('L2TL.S.st')+' '+str(pg.evaluate('[L2TL.S.x,L2TL.S.y]'))+' '+str(bx);ok(st.startswith('drag '),tag+'kéo nhân vật '+st);pg.mouse.up();pg.clock.run_for(3000);ok(abs(pg.evaluate('L2TL.S.y')-G)<2,tag+'thả ra thì rơi xuống đáy')
            pg.evaluate("L2TL.S.idleAt=Date.now()-100000");pg.clock.run_for(800);ok(pg.evaluate('L2TL.S.st')=='sleep',tag+'để yên lâu thì ngủ')
        # mở bảng
        pg.evaluate("L2TL.S.st='sit'");bx=pg.locator('#tlpet').bounding_box();pg.mouse.click(bx['x']+bx['width']/2,bx['y']+bx['height']/2);pg.clock.run_for(300)
        ok(pg.locator('#tlpanel').is_visible(),tag+'bấm nhân vật mở trợ lý')
        ok(pg.locator('#tlpanel .tlrow').count()>=2,tag+'kế hoạch hôm nay có việc')
        ok(pg.evaluate('document.documentElement.scrollWidth')<=W,tag+'không tràn ngang')
        if mob:
            bb=pg.locator('#tlpanel').bounding_box();ok(bb['width']>=W-2 and abs(bb['y']+bb['height']-H)<3,tag+'điện thoại: bảng dạng tấm dưới đáy')
        pg.screenshot(path=os.path.join(OUT,f'troly_{W}.png'))
        c.close()
    # ---- chức năng (desktop) ----
    c=b.new_context(viewport={'width':1280,'height':800});pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.clock.install(time=time.mktime((2026,12,15,10,0,0,0,0,-1)))
    pg.goto(U+'#tong-quan');pg.wait_for_timeout(300);pg.clock.run_for(3000)
    T=lambda s:pg.evaluate('q=>L2TL.tra(q)',s)
    r=pg.evaluate("()=>{const r=L2TL.parseNhac('nhắc tôi học hóa lúc 20h');return [r.text,new Date(r.at).getHours(),new Date(r.at).getMinutes()]}");ok(r==['Học hóa',20,0],f'hiểu “lúc 20h” {r}')
    r=pg.evaluate("()=>{const r=L2TL.parseNhac('nhắc uống nước sau 30 phút');return [r.text,Math.round((r.at-Date.now())/60000)]}");ok(r==['Uống nước',30],f'hiểu “sau 30 phút” {r}')
    r=pg.evaluate("()=>{const r=L2TL.parseNhac('nhắc ôn từ vựng 6h30 sáng mỗi ngày');return [r.text,r.hm,r.days.length]}");ok(r==['Ôn từ vựng','06:30',7],f'hiểu “6h30 sáng mỗi ngày” {r}')
    r=pg.evaluate("()=>{const r=L2TL.parseNhac('nhắc làm bài tập 8 giờ tối mai');const d=new Date(r.at);return [r.text,d.getDate(),d.getHours()]}");ok(r==['Làm bài tập',16,20],f'hiểu “8 giờ tối mai” {r}')
    L=T('nhắc tôi uống nước sau 2 phút');ok('Đã đặt' in L,'đặt nhắc bằng lời')
    pg.clock.fast_forward(110000);pg.clock.run_for(16000);bubble=pg.inner_text('#tlbub');ok('Uống nước' in bubble and pg.locator('#tlbub').is_visible(),f'nhắc kêu đúng giờ: {bubble[:40]}')
    ok('Còn' in T('ngày thi là 25/12') and pg.evaluate("localStorage.getItem('tlht-thi-ngay')")=='"2026-12-25"','đặt ngày thi bằng lời')
    ok('10 ngày' in T('còn bao nhiêu ngày thi'),'đếm ngược ngày thi')
    ok('Đã bật hẹn giờ 1' in T('pomodoro 1'),'bật pomodoro');pg.clock.run_for(2000);ok(pg.locator('#tlpomo').is_visible() and '🍅' in pg.inner_text('#tlpomo'),'đồng hồ pomodoro trên đầu nhân vật')
    pg.clock.fast_forward(50000);pg.clock.run_for(16000);ok('Hết giờ tập trung' in pg.inner_text('#tlbub') and pg.evaluate("JSON.parse(localStorage.getItem('tlht-tl-pomo')).mode")=='nghi','hết giờ → tự chuyển nghỉ')
    T('dừng hẹn giờ')
    ok(T('hôm nay học gì').startswith('Hôm nay còn'),'hỏi kế hoạch')
    ok('Chuỗi' in T('tiến độ'),'hỏi tiến độ')
    ok(pg.evaluate("L2TL.tra('giải thích định luật bảo toàn năng lượng')") is None,'câu khó → chuyển AI')
    pg.evaluate("L2TL.openPanel('hoi')");pg.fill('#tlq','giải thích định luật bảo toàn năng lượng');pg.press('#tlq','Enter');pg.clock.run_for(400)
    ok('AI' in pg.inner_text('#tlpanel .tlmsgs'),'trợ lý mời hỏi AI');pg.click('#tlpanel .tlhoiai');pg.clock.run_for(500)
    ok(pg.locator('#aipanel.on, #aipanel[open], #aipanel:not([hidden])').count()>=1 and pg.input_value('#aiq').startswith('giải thích'),'chuyển câu hỏi sang bảng AI')
    # lịch tuần
    pg.evaluate("L2TL.openPanel('lich')");pg.fill('#tl-mon','Hóa học');pg.fill('#tl-gio','10:30');pg.click('#tl-flich .tlbtn.pri');ok(pg.locator('#tlpanel .tlrow').count()==1,'thêm buổi lịch tuần')
    pg.evaluate("L2TL.closePanel()");pg.clock.fast_forward(32*60000);pg.clock.run_for(16000);bb=pg.inner_text('#tlbub');ok('Hóa học' in bb,'buổi học theo lịch tuần kêu đúng giờ: '+bb[:60]+' '+pg.evaluate('new Date().toTimeString().slice(0,8)'))
    # ẩn / gọi lại
    pg.evaluate("L2TL.anPet(true)");ok(not pg.locator('#tlpet').is_visible() and pg.locator('#tlgoi').is_visible(),'ẩn nhân vật, còn nút 📓')
    pg.click('#tlgoi');ok(pg.locator('#tlpet').is_visible(),'gọi nhân vật lại')
    ok(not errs,f'errors {errs[:3]}')
    b.close()
srv.kill()

# ---------- Nâng cao (admin), bộ hình, chuột phải ----------
F2=[]
MOCK=os.path.join(os.path.dirname(__file__),'mockfb')
def fb(route):
    n=route.request.url.rsplit('/',1)[-1];route.fulfill(status=200,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=open(os.path.join(MOCK,n)).read())
srv=subprocess.Popen(['python3','-m','http.server','8815','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch()
    c=b.new_context(viewport={'width':1280,'height':800});c.route('https://**',lambda r:r.abort());c.route('https://www.gstatic.com/firebasejs/**',fb)
    pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
    pg.goto(U+'#tong-quan');pg.wait_for_timeout(2500)
    bx=pg.locator('#tlpet').bounding_box();pg.mouse.click(bx['x']+bx['width']/2,bx['y']+bx['height']/2,button='right');pg.wait_for_timeout(300)
    ok(pg.locator('#tlpanel').is_visible() and pg.locator('#tlpanel .tltabs [data-t="hoi"].on').count()==1,'chuột phải → mở khung chat')
    ok(pg.locator('#tlpanel .tltabs [data-t="nc"]').is_hidden(),'khách: không thấy tab Nâng cao')
    ok(pg.evaluate("!window.TL_SKINS"),'nhân vật mặc định: không tải bộ hình 1,5 MB')
    pg.click('#tlpanel .tltabs [data-t="nx"]');pg.wait_for_function("document.querySelectorAll('#tlpanel [name=\"tl-my\"]').length>=10 && document.querySelector('#tlpanel [name=\"tl-my\"][value=\"meo\"]').closest('label').querySelector('img')",timeout=8000)
    ok(pg.locator('#tlpanel [name="tl-my"][value="elf"]').is_disabled() and pg.locator('#tlpanel [name="tl-my"][value="bee"]').is_disabled() and not pg.locator('#tlpanel [name="tl-my"][value="meo"]').is_disabled(),'tài khoản thường: khóa nhân vật cao cấp, mở nhân vật thường')
    pg.click('#tlpanel label:has([name="tl-my"][value="meo"])');pg.wait_for_timeout(400)
    ok(pg.evaluate("localStorage.getItem('tlht-tl-skin')")=='"meo"' and pg.locator('#tlpet img.tlimg').count()==1,'tài khoản thường: đổi sang Mèo mướp')
    pg.evaluate("localStorage.setItem('tlht-tl-skin',JSON.stringify('elf'))");pg.click('#tlpanel .tltabs [data-t="hom"]');pg.evaluate("L2TL.apG(L2TL.G())");pg.wait_for_timeout(300)
    ok(pg.evaluate("!(document.querySelector('#tlpet img.tlimg') && document.querySelector('#tlpet img.tlimg').src.includes(window.TL_SKINS.elf.f.binh[0].slice(30,80)))"),'tự sửa localStorage sang cao cấp → không áp dụng')
    pg.evaluate("localStorage.removeItem('tlht-tl-skin');L2TL.apG(L2TL.G())")
    pg.evaluate("L2TL.closePanel()")
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(900);pg.click('#tai-khoan button[data-mode="up"]');pg.fill('#tai-khoan [name=ten]','Admin');pg.fill('#tai-khoan [name=email]','ad@x.vn');pg.fill('#tai-khoan [name=pw]','matkhau1');pg.click('#tai-khoan [type=submit]');pg.wait_for_timeout(1500)
    uid=pg.evaluate("localStorage.getItem('mockauth')");pg.evaluate(f"(()=>{{const s=JSON.parse(localStorage.getItem('mockfs'));s['users/{uid}'].role='admin';localStorage.setItem('mockfs',JSON.stringify(s))}})()");pg.reload();pg.wait_for_timeout(2500)
    pg.evaluate("L2TL.openPanel('hom')");pg.wait_for_timeout(200)
    ok(pg.locator('#tlpanel .tltabs [data-t="nc"]').is_visible(),'admin: thấy tab Nâng cao');pg.click('#tlpanel .tltabs [data-t="nc"]')
    pg.wait_for_function("document.querySelectorAll('#tlpanel [name=\"tl-skin\"]').length>1",timeout=8000)
    ok(pg.locator('#tlpanel [name="tl-skin"]').count()==9,'9 lựa chọn nhân vật')
    pg.click('#tlpanel .tltabs [data-t="nx"]');pg.wait_for_timeout(300);ok(not pg.locator('#tlpanel [name="tl-my"][value="elf"]').is_disabled(),'admin: chọn được nhân vật cao cấp');pg.click('#tlpanel .tltabs [data-t="nc"]');pg.wait_for_timeout(200)
    pg.click('#tlpanel label:has([value="bee"])');pg.wait_for_timeout(300)
    ok(pg.locator('#tlpet img.tlimg').count()==1,'chọn Tactical Bee → nhân vật đổi sang ảnh')
    pg.fill('#tl-ngu','45');pg.click('#tlpanel [data-a="ncluu"]');pg.wait_for_timeout(800)
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");cfg=fs.get('cauhinh/troly',{})
    ok(cfg.get('skin')=='bee' and cfg.get('nguSau')==45,f'lưu cấu hình chung lên Firestore {cfg.get("skin")}')
    for st,fr in [('walk','di'),('sleep','ngu'),('climb','leo'),('sit','ngoi'),('drag','boiroi')]:
        pg.evaluate(f"L2TL.setSt('{st}',1e9)");k=pg.evaluate("document.querySelector('#tlpet img.tlimg').dataset.k");ok(k.startswith(fr),f'trạng thái {st} → khung {k}')
    pg.evaluate("L2TL.setSt('idle',100)");pg.wait_for_timeout(400);pg.screenshot(path=os.path.join(OUT,'troly_bee.png'))
    for sk in ['so67','tac','elf','beem14','girlm14','meo']:
        pg.evaluate(f"L2TL.apG(Object.assign({{}},L2TL.G(),{{skin:'{sk}'}}))")
        for st in ['happy','carry','sad','tired','lie','hide','walk','climb','fall','slide','idle','peek','love','alert','click']:
            pg.evaluate(f"L2TL.setSt('{st}',1e9)");src=pg.evaluate("document.querySelector('#tlpet img.tlimg').getAttribute('src')")
            ok(src.startswith('data:image/webp'),f'{sk}/{st}: khung thay thế hợp lệ')
    pg.evaluate("L2TL.apG(Object.assign({},L2TL.G(),{skin:'meo'}));L2TL.setSt('walk',1e9)");pg.wait_for_timeout(700);pg.screenshot(path=os.path.join(OUT,'troly_meo.png'))
    pg.evaluate("L2TL.apG(Object.assign({},L2TL.G(),{skin:'bee'}))")
    # người dùng khác (không phải admin) nhận cấu hình chung
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(500);pg.locator('#tai-khoan button',has_text='Đăng xuất').first.click();pg.wait_for_timeout(800)
    pg.evaluate("localStorage.removeItem('tlht-tl-glob')");pg.reload();pg.wait_for_timeout(2500)
    pg.wait_for_selector('#tlpet img.tlimg',timeout=8000)
    ok(pg.locator('#tlpet img.tlimg').count()==1 and pg.evaluate("L2TL.G().nguSau")==45,'khách nhận cấu hình chung từ Firestore (Tactical Bee)')
    ok(not errs,f'errors {errs[:2]}')
    c.close()
    # điện thoại: giữ lâu → khung chat
    c=b.new_context(viewport={'width':390,'height':780},is_mobile=True,has_touch=True);c.route('https://**',lambda r:r.abort());pg=c.new_page();pg.goto(U+'#tong-quan');pg.wait_for_timeout(2500)
    bx=pg.locator('#tlpet').bounding_box();x,y=bx['x']+bx['width']/2,bx['y']+bx['height']/2
    pg.evaluate(f"""(()=>{{const el=document.getElementById('tlpet');const o={{pointerId:7,pointerType:'touch',clientX:{x},clientY:{y},bubbles:true,isPrimary:true}};el.dispatchEvent(new PointerEvent('pointerdown',o));setTimeout(()=>el.dispatchEvent(new PointerEvent('pointerup',o)),800)}})()""")
    pg.wait_for_timeout(1200);ok(pg.locator('#tlpanel').is_visible() and pg.locator('#tlpanel .tltabs [data-t="hoi"].on').count()==1,'điện thoại: giữ lâu → khung chat')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
