from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];I=[]
    for l,w,h in(('en',1100,700),('fr',390,760)):
        g=b.new_context(viewport={'width':w,'height':h}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='unit-3'");g.wait_for_timeout(300);g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        g.evaluate("location.hash='unit-2-5'");g.wait_for_timeout(300);g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        print(l,'jumps',g.evaluate("[...document.querySelectorAll('.jumps button')].map(b=>b.textContent)"))
        g.click('.jumps button >> nth=3');g.wait_for_timeout(900);print('  after jump',g.evaluate("[location.hash,Math.round(document.getElementById('part-3').getBoundingClientRect().top)]"));g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        e=g.locator('.kapul:has(img.wide)').first;e.scroll_into_view_if_needed();e.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        for v in('unit-2-5','home','about-me','languages'):
            g.evaluate("h=>location.hash=h",v);g.wait_for_timeout(250);print('  ',v,'free shown',g.evaluate("!document.getElementById('foot-free').hidden"),'credit',g.evaluate("getComputedStyle(document.querySelector('footer')).display+' '+document.querySelector('footer .credit').offsetHeight+' '+document.querySelector('footer .credit').textContent.slice(0,40)"))
        g.evaluate("location.hash='unit-2-5'");g.wait_for_timeout(250);g.evaluate("scrollTo(0,99999)");g.wait_for_timeout(200);g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        print('  wide',g.evaluate("document.documentElement.scrollWidth-innerWidth"),'icon',g.evaluate("document.querySelector('link[rel=icon]').href.split('/').pop()"))
    S=Image.new('RGB',(2400,3200),'red');x=y=hh=0
    for i in I:
        if i.width>700:i=i.resize((i.width*55//100,i.height*55//100))
        if x+i.width>2400:x=0;y+=hh+10;hh=0
        S.paste(i,(x,y));x+=i.width+10;hh=max(hh,i.height)
    S.crop((0,0,2400,y+hh)).save('/home/claude/t/aes.png');print(er)
