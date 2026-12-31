from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');s=Image.new('RGB',(1420,620),'red');x=0
    for l,w in(('en',1000),('fr',400)):
        g=b.new_context(viewport={'width':w,'height':900},device_scale_factor=1).new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800);g.evaluate("location.hash='unit-1-4'");g.wait_for_timeout(300)
        print(l,g.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth).length"),g.evaluate("[...document.querySelectorAll('main img')].map(i=>i.src.split('/').pop()).join(' ')"));g.locator('section:has([data-gap])').screenshot(path='/tmp/g.png');s.paste(Image.open('/tmp/g.png').convert('RGB'),(x,0));x+=w+10
    s.save('gym.png')
