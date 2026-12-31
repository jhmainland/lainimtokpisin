import sys
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w,h,dark,L in((1360,880,0,['languages','home','volume-1','volume-3','unit-2','unit-2:3','unit-2-4','unit-2-4:1','unit-2-4:2','unit-2-4:4','about:1','talk','unit-1:2']),(390,800,0,['home','volume-2','unit-2-4','unit-2-4:2','unit-2-4:4']),(1360,880,1,['home','unit-8'])):
        g=b.new_page(viewport={'width':w,'height':h},color_scheme='dark' if dark else 'light');g.on('pageerror',lambda e:er.append(str(e)[:300]))
        for x in L:
            v,_,n=x.partition(':');g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(900)
            if n:g.click(f'.tabs [data-to="{n}"]');g.wait_for_timeout(1000)
            f=f'jv{w}{"d" if dark else ""}-{x.replace(":","_")}.png';g.screenshot(path=f,full_page=x in('home','volume-2') or w<500);print(f,g.evaluate('document.documentElement.scrollWidth'))
    print(er)
