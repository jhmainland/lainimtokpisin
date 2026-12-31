from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];I=[]
    for l,w,h in(('en',1280,900),('fr',1280,900),('en',390,1500),('fr',390,1500)):
        g=b.new_context(viewport={'width':w,'height':h}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        for v in ((1,3,4) if l=='en' else (4,)):
            g.evaluate("h=>location.hash=h",f'volume-{v}');g.wait_for_timeout(600)
            e=g.locator('.book');e.scroll_into_view_if_needed();g.wait_for_timeout(200);e.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
            print(l,w,v,g.evaluate("document.documentElement.scrollWidth-innerWidth"),g.evaluate("[...document.querySelectorAll('.book a')].length"))
    W=2600;S=Image.new('RGB',(W,4000),'white');x=y=hh=0
    for i in I:
        if i.width>700:i=i.resize((i.width*6//10,i.height*6//10))
        if x+i.width>W:x=0;y+=hh+10;hh=0
        S.paste(i,(x,y));x+=i.width+10;hh=max(hh,i.height)
    S.crop((0,0,W,y+hh)).save('/home/claude/t/bk.png');print(er)
