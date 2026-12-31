from playwright.sync_api import sync_playwright as P
SEED='''try{if(!localStorage.getItem("bilum-tp-1"))localStorage.setItem("bilum-tp-1",JSON.stringify({v:3,pair:"en-tpi",done:{0:true,1:true},les:{"2-1":true,"2-2":true}}))}catch(e){}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for w in(1200,390):
        g=b.new_page(viewport={'width':w,'height':900});g.add_init_script(SEED);g.on('pageerror',lambda e:er.append(str(e)))
        for v in('home','course','volume-1','unit-2','unit-2-3','unit-5-1','unit-9-1','about','flashcards','talk','exams','about-me'):
            g.goto('about:blank');g.goto('file:///home/claude/tp/index.html#'+v);g.wait_for_timeout(1100);g.screenshot(path=f'ar{w}-{v}.png',full_page=True)
            q=g.evaluate("[document.documentElement.scrollWidth,[...document.images].filter(i=>!i.naturalWidth).length]")
            if q!=[w,0]:print(w,v,q)
    print('err',er)
