"""E2E: Tài khoản Firebase (SDK giả lập ở tests/e2e/mockfb) – khách bị khóa chi tiết, tạo tài khoản/đăng nhập, đồng bộ gộp 2 máy,
nhận xét, gửi yêu cầu → admin duyệt → hiện ở trang; trang không tải được Firebase thì không khóa. Kèm trang động (Hôm nay, pháo giấy)."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8805','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8805/index.html'
MOCK=os.path.join(os.path.dirname(__file__),'mockfb')
def fb(route):
    n=route.request.url.rsplit('/',1)[-1]
    route.fulfill(status=200,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=open(os.path.join(MOCK,n)).read())
def newctx(b,mock=True):
    c=b.new_context(viewport={'width':390,'height':844});c.route('https://**',lambda r:r.abort())
    if mock:c.route('https://www.gstatic.com/firebasejs/**',fb)
    return c
def signup(pg,ten,email,pw):
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(800);pg.click('#tai-khoan button[data-mode="up"]')
    pg.fill('#tai-khoan [name=ten]',ten);pg.fill('#tai-khoan [name=email]',email);pg.fill('#tai-khoan [name=pw]',pw);pg.click('#tai-khoan [type=submit]');pg.wait_for_timeout(1500)
def login(pg,email,pw):
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(800);pg.fill('#tai-khoan [name=email]',email);pg.fill('#tai-khoan [name=pw]',pw);pg.click('#tai-khoan [type=submit]');pg.wait_for_timeout(1500)
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    # 0) Firebase không tải được → không khóa gì (như trang trong claude.ai / offline)
    c0=newctx(b,mock=False);pg=c0.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U+'#nh-kh-tl1');pg.wait_for_timeout(1500);ok(not pg.evaluate("document.body.classList.contains('l2guest')"),'không tải được Firebase → không khóa')
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(300);ok('GitHub' in pg.inner_text('#tai-khoan'),'trang Tài khoản chỉ sang trang GitHub');c0.close()
    # 1) khách
    ctx=newctx(b);pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
    pg.goto(U+'#nh-kh-tl1');pg.wait_for_timeout(1500)
    ok(pg.evaluate("document.body.classList.contains('l2guest')"),'khách: bật chế độ khách')
    ok(pg.locator('#nh-kh-tl1 details.l2lock').count()>=1 and not pg.is_visible('#nh-kh-tl1 .l2sum'),'khách: lời giải + tóm tắt bị khóa')
    pg.locator('#nh-kh-tl1 details.l2lock summary').first.click();pg.wait_for_timeout(200);ok(not pg.locator('#nh-kh-tl1 details.l2lock').first.evaluate('d=>d.open'),'khách: không mở được lời giải')
    pg.goto(U+'#nh-kh-17');pg.wait_for_timeout(500);pg.click('#nh-kh-17 .nhopt[data-i="3"]');pg.wait_for_timeout(200)
    ok(pg.evaluate("localStorage.getItem('tlht-nh-tn')") is None and '🔒' in pg.inner_text('#l2toasts'),'khách: không làm được trắc nghiệm')
    ok('Đăng nhập' in pg.inner_text('#nh-kh-17 .l2cd') and pg.locator('#nh-kh-17 .cdform').count()==0,'khách: không nhận xét được')
    pg.goto(U+'#khtn-ck1');pg.wait_for_timeout(500);ok(pg.locator('#khtn-ck1 .ldq, #khtn-ck1 h2').count()>0,'khách: vẫn xem được tài liệu')
    # 2) thành viên A
    pg.goto(U+'#nh-kh-17');pg.evaluate("localStorage.setItem('tlht-nvans',JSON.stringify({may1:'bài máy 1'}))")
    signup(pg,'Đức','duc@example.com','matkhau1')
    t=pg.inner_text('#tai-khoan');ok('Đức' in t and 'Thành viên' in t and 'Đã đồng bộ' in t,'tạo tài khoản → thành viên + đồng bộ')
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");ok(fs.get('users/uid0',{}).get('role')=='user','hồ sơ users/uid0 role=user')
    ok('may1' in fs.get('progress/uid0/k/tlht-nvans',{}).get('v',''),'đẩy tiến độ lên Firestore')
    ok(not pg.evaluate("document.body.classList.contains('l2guest')"),'thành viên: mở khóa')
    pg.goto(U+'#nh-kh-tl1');pg.wait_for_timeout(600);ok(pg.locator('#nh-kh-tl1 details.l2lock').count()==0 and pg.is_visible('#nh-kh-tl1 .l2sum'),'thành viên: thấy lời giải + tóm tắt')
    pg.fill('#nh-kh-tl1 .cdta','Câu này hay, nhớ công thức P = U·I');pg.click('#nh-kh-tl1 .cdform [type=submit]');pg.wait_for_timeout(600)
    ok('P = U·I' in pg.inner_text('#nh-kh-tl1 .cdlist') and 'Đức' in pg.inner_text('#nh-kh-tl1 .cdlist'),'gửi nhận xét → hiện ngay')
    pg.click('#nh-kh-tl1 [data-cd="req"]');pg.fill('#nh-kh-tl1 .cdrf [name=title]','Thêm bài quạt điện có hình');pg.fill('#nh-kh-tl1 .cdrf [name=body]','<b>Xin thêm</b> hình vẽ mạch');pg.fill('#nh-kh-tl1 .cdrf [name=link]','javascript:alert(1)')
    pg.click('#nh-kh-tl1 .cdrf [type=submit]');pg.wait_for_timeout(400);ok(pg.locator('#nh-kh-tl1 .cdrf').count()==1,'từ chối link không phải https')
    pg.fill('#nh-kh-tl1 .cdrf [name=link]','https://example.com/hinh');pg.click('#nh-kh-tl1 .cdrf [type=submit]');pg.wait_for_timeout(600)
    ok('Đã gửi yêu cầu' in pg.inner_text('#nh-kh-tl1 .l2cd'),'gửi yêu cầu cho admin')
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(800);ok('Chờ duyệt' in pg.inner_text('#acc-req'),'Tài khoản: thấy yêu cầu của tôi (chờ duyệt)');ok(pg.locator('#acc-admin').count()==0,'thành viên không thấy Quản trị')
    pg.click('[data-acc="out"]');pg.wait_for_timeout(800);ok(pg.evaluate("document.body.classList.contains('l2guest')"),'đăng xuất → về chế độ khách')
    # 3) máy 2: dữ liệu riêng, đăng nhập → gộp
    pg.evaluate("for(const k of Object.keys(localStorage))if(k.startsWith('tlht-'))localStorage.removeItem(k);localStorage.setItem('tlht-nvans',JSON.stringify({may2:'bài máy 2'}))")
    login(pg,'duc@example.com','sai1234');ok('Sai email hoặc mật khẩu' in pg.inner_text('#tai-khoan'),'sai mật khẩu → báo tiếng Việt')
    login(pg,'duc@example.com','matkhau1');A=json.loads(pg.evaluate("localStorage.getItem('tlht-nvans')"))
    ok(A.get('may1')=='bài máy 1' and A.get('may2')=='bài máy 2','gộp tiến độ 2 máy')
    # 4) admin: đặt role trong "Console" rồi tải lại
    pg.evaluate("const s=JSON.parse(localStorage.getItem('mockfs'));s['users/uid0'].role='admin';localStorage.setItem('mockfs',JSON.stringify(s))");pg.reload();pg.wait_for_timeout(1500)
    t=pg.inner_text('#tai-khoan');ok('Admin' in t and pg.locator('#acc-admin').count()==1,'admin: thấy Quản trị')
    ok('Thêm bài quạt điện' in pg.inner_text('#acc-admin') and pg.locator('#acc-admin b:has-text("Xin thêm")').count()==0,'admin: thấy yêu cầu chờ duyệt (đã escape HTML)')
    pg.locator('#acc-admin [data-note]').first.fill('Đã thêm, cảm ơn!');pg.click('#acc-admin [data-cd="duyet"]');pg.wait_for_timeout(700)
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");ok(any(v.get('status')=='duyet' for k,v in fs.items() if k.startswith('requests/')),'admin duyệt yêu cầu')
    pg.goto(U+'#nh-kh-tl1');pg.wait_for_timeout(800);ok('Đóng góp đã duyệt' in pg.inner_text('#nh-kh-tl1 .l2cd') and 'Đã thêm, cảm ơn!' in pg.inner_text('#nh-kh-tl1 .l2cd'),'đóng góp đã duyệt hiện ở trang')
    ok(pg.locator('#nh-kh-tl1 .cdx').count()>=1,'admin: có nút xóa nhận xét')
    pg.locator('#nh-kh-tl1 .cdx').first.click();pg.wait_for_timeout(500);ok('P = U·I' not in pg.inner_text('#nh-kh-tl1 .cdlist'),'admin xóa nhận xét')
    ok(pg.locator('.accchip.admin').count()==1,'nút tài khoản có viền admin')
    # 4b) gói miễn phí: thành viên B bị giới hạn, xin quyền → admin cấp → mở
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(500);pg.click('[data-acc="out"]');pg.wait_for_timeout(800)
    signup(pg,'Bình','binh@example.com','matkhau2')
    ok('Thành viên miễn phí' in pg.inner_text('#tai-khoan') and pg.locator('#acc-quyen [data-xin]').count()>=3,'B: thành viên miễn phí, thấy các quyền có thể xin (≥3)')
    pg.goto(U+'#nh-kh-tl1');pg.wait_for_timeout(700);ok(pg.locator('#nh-kh-tl1 details.l2lock2').count()>=1 and pg.is_visible('#nh-kh-tl1 .l2sum'),'miễn phí: lời giải đầy đủ khóa, vẫn thấy Tóm tắt')
    pg.goto(U+'#nh-kh-17');pg.wait_for_timeout(500);pg.click('#nh-kh-17 .nhopt[data-i="3"]');pg.wait_for_timeout(300);ok(pg.is_visible('#nh-kh-17 details[open]') or 'right' in (pg.get_attribute('#nh-kh-17 .nhopt[data-i="3"]','class') or ''),'miễn phí: làm trắc nghiệm + xem đáp án')
    pg.goto(U+'#ck1-01');pg.wait_for_timeout(500);ok(not pg.evaluate("document.getElementById('ck1-01').classList.contains('l2delock')"),'miễn phí: đề 01 mở')
    pg.goto(U+'#ck1-04');pg.wait_for_timeout(500);ok(pg.evaluate("document.getElementById('ck1-04').classList.contains('l2delock')") and pg.is_visible('#ck1-04 .l2depanel'),'miễn phí: đề 04 khóa')
    pg.goto(U+'#nv30-02');pg.wait_for_timeout(400);pg.goto(U+'#nv30-12');pg.wait_for_timeout(400);ok(pg.is_visible('#nv30-12 .l2depanel') and not pg.is_visible('#nv30-02 .l2depanel'),'30 đề Văn: đề 02 mở, đề 12 khóa')
    pg.goto(U+'#thi-thu');pg.wait_for_timeout(400);pg.click('#thi-thu [data-thi="KHTN"]');pg.wait_for_timeout(300);ok(pg.locator('#thi-thu .olq').count()>0,'miễn phí: thi thử lượt 1 được')
    pg.click('[data-thiquit]');pg.wait_for_timeout(300);pg.click('#thi-thu [data-thi="KHTN"]');pg.wait_for_timeout(500);ok(pg.locator('#thi-thu .olq').count()==0,'miễn phí: hết lượt thi thử trong ngày')
    pg.goto(U+'#ck1-04');pg.wait_for_timeout(400);pg.click('#ck1-04 [data-xin="de"]');pg.wait_for_timeout(800)
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");ok(any(k.startswith('xinquyen/') and v.get('quyen')=='de' and v.get('status')=='cho' for k,v in fs.items()),'gửi yêu cầu xin quyền Đề')
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(600);ok('Chờ duyệt' in pg.inner_text('#acc-quyen'),'Tài khoản: quyền Đề đang chờ duyệt')
    pg.click('[data-acc="out"]');pg.wait_for_timeout(800);login(pg,'duc@example.com','matkhau1');pg.wait_for_timeout(600)
    ok('Xin quyền chờ duyệt (2)' in pg.inner_text('#acc-admin') and 'Bình' in pg.inner_text('#acc-admin'),'admin thấy 2 yêu cầu xin quyền (Đề + Thi thử)')
    pg.click('#acc-admin [data-cd="q-duyet"][data-q="de"]');pg.wait_for_timeout(800)
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");ok(fs['users/uid1'].get('quyen')==['de'],'admin cấp quyền → users.quyen = [de]')
    pg.locator('#acc-admin [data-cd="q-on"][data-q="sau"][data-id="uid1"]').click();pg.wait_for_timeout(700);fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");ok('sau' in fs['users/uid1'].get('quyen',[]),'admin bật quyền Xem sâu trực tiếp')
    pg.click('[data-acc="out"]');pg.wait_for_timeout(800);login(pg,'binh@example.com','matkhau2')
    pg.goto(U+'#ck1-04');pg.wait_for_timeout(600);ok(not pg.evaluate("document.getElementById('ck1-04').classList.contains('l2delock')"),'sau khi được duyệt: đề 04 mở')
    pg.goto(U+'#nh-kh-tl1');pg.wait_for_timeout(600);ok(pg.locator('#nh-kh-tl1 details.l2lock2').count()==0,'có Xem sâu: lời giải đầy đủ mở')
    # khách cũng bị giới hạn đề
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(400);pg.click('[data-acc="out"]');pg.wait_for_timeout(800);pg.goto(U+'#ck1-05');pg.wait_for_timeout(500);ok(pg.is_visible('#ck1-05 .l2depanel') and 'Đăng nhập' in pg.inner_text('#ck1-05 .l2depanel'),'khách: đề 05 khóa, mời đăng nhập')
    login(pg,'duc@example.com','matkhau1')
    # 4c) vai trò Admin (chỉ xem): admin gán cho Bình
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(900);pg.select_option('#acc-admin select[data-cdrole="uid1"]','adminxem');pg.wait_for_timeout(900)
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");ok(fs['users/uid1'].get('role')=='adminxem','admin gán vai trò Admin (chỉ xem)')
    pg.click('[data-acc="out"]');pg.wait_for_timeout(800);login(pg,'binh@example.com','matkhau2');pg.goto(U+'#tai-khoan');pg.wait_for_timeout(1200)
    t2=pg.inner_text('#tai-khoan');ok('Admin (chỉ xem)' in t2 and pg.locator('#acc-admin').count()==1 and 'Thành viên (' in pg.inner_text('#acc-admin'),'adminxem: thấy bảng Quản trị và danh sách thành viên')
    ok(pg.locator('#acc-admin [data-cd="q-duyet"],#acc-admin [data-cd="duyet"],#acc-admin select[data-cdrole]').count()==0 and pg.locator('#acc-admin .cdq .chip:not([disabled])').count()==0,'adminxem: không có nút duyệt/cấp quyền/đổi vai trò')
    ok(pg.evaluate("L2Acc.can('de')&&L2Acc.can('chuyensau')&&!L2Acc.isAdmin()&&L2Acc.isStaff()"),'adminxem: có mọi quyền lợi, nhưng không phải admin ghi')
    pg.goto(U+'#ck1-05');pg.wait_for_timeout(500);ok(not pg.evaluate("document.getElementById('ck1-05').classList.contains('l2delock')"),'adminxem: đề 05 mở như admin')
    pg.evaluate("L2TL.openPanel('nc')");pg.wait_for_timeout(400);ok(pg.locator('#tlpanel .tltabs [data-t="nc"]').is_visible() and pg.locator('#tlpanel [data-a="ncluu"]').count()==0,'adminxem: thấy tab Nâng cao, không có nút lưu cho cả trang');pg.evaluate("L2TL.closePanel()")
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(500);pg.click('[data-acc="out"]');pg.wait_for_timeout(800);login(pg,'duc@example.com','matkhau1')
    # 5) trang động
    pg.goto(U+'#tong-quan');pg.wait_for_timeout(1200);t=pg.inner_text('#l2today')
    ok('Đức' in t and pg.locator('#l2today .l2ring').count()==1,'bảng Hôm nay: chào tên + vòng mục tiêu')
    pg.locator('#l2today summary').click();pg.fill('#l2goal','30');pg.dispatch_event('#l2goal','change');pg.wait_for_timeout(300);ok('/30' in pg.inner_text('#l2today'),'đổi mục tiêu')
    pg.locator('#l2today summary').click()
    pg.fill('#l2exam','2027-01-10');pg.dispatch_event('#l2exam','change');pg.wait_for_timeout(300);ok('ngày tới kì thi' in pg.inner_text('#l2today'),'đếm ngược ngày thi')
    pg.goto(U+'#nh-kh-19');pg.wait_for_timeout(500);a=pg.evaluate("window.NH_ITEMS.find(x=>x.id==='nh-kh-19').ans");pg.click(f'#nh-kh-19 .nhopt[data-i="{a}"]');pg.wait_for_timeout(150)
    ok(pg.locator('.l2conf').count()==1 and pg.locator('.l2toast.ok').count()>=1,'làm đúng → pháo giấy + thông báo')
    w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,'điện thoại không tràn %d'%w)
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(800);pg.screenshot(path=os.path.join(OUT,'taikhoan-admin.png'),full_page=True)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
