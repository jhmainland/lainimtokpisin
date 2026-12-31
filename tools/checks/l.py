from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w,h in[(1200,800),(375,780)]:
        c=b.new_context(viewport={'width':w,'height':h});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));U='file:///home/claude/tp/index.html'
        g.goto(U);g.wait_for_timeout(400);print(w,g.inner_text('h1'),g.evaluate('document.documentElement.scrollWidth'));g.screenshot(path=f't/l{w}.png',full_page=True)
        g.check('[name=speak][value=fr]',force=True);g.check('[name=learn][value=bi]',force=True);print(g.inner_text('.frontgo'),'|',g.evaluate('document.activeElement.value'));g.screenshot(path=f't/l{w}f.png',full_page=True)
        g.click('[data-a=langgo]');g.wait_for_timeout(900);print(g.evaluate('location.hash'),g.inner_text('h1'));g.screenshot(path=f't/l{w}h.png')
        g.goto('about:blank');g.goto(U);g.wait_for_timeout(300);print('return:',g.inner_text('h1'))
        g.click('#nav-l');g.wait_for_timeout(200);print('nav:',g.inner_text('h1'));
        g.goto('about:blank');g.goto(U+'#unit-3');g.wait_for_timeout(200);print(g.inner_text('h1'))
    print(er)
