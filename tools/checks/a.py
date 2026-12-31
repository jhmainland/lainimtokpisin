from playwright.sync_api import sync_playwright as P
import re
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];bad=[]
    g=b.new_page(viewport={'width':1100,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(500)
    L=g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>[i,l.n,lessonKey(i,l.n),l.to-l.from,jumbleList(lessonKey(i,l.n)).map(x=>[x[0],x[1]])]))")
    for x,(i,n,k,c,J) in enumerate(L):
        g.evaluate('h=>location.hash=h',f'unit-{i+1}-{n}');g.wait_for_selector('[data-a=jumble]')
        h=g.eval_on_selector_all('main h2','a=>a.map(x=>x.textContent)');want=['Words','Build the sentence','In use']
        if [q for q in h if q in want]!=want or 'Practise every word' not in h or not g.locator('text=Skip to the').count():bad.append((k,h))
        if x%2: g.click('[data-a=skipjumble]')      # half skip, half do the jumble by tapping
        else:
            g.click('[data-a=jumble]')
            for w in range(c):g.click(f'#t-w-{w}');g.click(f'#slot-{w}')
            if g.locator('.slot.on').count()!=c:bad.append((k,'slots',g.locator('.slot.on').count(),c))
        if not g.locator('#build').count():bad.append((k,'no build'));continue
        en=g.inner_text('#build .say >> nth=0');s=[y for y in J if y[1]==en][0][0];w=[y if q else y.lower() for q,y in enumerate(re.sub('[.?!,]','',s).split(' '))]
        for y in w:g.locator('#build .tray .tile',has_text=re.compile('^'+re.escape(y)+'$')).first.click()
        if not g.inner_text('#build [role=status]').startswith('Correct'):bad.append((k,en,s))
        if g.evaluate('document.documentElement.scrollWidth')>1100:bad.append((k,'wide'))
    print(len(L),'lessons with jumble, problems',bad[:6],len(bad),er)
    g.goto('about:blank');q=b.new_page(viewport={'width':1100,'height':900});q.on('pageerror',lambda e:er.append(str(e)))
    q.goto('file:///home/claude/tp/index.html#about');q.wait_for_timeout(300);q.click('text=Go to the first lesson >> nth=0');q.wait_for_timeout(300);print(q.evaluate('location.hash'),q.inner_text('h1'))
    q.screenshot(path='a1.png',full_page=True);q.click('text=Skip to the next lesson');q.wait_for_timeout(200);print(q.evaluate('location.hash'));q.goto('about:blank');q.goto('file:///home/claude/tp/index.html#unit-2');q.wait_for_timeout(400);q.screenshot(path='a2.png',full_page=True)
    q.set_viewport_size({'width':390,'height':800});q.evaluate("location.hash='unit-2-1'");q.wait_for_timeout(300);q.click('[data-a=jumble]');q.wait_for_timeout(200);q.screenshot(path='a3.png',full_page=True);print(er)
