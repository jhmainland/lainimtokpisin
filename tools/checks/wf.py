from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w in(1100,390):
        g=b.new_page(viewport={'width':w,'height':900});g.on('pageerror',lambda e:er.append(str(e)))
        bad=[]
        for i in range(1,17):
            g.goto('about:blank');g.goto(f'file:///home/claude/tp/index.html#unit-{i}');g.wait_for_selector('.talk')
            h=[x.replace('\n',' ') for x in g.eval_on_selector_all('main h2','a=>a.map(x=>x.textContent)')]
            c=g.eval_on_selector_all('main>section','a=>a.map(x=>x.classList.contains("soft")?"s":"-").join("")')
            if h.index('Words')>h.index('Listen and read') or 'Check yourself' in h:bad.append(i)
            if i in(1,2):print(i,h,c)
            if i<3:g.screenshot(path=f'wf{w}-{i}.png',full_page=True)
            g.click('[data-a=finish]');g.wait_for_timeout(80);assert g.evaluate('location.hash')==f'#unit-{i}-1'
        print(w,'bad',bad,'y',g.evaluate('scrollY'),er)
    g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(300);g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#unit-1');g.wait_for_timeout(400);print(g.inner_text('main').split('Listen and read')[1][-0:][:0],'Lesson done.' in g.inner_text('main'))
