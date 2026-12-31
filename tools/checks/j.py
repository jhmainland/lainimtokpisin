FLAT='''try{const k="bilum-tp-1",s=JSON.parse(localStorage.getItem(k)||"{}");s.flat=true;s.pair="en-tpi";s.v=3;localStorage.setItem(k,JSON.stringify(s))}catch(e){}'''
from playwright.sync_api import sync_playwright as P
import re
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1000,'height':850});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    U='file:///home/claude/tp/index.html#unit-1-0'
    g.goto(U);g.wait_for_timeout(400);print('locked',g.locator('[data-a=skipjumble]').count(),'other units',end=' ')
    g.evaluate("location.hash='unit-2-3'");g.wait_for_timeout(200);print(g.locator('[data-a=jumble]').count());g.evaluate("location.hash='unit-1-0'");g.wait_for_timeout(200)
    g.click('[data-a=jumble]');g.wait_for_timeout(100)
    def drag(a,b2,fx=.5,fy=.5):
        A=g.locator(a);B=g.locator(b2);B.scroll_into_view_if_needed();x=A.bounding_box();y=B.bounding_box()
        g.mouse.move(x['x']+x['width']/2,x['y']+x['height']/2);g.mouse.down();g.mouse.move(y['x']+y['width']*fx,y['y']+y['height']*fy,steps=6)
    g.screenshot(path='j0.png')
    drag('#t-w-3','#slot-5');g.mouse.up();g.wait_for_timeout(60);print(g.inner_text('[role=status] >> nth=0'))
    drag('#t-w-3','#slot-3');g.screenshot(path='j1.png');g.mouse.up();g.wait_for_timeout(60);print(g.inner_text('[role=status] >> nth=0'))
    g.click('#t-w-0');g.click('#slot-0');g.wait_for_timeout(60);print('tap ok',g.locator('.slot.on').count())
    for i in range(15):
        if g.locator(f'#t-w-{i}').count():drag(f'#t-w-{i}',f'#slot-{i}');g.mouse.up();g.wait_for_timeout(70)
    print('placed',g.locator('.slot.on').count(),'unlocked',g.locator('#build').count())
    J=g.evaluate('JUMBLE.u1');seen=[]
    for n in range(14):
        en=g.inner_text('#build .say');s=[x for x in J if x[1]==en][0];seen.append(en);w=[x if i else x.lower() for i,x in enumerate(re.sub('[.?!,]','',s[0]).split())]
        if n==0: # wrong order, then reorder by dragging
            for x in reversed(w):g.locator('#build .tray .tile',has_text=re.compile('^'+x+'$')).first.click()
            g.wait_for_timeout(60);print('wrong:',g.inner_text('#build [role=status]'));g.locator('#build').screenshot(path='j2.png')
            for i,x in enumerate(w):
                T=g.locator('#build .build .tile');ids=T.evaluate_all('a=>a.map(x=>[x.id,x.textContent])')
                if not ids:break
                me=[q[0] for q in ids[i:] if q[1]==x][0]
                if ids[i][0]!=me:drag('#'+me,'#'+ids[i][0],.1);g.mouse.up();g.wait_for_timeout(60)
        else:
            for x in w:g.locator('#build .tray .tile',has_text=re.compile('^'+x+'$')).first.click()
        g.wait_for_timeout(60);st=g.inner_text('#build [role=status]')
        if not st.startswith('Correct'):print('FAIL',en,st)
        if n==1:g.locator('#build').screenshot(path='j3.png');g.wait_for_timeout(2800);print('auto next',g.inner_text('#build .say >> nth=0')!=en)
        else:g.click('[data-a=nextsent]')
    print('distinct in first 13',len(set(seen[:13])),g.inner_text('#build .row .note'))
    g.reload();g.wait_for_timeout(1500);print('kept',g.locator('#build').count());g.click('[data-a=showsent]');print(g.inner_text('#build .build'))
    # phone, real touch
    c=b.new_context(viewport={'width':375,'height':740},has_touch=True,is_mobile=True);q=c.new_page();q.on('pageerror',lambda e:er.append(str(e)));q.goto(U);q.wait_for_timeout(300);q.tap('[data-a=jumble]');q.wait_for_timeout(200)
    q.locator('.slots').scroll_into_view_if_needed();q.evaluate("document.querySelector('.slots').scrollIntoView();scrollBy(0,-60)");q.wait_for_timeout(100)
    cd=c.new_cdp_session(q);i=q.evaluate("+document.querySelector('.slot').dataset.drop.slice(2)");A=q.locator(f'#t-w-{i}').bounding_box();B=q.locator(f'#slot-{i}').bounding_box()
    x,y=A['x']+20,A['y']+20;X,Y=B['x']+40,B['y']+20
    cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    for t in range(1,9):cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+(X-x)*t/8,'y':y+(Y-y)*t/8}]})
    cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});q.wait_for_timeout(150);print('touch',q.locator('.slot.on').count(),'width',q.evaluate('document.documentElement.scrollWidth'));q.screenshot(path='j4.png');print('ERR',er)
