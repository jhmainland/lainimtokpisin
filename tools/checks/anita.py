from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];s=Image.new('RGB',(1430,560),'red');x=0
    for l,w in(('en',1000),('fr',420)):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='unit-1-9'");g.wait_for_timeout(300);e=g.locator('.kapul:has(a[href*=youtube])');print(l,e.count(),g.evaluate("document.querySelector('.kapul a[href*=youtube]')?.outerHTML"));e.screenshot(path='/tmp/a.png');i=Image.open('/tmp/a.png').convert('RGB');s.paste(i.crop((0,0,min(i.width,w),min(i.height,560))),(x,0));x+=w+10
    s.save('anita.png');print(er)
