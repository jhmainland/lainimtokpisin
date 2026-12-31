from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];S=[]
    for w,L in((1000,['unit-1-3','unit-1-5','unit-2-0','unit-2-5','unit-4-0','unit-5-0','unit-6-0','unit-3-0']),(390,['unit-4-0','unit-2-5','unit-1-5'])):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.click('[data-a=langgo]')
        for h in L:
            g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(250)
            e=g.locator('.kapul:not(.x)').first;e.scroll_into_view_if_needed();g.wait_for_timeout(200);e.screenshot(path='q.png');S.append(Image.open('q.png').convert('RGB'))
        if w==1000:
            g.evaluate("location.hash='unit-1-1'");g.wait_for_timeout(200)
            for a in('skipjumble','wqstart'):
                g.locator(f'[data-a={a}]').first.click();g.wait_for_timeout(150)
            g.fill('#wq-in','zzz');g.keyboard.press('Enter');g.wait_for_timeout(200)
            for q in('#build .kh','section:has(.wq) .kh'):g.locator(q).screenshot(path='q.png');S.append(Image.open('q.png').convert('RGB'))
            g.evaluate("""()=>{const d=document.createElement('div');d.id='zz';d.innerHTML=kh2;document.querySelector('#build').append(d)}""") if 0 else None
        d=g.evaluate("""async()=>{const R={};for(const u of UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`))){location.hash=u;await new Promise(r=>setTimeout(r,15));const p=[...document.querySelectorAll('main img')].map(i=>i.src.match(/guide\\/(\\w+)/)?.[1]).filter(Boolean),x=p.filter((v,i)=>p.indexOf(v)<i);if(x.length)R[u]=p.join(' ')}return R}""")
        if w==1000:print(len(d),'lessons repeat a picture');[print(k,v) for k,v in list(d.items())[:14]]
    S.append(Image.alpha_composite(Image.new('RGBA',Image.open('/home/claude/tp/guide/leap.webp').size,(234,222,191,255)),Image.open('/home/claude/tp/guide/leap.webp').convert('RGBA')).convert('RGB'))
    S=[i.resize((int(i.width*.62),int(i.height*.62))) if i.width>400 else i for i in S]
    x=y=h=0;C=Image.new('RGB',(1500,2200),'white')
    for i in S:
        if x+i.width>1500:x=0;y+=h+10;h=0
        C.paste(i,(x,y));x+=i.width+10;h=max(h,i.height)
    C.crop((0,0,1500,y+h)).save('ps.png');print(er)
