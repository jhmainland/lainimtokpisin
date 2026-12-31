from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,900,768,390,340):
        g=b.new_page(viewport={'width':w,'height':420});g.goto('file:///home/claude/tp/index.html#about-me');g.wait_for_timeout(600);print(w,g.evaluate("[document.documentElement.scrollWidth,document.querySelector('nav').scrollWidth,document.querySelector('nav').clientWidth,document.querySelector('nav').offsetHeight]"));g.screenshot(path=f'/home/claude/t/nv{w}.png')
