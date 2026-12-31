from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1200,390):
        er=[];g=b.new_page(viewport={'width':w,'height':800});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(700)
        def go(pick,shot=0):
            g.locator('[data-a=lvq]').last.click();g.wait_for_timeout(100)
            for k in range(8):
                if shot and k in(0,3):g.screenshot(path=f'/home/claude/t/qz{w}-{k}.png')
                g.click(f'dialog [data-j="{pick(k)}"]')
            g.wait_for_timeout(150);return g.inner_text('dialog h2')+' | '+g.inner_text('dialog .note >> nth=0')
        g.locator('[data-a=lvq]').scroll_into_view_if_needed();g.screenshot(path=f'/home/claude/t/qz{w}-h.png')
        print(go(lambda k:0),'|',go(lambda k:1),'|',go(lambda k:2 if k==3 else 1))
        print(go(lambda k:1 if k in(0,1,4,5) else 2,1));g.screenshot(path=f'/home/claude/t/qz{w}-r.png')
        print(g.evaluate("[document.documentElement.scrollWidth,document.querySelector('dialog').scrollWidth-document.querySelector('dialog').clientWidth]"))
        g.click('dialog a.go');g.wait_for_timeout(300);print(g.evaluate("location.hash+' '+document.querySelector('dialog').open"))
        g.goto('file:///home/claude/tp/index.html#home');g.wait_for_timeout(300);g.click('[data-a=lvq]');g.keyboard.press('Escape');g.wait_for_timeout(200);print(g.evaluate("document.querySelector('dialog').open"),g.locator('text=Last time').inner_text(),er)
