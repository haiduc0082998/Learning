import re,sys,os,subprocess
# sols/*.txt: blocks "//== ID" ; tests.txt: "## ID\n<input>\n--\n<expected>\n"
src=''.join(open(os.path.join('sols',f)).read() for f in sorted(os.listdir('sols')))
S={}
for m in re.finditer(r'//== (\w+)\n(.*?)(?=//== |\Z)',src,re.S): S[m.group(1)]=m.group(2).strip()+'\n'
T={}
for m in re.finditer(r'## (\w+)\n(.*?)\n--\n(.*?)(?=\n## |\Z)',open('tests.txt').read(),re.S): T.setdefault(m.group(1),[]).append((m.group(2)+'\n',m.group(3).strip()))
os.makedirs('bin',exist_ok=True)
only=sys.argv[1:]
bad=0
for k,c in S.items():
  if only and k not in only: continue
  open(f'bin/{k}.cpp','w').write(c)
  r=subprocess.run(['g++','-O2','-std=c++17','-o',f'bin/{k}',f'bin/{k}.cpp'],capture_output=True,text=True)
  if r.returncode: print('CE',k,r.stderr[:600]);bad+=1;continue
  for i,(inp,exp) in enumerate(T.get(k,[])):
    o=subprocess.run([f'bin/{k}'],input=inp,capture_output=True,text=True,timeout=10).stdout.strip()
    ok=' '.join(o.split())==' '.join(exp.split())
    if not ok: print('WA',k,i,repr(o[:200]),'exp',repr(exp[:200]));bad+=1
  if k not in T: print('NOTEST',k)
print('solutions',len(S),'bad',bad)
