from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');I=[];er=[]
    for l,w in (('en',1200),('fr',1200),('en',390),('fr',390)):
        g=b.new_context(viewport={'width':w,'height':800}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.click('nav a.nav-bi');g.wait_for_timeout(500)
        print(l,w,g.evaluate('location.hash'),g.evaluate("document.documentElement.scrollWidth-innerWidth"),g.evaluate("document.querySelector('nav').scrollWidth-document.querySelector('nav').clientWidth"),g.evaluate("[...document.querySelectorAll('nav a')].map(a=>a.textContent).join('|')"))
        g.screenshot(path='/tmp/a.png');im=Image.open('/tmp/a.png').convert('RGB');I.append(im.resize((im.width//2,im.height//2)) if w>700 else im)
    W=sum(i.width for i in I)+40;S=Image.new('RGB',(W,800),'red');x=0
    for i in I:S.paste(i,(x,0));x+=i.width+10
    S.save('/home/claude/t/bi.png');print(er)
