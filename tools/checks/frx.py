from playwright.sync_api import sync_playwright as P
import re,json
MOCK='''window.__p=[];window.claude={use:async n=>{if(n==='sample')return {json:async p=>{__p.push(p);
 if(p.includes("examiner in a Tok Pisin"))return {q:"Yu laikim wanem kaikai?"};
 if(p.includes("You are examiner"))return {scores:[4,3,3,4],comment:"Bon texte.",fixes:[]};
 if(p.includes("Role-play"))return {reply:"Moning!",en:"Bonjour !",fix:{better:"Mi laik baim popo.",why:"laik"}};
 return {verdict:"Bien",fixes:[],next:"bin"}}};if(n==='tts')return {onState(){},speak(){},stop(){}};if(n==='dictation')return {onFinal(){},onState(){},start:async()=>{},stop(){}};return null}}'''
def words(g):return g.inner_text('main')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    U='file:///home/claude/tx/index.html'
    c=b.new_context(viewport={'width':1200,'height':900});c.add_init_script(MOCK);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(400)
    g.check('input[name=speak][value=fr]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700)
    print('dup options',g.evaluate("""()=>{const {EXAMS,LISTEN,QUIZ,drawVocab}=FRT;const o=[];const c=(q,w)=>{if(new Set(q.slice(1,4)).size<3)o.push([w,...q.slice(0,4)])};[1,2,3].forEach(n=>{drawVocab(n).forEach(x=>c(x.q,'V'+n));['rq','lq','lang'].forEach(k=>EXAMS[n][k].forEach(q=>c(q,k+n)))});LISTEN.flat().forEach(q=>c(q,'L'));QUIZ.forEach(q=>c(['',...q.o],'Q'));return o}"""))
    g.click('[data-a=lvq]');g.wait_for_timeout(100);g.screenshot(path='/home/claude/t/fr_q.png')
    for k in range(8):g.click('dialog [data-j="1"]' if k<6 else 'dialog [data-j="0"]')
    g.wait_for_timeout(100);print('QUIZ',g.inner_text('dialog')[:420].replace('\n',' / '));g.click('dialog [data-a=lvx]')
    nav=lambda h:(g.evaluate("h=>location.hash=h",h),g.wait_for_timeout(150))
    nav('talk');g.click('[data-a=scene]');g.wait_for_timeout(200);g.fill('#chat-in','Mi laikim popo');g.click('form button.go');g.wait_for_timeout(300);print('CHAT',words(g).replace('\n',' / ')[:600]);print('fr prompt','speaks French' in g.evaluate('__p.at(-1)'))
    nav('exams');g.click('[data-a=start][data-n="3"]');g.wait_for_timeout(300);t=words(g);print('EXAM',t[:120].replace('\n',' / '),'...',t[-900:].replace('\n',' / '))
    for r in g.query_selector_all('input[type=radio][value="1"]')[:20]:g.check('#'+r.get_attribute('id'))
    g.fill('#ex-w','Gude mi bin kam');
    for i in range(4):g.fill('#ex-c','Mi tisa');g.click('form button.go');g.wait_for_timeout(150)
    g.click('[data-a=submit]');g.wait_for_timeout(500);t=words(g);print('RESULT',t[:900].replace('\n',' / '))
    nav('unit-5-0');g.fill('#x','') if g.locator('#x').count() else None
    g.click('[data-a=wcopy]');g.wait_for_timeout(200);print('NOTE',g.inner_text('.note[id^=x-]')[:200])

    # word quiz without accents
    L=g.evaluate("FRT.UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>[i,l.n,u.v.slice(l.from,l.to)]))");bad=[]
    st=lambda k:g.evaluate("k=>JSON.parse(localStorage.getItem('lainim-fr-1')).wq[k]",k);import unicodedata
    na=lambda s:''.join(ch for ch in unicodedata.normalize('NFD',s) if not unicodedata.combining(ch)).replace('œ','oe').replace('\u00a0',' ').replace('’',"'")
    for i,n,W in L:
        k=f'u{i+1}'+(f'-l{n}' if n else '');g.evaluate("h=>location.hash=h",f'unit-{i+1}-{n}');g.wait_for_timeout(30);g.click('[data-a=wqstart]');z=0
        while st(k)['deck'] and z<40:
            z+=1;q=st(k);j,to=q['deck'][0];v=W[j];a=na(re.split(r'[,;:?]',re.sub(r'\([^)]*\)','',v[1]))[0]).strip() if to=='en' else v[0]
            g.fill('#wq-in',a);g.keyboard.press('Enter')
            if len(st(k)['deck'])!=len(q['deck'])-1:bad.append((v[0],v[1],to,a));g.click('[data-a=wqright]')
    print('wordquiz bad',bad[:10],len(bad));nav('unit-1');print(g.inner_text('.lhead p'))
    # reload stays French; back to English
    g.goto('about:blank');g.goto(U+'#unit-1-1');g.wait_for_timeout(700);print('reload',g.evaluate('(LTP.side==="fr")'),g.inner_text('main')[:100].replace('\n',' / '))
    nav('languages');g.check('input[name=speak][value=en]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(400);print('back',g.evaluate('[(LTP.side==="fr"),document.documentElement.lang]'),g.inner_text('nav').replace('\n',' '),g.inner_text('footer')[:60],g.inner_text('h1'))
    # English identical to the old site
    o=b.new_page();o.goto('file:///home/claude/baseline/before_french2/index.html');o.wait_for_timeout(400);f=b.new_page();f.goto(U);f.wait_for_timeout(400);d=[]
    pages=g.evaluate("['home','course','volume-1','volume-3','about','sounds','flashcards','talk','exams','about-me','hiri-motu',...UNITS.flatMap((u,i)=>['unit-'+(i+1),...[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`)])]")
    for v in pages:
        R=[]
        for x in(o,f):x.evaluate("h=>location.hash=h",v);x.wait_for_timeout(25);R.append(x.inner_text('body'))
        nav(v) if v in('home','about','unit-2-1','sounds') else None
        if v in('about','unit-2-1','sounds') and g.inner_text('main').split('\n')[5:60]!=f.inner_text('main').split('\n')[5:60]:d.append(('switched back differs',v))
        if R[0]!=R[1]:d.append(v)
    print('English differences',d);print('errors',er)
