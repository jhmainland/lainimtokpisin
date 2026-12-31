from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');s=Image.new('RGB',(1500,1500),'red');x=0;er=[]
    for l,w in(('en',1000),('fr',390)):
        g=b.new_context(viewport={'width':w,'height':700}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700)
        g.click('#foot-me a');g.wait_for_timeout(400);print(l,g.evaluate("[location.hash,Math.round(document.getElementById('creator').getBoundingClientRect().top),document.querySelector('nav [aria-current]')?.textContent]"))
        g.click('nav a[href="#about-me"]');g.wait_for_timeout(300);print(g.evaluate("scrollY"),g.inner_text('main')[:640]);g.screenshot(path='/tmp/c.png',full_page=True);i=Image.open('/tmp/c.png').convert('RGB');s.paste(i,(x,0));x+=w+10
    s.save('/home/claude/t/cd.png');print(er)
