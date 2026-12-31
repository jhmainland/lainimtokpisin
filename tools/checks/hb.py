from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');I=[]
    for l in('fr','en'):
        for w in(412,1200):
            g=b.new_context(viewport={'width':w,'height':900}).new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(1000)
            g.evaluate("scrollTo(0,document.querySelector('.scene').offsetTop-420)");g.wait_for_timeout(600);g.screenshot(path='h.png');I.append(Image.open('h.png').convert('RGB').resize((w*600//900,600)))
    s=Image.new('RGB',(sum(i.width for i in I)+30,600),'red');x=0
    for i in I:s.paste(i,(x,0));x+=i.width+10
    s.save('/home/claude/t/hb.png')
