from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    s=Image.new('RGB',(2100,2300),'red');y=0;x2=1060
    for l,w,L in(('en',1200,['unit-1-4','unit-1-0','unit-4-0','unit-2-0']),('fr',390,['unit-1-4','unit-5-0'])):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        for h in L:
            g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(300);g.locator('main section').nth(1).screenshot(path='/tmp/k.png');i=Image.open('/tmp/k.png').convert('RGB')
            if w>1000:i=i.resize((1050,i.height*1050//i.width));s.paste(i,(0,y));y+=i.height+10
            else:s.paste(i,(x2,0));x2+=w+10
        if w>1000:
            print(g.evaluate("""async()=>{let n=0;const bad=[];for(let i=0;i<UNITS.length;i++)for(const l of [UNITS[i].first,...UNITS[i].lessons]){location.hash=`unit-${i+1}-${l.n}`;await new Promise(r=>setTimeout(r,12));const p=[...document.querySelectorAll('main img')].map(e=>e.src.match(/guide\\/(\\w+)/)?.[1]).filter(Boolean);if(new Set(p).size<p.length)bad.push([location.hash,p.join(' ')]);n+=document.querySelectorAll('.tip').length;if(document.documentElement.scrollWidth>innerWidth)bad.push('wide '+location.hash)}return [n,UNITS.reduce((a,u)=>a+u.g.length,0),bad]}"""))
    s.crop((0,0,2100,min(2300,max(y,2300)))).save('tips.png');print(er)
