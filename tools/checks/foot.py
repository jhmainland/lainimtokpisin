from playwright.sync_api import sync_playwright as P
from PIL import Image
J="""()=>{const f=document.querySelector('footer');let l=document.querySelector('main').lastElementChild;while(l&&(l.hidden||!l.offsetHeight))l=l.previousElementSibling;
const y=f.getBoundingClientRect().top+scrollY-3;return [getComputedStyle(f).backgroundColor, l?l.className:'', y]}"""
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];bad=[];I=[]
    for l in('en','fr'):
        g=b.new_context(viewport={'width':1000,'height':700}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        hs=g.evaluate("[...new Set([...document.querySelectorAll('a[href^=\"#\"]')].map(a=>a.getAttribute('href')))]")+['#unit-2-5','#unit-3','#unit-1-1','#exams','#talk','#about-me','#creator','#languages']
        for h in hs:
            g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(150)
            g.evaluate("scrollTo(0,99999)");g.wait_for_timeout(100)
            # sample pixel colour just above and just below footer top
            r=g.evaluate("()=>{const t=document.querySelector('footer').getBoundingClientRect().top;return t}")
            if r<5 or r>695: continue
            g.screenshot(path='/tmp/f.png');im=Image.open('/tmp/f.png').convert('RGB')
            a=im.getpixel((5,int(r)-6));c=im.getpixel((5,int(r)+6))
            if a!=c: bad.append((l,h,a,c))
            if h in('#unit-2-5','#home','#exams') : I.append(im.crop((0,max(0,int(r)-120),1000,700)))
    print('pages mismatched',bad[:12],len(bad));print(er)
    S=Image.new('RGB',(1000,sum(i.height+8 for i in I)),'red');y=0
    for i in I:S.paste(i,(0,y));y+=i.height+8
    S.save('/home/claude/t/foot.png')
