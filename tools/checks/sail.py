from playwright.sync_api import sync_playwright as P
X="()=>{const s=document.querySelector('.voyage span'),r=s.getBoundingClientRect(),p=s.parentNode.getBoundingClientRect();return [Math.round(r.left-p.left),Math.round(p.width-r.width)]}"
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for l,w,rm in(('en',1200,'no-preference'),('fr',390,'no-preference'),('en',390,'reduce')):
        c=b.new_context(viewport={'width':w,'height':800},reduced_motion=rm);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700)
        k='bilum-tp-1' if l=='en' else 'lainim-fr-1'
        g.evaluate("k=>{const s=JSON.parse(localStorage.getItem(k)||'{}');s.v=3;s.done={0:true,1:true};s.les={};for(let i=1;i<6;i++)s.les['1-'+i]=true;for(let i=1;i<40;i++)s.les['2-'+i]=true;localStorage.setItem(k,JSON.stringify(s))}",k)
        g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#unit-1');out=[]
        for t in range(9):
            try:out.append(g.evaluate(X))
            except Exception:out.append('-')
            g.wait_for_timeout(400)
        print(l,w,rm,'reload',out)
        for h in('unit-2','unit-3','unit-1'):
            g.evaluate("h=>location.hash=h",h);out=[]
            for t in range(10):g.wait_for_timeout(20 if t==0 else 420);out.append(g.evaluate(X)[0])
            print('  open',h,out,g.evaluate(X))
    print(er)
