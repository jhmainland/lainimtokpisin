import json,re
d=json.load(open('/home/claude/t/data.json'));K=json.load(open('/home/claude/t/keys.json'));L=set(K['L'])
def p(*a):print(*a,sep=' | ')
U=d['UNITS']
for i,u in enumerate(U):
    p('U',i,u['tp'],u['en'],u.get('note',''),u.get('w',''));p('T',*dict.fromkeys(q['title'] for l in [u['first']]+u['lessons'] for q in l['parts']))
print('G');[p(g[0]) for u in U for g in u['g']]
print('K');[p(d['KAPUL'][str(i)][x][0] if isinstance(d['KAPUL'],dict) else d['KAPUL'][i][x][0],(d['KAPUL'][i][x][1]),(d['KAPUL'][i][x][2])) for i in range(16) for x in 'gc']
