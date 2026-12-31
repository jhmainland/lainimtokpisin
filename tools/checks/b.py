from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w,h in[(1100,850),(375,740)]:
        g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:er.append(str(e)[:300]));U='file:///home/claude/tp/index.html'
        on=lambda:g.evaluate("[document.querySelector('.hi').className,getComputedStyle(document.querySelector('.hi>div')).opacity]")
        g.goto(U);g.wait_for_timeout(150);print(w,'start',on());g.wait_for_timeout(1500);print('1.6s',on())
        if w==375:
            g.mouse.wheel(0,260);g.wait_for_timeout(1500);print('scrolled',on())
        g.evaluate('scrollTo(0,0)');g.screenshot(path=f't/b{w}.png',full_page=True)
        g.evaluate("location.hash='about'");g.wait_for_timeout(100);g.evaluate("location.hash='home'");g.wait_for_timeout(100);print('back',on())
        for v in['about','about-me']:
            g.evaluate('h=>location.hash=h',v);g.wait_for_timeout(150);g.screenshot(path=f't/b{w}-{v}.png',full_page=True)
    print(er)
