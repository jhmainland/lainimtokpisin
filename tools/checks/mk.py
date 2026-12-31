from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,L in((1200,['languages','home','course','unit-1','unit-2-4','talk','exams']),(390,['home','unit-2-4'])):
        g=b.new_page(viewport={'width':w,'height':900},color_scheme='dark')
        for v in L:
            g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(1300);g.screenshot(path=f'mk{w}-{v}.png',full_page=v.startswith('unit'));print(w,v,g.evaluate("[...document.images].filter(i=>!i.naturalWidth).length"))
    g.set_viewport_size({'width':1000,'height':900});g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#unit-2-4');g.wait_for_timeout(500)
    for e in g.query_selector_all('input[data-gap]')[:30]:e.fill('wara')
    g.click('[data-a=lcheck]');g.wait_for_timeout(300);g.locator('input.ok').first.scroll_into_view_if_needed();g.screenshot(path='mk-ans.png')
