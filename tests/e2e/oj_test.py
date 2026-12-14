"""E2E: Chấm bài lập trình (#oj) – danh sách bài, trang bài, chấm JavaScript (AC/WA/TLE/CE, test lớn sinh trong trình duyệt),
C++ qua godbolt (giả lập bằng g++ trên máy test: AC/WA/CE/TLE) và dự phòng wandbox, Python báo lỗi rõ khi không tải được,
giao bài (admin, Firebase giả lập) → thành viên nộp → bảng điểm."""
import os,sys,subprocess,time,json,hashlib,tempfile
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8813','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8813/index.html'
MOCK=os.path.join(os.path.dirname(__file__),'mockfb')
TMP=tempfile.mkdtemp();BIN={}
def build(code):
    h=hashlib.md5(code.encode()).hexdigest()
    if h not in BIN:
        src=os.path.join(TMP,h+'.cpp');open(src,'w').write(code);exe=os.path.join(TMP,h)
        r=subprocess.run(['g++','-O2','-std=c++17',src,'-o',exe],capture_output=True,text=True);BIN[h]=(r.returncode,exe,r.stderr)
    return BIN[h]
def run(code,stdin):
    rc,exe,err=build(code)
    if rc:return {'ce':err}
    t=time.time()
    try:r=subprocess.run([exe],input=stdin,capture_output=True,text=True,timeout=3);return {'out':r.stdout,'code':r.returncode,'err':r.stderr,'ms':(time.time()-t)*1000}
    except subprocess.TimeoutExpired:return {'tle':1,'ms':3000}
calls={'gb':0,'wb':0};GB_DOWN=[False]
def gb(route):
    if GB_DOWN[0]:return route.abort()
    calls['gb']+=1;j=json.loads(route.request.post_data);x=run(j['source'],j['options']['executeParameters']['stdin'])
    L=lambda s:[{'text':t} for t in s.split('\n')]
    if 'ce' in x:body={'code':-1,'didExecute':False,'buildResult':{'code':1,'stderr':L(x['ce'])},'stdout':[],'stderr':[]}
    elif 'tle' in x:body={'code':-1,'didExecute':True,'timedOut':True,'buildResult':{'code':0},'stdout':[],'stderr':[],'execTime':'3000'}
    else:body={'code':x['code'],'didExecute':True,'buildResult':{'code':0,'stderr':[]},'stdout':L(x['out'].rstrip('\n')) if x['out'] else [],'stderr':L(x['err']) if x['err'] else [],'execTime':str(int(x['ms']))}
    route.fulfill(status=200,content_type='application/json',headers={'Access-Control-Allow-Origin':'*'},body=json.dumps(body))
def wb(route):
    calls['wb']+=1;j=json.loads(route.request.post_data);x=run(j['code'],j.get('stdin',''))
    body={'status':'1','compiler_error':x['ce']} if 'ce' in x else {'status':'9','signal':'Killed'} if 'tle' in x else {'status':str(x['code']),'program_output':x['out']}
    route.fulfill(status=200,content_type='application/json',headers={'Access-Control-Allow-Origin':'*'},body=json.dumps(body))
def fb(route):
    n=route.request.url.rsplit('/',1)[-1];route.fulfill(status=200,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=open(os.path.join(MOCK,n)).read())
def ctx(b,mock=False):
    c=b.new_context(viewport={'width':390,'height':844});c.route('https://**',lambda r:r.abort())
    c.route('https://godbolt.org/**',gb);c.route('https://wandbox.org/**',wb)
    if mock:c.route('https://www.gstatic.com/firebasejs/**',fb)
    return c
def submit(pg,bai,lang,code,btn='.ojnop',wait=60000):
    pg.goto(U+'#oj-'+bai);pg.wait_for_timeout(400);pg.select_option(f'#oj-{bai} .ojlang',lang);pg.fill(f'#oj-{bai} .ojed',code)
    pg.click(f'#oj-{bai} {btn}');pg.wait_for_function(f"!document.querySelector('#oj-{bai} .ojnop').disabled",timeout=wait);pg.wait_for_timeout(200)
    return pg.inner_text(f'#oj-{bai} .ojres')
CPP_OK='#include <bits/stdc++.h>\nint main(){long long a,b;std::cin>>a>>b;std::cout<<a+b<<"\\n";}'
CPP_WA='#include <bits/stdc++.h>\nint main(){int a,b;std::cin>>a>>b;std::cout<<a+b<<"\\n";}'
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    c=ctx(b);pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
    pg.goto(U+'#oj');pg.wait_for_timeout(1200)
    n=pg.evaluate('(window.OJ_BAI||[]).length');ok(n>=13 and pg.locator('#oj tbody tr').count()==n,f'danh sách {n} bài')
    ok(pg.locator('#tabs a[href="#oj"], #tabs [data-t="oj"], a[href="#oj"]').count()>=1,'có mục Chấm bài trong điều hướng')
    pg.fill('#ojq','nguyên tố');ok(pg.locator('#oj tbody tr:not([hidden])').count()==1,'tìm bài')
    pg.goto(U+'#oj-tong-hai-so');pg.wait_for_timeout(300);ok(pg.is_visible('#oj-tong-hai-so .ojed') and 'Ví dụ 1' in pg.inner_text('#oj-tong-hai-so'),'trang bài: đề + ví dụ + ô code')
    # JavaScript
    r=submit(pg,'tong-hai-so','js',"const [a,b]=input.trim().split(/\\s+/).map(BigInt);print(String(a+b))");ok('AC' in r and '100' in r,'JS: AC 100 điểm')
    r=submit(pg,'tong-hai-so','js',"const [a,b]=input.trim().split(/\\s+/).map(Number);print(a+b)");ok('WA' in r and 'so sánh' not in r.split('Test')[0],'JS: số lớn mất chính xác → WA')
    r=submit(pg,'chan-le','js',"while(true){}");ok('TLE' in r,'JS: vòng lặp vô hạn → TLE')
    r=submit(pg,'chan-le','js',"print(");ok('CE' in r,'JS: lỗi cú pháp → CE')
    r=submit(pg,'day-so','js',"const a=input.trim().split(/\\s+/).slice(1).map(Number);print(a.reduce((x,y)=>x+y,0),Math.max(...a.slice(0,1e5)),Math.min(...a))")
    ok('AC' in r and '(lớn)' in r,'JS: test lớn sinh trong trình duyệt, AC')
    r=submit(pg,'dao-chuoi','js',"print([...input.trim()].reverse().join(''))");ok('AC' in r,'JS: đảo chuỗi AC')
    h=pg.evaluate("JSON.parse(localStorage.getItem('tlht-oj-nop'))");ok(len(h)==6 and h[0]['diem']==100,'lưu lịch sử nộp')
    pg.goto(U+'#oj');pg.wait_for_timeout(300);pg.click('#oj [data-p="nop"]');ok(pg.locator('#oj .ojpane tbody tr').count()==6,'mục Bài nộp của tôi')
    # C++ qua godbolt (giả lập)
    r=submit(pg,'tong-hai-so','cpp',CPP_OK);ok('AC' in r and 'godbolt' in r,'C++: AC qua godbolt')
    r=submit(pg,'tong-hai-so','cpp',CPP_WA);ok('WA' in r,'C++: int tràn → WA')
    r=submit(pg,'tong-hai-so','cpp','int main(){ return x; }');ok('CE' in r and 'error' in r,'C++: lỗi biên dịch → CE + thông báo')
    r=submit(pg,'chan-le','cpp','int main(){while(1);}',wait=120000);ok('TLE' in r,'C++: TLE')
    r=submit(pg,'tong-hai-so','cpp',CPP_OK,btn='.ojmau');ok('Chạy ví dụ' in r and '2/2' in r,'C++: chạy ví dụ (2 test)')
    pg.evaluate("document.querySelector('#oj-tong-hai-so .ojtu').open=true");pg.fill('#oj-tong-hai-so .ojcin','40 2');pg.click('#oj-tong-hai-so .ojtuchay');pg.wait_for_timeout(1500)
    ok(pg.inner_text('#oj-tong-hai-so .ojtuout').startswith('42'),'C++: chạy với dữ liệu tự nhập')
    GB_DOWN[0]=True;w0=calls['wb'];pg.evaluate("L2OJ.CFG.godbolt='https://godbolt.org'");r=submit(pg,'tong-hai-so','cpp',CPP_OK);ok('AC' in r and calls['wb']>w0 and 'Wandbox' in r,'C++: godbolt không tới được → wandbox')
    GB_DOWN[0]=False
    # Python: CDN bị chặn → báo lỗi máy chấm rõ ràng, không lưu điểm
    n0=len(pg.evaluate("JSON.parse(localStorage.getItem('tlht-oj-nop'))"))
    r=submit(pg,'tong-hai-so','py','print(sum(map(int,input().split())))',wait=120000);ok('IE' in r and 'Python' in r,'Python: không tải được → IE rõ ràng')
    ok(len(pg.evaluate("JSON.parse(localStorage.getItem('tlht-oj-nop'))"))==n0,'IE không tính là lần nộp')
    ok(pg.evaluate('document.documentElement.scrollWidth')<=390,'điện thoại không tràn')
    c.close()
    # Giao bài với tài khoản (Firebase giả lập)
    c=ctx(b,True);pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
    def signup(ten,email):
        pg.goto(U+'#tai-khoan');pg.wait_for_timeout(900);pg.click('#tai-khoan button[data-mode="up"]');pg.fill('#tai-khoan [name=ten]',ten);pg.fill('#tai-khoan [name=email]',email);pg.fill('#tai-khoan [name=pw]','matkhau1');pg.click('#tai-khoan [type=submit]');pg.wait_for_timeout(1500)
    pg.goto(U+'#oj-tong-hai-so');pg.wait_for_timeout(1500);pg.click('#oj-tong-hai-so .ojnop');pg.wait_for_timeout(300);ok('tai-khoan' in pg.url,'khách: nộp bài → mời đăng nhập')
    signup('Cô Admin','admin@x.vn');uid=pg.evaluate("localStorage.getItem('mockauth')")
    pg.evaluate(f"(()=>{{const s=JSON.parse(localStorage.getItem('mockfs'));s['users/{uid}'].role='admin';localStorage.setItem('mockfs',JSON.stringify(s))}})()");pg.reload();pg.wait_for_timeout(2000)
    pg.goto(U+'#oj');pg.wait_for_timeout(500);pg.click('#oj [data-p="giao"]');pg.wait_for_timeout(500)
    ok(pg.locator('#ojthem').count()==1,'admin: có form giao bài + thêm bài')
    pg.fill('#ojthem [name=id]','tong-chan');pg.fill('#ojthem [name=ten]','Tổng số chẵn');pg.fill('#ojthem [name=de]','Cho n số, tính tổng các số chẵn.\n<b>không phải HTML</b>')
    pg.fill('#ojthem [name=test]','mau\n3\n1 2 4\n---\n6\n===\n2\n1 3\n---\n0');pg.click('#ojthem [type=submit]');pg.wait_for_timeout(1200)
    ok(pg.evaluate("!!L2OJ.BAI.find(b=>b.id==='tong-chan')") and pg.locator('#oj-tong-chan').count()==1,'admin: thêm bài cho lớp → có trang bài')
    ok('<b>không phải HTML</b>' in pg.inner_text('#oj-tong-chan'),'đề bài của lớp hiển thị dạng chữ (escape)')
    pg.goto(U+'#oj');pg.wait_for_timeout(300);pg.click('#oj [data-p="giao"]');pg.wait_for_timeout(400)
    pg.fill('#ojgiao [name=ten]','Tuần 15');pg.check('#ojgiao [value="tong-hai-so"]');pg.check('#ojgiao [value="tong-chan"]');pg.click('#ojgiao [type=submit]');pg.wait_for_timeout(1000)
    ok('Tuần 15' in pg.inner_text('#oj .ojpane'),'admin: giao bài')
    pg.click('#tai-khoan') if False else None
    pg.goto(U+'#tai-khoan');pg.wait_for_timeout(500);pg.locator('#tai-khoan button',has_text='Đăng xuất').first.click();pg.wait_for_timeout(1000)
    signup('Bạn Học','hs@x.vn');pg.reload();pg.wait_for_timeout(2200)
    pg.goto(U+'#oj-tong-hai-so');pg.wait_for_timeout(500);ok(pg.locator('#oj-tong-hai-so .ojgiaosel').count()==1,'học sinh: bài đang được giao → chọn đợt')
    r=submit(pg,'tong-hai-so','js',"const [a,b]=input.trim().split(/\\s+/).map(BigInt);print(String(a+b))");ok('AC' in r,'học sinh: nộp AC')
    r=submit(pg,'tong-chan','js',"print(0)");ok('50' in r,'học sinh: bài của lớp 50 điểm')
    fs=pg.evaluate("JSON.parse(localStorage.getItem('mockfs'))");nb=[v for k,v in fs.items() if k.startswith('nopbai/')];nc=[k for k in fs if k.startswith('nopcode/')]
    ok(len(nb)==2 and nb[0]['giao'] and len(nc)==2,'lưu nopbai + nopcode lên máy chủ')
    pg.goto(U+'#oj');pg.wait_for_timeout(300);pg.click('#oj [data-p="giao"]');pg.wait_for_timeout(500);pg.click('#oj [data-bxh]');pg.wait_for_timeout(800)
    t=pg.inner_text('#oj .ojbxh');ok('Bạn Học' in t and '150' in t,'bảng điểm: tổng 150')
    ok(pg.locator('#oj .ojbxh [data-code]').count()==0,'học sinh không xem được code người khác')
    pg.screenshot(path=os.path.join(OUT,'oj_bxh.png'),full_page=False)
    ok(not errs,f'errors {errs[:3]}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
