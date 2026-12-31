"""The Tetum chapter: every quiz can be finished, finished lessons follow the username to another device and are cleared on signing out, the greeting uses the first name, and the front page and the language page lead there."""
from playwright.sync_api import sync_playwright as P
import pathlib,json,re
R=pathlib.Path(__file__).resolve().parents[2];U=f'file://{R}/index.html';F=f'file://{R}/pacific/index.html';bad=[];er=[];DB={}
def want(ok,*x):
    if not ok:bad.append(x)
def serve(r):
    n=re.search(r'/learners/([^?]+)',r.request.url)[1];H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'*'}
    if r.request.method=='OPTIONS':return r.fulfill(status=200,headers=H)
    if r.request.method=='PATCH':
        b=json.loads(r.request.post_data)['fields'];want(set(b)<={'at','name','fr','tpi','tpi_fr'},'the database rules would refuse',list(b));DB[n]={**DB.get(n,{}),**b}
    r.fulfill(status=200 if n in DB else 404,headers=H,content_type='application/json',body=json.dumps({'fields':DB.get(n)}))
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def dev(w,on=1):
        c=b.new_context(viewport={'width':w,'height':900})
        if on:c.add_init_script("window.CLOUD={project:'t',key:'k',test:1}");c.route('https://firestore.googleapis.com/**',serve)
        g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));return g
    def go(g,u):g.goto('about:blank');g.goto(u);g.wait_for_timeout(700)
    M=lambda g:g.inner_text('main');done=lambda g:g.evaluate("(JSON.parse(localStorage.getItem('bilum-tp-1')||'{}').tet||{}).done||{}")
    def fits(g,x):want(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'wide',x);g.screenshot(path=f'/tmp/t/tet-{x}-{g.viewport_size["width"]}.png',full_page=True)
    def enter(g,m,n):
        g.click(f'#m-{m}')
        if m=='new':g.fill('#g','zoe')
        g.fill('#n',n);g.keyboard.press('Enter');g.wait_for_timeout(500)
    def finish(g,n):
        go(g,f'{U}#tet-{n}')
        for i in range(40):
            if g.locator('[data-a=tetqagain]').count():break
            en=g.evaluate("n=>{const s=JSON.parse(localStorage.getItem('bilum-tp-1')||'{}');return TET.lessons[n].words[s.tet?.q?.[n]?.i||0][1]}",n);g.evaluate("en=>[...document.querySelectorAll('[data-a=tetpick]')].find(x=>x.dataset.o===en).click()",en);g.click('[data-a=tetqnext]')
    for w in(1200,390):
        g=dev(w,0);go(g,F);want(g.locator('.course').count()==4 and 'planned' not in M(g),'four courses');fits(g,'front');g.click('[data-go=tet]');g.wait_for_timeout(800);want('Hasoru malu' in M(g) and 'Sign in or make' not in M(g),'front page leads there',M(g)[:200])
        go(g,F);g.click('[data-side=fr]');want(g.locator('.course').count()==1 and 'tétoum' in M(g),'French front page');fits(g,'frontfr')
        go(g,U+'#languages');g.check('[name=speak][value=en]',force=True);g.check('[name=learn][value=tet]',force=True);want('Chapter One is open' in M(g),'language page',M(g)[-300:]);g.click('[data-a=langgo]');g.wait_for_timeout(700);want('Hasoru malu' in M(g),'language page leads there',M(g)[:200])
    a,c=dev(390),dev(1200);go(a,U+'#tetum');want('Sign in or make a username' in M(a),'offers a username');fits(a,'ask');finish(a,0);want(done(a)=={'0':1},'finished without a username',done(a))
    go(a,F);enter(a,'new','zoe-b');want(json.loads(DB['zoe-b']['tpi']['stringValue'])["tet"]=={'done':{'0':1}},'kept when a username is made',DB)
    go(a,U+'#tetum');want(re.search('(Bondia|Botardi|Bonoiti) Zoe!',M(a)) and 'Sign in or make' not in M(a),'greeting',M(a)[:300]);fits(a,'home');finish(a,1);want('Lesson finished, Zoe!' in M(a),'name at the end');a.wait_for_timeout(2200);want(json.loads(DB['zoe-b']['tpi']['stringValue'])["tet"]['done']=={'0':1,'1':1},'sent')
    go(c,U+'#tet-3');go(c,F);enter(c,'in','zoe-b');go(c,U+'#tetum');want('2 of 6 lessons finished' in M(c),'arrives on the other device',M(c)[-300:]);go(c,U+'#tet-3');want('Word quiz' in M(c),'a lesson opens after signing in');finish(c,3);c.wait_for_timeout(2200);go(a,U+'#tetum');a.wait_for_timeout(500);want('3 of 6 lessons finished' in M(a),'and back',M(a)[-300:])
    go(a,F);a.click('[data-out]');a.wait_for_timeout(500);go(a,U+'#tetum');want('0 of 6 lessons finished' in M(a),'clean after signing out')
    go(a,U+'#tet-0');want('naran Lafaek' in M(a) and M(a).index('naran Lafaek')<M(a).lower().index('grammar tips'),'introduces himself first');go(a,U+'#tet-1');want(not a.locator('#meet').count(),'only in lesson 1')
    # every sentence can be built, and each word has one meaning in the quiz
    for n in range(6):
        go(a,U+f'#tet-{n}');fits(a,f'l{n}');go(c,U+f'#tet-{n}');fits(c,f'l{n}')
        for _ in range(60):
            if a.locator('[data-a=tetagain]').count():break
            if a.locator('[data-a=tetnext]').count():a.click('[data-a=tetnext]');continue
            w=a.evaluate("n=>{const L=TET.lessons[n],st=JSON.parse(localStorage.getItem('bilum-tp-1')||'{}').tet?.b?.[n]||{s:0,line:[]},W=L.lines[L.build[st.s]][0].replace(/[.?!]+$/,'').split(/\\s+/);return W[st.line.length]}",n)
            a.evaluate("w=>[...document.querySelectorAll('[data-a=tettap]')].find(x=>x.textContent===w).click()",w)
        want('Complete!' in M(a),'sentences',n)
    print(a.evaluate("(()=>{const e=TET.lessons.flatMap(l=>l.words);return [new Set(e.map(x=>x[0])).size,new Set(e.map(x=>x[1])).size,e.length]})()"),'words, meanings, total')
    for n in(2,4,5):finish(a,n);want('Lesson finished' in M(a),'can be finished',n)
    print('bad',bad,'ERR',er)
