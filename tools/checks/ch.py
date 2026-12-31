from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];I=[]
    for l,w in(('en',1100),('fr',400)):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        for h in('course','volume-2','unit-3','unit-3-2','exams'):
            g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(300);t=g.inner_text('main')
            print(l,h,'|',' / '.join(x for x in t.split('\n') if x.strip())[:330])
            if h in('volume-2','unit-3'):g.screenshot(path='/tmp/c.png');I.append(Image.open('/tmp/c.png').convert('RGB'))
    s=Image.new('RGB',(sum(i.width for i in I)+30,900),'red');x=0
    for i in I:s.paste(i,(x,0));x+=i.width+10
    s.save('ch.png');print(er)
