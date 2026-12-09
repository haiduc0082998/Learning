import random,subprocess,itertools,collections
def run(k,inp):return subprocess.run(['bin/'+k],input=inp,capture_output=True,text=True,timeout=10).stdout.split()
R=random.Random(7);bad=0
def comps(n,E):
  p=list(range(n+1))
  def f(x):
    while p[x]!=x:x=p[x]
    return x
  for a,b in E:p[f(a)]=f(b)
  return len({f(i) for i in range(1,n+1)}),f
for it in range(300):
  n=R.randint(1,8);m=R.randint(0,10);E=[tuple(R.sample(range(1,n+1),2)) for _ in range(m)] if n>1 else []
  m=len(E);inp=f"{n} {m}\n"+''.join(f"{a} {b}\n" for a,b in E)
  adj=collections.defaultdict(set)
  for a,b in E:adj[a].add(b);adj[b].add(a)
  c,_=comps(n,E)
  # 1666
  o=list(map(int,run('1666',inp)));k=o[0];E2=E+[(o[1+2*i],o[2+2*i]) for i in range(k)]
  if k!=c-1 or comps(n,E2)[0]!=1:print('1666',inp);bad+=1
  # 1667 BFS dist
  d={1:0};q=[1]
  for u in q:
    for v in adj[u]:
      if v not in d:d[v]=d[u]+1;q.append(v)
  o=run('1667',inp)
  if n not in d: ok=o==['IMPOSSIBLE']
  else:
    pth=list(map(int,o[1:]));ok=int(o[0])==d[n]+1 and pth[0]==1 and pth[-1]==n and all(pth[i+1] in adj[pth[i]] for i in range(len(pth)-1))
  if not ok:print('1667',inp,o);bad+=1
  # 1668 bipartite
  bip=all(any(all((col[a-1]!=col[b-1]) for a,b in E) for col in [cc]) for cc in [None]) if False else None
  ex=any(all(col[a-1]!=col[b-1] for a,b in E) for col in itertools.product([1,2],repeat=n))
  o=run('1668',inp)
  if (o==['IMPOSSIBLE'])==ex or (ex and not all(o[a-1]!=o[b-1] for a,b in E)):print('1668',inp,o);bad+=1
  # 1669 cycle in simple graph
  Es={frozenset(e) for e in E}
  sim=f"{n} {len(Es)}\n"+''.join(f"{min(e)} {max(e)}\n" for e in Es)
  hascyc=len(Es)>n-comps(n,[tuple(e) for e in Es])[0]
  o=run('1669',sim)
  if hascyc:
    cy=list(map(int,o[1:]));ok=o[0]!='IMPOSSIBLE' and int(o[0])==len(cy)>=4 and cy[0]==cy[-1] and len(set(cy[:-1]))==len(cy)-1 and all(frozenset((cy[i],cy[i+1])) in Es for i in range(len(cy)-1))
  else: ok=o==['IMPOSSIBLE']
  if not ok:print('1669',sim,o);bad+=1
  # 1679 topo (directed)
  o=run('1679',inp);DE=set(E)
  def acyc():
    for perm in [None]:pass
    indeg={i:0 for i in range(1,n+1)}
    for a,b in E:indeg[b]+=1
    q=[i for i in indeg if not indeg[i]];cnt=0
    while q:
      u=q.pop();cnt+=1
      for a,b in E:
        if a==u:
          indeg[b]-=1
          if indeg[b]==0:q.append(b)
    return cnt==n
  if acyc():
    pos={int(v):i for i,v in enumerate(o)};ok=len(pos)==n and all(pos[a]<pos[b] for a,b in E)
  else: ok=o==['IMPOSSIBLE']
  if not ok:print('1679',inp,o);bad+=1
  # 1691 Euler circuit from 1 (multi-edges allowed, a!=b)
  o=run('1691',inp)
  deg=collections.Counter();[deg.update([a,b]) for a,b in E]
  conn_ok=True
  if m:
    _,f=comps(n,E);conn_ok=all(f(a)==f(1) for a,b in E)
  exists=all(deg[i]%2==0 for i in range(1,n+1)) and conn_ok
  if exists:
    pth=list(map(int,o));cnt=collections.Counter(frozenset(e) for e in E);c2=collections.Counter(frozenset((pth[i],pth[i+1])) for i in range(len(pth)-1))
    ok=pth[0]==1 and pth[-1]==1 and cnt==c2
  else: ok=o==['IMPOSSIBLE']
  if not ok:print('1691',inp,o);bad+=1
# 1692
for n in range(1,12):
  s=run('1692',f"{n}\n")[0];ok=len(s)==2**n+n-1 and len({s[i:i+n] for i in range(2**n)})==2**n
  if not ok:print('1692',n);bad+=1
# 1696 matching size vs brute
for it in range(200):
  a=R.randint(1,5);b=R.randint(1,5);P=list({(R.randint(1,a),R.randint(1,b)) for _ in range(R.randint(0,10))})
  inp=f"{a} {b} {len(P)}\n"+''.join(f"{x} {y}\n" for x,y in P);o=list(map(int,run('1696',inp)))
  best=0
  for r in range(len(P)+1):
    for S in itertools.combinations(P,r):
      if len({x for x,_ in S})==r and len({y for _,y in S})==r:best=max(best,r)
  pr=[(o[1+2*i],o[2+2*i]) for i in range(o[0])]
  if o[0]!=best or not all(p in P for p in pr) or len({x for x,_ in pr})<o[0] or len({y for _,y in pr})<o[0]:print('1696',inp,o);bad+=1
# 1684 2SAT vs brute
for it in range(300):
  m=R.randint(1,5);n=R.randint(1,6);C=[(R.choice('+-'),R.randint(1,m),R.choice('+-'),R.randint(1,m)) for _ in range(n)]
  inp=f"{n} {m}\n"+''.join(f"{a} {b} {c} {d}\n" for a,b,c,d in C)
  sat=lambda asg:all((asg[b-1]==a) or (asg[d-1]==c) for a,b,c,d in C)
  ex=any(sat(x) for x in itertools.product('+-',repeat=m));o=run('1684',inp)
  if (o==['IMPOSSIBLE'])==ex or (ex and not sat(o)):print('1684',inp,o);bad+=1
print('bad',bad)
