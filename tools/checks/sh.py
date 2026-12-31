from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];I=[]
    for l,w in(('en',1280),('fr',1280),('fr',900),('fr',390)):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='course'");g.wait_for_timeout(500);e=g.locator('.shelf');e.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        g.evaluate("location.hash='volume-4'");g.wait_for_timeout(500);g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        g.evaluate("location.hash='unit-14'");g.wait_for_timeout(500);g.screenshot(path='/tmp/a.png',clip={'x':0,'y':0,'width':w,'height':450});I.append(Image.open('/tmp/a.png').convert('RGB'))
        print(l,w,g.evaluate("document.documentElement.scrollWidth-innerWidth"),g.evaluate("[...document.querySelectorAll('.cover b')].map(b=>b.scrollWidth-b.clientWidth)"))
    W=2600;S=Image.new('RGB',(W,6000),'white');x=y=hh=0
    for i in I:
        if i.width>700:i=i.resize((i.width*55//100,i.height*55//100))
        if x+i.width>W:x=0;y+=hh+10;hh=0
        S.paste(i,(x,y));x+=i.width+10;hh=max(hh,i.height)
    S.crop((0,0,W,y+hh)).save('/home/claude/t/sh.png');print(er)
