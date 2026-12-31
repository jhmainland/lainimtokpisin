from playwright.sync_api import sync_playwright as P
with P() as p:
    g=p.chromium.launch(executable_path='/usr/bin/google-chrome').new_page()
    for w in(780,900,1024,1200,1440,1900):
        g.set_viewport_size({'width':w,'height':1000});g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#course');g.wait_for_timeout(400)
        print(w,g.evaluate("[...document.querySelectorAll('.vol')].map(v=>[Math.round(v.querySelector('img').getBoundingClientRect().top),v.querySelector('b').scrollWidth<=v.querySelector('b').clientWidth])"))
        if w==1200:g.screenshot(path='cb.png',clip={'x':0,'y':500,'width':1200,'height':640})
    g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#volume-3');g.wait_for_timeout(400);print(g.evaluate("(b=>[b.scrollWidth,b.clientWidth])(document.querySelector('.cover b'))"))
