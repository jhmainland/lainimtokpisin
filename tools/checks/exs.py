from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');I=[];er=[]
    for l,w in (('en',1200),('fr',390)):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='exams'");g.wait_for_timeout(500);e=g.locator('.exam-art');e.scroll_into_view_if_needed();g.evaluate("scrollBy(0,-40)");g.wait_for_timeout(200);g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        print(l,g.evaluate("document.documentElement.scrollWidth-innerWidth"),g.evaluate("document.querySelectorAll('.exam3 .boat').length"))
    S=Image.new('RGB',(1200*6//10+400,900),'white');S.paste(I[0].resize((720,540)),(0,0));S.paste(I[1],(730,0));S.save('/home/claude/t/exs.png');print(er)
