from playwright.sync_api import sync_playwright as P
M='''window.__p=[];window.claude={use:async n=>n==='sample'?{json:async p=>{__p.push(p);return {verdict:"Nice!",fixes:[],next:"Try pren."}}}:null}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for l in('en','fr'):
        c=b.new_context();c.add_init_script(M);g=c.new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        for h in range(3,11):
            g.evaluate("h=>location.hash=h",f'unit-1-{h}');g.wait_for_timeout(80)
            if g.locator('[data-a=lmark]').count():break
        g.fill('textarea[data-one]','Mi laik slip');g.click('[data-a=lmark]');g.wait_for_timeout(300);q=g.evaluate("__p.at(-1)");print(l,h,g.inner_text('.paper')[:60].replace('\n',' '),q[q.index('Encourage'):][:120],'...',q[-330:])
