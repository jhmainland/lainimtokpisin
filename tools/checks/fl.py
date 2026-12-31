from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w in(1200,390):
        g=b.new_page(viewport={'width':w,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(500)
        g.evaluate("()=>{const s=JSON.parse(localStorage.getItem('bilum-tp-1')||'{}');s.v=3;s.done={1:true,6:true};s.les={'2-1':true,'2-2':true};for(let i=1;i<=4;i++)s.les['16-'+i]=true;s.done[15]=true;s.done[12]=true;s.les['13-1']=true;localStorage.setItem('bilum-tp-1',JSON.stringify(s))}")
        for v in('unit-1','unit-2','unit-3','unit-7','unit-13','unit-16','unit-3-2','unit-16-2'):
            g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(1200);g.screenshot(path=f'fl{w}-{v}.png');q=g.evaluate("[document.documentElement.scrollWidth,[...document.images].filter(i=>!i.naturalWidth).length]")
            if q!=[w,0]:print(v,q)
    print(er)
