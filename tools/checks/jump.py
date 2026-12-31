import sys
from playwright.sync_api import sync_playwright as P
U=sys.argv[1] if len(sys.argv)>1 else 'file:///home/claude/tp/index.html'
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for lang in('en','fr'):
        c=b.new_context(viewport={'width':412,'height':760},device_scale_factor=2.625,is_mobile=True,has_touch=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(300)
        g.check(f'input[name=speak][value={lang}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(1000)
        for les in('unit-1-0','unit-1-3','unit-9-1','unit-14-2'):
            g.evaluate("h=>location.hash=h",les);g.wait_for_timeout(200);g.locator('[data-a=skipjumble]').tap();g.wait_for_timeout(200)
            g.evaluate("scrollTo(0,scrollY+document.querySelector('.build').getBoundingClientRect().top-220.37)");g.wait_for_timeout(200);out=[]
            M="()=>{const q=s=>document.querySelector(s)?.getBoundingClientRect(),s=[...document.querySelectorAll('.build')][0].getBoundingClientRect(),t=q('.tray[data-drop=tray]');return [scrollY,s.top,s.height,t?t.top:0,t?t.height:0,document.querySelector('.build').closest('section').getBoundingClientRect().height].map(x=>+x.toFixed(1))}"
            out.append(g.evaluate(M))
            # frames: record the lowest and highest position seen while drawing
            while g.locator('.tray[data-drop=tray] .tile').count():
                g.evaluate("()=>{window.F=[];const f=()=>{const s=document.querySelector('.build');s&&F.push(+s.getBoundingClientRect().top.toFixed(1));if(F.length<14)requestAnimationFrame(f)};requestAnimationFrame(f)}")
                g.locator('.tray[data-drop=tray] .tile').last.tap();g.wait_for_timeout(330);out.append(g.evaluate(M)+[sorted(set(g.evaluate("F")))])
            print(lang,les);[print('   scroll,build top,h,tray top,h,section h',o) for o in out]
        print(er)
