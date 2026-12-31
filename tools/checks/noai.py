from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];I=[]
    for l,w in(('en',1200),('fr',390)):
        g=b.new_context(viewport={'width':w,'height':800}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='unit-2-5'");g.wait_for_timeout(400)
        g.fill('textarea[data-one]','Bel bilong mi i pulap.');g.click('[data-a=lmark]');g.wait_for_timeout(900)
        print(l,'peek',g.evaluate("document.querySelector('.peek')?.innerText"),'| err',g.evaluate("[...document.querySelectorAll('.err')].map(e=>e.textContent)"))
        g.screenshot(path='/tmp/a.png');I.append(Image.open('/tmp/a.png').convert('RGB'))
        g.keyboard.press('Escape');g.wait_for_timeout(400);print('closed',g.evaluate("!document.querySelector('.peek')"))
        g.evaluate("location.hash='talk'");g.wait_for_timeout(400)
        g.click('[data-a=scene] >> nth=0');g.wait_for_timeout(600);print(' after scene', g.evaluate("!!document.querySelector('.peek')"));g.keyboard.press('Escape');g.wait_for_timeout(300);ta=g.locator('main textarea').first;ta.fill('Gude') if ta.count() else None;sb=g.locator('[data-a=say],[data-a=send],[data-a=chat]');print(' send buttons',sb.count());sb.first.click() if sb.count() else None;g.wait_for_timeout(900)
        print(' talk peek',g.evaluate("document.querySelector('.peek')?.innerText"))
    S=Image.new('RGB',(1600,800),'white');S.paste(I[0].resize((1200*6//10,800*6//10)),(0,0));S.paste(I[1],(740,0));S.save('/home/claude/t/noai.png');print(er)
