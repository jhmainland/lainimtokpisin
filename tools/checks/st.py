from playwright.sync_api import sync_playwright as P
with P() as p:
    g=p.chromium.launch(executable_path='/usr/bin/google-chrome').new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(500);g.click('text=Start here');g.wait_for_timeout(300);print(g.evaluate('location.hash'),g.inner_text('h1'))
    g.evaluate("S0=JSON.parse(localStorage.getItem('bilum-tp-1')||'{}');S0.v=3;S0.done={0:true};localStorage.setItem('bilum-tp-1',JSON.stringify(S0))");g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(500);print(g.inner_text('.hero .btn.go'),er)
