from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for l in('en','fr'):
        c=b.new_context(viewport={'width':412,'height':760});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tx/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(900)
        k='bilum-tp-1' if l=='en' else 'lainim-fr-1'
        # an old saved sentence from the longer list
        g.evaluate("k=>{const s=JSON.parse(localStorage.getItem(k)||'{}');s.v=3;s.jum={'u3-l1':{done:true,s:3,queue:[1,6,7],order:[2,0,1],line:[0],n:4}};localStorage.setItem(k,JSON.stringify(s))}",k)
        g.goto('about:blank');g.goto('file:///home/claude/tx/index.html#unit-3-1');g.wait_for_timeout(900);seen=[]
        for t in range(7):
            S=g.evaluate("k=>JSON.parse(localStorage.getItem(k)).jum['u3-l1']",k) if t else None
            seen.append((g.inner_text('#build .say >> nth=0')[:34],g.inner_text('#build .row .note')))
            tp=g.evaluate("k=>JSON.parse(localStorage.getItem(k)).jum['u3-l1'].tp",k)
            if tp is None: g.locator('#build .tray .tile').first.click();tp=g.evaluate("k=>JSON.parse(localStorage.getItem(k)).jum['u3-l1'].tp",k);g.locator('#build .build .tile').first.click()
            for w in tp.replace(',','').rstrip('.?!').split(' '):
                w=w if w!=tp.split(' ')[0].rstrip(',') else w.lower()
                g.locator('#build .tray .tile').get_by_text(w,exact=True).first.click()
            assert g.locator('.build.ok').count()==1,tp
            g.click('[data-a=nextsent]')
        print(l);[print('  ',x) for x in seen]
    print(er)
