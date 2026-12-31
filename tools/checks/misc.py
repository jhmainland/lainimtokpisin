import json
d=json.load(open('/home/claude/t/data.json'));K=json.load(open('/home/claude/t/keys.json'));seen=set(K['L'])|set(K['G']);U=d['UNITS']
M=[]
def a(tag,*xs):
    for x in xs:
        if x and x not in seen:seen.add(x);M.append((tag,x))
for u in U:
    a('U',u['en'],u.get('note'),u.get('w'));a('T',*[p['title'] for l in [u['first']]+u['lessons'] for p in l['parts']])
for u in U:a('G',*[g[0] for g in u['g']])
KA=d['KAPUL'];KA=KA if isinstance(KA,list) else [KA[k] for k in sorted(KA,key=int)]
for k in KA:
    for x in 'gc':a('K',k[x][0],k[x][2])
for k,n in d['NOTES'].items():a('N',n[1],*n[2],n[4])
for l in d['LEVELS']:a('V',l['name'],l['can'])
a('S',*[s[1] for s in d['SCENES']])
H=d['HIRI'];a('H',H['intro'],H['note'],*[y for p in H['p'] for y in (p[1],p[3] if len(p)>3 else '')]);a('H',*[y for q in H['x'] for y in q])
a('Q',*[y for q in d['QUIZ'] for y in ([q['t']] if q['to']=='tp' else q['o'])])
a('L',*[y for s in d['LISTEN'] for q in s for y in q[:4]])
a('X',*d['EXTRA_GLOSS'].values())
for n in '123':
    e=d['EXAMS'][n];a('E'+n,e['write']);
    for k in('rq','lq','lang'):
        for q in e[k]:a('E'+n+k,*q)
json.dump([x for _,x in M],open('/home/claude/t/misc.json','w'),ensure_ascii=False)
if __name__=='__main__':
    print(len(M));[print(i,t,x,sep='|') for i,(t,x) in enumerate(M) if t[0] not in 'UTGKL']
    print({k:v for k,v in d['EXAMS']['1'].items() if k not in('rq','lq','lang')});print(d['LEVELS'])
