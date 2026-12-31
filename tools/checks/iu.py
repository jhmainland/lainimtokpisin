from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900})
    for v in('unit-1-0','unit-1-1','unit-9-2'):
        g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(500);print(v,g.locator('main h2').all_inner_texts())
