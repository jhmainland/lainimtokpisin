from playwright.sync_api import sync_playwright as P
from PIL import Image
import sys
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');I=[]
    for w,h,L in((1100,560,['languages','home','course','talk','exams','sounds','about','unit-1-0']),(390,760,['languages','home','talk','exams','unit-1-1','course'])):
        g=b.new_context(viewport={'width':w,'height':h}).new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(400);g.click('[data-a=langgo]')
        for v in L:g.evaluate("h=>location.hash=h",v);g.wait_for_timeout(900);g.screenshot(path='/tmp/l.png');I.append(Image.open('/tmp/l.png').convert('RGB').resize((w//2+(70 if w<500 else 0),(h//2) if w>500 else 516)))
        print(w,g.evaluate("document.documentElement.scrollWidth-innerWidth"))
    s=Image.new('RGB',(4*560,2*290+530),'red')
    for i,im in enumerate(I[:8]):s.paste(im,(i%4*560,i//4*290))
    for i,im in enumerate(I[8:]):s.paste(im,(i*275,585))
    s.save('/home/claude/t/look.png')
