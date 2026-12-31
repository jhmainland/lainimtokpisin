from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for l in('en','fr'):
        g=b.new_context(viewport={'width':1000,'height':700}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        cross=[]
        for i in range(1,17):
            for n in range(0,12):
                h=f'unit-{i}-{n}';g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(60)
                if not g.evaluate("!!document.querySelector('main h1')") or g.evaluate("location.hash")!='#'+h: break
                ls=g.evaluate("[...document.querySelectorAll('.topline>div a')].map(a=>[a.getAttribute('href'),a.textContent.trim(),a.getAttribute('aria-label')])")
                if not ls: continue
                for hr,t,a in ls:
                    if not (hr.startswith(f'#unit-{i}-') or hr==f'#unit-{i}'): cross.append((h,hr))
                if (i,n) in((2,0),(2,5),(1,0)): print(l,h,ls)
        print(l,'cross-chapter links',cross)
    print(er)
