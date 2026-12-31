from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];I=[]
    for l,w in(('en',1100),('fr',400)):
        g=b.new_context(viewport={'width':w,'height':700}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='course'");g.wait_for_timeout(500);g.screenshot(path='/tmp/s.png');I.append(Image.open('/tmp/s.png').convert('RGB').crop((0,0,w,330)))
        g.evaluate("location.hash='unit-2'");g.wait_for_timeout(300);e=g.locator('.kapul').first;e.scroll_into_view_if_needed();e.screenshot(path='/tmp/s.png');I.append(Image.open('/tmp/s.png').convert('RGB'))
        g.evaluate("location.hash='unit-2-5'");g.wait_for_timeout(300);
        for k in range(2):e=g.locator('.kapul').nth(k);e.scroll_into_view_if_needed();e.screenshot(path='/tmp/s.png');I.append(Image.open('/tmp/s.png').convert('RGB'))
        e=g.locator('section:has(#build), section:has([data-a=skipjumble])').last;e.scroll_into_view_if_needed();e.screenshot(path='/tmp/s.png');I.append(Image.open('/tmp/s.png').convert('RGB'))
        g.evaluate("location.hash='home'");g.wait_for_timeout(300);g.click('[data-a=lvq]')
        for k in range(8):g.click('dialog [data-j="1"]' if k<6 else 'dialog [data-j="0"]')
        g.wait_for_timeout(200);g.locator('dialog').screenshot(path='/tmp/s.png');I.append(Image.open('/tmp/s.png').convert('RGB'))
    W=1100;y=0;x=0;h=0;S=Image.new('RGB',(2300,4000),'red')
    for i in I:
        if i.width>W:i=i.resize((W,i.height*W//i.width))
        if x+i.width>2300:x=0;y+=h+10;h=0
        S.paste(i,(x,y));x+=i.width+10;h=max(h,i.height)
    S.crop((0,0,2300,y+h)).save('six2.png');print(er)
