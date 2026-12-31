from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    g=b.new_page(viewport={'width':1200,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(400)
    L=g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>[i,l.n]))");bad=[]
    for i,q in enumerate(g.evaluate("LISTEN")):
        for x in q:
            if len(set(x[:4]))<4:bad.append(x)
            if i in(0,5,11):print(x)
    fill="""w=>{document.querySelectorAll('input[data-gap]').forEach(e=>{const m=e.id.match(/-dr-(\\d+)-(\\d+)-(\\d+)$/);e.value=w?'zzz':DRILLS[m[1]][m[2]][m[3]][1];e.dispatchEvent(new Event('input',{bubbles:true}))})}"""
    done=lambda:g.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('bilum-tp-1')||'{}');return Object.keys(s.done||{}).length+Object.keys(s.les||{}).length})()")
    for i,n in L:
        g.evaluate("h=>location.hash=h",f'unit-{i+1}-{n}');g.wait_for_timeout(60);d=done()
        if 'Practise every' in g.inner_text('main') or 'How it works' in g.inner_text('main'):bad.append(('text',i,n))
        if (i,n) in((0,0),(4,2)):
            g.evaluate(fill,1);g.click('[data-a=dcheck]');
            if done()!=d:bad.append(('wrong passes',i,n))
            print(g.inner_text('[data-k$="-dr"] >> xpath=..'));g.click('[data-k$="-dr"]')
        g.evaluate(fill,0);g.click('[data-a=dcheck]')
        if done()!=d+1:bad.append(('not finished',i,n))
        if n==0:
            k=f'u{i+1}-lr'
            g.check(f'#{k}-0-1');g.check(f'#{k}-1-2');g.click('[data-a=rcheck]')
            if '1 of 2' not in g.inner_text(f'[data-k={k}] >> xpath=..'):bad.append(('lr',i))
            if i==0:g.locator('.talk').scroll_into_view_if_needed();g.evaluate("document.querySelector('.talk').scrollIntoView()");g.screenshot(path='/home/claude/t/nt1.png')
            g.click(f'[data-k={k}]')
            if g.locator(f'input[id^={k}]:checked').count():bad.append(('again',i))
    print(len(L),'lessons, finished',done(),'bad',bad,'errors',er)
    g.goto('file:///home/claude/tp/index.html#unit-1-0');g.reload();g.wait_for_timeout(500);g.screenshot(path='/home/claude/t/nt2.png');print([x for x in g.locator('.words .tp').all_inner_texts() if '?' in x])
    g.set_viewport_size({'width':390,'height':900});g.reload();g.wait_for_timeout(400);print(g.evaluate('document.documentElement.scrollWidth'));g.evaluate("document.querySelector('.talk').scrollIntoView()");g.screenshot(path='/home/claude/t/nt3.png')
    g.evaluate("h=>location.hash=h",'unit-5-2');g.wait_for_timeout(300);g.locator('[data-k$="-dr"]').scroll_into_view_if_needed();g.screenshot(path='/home/claude/t/nt4.png')
