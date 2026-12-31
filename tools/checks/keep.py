from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for l in('en','fr'):
        c=b.new_context(viewport={'width':1000,'height':900});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800);st="[...document.querySelectorAll('[data-gap]')].map(e=>[e.value,e.disabled,e.className])"
        g.evaluate("location.hash='unit-1-4'");g.wait_for_timeout(150);I=g.evaluate("[...document.querySelectorAll('[data-gap]')].map(e=>e.id)")
        for d,v in zip(I,['no','xx','orait','','na']):g.fill(f'[id="{d}"]',v)
        g.click('[data-a=dcheck]');print(l,g.evaluate(st));g.click('[data-a=again]');print('  again',g.evaluate(st));g.locator('section:has([data-gap])').screenshot(path=f'keep_{l}.png')
        g.reload();g.wait_for_timeout(900);print('  reload',[x[1] for x in g.evaluate(st)])
        g.fill(f'[id="{I[1]}"]','tupela');g.fill(f'[id="{I[3]}"]','bilong');g.click('[data-a=dcheck]');print('  all right',g.locator('.gap input.ok').count());g.click('[data-a=again]');print('  from scratch',g.evaluate(st))
        g.evaluate("location.hash='unit-1-0'");g.wait_for_timeout(150);r=g.evaluate("[...new Set([...document.querySelectorAll('input[type=radio]')].map(e=>e.name))]");g.check(f'[id="{r[0]}-1"]');g.check(f'[id="{r[1]}-2"]');g.click('[data-a=rcheck]');g.click('[data-a=again][data-k$=lr]');print('  listening',g.evaluate("[...document.querySelectorAll('input[type=radio]')].map(e=>[e.disabled,e.checked])"))
    print(er)
