from playwright.sync_api import sync_playwright as P
from PIL import Image
M='''window.__p=[];window.claude={use:async n=>n==='sample'?{json:async p=>{__p.push(p);const fr=p.includes("speaks French");
 return {verdict:fr?"Quelle bonne idée, vous avez très bien placé laik !":"What a great idea, and you put laik in just the right place!",fixes:[{you:"mi laik slip",better:"Mi laik slip.",why:"capital"},{you:"long haus bilong mi kaikai",better:"kaikai long haus bilong mi",why:fr?"L'action vient d'abord, le lieu ensuite.":"The action comes first, then the place."}],next:fr?"La prochaine fois, amusez-vous avec pren !":"Next time, have some fun with pren!"}}}:null}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];s=Image.new('RGB',(2020,850),'red');X=0
    for l,w,h in(('en',1150,760),('fr',400,800),('en',400,560)):
        c=b.new_context(viewport={'width':w,'height':h});c.add_init_script(M);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='unit-1-4'");g.wait_for_timeout(150);g.fill('textarea[data-one]','mi laik slip long haus bilong mi kaikai');g.click('[data-a=lmark]');g.wait_for_timeout(1200);g.screenshot(path='/tmp/k.png');s.paste(Image.open('/tmp/k.png').convert('RGB'),(X,0));X+=w+10
        print(l,g.evaluate("[document.querySelectorAll('.peek').length,document.documentElement.scrollWidth-innerWidth,document.activeElement.className]"),end=' ')
        g.click('.peek-x');g.wait_for_timeout(450);n=g.locator('.peek').count();g.click('[data-a=fbshow]');g.wait_for_timeout(100);m=g.locator('.peek').count();g.keyboard.press('Escape');g.wait_for_timeout(450);k=g.locator('.peek').count();g.click('[data-a=fbshow]');g.evaluate("location.hash='home'");g.wait_for_timeout(200);print('closed',n,'reopened',m,'escape',k,'left page',g.locator('.peek').count())
    s.save('pk.png');print(er)
