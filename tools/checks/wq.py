from playwright.sync_api import sync_playwright as P
import re
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    g=b.new_page(viewport={'width':1200,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(400)
    st=lambda k:g.evaluate("k=>JSON.parse(localStorage.getItem('bilum-tp-1')).wq[k]",k)
    L=g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>[i,l.n,l.to-l.from,u.v.slice(l.from,l.to)]))");bad=[]
    for i,n,c,W in L:
        k=f'u{i+1}'+(f'-l{n}' if n else '');g.evaluate("h=>location.hash=h",f'unit-{i+1}-{n}');g.wait_for_timeout(40);g.click('[data-a=wqstart]')
        q=st(k);en=sum(d=='en' for _,d in q['deck'])
        if len(q['deck'])!=c or abs(en-c/2)>1:bad.append(('deal',k,en,c))
        first=(i,n)==(0,0);guard=0
        while st(k)['deck']:
            guard+=1
            if guard>60:bad.append(('stuck',k));break
            q=st(k);j,to=q['deck'][0];v=W[j]
            if first and guard==1:
                g.fill('#wq-in','zzz');g.keyboard.press('Enter');g.wait_for_timeout(50);g.locator('.wq').scroll_into_view_if_needed();g.screenshot(path='wq1.png')
                g.keyboard.press('Enter');g.wait_for_timeout(50);a=st(k);print('to back',a['deck'][-1]==[j,to],len(a['deck']),a['miss'],'focus',g.evaluate('document.activeElement.id'));continue
            if first and guard==2:
                g.fill('#wq-in','zzz');g.keyboard.press('Enter');g.click('[data-a=wqright]');a=st(k);print('override',len(a['deck']),a['miss']);g.screenshot(path='wq2.png');continue
            if first and guard==3:g.click('[data-a=wqdunno]');print('dunno',g.locator('[data-a=wqright]').count());g.click('[data-a=wqnext]');continue
            ans=re.sub(r'\([^)]*\)','',re.split(r'[,;:?]',v[1])[0]).strip() if to=='en' else v[0]
            g.fill('#wq-in',ans);g.keyboard.press('Enter')
            if len(st(k)['deck'])!=len(q['deck'])-1:bad.append(('refused',k,v[0],v[1],to,ans));g.click('[data-a=wqright]')
        if first:g.wait_for_timeout(100);g.screenshot(path='wq3.png')
    s=g.evaluate("JSON.parse(localStorage.getItem('bilum-tp-1'))");print(len(L),'finished',len(s['done'])+len(s['les']),'bad',bad[:20],len(bad),er)
    g.evaluate("location.hash='unit-1-0'");g.wait_for_timeout(200);o=st('u1')['dir'];g.click('[data-a=wqstart]');print('flipped',all(a!=b for a,b in zip(o,st('u1')['dir'])))
    T=[('manki','mangi','tp',1),('mangi','mangi','tp',1),('liklik man','mangi','tp',0),('to eat','kaikai','en',1),('food','kaikai','en',1),('Food, to eat','kaikai','en',1),('people','man','en',0),('grandparnt','tumbuna','en',1),('bilon','bilong','tp',0),('Bilong','bilong','tp',1),('thats all','em tasol','en',1),('what is your name','nem bilong yu wanem','en',1),('yu orait?','yu orait','tp',1),('i','mi','en',1),('they','ol','en',1)]
    g.set_viewport_size({'width':390,'height':800});g.wait_for_timeout(200);g.locator('.wq').scroll_into_view_if_needed();g.screenshot(path='wq4.png');print(g.evaluate('document.documentElement.scrollWidth'))
    for t,w,to,exp in T:
        r=g.evaluate("""([t,w,to])=>{const u=UNITS.findIndex(u=>u.v.some(v=>v[0]===w)),j=UNITS[u].v.findIndex(v=>v[0]===w),l=[UNITS[u].first,...UNITS[u].lessons].find(l=>j>=l.from&&j<l.to),k='u'+(u+1)+(l.n?'-l'+l.n:'');const s=JSON.parse(localStorage.getItem('bilum-tp-1'));s.wq[k]={dir:Array(l.to-l.from).fill("en"),miss:[],deck:[[j-l.from,to],[0,to]]};localStorage.setItem('bilum-tp-1',JSON.stringify(s));return [k,`unit-${u+1}-${l.n}`]}""",[t,w,to])
        g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+r[1]);g.wait_for_timeout(150);g.fill('#wq-in',t);g.keyboard.press('Enter');got=len(st(r[0])['deck'])==1
        if got!=bool(exp):print('WRONG',t,w,got)
