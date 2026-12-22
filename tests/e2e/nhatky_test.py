"""Nhật kí đăng nhập & hoạt động (chỉ Tài khoản cấp 1 xem) + ILOW gộp vào Learning + hình trong câu hỏi Quiz."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8827','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8827/index.html';MOCK=os.path.join(os.path.dirname(__file__),'mockfb')
def fb(route):
    n=route.request.url.rsplit('/',1)[-1];route.fulfill(status=200,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=open(os.path.join(MOCK,n)).read())
def newctx(b):
    c=b.new_context(viewport={'width':1280,'height':900});c.route('https://**',lambda r:r.abort());c.add_init_script("localStorage.setItem('tlht-ilow-ok','fc42129d5d00707d7042bfb61e7283427af4736cd7b8ae098ff112406a86d012')");c.route('https://www.gstatic.com/firebasejs/**',fb);return c
def signup(pg,ten,email,pw):
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(800);pg.click('#tai-khoan button[data-mode="up"]')
    pg.fill('#tai-khoan [name=ten]',ten);pg.fill('#tai-khoan [name=email]',email);pg.fill('#tai-khoan [name=pw]',pw);pg.click('#tai-khoan [type=submit]');pg.wait_for_timeout(1500)
errs=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch();ctx=newctx(b);pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
    signup(pg,'Học sinh A','a@x.vn','123456')
    pg.goto(U+'#cong-nghe');pg.wait_for_timeout(900);pg.goto(U+'#lich-su-dia-li');pg.wait_for_timeout(900)
    pg.evaluate("window.L2NK.flush()");pg.wait_for_timeout(600)
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))")
    nk=[v for k,v in fs.items() if k.startswith('nhatky/')]
    ev=[e for d in nk for e in d.get('ev',[])]
    ok(any(e['k']=='dangnhap' for e in ev),'ghi lần đăng nhập')
    ok(any(e['k']=='xem' and 'cong-nghe' in e['d'] for e in ev) and any(e['k']=='xem' and 'lich-su-dia-li' in e['d'] for e in ev),'ghi trang đã mở')
    ok(all(d.get('uid')==fs and True or d.get('uid') for d in nk),'bản ghi có uid')
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(1200)
    ok(pg.locator('#acc-nhatky').count()==0,'tài khoản thường không thấy nhật kí')
    for r in ['adminxem','adminnhanh']:
        pg.evaluate(f"const s=JSON.parse(localStorage.getItem('mockfs'));for(const k in s)if(k.startsWith('users/'))s[k].role='{r}';localStorage.setItem('mockfs',JSON.stringify(s))");pg.reload();pg.wait_for_timeout(1800)
        ok(pg.locator('#acc-nhatky').count()==0,r+' (cấp 2/3) không thấy nhật kí')
    pg.evaluate("const s=JSON.parse(localStorage.getItem('mockfs'));for(const k in s)if(k.startsWith('users/'))s[k].role='admin';localStorage.setItem('mockfs',JSON.stringify(s))");pg.reload();pg.wait_for_timeout(2200)
    t=pg.locator('#acc-nhatky').inner_text() if pg.locator('#acc-nhatky').count() else ''
    ok('Nhật kí đăng nhập' in t and 'Học sinh A' in t and 'Đăng nhập' in t and 'Mở trang' in t,'Tài khoản cấp 1 thấy nhật kí: tên, đăng nhập, trang đã mở')
    pg.select_option('#acc-nhatky [data-nk-kind]','dangnhap');pg.wait_for_timeout(200)
    ok(pg.locator('#acc-nhatky .nk-row').count()>=1 and pg.locator('#acc-nhatky .nk-row.nk-xem').count()==0,'lọc theo loại hoạt động')
    # quiz exam is logged
    pg.goto(U+'#lich-su-dia-li');pg.wait_for_timeout(1500);q=pg.locator('.view.on [data-l2quiz]')
    q.locator('button',has_text='⏱ Kiểm tra').first.click();pg.wait_for_timeout(200);q.locator('button',has_text='Bắt đầu làm bài').click();pg.wait_for_timeout(300)
    q.locator('.l2q-exbar button',has_text='Nộp bài').click();pg.wait_for_timeout(200);q.locator('.l2q-confirm button',has_text='Nộp bài').click();pg.wait_for_timeout(300)
    pg.evaluate("window.L2NK.flush()");pg.wait_for_timeout(500)
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");ev=[e for k,d in fs.items() if k.startswith('nhatky/') for e in d.get('ev',[])]
    ok(any(e['k']=='kiemtra' and 'Lịch sử' in e['d'] and '/10' in e['d'] for e in ev),'ghi kết quả kiểm tra')
    rules=open(os.path.join(ROOT,'firestore.rules'),encoding='utf-8').read()
    ok('match /nhatky/{id}' in rules and 'allow read, delete: if isAdmin();' in rules,'rules: chỉ admin đọc nhật kí')
    # ILOW tách nhỏ thành các trang của từng môn
    pg.goto(U+'#il-ipa');pg.wait_for_timeout(3500)
    ok(pg.locator('iframe').count()==0 and pg.evaluate("document.getElementById('ilow-root').closest('.view').id")=='il-ipa','IPA là trang riêng il-ipa, chạy ngay trong trang')
    ok(not pg.locator('#ilow-root > header .nav').is_visible() and not pg.locator('#ilow-root > header .logo').is_visible(),'không còn menu/logo ILOW riêng (dùng menu Khóa học)')
    ok(pg.evaluate("document.getElementById('ilow-root').hasAttribute('data-theme')") and pg.evaluate("document.documentElement.getAttribute('data-theme')")!='light','sáng/tối của ILOW không đổi giao diện Learning')
    vis=lambda:pg.evaluate("()=>[...document.querySelectorAll(\"#ilow-root section[id$='-section']\")].filter(x=>!x.classList.contains('hidden')).map(x=>x.id).join(',')")
    ok(vis()=='ipa-section','trang IPA chỉ hiện phần IPA')
    for h,sec,grp in [('il-grammar','grammar-section','Tiếng Anh'),('il-dict','dict-section','Tiếng Anh'),('il-sub-math','subject-section','Toán'),('il-sub-chem','subject-section','KHTN'),('il-sub-van','subject-section','Ngữ văn'),('il-sub-ja','subject-section','Tiếng Nhật'),('il-sub-piano','subject-section','Piano')]:
        pg.goto(U+'#'+h);pg.wait_for_timeout(900)
        ok(pg.evaluate("document.querySelector('.view.on').id")==h and vis()==sec and pg.evaluate("document.getElementById('ilow-root').closest('.view').id")==h,h+' → '+sec)
        ok(grp in pg.inner_text('#khbtn'),h+' nằm trong nhóm '+grp)
    ok('Nhật' not in pg.locator('#ilow-root #subject-section').inner_text() and 'Piano' in pg.locator('#ilow-root #subject-section').inner_text(),'nội dung đổi đúng môn')
    pg.goto(U+'#ilow/sub-ja');pg.wait_for_timeout(1200);ok(pg.evaluate('location.hash')=='#il-sub-ja','địa chỉ cũ #ilow/… tự chuyển sang trang mới')
    ok(pg.locator('#ilow').count()==0,'không còn khối ILOW chung')
    pg2=ctx.new_page();e2=[];pg2.on('pageerror',lambda e:e2.append(str(e)));pg2.goto(U.replace('index.html','ilow/index.html'));pg2.wait_for_timeout(2500)
    ok('Internet Learning Online Web' in pg2.inner_text('body') and not e2,'ilow/index.html vẫn mở riêng được '+str(e2[:2]));pg2.close()
    pg.goto(U+'#cong-nghe');pg.wait_for_timeout(600);ok(pg.evaluate("document.querySelector('.view.on').id")=='cong-nghe','quay lại các mục Learning bình thường')
    # images in quiz options
    pg.goto(U+'#cong-nghe');pg.reload();pg.wait_for_timeout(2200);q=pg.locator('.view.on [data-l2quiz]')
    q.locator('button',has_text='⏱ Kiểm tra').first.click();pg.wait_for_timeout(200);sel=q.locator('select').first;sel.select_option(sel.locator('option').last.get_attribute('value'));q.locator('button',has_text='Bắt đầu làm bài').click();pg.wait_for_timeout(300)
    found=False
    for i in range(1,400):
        if 'data:image' in q.inner_text():break
        if q.locator('.l2q-opt img.l2q-img, .l2q-qcard img.l2q-img').count():found=True;break
        nx=q.locator('button',has_text='Câu sau')
        if not nx.count():break
        nx.click();pg.wait_for_timeout(15)
    ok(found and 'data:image' not in q.inner_text(),'câu có hình hiện ảnh, không lộ chuỗi data:image')
    ok(not errs,'không lỗi trang '+str(errs[:3]))
    b.close()
finally:srv.terminate()
print('FAILS',F);sys.exit(1 if F else 0)
