import random,subprocess,itertools,math
from math import comb,gcd
def run(k,inp):return subprocess.run(['bin/'+k],input=inp,capture_output=True,text=True,timeout=20).stdout.split()
R=random.Random(11);bad=0;M=10**9+7
def chk(c,msg):
  global bad
  if not c:print('BAD',msg);bad+=1
# number theory / combinatorics
q=[(R.randint(1,10**9),R.randint(0,10**9),R.randint(0,10**9)) for _ in range(30)]
o=run('1712',f"{len(q)}\n"+''.join(f"{a} {b} {c}\n" for a,b,c in q))
chk(o==[str(pow(a,pow(b,c),M)) if False else str(pow(a,pow(b,c,M-1),M)) for a,b,c in q],'1712')
for n in range(1,9):
  for m in range(0,9):
    chk(run('1716',f"{n} {m}\n")==[str(comb(m+n-1,n-1)%M)],f'1716 {n} {m}')
D=[1,0];[D.append((k-1)*(D[-1]+D[-2])) for k in range(2,15)]
for n in range(1,15):chk(run('1717',f"{n}\n")==[str(D[n]%M)],f'1717 {n}')
for n in range(1,20):chk(run('2064',f"{n}\n")==[str(0 if n%2 else comb(n,n//2)//(n//2+1))],f'2064 {n}')
f=[1];[f.append(sum(f[max(0,i-6):i])) for i in range(1,60)]
for n in range(1,60):chk(run('1096',f"{n}\n")==[str(f[n]%M)],f'1096 {n}')
F=[0,1];[F.append(F[-1]+F[-2]) for _ in range(100)]
for n in range(0,90):chk(run('1722',f"{n}\n")==[str(F[n]%M)],f'1722 {n}')
for it in range(20):
  a=[R.randint(1,60) for _ in range(R.randint(2,8))]
  chk(run('1081',f"{len(a)}\n"+' '.join(map(str,a))+'\n')==[str(max(gcd(x,y) for x,y in itertools.combinations(a,2)))],f'1081 {a}')
# strings
for it in range(200):
  s=''.join(R.choice('ab') for _ in range(R.randint(1,12)));p=''.join(R.choice('ab') for _ in range(R.randint(1,3)))
  chk(run('1753',f"{s}\n{p}\n")==[str(sum(s.startswith(p,i) for i in range(len(s))))],'1753')
  exp=[str(k) for k in range(1,len(s)) if s[:k]==s[-k:]];chk(run('1732',s+'\n')==exp,'1732 '+s)
  W=list({''.join(R.choice('ab') for _ in range(R.randint(1,3))) for _ in range(R.randint(1,4))})
  dp=[0]*(len(s)+1);dp[len(s)]=1
  for i in range(len(s)-1,-1,-1):dp[i]=sum(dp[i+len(w)] for w in W if s.startswith(w,i))
  chk(run('1731',f"{s}\n{len(W)}\n"+'\n'.join(W)+'\n')==[str(dp[0])],'1731')
# range structures
for it in range(150):
  n=R.randint(1,9);a=[R.randint(1,5) for _ in range(n)];Q=[]
  for _ in range(R.randint(1,10)):
    l=R.randint(1,n);r=R.randint(l,n);Q.append((l,r))
  chk(list(map(int,run('1734',f"{n} {len(Q)}\n"+' '.join(map(str,a))+'\n'+''.join(f"{l} {r}\n" for l,r in Q))))==[len(set(a[l-1:r])) for l,r in Q],'1734')
  b=a[:];ops=[];exp=[]
  for _ in range(R.randint(1,12)):
    t=R.randint(1,3);l=R.randint(1,n);r=R.randint(l,n);x=R.randint(1,9)
    if t==1:ops.append(f"1 {l} {r} {x}");b[l-1:r]=[v+x for v in b[l-1:r]]
    elif t==2:ops.append(f"2 {l} {r} {x}");b[l-1:r]=[x]*(r-l+1)
    else:ops.append(f"3 {l} {r}");exp.append(sum(b[l-1:r]))
  chk(list(map(int,run('1735',f"{n} {len(ops)}\n"+' '.join(map(str,a))+'\n'+'\n'.join(ops)+'\n')))==exp,'1735')
  h=a[:];G=[R.randint(1,5) for _ in range(R.randint(1,8))];exp=[]
  for g in G:
    k=next((i for i in range(n) if h[i]>=g),-1)
    if k<0:exp.append(0)
    else:h[k]-=g;exp.append(k+1)
  chk(list(map(int,run('1143',f"{n} {len(G)}\n"+' '.join(map(str,a))+'\n'+' '.join(map(str,G))+'\n')))==exp,'1143')
# geometry
def inter(a,b,c,d):
  # brute with fractions on small ints: sample points on segments
  from fractions import Fraction as Fr
  def cr(o,p,q):return (p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0])
  def on(p,q,r):return min(p[0],q[0])<=r[0]<=max(p[0],q[0]) and min(p[1],q[1])<=r[1]<=max(p[1],q[1]) and cr(p,q,r)==0
  # check via parametric solve
  den=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0])
  if den==0:
    return any(on(a,b,p) for p in (c,d)) or any(on(c,d,p) for p in (a,b))
  t=Fr((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]),den);u=Fr((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]),den)
  return 0<=t<=1 and 0<=u<=1
T=[];E=[]
for _ in range(400):
  p=[(R.randint(0,4),R.randint(0,4)) for _ in range(4)]
  if p[0]==p[1] or p[2]==p[3]:continue
  T.append(p);E.append('YES' if inter(*p) else 'NO')
chk(run('2190',f"{len(T)}\n"+''.join(' '.join(f"{x} {y}" for x,y in p)+'\n' for p in T))==E,'2190')
for it in range(100):
  P=list({(R.randint(-6,6),R.randint(-6,6)) for _ in range(R.randint(2,12))})
  if len(P)<2:continue
  chk(run('2194',f"{len(P)}\n"+''.join(f"{x} {y}\n" for x,y in P))==[str(min((a[0]-b[0])**2+(a[1]-b[1])**2 for a,b in itertools.combinations(P,2)))],'2194')
  # hull brute: point on hull boundary iff not strictly inside; include collinear boundary points
  def cr(o,a,b):return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
  # a point is on hull iff exists a line through it with all points on one side (closed)
  def onhull(p):
    for q in P:
      if q==p:continue
      # direction perpendicular candidates: lines p-q
      for s in (1,-1):
        if all(s*cr(p,q,r)>=0 for r in P):return True
    return len(P)==1
  exp=sorted(p for p in P if onhull(p))
  o=list(map(int,run('2195',f"{len(P)}\n"+''.join(f"{x} {y}\n" for x,y in P))));got=sorted((o[1+2*i],o[2+2*i]) for i in range(o[0]))
  chk(got==exp,f'2195 {P} {got} {exp}')
print('bad',bad)
