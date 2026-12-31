from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900});g.goto('file:///home/claude/tp/index.html#review');g.wait_for_timeout(900);print(g.inner_text('main')[:3000]);g.screenshot(path='/home/claude/t/rv.png')
