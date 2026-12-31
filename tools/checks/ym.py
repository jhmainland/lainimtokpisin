from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');s=Image.new('RGB',(1330,900),'white');x=0
    for l,w in(('en',900),('fr',420)):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700)
        g.evaluate("location.hash='unit-2-1'");g.wait_for_timeout(300);e=g.locator('.kapul').nth(1);e.scroll_into_view_if_needed();g.wait_for_timeout(200);e.screenshot(path='/tmp/y.png');i=Image.open('/tmp/y.png').convert('RGB');s.paste(i,(x,0));x+=w+10
        print(l,g.inner_text('.kapul >> nth=0')[:40],g.evaluate("[...document.querySelectorAll('main img')].map(i=>i.src.split('/').pop()).join(' ')"))
    s.save('ym.png')
