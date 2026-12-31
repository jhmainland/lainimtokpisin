from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w in(1200,390):
        g=b.new_page(viewport={'width':w,'height':800});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html#unit-1');g.wait_for_timeout(500);path=[]
        while g.locator('.topline a[aria-label^="Next"]').count():
            path.append(g.evaluate('location.hash'));g.click('.topline a[aria-label^="Next"]');g.wait_for_timeout(60)
        print(w,len(path),path[:2],g.evaluate('location.hash'));n=0
        while g.locator('.topline a[aria-label^="Previous"]').count():g.click('.topline a[aria-label^="Previous"]');g.wait_for_timeout(60);n+=1
        print('back',n,g.evaluate('location.hash'))
        for v in('unit-1','unit-9','unit-2-3','unit-3-7','hiri-motu'):
            g.evaluate('h=>location.hash=h',v);g.wait_for_timeout(250);g.screenshot(path=f'pn{w}-{v}.png');assert g.evaluate('document.documentElement.scrollWidth')==w,v
        g.evaluate("location.hash='unit-1-0'");k=0;g.wait_for_timeout(80)
        while g.evaluate('location.hash').startswith('#unit-1-'):g.click('.topline a[aria-label^="Next"]');g.wait_for_timeout(60);k+=1
        print('lessons',k,'then',g.evaluate('location.hash'),er)
