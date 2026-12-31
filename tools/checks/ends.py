from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');I=[]
    for w in(1000,390):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.click('[data-a=langgo]')
        for h in('exams','talk','course','about-me'):
            g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(300);g.evaluate("scrollTo(0,99999)");g.wait_for_timeout(300);g.screenshot(path='/tmp/e.png');I.append(Image.open('/tmp/e.png').convert('RGB').resize((w//2,450)))
    s=Image.new('RGB',(2040,920),'red');x=y=0
    for k,i in enumerate(I):
        if k==4:x=0;y=460
        s.paste(i,(x,y));x+=i.width+10
    s.save('/home/claude/t/ends.png')
