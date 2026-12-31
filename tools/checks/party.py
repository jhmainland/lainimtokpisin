from playwright.sync_api import sync_playwright as P
from PIL import Image
import re,unicodedata
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];s=Image.new('RGB',(1640,1260),'red');X=0
    for l,w,h in(('en',1200,760),('fr',400,800)):
        c=b.new_context(viewport={'width':w,'height':h});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700)
        g.evaluate("location.hash='unit-1-1'");g.wait_for_timeout(200);g.click('[data-a=wqstart]')
        while True:
            g.fill('#wq-in','zzz');g.keyboard.press('Enter');n=g.inner_text('main');last=re.search(r'(?:14 of 15|14 mots justes)',n);g.click('[data-a=wqright]')
            if last:break
        ims=[]
        for t in(900,600,600):g.wait_for_timeout(t);g.screenshot(path='/tmp/p.png');ims.append(Image.open('/tmp/p.png').convert('RGB'))
        print(l,g.evaluate("[document.querySelectorAll('.party,.leaper,.bravo').length,document.documentElement.scrollWidth-innerWidth]"));g.wait_for_timeout(4500);print('after',g.evaluate("document.querySelectorAll('.party,.leaper,.bravo').length"))
        if w==1200:
            for k,i in enumerate(ims[:2]):s.paste(i.resize((960,608)),(0,k*618))
        else:
            s.paste(ims[0].resize((320,640)),(970,0));s.paste(ims[1].resize((320,640)),(1300,0));s.paste(ims[2].resize((300,600)),(970,650))
    s.save('party.png');print(er)
