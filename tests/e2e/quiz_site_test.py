"""Quiz v5: ôn tổng hợp bám sát nội dung các môn trên trang (NH_ITEMS + hướng dẫn ôn tập LSĐL 9), bỏ câu lặp chỉ đổi số."""
import os,sys,subprocess,time,json
from playwright.sync_api import sync_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));U='http://localhost:8826/index.html';F=[]
def ok(c,m):print(('OK  ' if c else 'FAIL ')+m);(None if c else F.append(m))
srv=subprocess.Popen(['python3','-m','http.server','8826','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
CAP="""window.__QB={};const _s=Map.prototype.set;Map.prototype.set=function(k,v){if(typeof k==='string'&&Array.isArray(v)&&(!v[0]||v[0].prompt))window.__QB[k]=v;return _s.call(this,k,v)}"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':1280,'height':900});c.route('https://**',lambda r:r.abort())
    c.add_init_script("localStorage.setItem('tlht-tl-cfg',JSON.stringify({an:true}))");c.add_init_script(CAP)
    pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(e.message))
    pg.goto(U+'#bai-tap');pg.wait_for_timeout(2500)
    n=pg.evaluate("()=>Object.fromEntries(Object.entries(__QB).filter(([k])=>/-site$/.test(k)).map(([k,v])=>[k,v.length]))")
    print(n)
    ok(n.get('math-site',0)>=60,'Toán: ≥ 60 câu từ đề CKI và bài học trên trang')
    for k in ['physics-site','chemistry-site','computing-site','literature-site','english-site','technology-site']:ok(n.get(k,0)>=10,k+' có câu theo nội dung trang')
    ok(n.get('history-site')==12 and n.get('geography-site')==12,'LSĐL: 12 câu Sử + 12 câu Địa từ hướng dẫn ôn tập CKI')
    ok(pg.evaluate("()=>__QB.math.filter(q=>/^Giải phương trình \\d+x \\+ \\d+ = \\d+\\.$/.test(q.prompt)).length")<=1,'bỏ chuỗi câu Giải phương trình chỉ đổi số')
    ok(pg.evaluate("()=>__QB.physics.filter(q=>/^Vật đi \\d+ m trong \\d+ s\\. Tốc độ/.test(q.prompt)).length")<=2,'bỏ chuỗi câu Vật đi … m chỉ đổi số')
    bad=pg.evaluate("()=>{let b=[];for(const[k,v]of Object.entries(__QB))if(/-site/.test(k))for(const q of v){if(new Set(q.options).size!==q.options.length||q.answer<0||q.answer>=q.options.length||!q.explanation||/<[a-z]/i.test(q.prompt+q.options.join('')))b.push(k+': '+q.prompt.slice(0,40))}return b}")
    ok(not bad,'câu theo nội dung: đáp án hợp lệ, có giải thích, không lộ thẻ HTML '+str(bad[:3]))
    ok(pg.evaluate("()=>(__QB['chemistry-site']||[]).every(q=>!/vận tốc|động năng|thấu kính/i.test(q.prompt))"),'KHTN tách đúng phần Hóa')
    menu=pg.locator('.view.on [data-l2quiz]').inner_text()
    ok('Ôn tổng hợp theo nội dung các bài' in menu and 'Ôn tổng hợp (gồm kiến thức nền)' in menu and '📘 Căn thức' in menu,'menu Toán có ôn tổng hợp theo nội dung + nhóm theo dạng')
    pg.locator('.view.on [data-l2quiz] button',has_text='Ôn tổng hợp theo nội dung các bài').first.click();pg.wait_for_timeout(300)
    ok(pg.locator('.view.on [data-l2quiz] .l2q-option').count()>=2 or pg.locator('.view.on [data-l2quiz] button').count()>=3,'bắt đầu được lượt ôn theo nội dung')
    pg.goto(U+'#lich-su-dia-li');pg.wait_for_timeout(1800)
    t=pg.locator('.view.on [data-l2quiz]').inner_text()
    ok('Ôn tập cuối kì I – Lịch sử 9' in t and 'Ôn tập cuối kì I – Địa lí 9' in t,'Sử – Địa có nhóm ôn tập cuối kì I')
    ok('Cập nhật Quiz V5.0.0' in pg.content(),'nhãn phiên bản Quiz V5.0.0')
    ok(not errs,'không lỗi trang '+str(errs[:3]))
    b.close()
finally:srv.terminate()
print('FAILS',F);sys.exit(1 if F else 0)
