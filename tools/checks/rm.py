from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':700});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/tp/index.html#review');g.wait_for_timeout(800);print(g.inner_text('nav'),'|',g.inner_text('main h1'),er)
    g.evaluate("()=>{const S=JSON.parse(localStorage.getItem('bilum-tp-1')||'{"v":3}');S.rev={'u1-v0':{item:'u1-v0',status:'fix',better:'HACK',text:'x',ts:9e15}};localStorage.setItem('bilum-tp-1',JSON.stringify(S))}");g.reload();g.goto('file:///home/claude/tp/index.html#unit-1-0');g.reload();g.wait_for_timeout(500);print('HACK' in g.content());g.screenshot(path='rm.png')
