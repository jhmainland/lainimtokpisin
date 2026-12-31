from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for l in('en','fr'):
        g=b.new_context(viewport={'width':1000,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='unit-1-7'");g.wait_for_timeout(300);hs=g.evaluate("[...document.querySelectorAll('main h2,main h3')].map(e=>e.textContent)");print(l,hs[:7])
        if l=='en':g.locator('main section').nth(1).screenshot(path='l8.png')
        g.evaluate("location.hash='unit-1-6'");g.wait_for_timeout(200);t=g.inner_text('main');print('  ',[x for x in t.split('\n') if 'Ostrelia' in x or 'Australi' in x][:8])
        g.evaluate("location.hash='unit-3-0'");g.wait_for_timeout(200);print('  3.1',g.evaluate("[...document.querySelectorAll('main h2,main h3')].map(e=>e.textContent)")[:6])
    print(er)
