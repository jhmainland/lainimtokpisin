from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];n=0;L=[]
    for w in(390,1200):
        g=b.new_context(viewport={'width':w,'height':620}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check('input[name=speak][value=fr]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(1000)
        for h in('unit-1-0','unit-6-2','unit-12-2'):
            g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(400);g.screenshot(path=f'w{n}.png');L.append(Image.open(f'w{n}.png').convert('RGB').resize((390 if w==390 else 700,620 if w==390 else 362)));n+=1
        if w==390:
            g.evaluate("location.hash='unit-1-0'");g.wait_for_timeout(200);t=g.inner_text('main');print([x for x in t.split('\n') if 'nom' in x or 'vous (s' in x][:12])
    s=Image.new('RGB',(1190,1900),'white')
    for i,im in enumerate(L):s.paste(im,(i*397,0) if i<3 else (0,630+(i-3)*370))
    s.crop((0,0,1190,1740)).save('W.png');print(er)
