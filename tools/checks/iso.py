# French stays identical when the English is changed or broken
from playwright.sync_api import sync_playwright as P
import shutil,re,os,json
T='/home/claude/tp/';X='/home/claude/tx/';Y='/home/claude/ty/'
for d in(X,Y):shutil.rmtree(d,ignore_errors=True);shutil.copytree(T,d)
inj='window.FRT={UNITS,EXAMS,LISTEN,QUIZ,drawVocab,LANG};\n})();'
for d in(X,Y):
    s=open(d+'fr/site.js').read();s=s[:s.rindex('})();')]+inj;open(d+'fr/site.js','w').write(s)
# vandalise the English of Y
for d in('art','guide','covers'):shutil.rmtree(Y+d)
for f in os.listdir(Y):
    if f in('content.js','specialist.js','early.js','vocab.js','sentences.js','first.js','exams.js','listen.js','quiz.js'):
        s=open(Y+f).read();n=len(s);s=re.sub(r'\|(?=(The|I|You|We|He|She|My|It) )','|ZZZ ',s);s=re.sub(r'","(?=(The|I|You|We|He|She|My|It) )','","ZZZ ',s);print(f,(len(s)-n)//4,'texts changed');open(Y+f,'w').write(s)
s=open(Y+'index.html').read().replace('#f4ead3','#ff00ff').replace('Free Courses','ZZZ').replace('Practise','ZZZ').replace('font:20px/1.5','font:40px/1.5');open(Y+'index.html','w').write(s)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');out=[];er=[]
    for d in(X,Y)+(('/home/claude/baseline/french_frozen/',) if os.path.isdir('/home/claude/baseline/french_frozen/') else ()):
        c=b.new_context(viewport={'width':1200,'height':900});g=c.new_page();req=[]
        if d!='/home/claude/baseline/french_frozen/':g.on('pageerror',lambda e:er.append(str(e)))
        g.on('request',lambda r:req.append(r.url));g.goto('file://'+d+'index.html');g.wait_for_timeout(500);g.check('input[name=speak][value=fr]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(1500)
        if d==X:pages=['home','course','volume-1','volume-3','about','sounds','flashcards','talk','exams','about-me','hiri-motu','languages']+g.evaluate("FRT.UNITS.flatMap((u,i)=>['unit-'+(i+1),...[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`)])")
        o={};mark=len(req)
        for v in pages:
            g.evaluate("h=>location.hash=h",v);g.wait_for_timeout(30);o[v]=g.inner_text('body')+g.evaluate("getComputedStyle(document.body).backgroundColor+getComputedStyle(document.body).fontSize+document.documentElement.scrollWidth")
        out.append(o);
        g.evaluate("location.hash='home'");g.wait_for_timeout(500);print('images broken',g.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth).length"),'non-fr files after switch',{u.split('/')[-1] for u in req[mark:] if u.startswith('file') and '/fr/' not in u})
    print('errors',er,'pages',len(pages));print('vandalised English changes French on:',[v for v in pages if out[0][v]!=out[1][v]]);print('differs from the live French on:',[v for v in pages if out[0][v]!=out[2][v]] if len(out)>2 else 'no saved copy')
