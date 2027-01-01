"""The Tetum site: every word is used in a sentence and has an English and a Portuguese meaning, every exercise of every lesson can be finished, the drill, the exam, the pronunciation page, the dictionary and the usernames work, and nothing is wider than a phone, in both languages."""
from playwright.sync_api import sync_playwright as P
import pathlib,json,re
R=pathlib.Path(__file__).resolve().parents[2];U=f'file://{R}/tetum/index.html';F=f'file://{R}/pacific/index.html';bad=[];er=[];DB={}
def want(ok,*x):
    if not ok:bad.append(x)
def serve(r):
    n=re.search(r'/learners/([^?]+)',r.request.url)[1];H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'*'}
    if r.request.method=='OPTIONS':return r.fulfill(status=200,headers=H)
    if r.request.method=='PATCH':
        b=json.loads(r.request.post_data)['fields'];want(set(b)<={'at','name','fr','tpi','tpi_fr'},'the database rules would refuse',list(b));DB[n]={**DB.get(n,{}),**b}
    r.fulfill(status=200 if n in DB else 404,headers=H,content_type='application/json',body=json.dumps({'fields':DB.get(n)}))
DATA='''()=>{const o=[],f=fold;WORDS.forEach(w=>{if(!w.m[0]||!w.m[1])o.push(["meaning",w.t]);if(w.note[0]&&w.note[0]===w.note[1])o.push(["note not in Portuguese",w.t]);if(w.t===w.id&&!w.l.lines.some(([t])=>(" "+f(t)+" ").includes(" "+f(w.t)+" ")||t.includes("-")&&f(t).includes(f(w.t))))o.push(["no sentence in its lesson",w.l.id,w.t])});
const ids=WORDS.map(w=>w.id);ids.filter((x,i)=>ids.indexOf(x)!==i).forEach(x=>o.push(["twice",x]));for(const k of[0,1]){const m=WORDS.map(w=>w.m[k]);m.filter((x,i)=>m.indexOf(x)!==i).forEach(x=>o.push(["same meaning",k,x]))}
LES.forEach(l=>{l.lines.forEach(x=>x.length===3||o.push(["line",x]));l.gaps.length===3||o.push(["gaps",l.id]);l.gaps.forEach(g=>g.o.length===3&&new Set(g.o).size===3&&g.m[1]||o.push(["gap",l.id,g.t]));l.build.length>=4||o.push(["build",l.id,l.build.length]);l.tips.forEach(t=>t[1].length===3&&t[2].length===3||o.push(["tip",l.id]));l.talkL.forEach(x=>x.length===4||o.push(["talk",x]))});
/* every Tetum word in a sentence should have been taught, here or earlier, or be a name */
const known=new Set("la uma ben rosa ana tomas jose maria lisa dili baucau aa hmm timor sa".split(" "));const un={};LES.forEach(l=>{l.words.forEach(w=>f(w.t).split(" ").forEach(x=>known.add(x)));[...l.lines,...l.talkL.map(x=>[x[1]])].forEach(([t])=>f(t).split(" ").forEach(x=>{if(!known.has(x)&&!/^\\d*$/.test(x))(un[x]??=[]).push(l.id)}))});return[o,un,WORDS.length]}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def dev(w,on=0,loc='en-GB'):
        c=b.new_context(viewport={'width':w,'height':900},locale=loc,accept_downloads=True)
        if on:c.add_init_script("window.CLOUD={project:'t',key:'k',test:1}");c.route('https://firestore.googleapis.com/**',serve)
        g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));return g
    def go(g,u):g.goto('about:blank');g.goto(u);g.wait_for_timeout(350)
    M=lambda g:g.inner_text('main')
    def fits(g,x):want(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'wide',x,g.viewport_size['width']);g.screenshot(path=f'/tmp/t/T-{x}-{g.viewport_size["width"]}.png',full_page=True)
    g=dev(1200);go(g,U);d=g.evaluate(DATA);print('words',d[2]);[bad.append(tuple(map(str,x))) for x in d[0]];print('not taught before use:',d[1])
    pages=['languages','home','lessons','volume-1','flashcards','c-1','c-4','l-1-1','l-2-6','l-3-3','l-4-6','sounds','grammar','dictionary','words','exam']
    for lang in('en','pt'):
        for w in(1200,390):
            g=dev(w,0,'pt-PT' if lang=='pt' else 'en-GB');go(g,U);want(g.evaluate('S.ui')==lang,'language chosen by itself',lang)
            for x in pages:g.evaluate('h=>location.hash=h',x);g.wait_for_timeout(180);fits(g,f'{lang}-{x}');want('undefined' not in M(g),'undefined',lang,x)
    g=dev(390);go(g,U)
    def lesson(g,i,ok=True):
        g.evaluate('h=>location.hash=h','l-'+i);g.wait_for_timeout(120)
        g.evaluate('''i=>{const l=les(i),c=s=>document.querySelector(s);l.gaps.forEach((x,k)=>[...document.querySelectorAll(`[data-a=gap][data-i="${k}"]`)].find(b=>b.dataset.o===x.a).click());if(l.ask)l.ask.forEach((_,k)=>c(`[data-a=ask][data-i="${k}"][data-o="0"]`).click());
        for(let n=0;n<90&&!c("[data-a=bagain]");n++){if(c("[data-a=bnext]")){c("[data-a=bnext]").click();continue}const s=X(i).b,w=l.build[s.s][0].replace(/[.?!]+$/,"").split(" "),k=w.findIndex((x,j)=>!s.line.includes(j)&&x===w[s.line.length]);c(`[data-a=btap][data-i="${k}"]`).click()}}''',i)
        want(g.locator('.opt.no').count()==0 and g.locator('[data-a=bagain]').count()==1,'exercises',i)
        g.evaluate('''([i,ok])=>{const l=les(i);l.words.forEach(w=>{const B=[...document.querySelectorAll("[data-a=pick]")];if(B.length!==4)throw"four answers "+w.t;B.find(b=>(b.dataset.o===w.id)===ok).click();document.querySelector("[data-a=qnext]").click()})}''',[i,ok]);want((('Lesson finished' in M(g))==ok),'finished',i,ok)
    lesson(g,'1-1',False);want(g.evaluate('!S.les["1-1"]'),'a failed quiz does not finish');g.click('[data-a=qagain]')
    for i in g.evaluate('LES.map(l=>l.id)'):
        g.evaluate('i=>{delete S.x[i]}',i);lesson(g,i)
    g.evaluate("location.hash='volume-1'");g.wait_for_timeout(200);want('6 of 6' in M(g),'all finished');fits(g,'done')
    # the word list: jumbled and matched again, saved, copied; every lesson on the volume page; every picture loads
    g.evaluate("location.hash='l-1-1'");g.wait_for_timeout(200);g.click('#jgo');fits(g,'jumble')
    want(g.evaluate('''()=>{const l=les("1-1"),c=s=>document.querySelector(s);c('[data-a=jw][data-i="0"]').click();c('[data-a=jm][data-i="1"]').click();if(!c(".tile.no"))return"no miss";for(let i=0;i<l.words.length;i++){if(X("1-1").j.p!==i)c(`[data-a=jw][data-i="${i}"]`).click();c(`[data-a=jm][data-i="${i}"]`).click()}return M.innerText.includes("All back together")}''')==True,'jumble');g.click('[data-a=unjumble]')
    with g.expect_download() as dl:g.click('[data-a=wsave]')
    want(len(pathlib.Path(dl.value.path()).read_text().split('\n'))==g.evaluate("les('1-1').words.length"),'lesson cards');g.click('[data-a=wcopy]');g.wait_for_timeout(150);want('Copied' in M(g) or 'Copying is blocked' in M(g),'copy')
    g.evaluate("location.hash='volume-1'");g.wait_for_timeout(200);g.click('#vall');want(g.locator('.everyl .lessons a').count()==24,'all lessons');fits(g,'everyl')
    for x in pages+['c-2','c-3']:
        g.evaluate('h=>location.hash=h',x);g.wait_for_timeout(250);g.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')");g.wait_for_timeout(200);want(g.evaluate("[...document.images].every(i=>i.naturalWidth&&(!i.getAttribute('width')||Math.abs(i.naturalWidth/i.naturalHeight-i.getAttribute('width')/i.getAttribute('height'))<.05))"),'picture',x)
    # the exam: all right, then all wrong
    for ok in(1,0):
        g.evaluate("location.hash='exam'");g.wait_for_timeout(200);g.click('[data-a=exgo]') if ok else (g.evaluate("location.hash='result'"),g.wait_for_timeout(200),g.click('[data-a=exgo]'));g.wait_for_timeout(200);want(g.locator('fieldset').count()==30,'thirty questions')
        g.evaluate('''ok=>S.ex.q.forEach(q=>{const k=key(q),r=[...document.getElementsByName(q.k)];if(r.length<3)throw"options";if(new Set(r.map(x=>x.parentNode.textContent)).size!==r.length)throw"same option twice "+q.k;r.find(x=>(x.value===k)===!!ok).click()})''',ok);fits(g,'paper');g.click('form .go');g.wait_for_timeout(250);want(('30/30' if ok else '0/30') in M(g),'marked',M(g)[:60]);fits(g,f'result{ok}')
    # the drill, typed, both ways, in both languages
    for lang in('en','pt'):
        g.evaluate("l=>{S.ui=l;S.sr={};delete S.wd;keep();location.hash='home'}",lang);g.wait_for_timeout(100);g.evaluate("location.hash='words'");g.wait_for_timeout(200)
        g.fill('#di','xx');g.keyboard.press('Enter');g.wait_for_timeout(80);want(g.locator('#dgo').count()==1,'a miss');g.click('#dgo')
        for _ in range(40):
            if not g.locator('#di').count():break
            a=g.evaluate("()=>{const c=S.wd.deck[0];return answers(W[c[0]],c[1])[0]}");g.fill('#di',a);g.keyboard.press('Enter');g.wait_for_timeout(30)
        want(g.locator('[data-a=dagain]').count()==1,'round finished',lang);fits(g,'drill'+lang)
    want(g.evaluate("(S.ui='en',[right(W['hela'],'t','to stay'),right(W['ha\\'u'],'m','hau'),right(W['uma'],'t','a house'),right(W['señór'],'m','senhor'),right(W['hatene'],'t','know how to'),!right(W['uma'],'t','horse')])")==[True]*6,'answers accepted',g.evaluate("[right(W['hela'],'t','to stay'),right(W['ha\\'u'],'m','hau'),right(W['uma'],'t','a house'),right(W['señór'],'m','senhor'),right(W['hatene'],'t','know how to'),!right(W['uma'],'t','horse')]"))
    # dictionary: search, switch, cards
    g.evaluate("location.hash='dictionary'");g.wait_for_timeout(200);g.fill('#dq','crocodile');want(g.locator('.dict li').count()==0,'search');g.fill('#dq','diak');want("good" in g.inner_text('.dict'),'search without the apostrophe');g.click('.sw');want(g.evaluate("on(W[\"di'ak\"])")==False,'switched off')
    with g.expect_download() as dl:g.click('[data-a=cards]')
    t=pathlib.Path(dl.value.path()).read_text();want(len(t.split('\n'))==d[2]-1 and all(len(x.split('\t'))==4 and all(x.split('\t')) for x in t.split('\n')),'cards',t[:200])
    g.evaluate("location.hash='sounds'");g.wait_for_timeout(200);g.evaluate("SOUNDS.where.forEach(w=>{document.querySelector(`[data-a=st][data-i='${w[1]}']`).click();document.querySelector('[data-a=stnext]').click()})");want('8 of 8' in M(g),'stress')
    # the flags open the language page, and a flag there changes the whole site
    f=dev(390);go(f,U);f.click('.flags');f.wait_for_timeout(200);f.click('#ui-pt');f.wait_for_timeout(100);want('Quero aprender' in M(f) and f.evaluate('S.ui')=='pt','flag to Portuguese');fits(f,'flagpt');f.click('#ui-en');f.wait_for_timeout(100);want('I want to learn' in M(f),'flag to English')
    # usernames: made on one device, found on another, Tok Pisin progress untouched, signed out clean
    a,c=dev(390,1),dev(1200,1,'pt-PT');go(a,U);want('Sign in or make a username' in M(a),'offers a username');lesson(a,'1-1')
    go(a,F);a.evaluate("localStorage.setItem('bilum-tp-1',JSON.stringify({v:3,done:{0:true},les:{},results:[]}))");go(a,F);a.click('#m-new');a.fill('#g','zoe');a.fill('#n','zoe-t');a.keyboard.press('Enter');a.wait_for_timeout(600)
    T=lambda:json.loads(DB['zoe-t']['tpi']['stringValue']);want(T()['tet']['les']=={'1-1':1} and T()['done']=={'0':True},'kept inside tpi',DB)
    go(a,U);a.wait_for_timeout(500);want('Zoe!' in M(a),'greeting');lesson(a,'1-2');want('Lesson finished, Zoe!' in M(a),'name at the end');a.wait_for_timeout(2300);want(set(T()['tet']['les'])=={'1-1','1-2'} and T()['done']=={'0':True},'sent, Tok Pisin untouched',T())
    go(c,F+'?l=pt');want('palavra-passe' in M(c),'Portuguese sign-in')
    c.click('#m-in');c.fill('#n','zoe-t');c.keyboard.press('Enter');c.wait_for_timeout(700);c.check('.learn input[value=tet]',force=True);c.click('#go');c.wait_for_timeout(1200);want(c.evaluate('S.ui')=='pt' and c.evaluate('Object.keys(S.les).length')==2 and 'Zoe!' in M(c),'arrives on the other device, in Portuguese',M(c)[:400])
    # the Tok Pisin page saves without losing Tetum
    go(a,f'file://{R}/index.html#home');a.wait_for_timeout(500);a.evaluate("NAMES.now()");a.wait_for_timeout(500);want(set(T()['tet']['les'])=={'1-1','1-2'},'Tok Pisin keeps Tetum',T())
    c.click('[data-a=out]');c.wait_for_timeout(700);want(c.evaluate('Object.keys(S.les).length')==0,'clean after signing out')
    g=dev(390);go(g,f'file://{R}/index.html#tetum');g.wait_for_timeout(600);want('/tetum/' in g.url,'old link',g.url)
    for w in(1200,390):g=dev(w);go(g,F);want(g.locator('.lang.learn').count()==4,'four');fits(g,'front')
    g=dev(1200);go(g,F+'?l=pt');want('Quero aprender' in M(g) and g.locator('.lang.learn').count()==1,'Portuguese front page',M(g)[:200]);fits(g,'frontpt')
print('bad',bad,'ERR',er)
