from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,390):
        for v in('home','about','course','unit-1-0','unit-7-2','flashcards'):
            g=b.new_page(viewport={'width':w,'height':900});g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(700)
            if g.evaluate('document.documentElement.scrollWidth')!=w:print('wide',v)
            g.screenshot(path=f'/home/claude/t/hm{w}-{v}.png',full_page=v in('home','course'),timeout=60000)
            if v=='unit-1-0':
                g.locator('.words').first.scroll_into_view_if_needed();g.screenshot(path=f'/home/claude/t/hm{w}-w.png')
