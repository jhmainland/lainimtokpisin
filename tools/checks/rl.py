from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,V in((1200,('unit-1-0','unit-1-1','unit-1-2','unit-5-2')),(390,('unit-1-1',))):
        for v in V:
            g=b.new_page(viewport={'width':w,'height':1050});g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(500);g.screenshot(path=f'/home/claude/t/rl{w}-{v}.png')
