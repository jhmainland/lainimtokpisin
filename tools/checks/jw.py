from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];g=b.new_page(viewport={'width':1300,'height':860});g.on('pageerror',lambda e:er.append(str(e)))
    for v in('talk','exams','review','flashcards','about-me','hiri-motu','volume-3'):
        g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(700);g.screenshot(path=f'jw-{v}.png',full_page=True)
    g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#exams');g.wait_for_timeout(500);g.locator('nav').screenshot(path='jw-nav.png');g.click('[data-a=start]');g.wait_for_timeout(400);g.screenshot(path='jw-exam.png');print(er)
