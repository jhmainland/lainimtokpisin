from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w in(1200,390):
        g=b.new_page(viewport={'width':w,'height':900});g.on('pageerror',lambda e:er.append(str(e)))
        for v in('home','course','volume-1','volume-3'):
            g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(900);g.screenshot(path=f'vo{w}-{v}.png',full_page=True);print(w,v,g.evaluate("[document.documentElement.scrollWidth,[...document.images].filter(i=>!i.naturalWidth).length]"))
    g=b.new_page();g.goto('file:///home/claude/tp/index.html#course');g.wait_for_timeout(400);seen=[]
    for n in(1,2,3):
        g.click(f'a.cover.v{n}');g.wait_for_timeout(150);seen+=g.eval_on_selector_all('.units a','a=>a.map(x=>x.hash)');g.click('.sun a.note');g.wait_for_timeout(150);print(n,g.evaluate('location.hash'))
    print(len(seen),seen);g.click('a.cover.v2');g.wait_for_timeout(100);g.click('.units a >> nth=0');g.wait_for_timeout(150);print(g.inner_text('.sun a.note'),'|',g.inner_text('nav [aria-current]'),er)
