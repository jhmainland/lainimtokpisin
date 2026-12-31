from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for l in('en','fr'):
        g=b.new_context(viewport={'width':1000,'height':800}).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='exams'");g.wait_for_timeout(400);g.click('[data-a=start] >> nth=0');g.wait_for_timeout(600)
        print(l,g.evaluate("document.querySelector('.peek')?.innerText.replace('\\n',' ')"),'| hash',g.evaluate('location.hash'),'| exam begun',g.evaluate('!!JSON.parse(localStorage.getItem("bilum-tp-1")||localStorage.getItem("lainim-fr-1")||"{}").ex'))
    print(er)
