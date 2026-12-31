from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');I=[];er=[]
    for l,w,h in (('en',1200,'unit-1-5'),('fr',1200,'unit-1-0'),('en',390,'unit-1-5'),('fr',390,'unit-1-10')):
        g=b.new_context(viewport={'width':w,'height':700}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(500)
        g.screenshot(path='/tmp/a.png',clip={'x':0,'y':0,'width':w,'height':360});im=Image.open('/tmp/a.png').convert('RGB');I.append(im.resize((im.width//2,im.height//2)) if w>700 else im)
        if h=='unit-1-5':print(l,g.evaluate("document.body.innerText.includes('from English \"Moresby\"')"),g.evaluate("document.body.innerText.includes('Madang is a town')||document.body.innerText.includes('Madang est une ville')"))
    W=sum(i.width for i in I)+30;S=Image.new('RGB',(W,360),'red');x=0
    for i in I:S.paste(i,(x,0));x+=i.width+10
    S.save('/home/claude/t/lt.png');print(er)
