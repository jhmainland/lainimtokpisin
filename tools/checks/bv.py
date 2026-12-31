from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];I=[]
    for l,w,h in(('en',1200,620),('fr',390,700),('en',390,700)):
        g=b.new_context(viewport={'width':w,'height':h}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        for hh in('unit-3','unit-9','hiri-motu'):
            g.evaluate("h=>location.hash=h",hh);g.wait_for_timeout(500);g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
            if hh=='unit-3' and l=='en' and w==1200:
                g.click('.backvol');g.wait_for_timeout(300);print('click ->',g.evaluate('location.hash'))
        print(l,w,g.evaluate("document.documentElement.scrollWidth-innerWidth"),g.evaluate("document.querySelector('.backvol span').textContent"))
    S=Image.new('RGB',(2400,2200),'red');x=y=hh=0
    for i in I:
        if i.width>700:i=i.resize((i.width*6//10,i.height*6//10))
        if x+i.width>2400:x=0;y+=hh+10;hh=0
        S.paste(i,(x,y));x+=i.width+10;hh=max(hh,i.height)
    S.crop((0,0,2400,y+hh)).save('/home/claude/t/bv.png');print(er)
