from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');I=[]
    for l in('en','fr'):
        for w in(1200,930,390,340):
            g=b.new_context(viewport={'width':w,'height':700}).new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700);g.evaluate("location.hash='exams'");g.wait_for_timeout(200)
            print(l,w,g.evaluate("[document.documentElement.scrollWidth-innerWidth,document.querySelector('nav').offsetHeight,...[...document.querySelectorAll('nav a')].slice(0,2).map(a=>getComputedStyle(a).fontWeight+' '+getComputedStyle(a).fontSize)]"));g.locator('nav').screenshot(path='/tmp/n.png');I.append(Image.open('/tmp/n.png').convert('RGB'))
    s=Image.new('RGB',(1200,sum(i.height+8 for i in I)),'white');y=0
    for i in I:s.paste(i,(0,y));y+=i.height+8
    s.save('/home/claude/t/navb.png')
