from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for l,w in (('en',1300),('fr',390)):
        g=b.new_context(viewport={'width':w,'height':1000}).new_page();errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
        g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700)
        for v,q in (('grammar','plural'if l=='en' else 'pluriel'),('dictionary','pikinini')):
            g.evaluate("h=>location.hash=h",v);g.wait_for_timeout(900)
            n=g.evaluate("document.querySelectorAll('.libi').length");g.screenshot(path=f'/home/claude/t/lib-{l}-{v}.png')
            g.fill('#lib-q',q);g.wait_for_timeout(300)
            print(l,v,n,g.evaluate("document.querySelectorAll('.libi:not([hidden])').length"),g.inner_text('#lib-n'),g.evaluate("document.documentElement.scrollWidth-innerWidth"))
            g.screenshot(path=f'/home/claude/t/lib-{l}-{v}-q.png')
        print('errs',errs, g.inner_text('nav')[:200].replace('\n','|'))
        g.screenshot(path=f'/home/claude/t/nav-{l}.png',clip={'x':0,'y':0,'width':w,'height':160})
