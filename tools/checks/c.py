from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for m,w in [('light',1100),('dark',1100),('light',375)]:
        g=b.new_page(viewport={'width':w,'height':900},color_scheme=m);g.on('pageerror',lambda e:er.append(str(e)[:200]))
        for i,h in enumerate(['home','unit-1-3','unit-1','about','exams','talk'] if (m,w)==('light',1100) else ['home','unit-1-3']):
            g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+h);g.wait_for_timeout(500);g.screenshot(path=f't/c-{m}{w}-{i}.png',clip={'x':0,'y':0,'width':w,'height':1500 if w>400 else 1500},full_page=True)
    print(er)
