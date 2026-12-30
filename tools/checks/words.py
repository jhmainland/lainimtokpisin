"""Word Drill and the review switches in the Dictionary, on the English and the French side: only finished lessons unless switched, rounds of up to 20, misses come back, words return after 1, 3, 7, 14 and 30 days, a random round once nothing is due, and nothing left in English on the French side."""
from playwright.sync_api import sync_playwright as P
import pathlib,re
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html');bad=[];er=[]
def want(ok,*x):
    if not ok:bad.append(x)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for side,key in(('en','bilum-tp-1'),('fr','lainim-fr-1')):
      for w in(1200,390):
        t=(side,w);g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.evaluate("p=>localStorage.setItem('bilum-tp-1',JSON.stringify({v:3,pair:p}))",side+'-tpi')
        def go(h):g.goto('about:blank');g.goto(U+'#'+h);g.wait_for_function("s=>window.LTP?.side===s",arg=side);g.wait_for_timeout(700)
        S=lambda:g.evaluate("k=>JSON.parse(localStorage.getItem(k)||'{}')",key);M=lambda:g.inner_text('main').replace('\u00a0',' ')
        def put(js,h='words'):g.evaluate("([k,js])=>{const s={v:3,...JSON.parse(localStorage.getItem(k)||'{}')};new Function('s',js)(s);localStorage.setItem(k,JSON.stringify(s))}",[key,js]);go(h)
        E=side=='en';L=lambda e,f:e if E else f;due=lambda n:L(f'{n} words to review today',f'{n} mots à réviser aujourd’hui')
        def shot(n):want(g.evaluate("document.documentElement.scrollWidth<=innerWidth"),t,'wide',n);g.screenshot(path=f'/tmp/t/tw-{side}-{w}-{n}.png',full_page=n!='dict')
        go('home');want(L('Start here','Commencer ici') in M() and L('Drill your words','Réviser vos mots') not in M(),t,'new learner',M()[:300]);go('unit-1-0');go('home');want(L('Start here','Commencer ici') not in M() and L('Drill your words','Réviser vos mots') in M(),t,'started');go('words');want(L('No words yet','Pas encore de mots') in M(),t,'empty',M()[:200])
        put("s.done={0:true};s.les={'1-1':true}");W=lambda c:g.evaluate("c=>{const m=c[0].match(/^u(\\d+)(?:-l(\\d+))?$/),u=UNITS[m[1]-1],l=m[2]?u.lessons.find(x=>x.n==m[2]):u.first;return u.v[l.from+c[1]]}",c)
        n=int(re.search(r'\d+',g.inner_text('#wd-due'))[0]);want(n>20 and due(n) in M() and L('0 of 20 words right','0 mot juste sur 20') in M(),t,'start',M()[:500]);shot('drill')
        def answer(ok=True):
            c=S()['wd']['deck'][0]
            if E or not ok or c[2]=='tp':
                v=W(c);g.fill('#wd-in',(re.sub(r'\([^)]*\)','',re.split(r'[,;:?]',v[1])[0]).strip() if c[2]=='en' else v[0]) if ok else 'zzz');g.keyboard.press('Enter')
            else:g.fill('#wd-in','zzz');g.keyboard.press('Enter');g.click('[data-a=wdright]') # the French meanings are inside the French copy
            return c
        def right():
            c=answer()
            if g.locator('#wd-next').count():
                if g.locator('[data-a=wdright]').count():g.click('[data-a=wdright]');bad.append((t,'marked wrong',c,W(c)))
                else:g.click('#wd-next')
        m=answer(False);want(L('Not this time','Pas cette fois') in g.inner_text('.wq'),t,'miss',g.inner_text('.wq'));shot('miss');go('words');g.click('#wd-next');want(S()['wd']['deck'][6]==m,t,'miss comes back')
        want(S()['sr']and list(S()['sr'].values())[0][1]==0,t,'step 0')
        for i in range(300):
            if not S()['wd']['deck']:
                if L('Next round','Série suivante') in M():
                    if i<60:shot('round')
                    g.click('[data-a=wdagain]')
                else:break
            else:right()
        want(L('up to speed','à jour') in g.inner_text('#wd-due') and L('Random round','Série au hasard') in M(),t,'all up to speed',M()[-500:]);shot('end')
        want(all(v[1]==1 for v in S()['sr'].values()) and len(S()['sr'])==n,t,'one step each')
        a=S()['sr'];g.click('[data-a=wdagain]');want(L('picked at random','au hasard') in g.inner_text('#wd-due'),t,'random')
        if E:right();want(S()['sr']==a,t,'random right changes nothing')
        put("for(const k in s.sr)s.sr[k][0]-=1440;delete s.wd");want(due(n) in M(),t,'back tomorrow');put("for(const k in s.sr)s.sr[k]=[s.sr[k][0],2];delete s.wd");want(due(n) not in M(),t,'step two waits three days')
        g.click('#wdpick');want(g.locator('[data-a=wdvol]').count()==2,t,'volumes');g.click('#wddir-tp');shot('options');g.click('[data-a=wdoff]');want(L('is switched off','est désactivé') in g.inner_text('.wq') and str(n-1) in g.inner_text('#wd-due'),t,'off',g.inner_text('.wq'))
        go('dictionary');N=lambda:int(g.inner_text('#rv-n').split()[0]);want(N()==n-1 and g.locator('.sw[aria-checked=true]').count()==n-1,t,'switches',N(),g.locator('.sw[aria-checked=true]').count());want(g.locator('.sw').count()==g.evaluate("new Set(UNITS.flatMap(u=>u.v).map(v=>v[0].toLowerCase()+'|'+v[1])).size") or not E,t,'every word once');shot('dict')
        g.click('[data-a=rvshow][data-k="1"]');want(g.evaluate("[...document.querySelectorAll('.libi')].filter(x=>x.offsetParent).length")==n-1 and L('shown','affiché') in g.inner_text('#lib-n'),t,'show');g.click('[data-a=rvshow][data-k="all"]');g.fill('#lib-q','haus');g.wait_for_timeout(100);f=g.inner_text('#lib-n');g.click('.sw >> visible=true');want(g.inner_text('#lib-n')==f,t,'search stays')
        g.click('#rv-reset');want(N()==n,t,'reset')
        g.evaluate("URL.createObjectURL=b=>{b.text().then(t=>window.__f=t);return'data:,x'};0");g.click('[data-a=rvsave]');g.wait_for_timeout(300);F=(g.evaluate('window.__f') or '').split('\n');want(len(F)==n and all(len(x.split('\t'))==2 and 'undefined' not in x for x in F),t,'cards',F[:2]);want(L('words saved','mots enregistrés') in g.inner_text('#rv-dict'),t,'saved')
        for h in('home','course','flashcards'):go(h);shot(h);want(L('Drill your words','Réviser vos mots') in M() if h=='home' else str(n) in M(),t,h)
        if not E:
            for h in('words','dictionary'):go(h);x=M() if h=='words' else g.inner_text('.rvbar');want(not re.search(r'\b(the|words?|review(ing)?|today|round|you|are|and)\b',x.replace('tok pisin','')),t,'English left',h,x[:700])
        print(t,n,F[0])
    print('bad',bad,'ERR',er)
