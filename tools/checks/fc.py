from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,390):
        er=[];g=b.new_page(viewport={'width':w,'height':800});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(800)
        g.evaluate('scrollTo(0,9e9)');g.wait_for_timeout(200);g.screenshot(path=f'/home/claude/t/fc{w}.png')
        g.click('text=About the Creator');g.wait_for_timeout(500);print(w,g.evaluate("[location.hash,document.querySelector('main h2').innerText,scrollY]"));g.screenshot(path=f'/home/claude/t/fd{w}.png')
        g.evaluate("location.hash='exams'");g.wait_for_timeout(300);print(g.locator('#foot-me').is_visible());g.click('nav a[href="#about-me"]');g.wait_for_timeout(300);print(g.evaluate('scrollY'),er)
