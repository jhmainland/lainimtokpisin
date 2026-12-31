from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];s=Image.new('RGB',(1440,1100),'red');x=0
    for l,w in(('en',1000),('fr',420)):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800);g.evaluate("location.hash='unit-1-6'");g.wait_for_timeout(300)
        t=g.inner_text('main');i=t.index('Fiji');print(t[:0],t[i-40:i+420].replace('\n',' / '));print([q for q in t.split('\n') if 'Kaledonia' in q or 'Paris' in q or 'Nouvelle' in q]);g.locator('section:has(textarea[data-one])').screenshot(path='/tmp/q.png');s.paste(Image.open('/tmp/q.png').convert('RGB'),(x,0));x+=w+10
    s.save('l7.png');print(er)
