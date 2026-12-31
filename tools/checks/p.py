# turning pages, one spread at a time
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1300,390):
        g=b.new_page(viewport={'width':w,'height':850});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(700)
        g.click('.cover.v1');g.wait_for_timeout(150);print(g.inner_text('h1'),end=' > ');g.click('.contents a >> nth=1');g.wait_for_timeout(150);print(g.inner_text('.leaf:not([hidden]) h1'))
        g.click('#turn-f');g.wait_for_timeout(100);g.click('.leaf:not([hidden]) .lessons a >> nth=0');g.wait_for_timeout(100);print('same-page link >',g.inner_text('.leaf:not([hidden]) h2 >> nth=0'))
        R=g.evaluate("[...UNITS.flatMap((u,i)=>['unit-'+(i+1),...u.lessons.map(l=>`unit-${i+1}-${l.n}`)]),'about','sounds']");n=0;bad=[]
        for h in R:
            g.evaluate('h=>location.hash=h',h);g.wait_for_timeout(8)
            k=g.locator('.leaf').count()
            for i in range(k):
                v=g.evaluate("()=>{const L=[...document.querySelectorAll('.leaf:not([hidden])')],P=document.querySelector('.pages').getBoundingClientRect(),o=[...L[0].querySelectorAll('p,li,input,button,h2,textarea,img,label')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>P.right+1||r.left<P.left-1)});return[L.length,+L[0].dataset.leaf,document.documentElement.scrollWidth,o.length]}")
                if v!=[1,i,w,0]:bad.append((h,i,v))
                n+=1
                if i<k-1:g.click('#turn-f',force=True)
        print(w,n,'spreads, problems',bad[:8],len(bad),er)
        g.evaluate("location.hash='unit-3-2'");g.wait_for_timeout(100);g.keyboard.press('ArrowRight');g.keyboard.press('ArrowRight');print('keys >',g.inner_text('.tabs [aria-current]'))
        g.click('.tabs >> text=Practise');ids=g.evaluate("UNITS[2].lessons[1].gaps.map(x=>x.q[1])")
        for j,x in enumerate(ids):g.fill(f'#u3-l2-{j}',x)
        g.click('[data-a=lcheck]');g.wait_for_timeout(100);print('stays on',g.inner_text('.tabs [aria-current]'),'|',g.inner_text('[data-a=again] >> xpath=..').replace('\n',' '))
