from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,390):
        g=b.new_page(viewport={'width':w,'height':900});g.goto('file:///home/claude/tp/index.html#about-me');g.wait_for_timeout(800);print(g.evaluate('document.documentElement.scrollWidth'));g.screenshot(path=f'/home/claude/t/am{w}.png',full_page=True)
