from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,390):
        for v in('course','talk'):
            g=b.new_page(viewport={'width':w,'height':420});g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(500);print(w,v,g.evaluate("[document.querySelector('.sun').offsetHeight,document.querySelector('.wk>img').offsetHeight]"));g.screenshot(path=f'/home/claude/t/hh{w}{v}.png')
