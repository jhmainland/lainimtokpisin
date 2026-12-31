from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');bad=[]
    for ctx in({'viewport':{'width':1100,'height':800}},{'viewport':{'width':375,'height':740},'has_touch':True,'is_mobile':True}):
        g=b.new_context(**ctx).new_page();g.on('pageerror',lambda e:bad.append(str(e)));g.goto('file:///home/claude/tp/index.html')
        for i in range(1,17):
            g.evaluate('h=>location.hash=h',f'unit-{i}');g.wait_for_timeout(120);g.locator('.lessons a').first.click();g.wait_for_timeout(900);y=g.evaluate("document.querySelector('#lesson-1').getBoundingClientRect().top")
            if abs(y)>3:bad.append((i,y))
        g.evaluate("location.hash='unit-1'");g.wait_for_timeout(150);g.locator('.lessons a').first.click();g.wait_for_timeout(900);g.screenshot(path=f"l{ctx['viewport']['width']}.png")
        g.evaluate("location.hash='unit-1-1'");g.wait_for_timeout(150);g.locator('.lessons a').first.click();g.wait_for_timeout(200);print(g.evaluate('location.hash'))
    print('problems',bad)
