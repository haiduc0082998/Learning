"""Sinh cpp-cph-data.js từ chapters.py + lời giải trong sols/ (lời giải đã chạy thử bằng split.py, val.py, val2.py)."""
import re,os,json,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from chapters import C
here=os.path.dirname(os.path.abspath(__file__))
src=''.join(open(os.path.join(here,'sols',f)).read() for f in sorted(os.listdir(os.path.join(here,'sols'))))
S={m.group(1):m.group(2).strip()+'\n' for m in re.finditer(r'//== (\w+)\n(.*?)(?=//== |\Z)',src,re.S)}
out=[]
for c in C:
  b=[]
  for sid,name,hint in c['bai']:
    assert sid in S,sid
    b.append({'id':sid,'task':re.match(r'\d+',sid).group(),'ten':name,'goi':hint,'code':S[sid]})
  out.append({k:c[k] for k in ('n','t','p','mt','y','mau')}|{'them':c.get('them',False),'bai':b})
root=os.path.abspath(os.path.join(here,'..','..'))
js='/* Sinh tự động bởi tools/cph/build_cph.py – đừng sửa tay. Nội dung chương do Claude tự tóm tắt; lời giải do Claude viết và đã chạy thử. */\nwindow.CPH_DATA='+json.dumps(out,ensure_ascii=False)+';\n'
open(os.path.join(root,'cpp-cph-data.js'),'w').write(js)
print(len(out),'chương',sum(len(c['bai']) for c in out),'bài',len(js),'bytes')
