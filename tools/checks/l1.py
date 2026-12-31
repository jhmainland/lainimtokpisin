from playwright.sync_api import sync_playwright as P
import json
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def run(name,ctx,state=None):
        c=b.new_context(**ctx);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:150]));U='file:///home/claude/tp/index.html'
        g.goto(U);g.wait_for_timeout(300)
        if state is not None:g.evaluate("s=>localStorage.setItem('bilum-tp-1',s)",json.dumps(state));g.reload();g.wait_for_timeout(300)
        out=[]
        for start,sel in(('home','.hero a.go'),('home','.units a >> nth=0'),('course','.units a >> nth=0'),('unit-1','.lessons a >> nth=0'),('unit-1','.lessons a >> nth=1'),('unit-1-1','.lessons a >> nth=0')):
            g.evaluate('h=>location.hash=h',start);g.wait_for_timeout(200)
            try:
                y0=g.evaluate('scrollY');L=g.locator(sel);h=L.get_attribute('href');L.click(timeout=2500);g.wait_for_timeout(250);out.append((start,h,g.evaluate('location.hash'),g.inner_text('h1'),'moved' if g.evaluate('scrollY')!=y0 else 'same place'))
            except Exception as e:out.append((start,sel,'FAIL',str(e)[:200]))
        print('##',name,er);[print('  ',o) for o in out];c.close()
    run('desktop',{'viewport':{'width':1100,'height':800}})
    run('phone',{'viewport':{'width':375,'height':740},'has_touch':True,'is_mobile':True})
    run('mid jumble',{'viewport':{'width':1100,'height':800}},{'jum':{'u1':{'on':True,'put':[0,1],'tiles':list(range(12)),'rows':list(range(12)),'m1':''}}})
    run('finished + ok',{'viewport':{'width':1100,'height':800}},{'jum':{'u1':{'on':True,'done':True,'put':list(range(12)),'tiles':list(range(12)),'rows':list(range(12)),'s':3,'queue':[],'order':[0,1,2,3],'line':[0,1,2,3],'ok':True,'n':4}},'done':{'0':True},'chk':{'u1':{'n':5,'t':[{'ok':True,'note':''},{'ok':True,'note':''}]}}})
