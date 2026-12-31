import json,re
d=json.load(open('/home/claude/t/data.json'));U=d['UNITS']
def w(n,rows):
    open(f'/home/claude/t/L_{n}.txt','w').write('\n'.join(f'{i}|{r}' for i,r in enumerate(rows))+'\n');print(n,len(rows),sum(map(len,rows)))
G={};O={};L={}
for u in U:
    for v in u['v']:
        G.setdefault(v[1],[]); 
        if v[0] not in G[v[1]]:G[v[1]].append(v[0])
        for o in v[2:]:
            if o:O.setdefault(o,v[0])
    for l in [u['first']]+u['lessons']:
        for x in l['lines']:L.setdefault(x[1],x[0])
    for x in u['g']+u['s']: L.setdefault(x[-1],x[-2])
    for x in u['d']:L.setdefault(x[2],x[1])
def add(q):
    m=re.match(r'^(.*?)\s+\((.*)\)$',q[0],re.S)
    if m:L.setdefault(m[2],m[1].replace('___',q[1]))
for a in d['DRILLS']:
    for b in a:
        for q in b:add(q)
for k in d['JUMBLE'].values():
    for x in k:L.setdefault(x[1],x[0])
w('gloss',['/'.join(t)+'|'+e for e,t in G.items()]);w('lines',[t+'|'+e for e,t in L.items()])
w('orig',[o for o in O if not re.fullmatch(r'from English "[^"]*"( \+ "[^"]*")*',o)])
json.dump({'G':list(G),'L':list(L),'O':[o for o in O if not re.fullmatch(r'from English "[^"]*"( \+ "[^"]*")*',o)]},open('/home/claude/t/keys.json','w'))
