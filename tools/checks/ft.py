from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,390):
        er=[];g=b.new_page(viewport={'width':w,'height':760});g.on('pageerror',lambda e:er.append(str(e)))
        for v in('unit-9-0','unit-9-1','unit-9-4','unit-16-3'):
            g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(700)
            print(w,v,g.locator('.lessons').count(),g.locator('.foot a').evaluate_all('a=>a.map(x=>x.getAttribute("href")+" "+x.innerText)'),g.evaluate('document.documentElement.scrollWidth'),er)
            g.locator('.foot').scroll_into_view_if_needed();g.evaluate('scrollTo(0,9e9)');g.wait_for_timeout(200);g.screenshot(path=f'ft{w}-{v}.png')
        g.goto('file:///home/claude/tp/index.html#unit-9-1');g.wait_for_timeout(300);g.locator('.foot a').last.click();g.wait_for_timeout(500);print(g.evaluate('location.hash+" "+scrollY'))
