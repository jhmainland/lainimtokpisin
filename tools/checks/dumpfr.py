from playwright.sync_api import sync_playwright as P
import json
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(500)
    d=g.evaluate("()=>JSON.parse(JSON.stringify({UNITS,KAPUL,NOTES,NOTE_AT,DRILLS,EXAMS,LEVELS,SCENES,HIRI,VOCAB_BANK,JUMBLE,INTRO,QUIZ,LISTEN,EXTRA_GLOSS}))")
json.dump(d,open('/home/claude/t/data.json','w'),ensure_ascii=False)
U=d['UNITS']
print({k:(v if len(str(v))<200 else str(v)[:300]) for k,v in U[1].items()})
print(U[1]['first'].keys(),str(U[1]['first'])[:900]);print(str(U[1]['lessons'][1])[:1800])
print(str(d['DRILLS'][1])[:500]);print(str(d['VOCAB_BANK']['1'][0]));print(str(d['NOTES'])[:900]);print(str(d['SCENES'])[:700]);print(str(d['JUMBLE'])[:400],str(d['INTRO'])[:200])
from collections import OrderedDict
G=OrderedDict();O=OrderedDict();L=OrderedDict()
for u in U:
    for v in u['v']:
        G.setdefault(v[1]);O.setdefault(str(v[2:]))
    for l in [u['first']]+u['lessons']:
        for x in l['lines']:L.setdefault(x[1])
print('gloss',len(G),sum(map(len,G)),'orig',len(O),'lines',len(L),sum(map(len,L)))
D=OrderedDict((q['tp'],q) for x in d['DRILLS'] for y in x for q in y) if isinstance(d['DRILLS'][0][0][0],dict) else {}
print(list(O)[:60])
