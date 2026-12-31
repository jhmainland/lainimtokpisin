from playwright.sync_api import sync_playwright as P
import collections
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(400);g.click('[data-a=langgo]')
    L=g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`))");C=collections.Counter();bad=[]
    AN=g.evaluate("DRILLS.map(u=>u.map(x=>x.map(q=>q[1])))")
    for h in L:
        g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(15);ids=g.evaluate("[...document.querySelectorAll('[data-gap]')].map(e=>e.id)");a=[]
        for d in ids:
            x=d.split('-dr-')[1].split('-');w=AN[int(x[0])][int(x[1])][int(x[2])];a.append(w);g.fill(f'[id="{d}"]',w)
        C[len(a)]+=1
        if len({w.lower() for w in a})<len(a):bad.append((h,a))
        g.click('[data-a=dcheck]')
        if g.locator('.gap input.ok').count()!=len(a):bad.append((h,'not all right'))
        if h in('unit-1-0','unit-1-1','unit-1-3','unit-1-4','unit-1-9','unit-3-0','unit-3-1','unit-4-0','unit-9-2'):print(h,g.evaluate("[...document.querySelectorAll('.gap')].map(e=>e.querySelector('.tp').textContent.trim()+'>'+e.querySelector('input').value).join(' | ')"))
    print(C,bad,er);g.evaluate("location.hash='unit-1-4'");g.wait_for_timeout(100);g.click('[data-a=again]');g.locator('section:has([data-gap])').screenshot(path='dr.png')
