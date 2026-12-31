from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1000,'height':800});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    for h,sel in[('talk','.sun'),('unit-1-5','.kapul:has(img[src*=map])'),('unit-2','.kapul:has(img[src*=map])')]:
        g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+h);g.wait_for_timeout(400);g.locator(sel).first.screenshot(path=f't/k-{h}.png')
    print(er)
