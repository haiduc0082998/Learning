"""Biên dịch + chạy thử toàn bộ code của 10 chương “Kỹ thuật cơ bản”, rồi sinh cpp-kt-data.js.
   – bài thường gặp: output phải đúng ví dụ; – đoán kết quả: output lấy từ chạy thật;
   – sửa lỗi: code đã sửa phải cho đúng ví dụ, code lỗi phải cho kết quả KHÁC (hoặc treo / lỗi chạy)."""
import os,sys,json,subprocess,tempfile,hashlib
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kt1 import C1,BUG
from kt2 import C2
C=C1+C2
tmp=tempfile.mkdtemp()
def run(code,inp,timeout=5):
  h=hashlib.md5(code.encode()).hexdigest()[:10];src=f'{tmp}/{h}.cpp';exe=f'{tmp}/{h}'
  if not os.path.exists(exe):
    open(src,'w').write(code)
    r=subprocess.run(['g++','-O2','-std=c++17','-o',exe,src],capture_output=True,text=True)
    if r.returncode: raise SystemExit('CE\n'+r.stderr[:800]+'\n'+code[:300])
  try:
    r=subprocess.run([exe],input=inp,capture_output=True,text=True,timeout=timeout)
    return r.stdout if r.returncode==0 else None
  except subprocess.TimeoutExpired: return None
norm=lambda s:'\n'.join(l.rstrip() for l in (s or '').strip().split('\n'))
bad=0
for c in C:
  run(c['mau'],'')
  for t,de,i,o,code in c['bai']:
    got=run(code,i+'\n')
    if norm(got)!=norm(o): print('WA bai',c['n'],t,repr(got),'exp',repr(o));bad+=1
  c['doanOut']=[]
  for code,g in c['doan']:
    got=run(code,'');assert got is not None;c['doanOut'].append(norm(got))
  for de,bug,k,fix,g,i,o in c['sua']:
    gf=run(fix,i+'\n');gb=run(bug,i+'\n',timeout=2)
    if norm(gf)!=norm(o): print('WA fix',c['n'],de[:40],repr(gf),'exp',repr(o));bad+=1
    if gb is not None and norm(gb)==norm(o): print('BUG không lộ',c['n'],de[:50],repr(gb));bad+=1
print('chương',len(C),'bài',sum(len(c['bai']) for c in C),'TN',sum(len(c['tn']) for c in C),'đoán',sum(len(c['doan']) for c in C),'sửa',sum(len(c['sua']) for c in C),'lỗi',bad)
if bad: sys.exit(1)
out=[{'n':c['n'],'slug':c['slug'],'t':c['t'],'mt':c['mt'],'y':c['y'],'mau':c['mau'],
 'bai':[{'t':t,'de':de,'in':i,'out':o,'code':code} for t,de,i,o,code in c['bai']],
 'tn':[{'q':q,'o':o,'a':a,'g':g} for q,o,a,g in c['tn']],
 'doan':[{'code':code,'out':out,'g':g} for (code,g),out in zip(c['doan'],c['doanOut'])],
 'sua':[{'de':de,'bug':bug,'k':k,'fix':fix,'g':g,'in':i,'out':o} for de,bug,k,fix,g,i,o in c['sua']]} for c in C]
root=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
open(os.path.join(root,'cpp-kt-data.js'),'w').write('/* Sinh tự động bởi tools/kt/build_kt.py – đừng sửa tay. Nội dung do Claude tự soạn; mọi code đã biên dịch và chạy thử. */\nwindow.KT_BUG='+json.dumps(BUG,ensure_ascii=False)+';\nwindow.KT_DATA='+json.dumps(out,ensure_ascii=False)+';\n')
print('ok')
