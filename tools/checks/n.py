from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1000,'height':800});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));U='file:///home/claude/tp/index.html'
    g.goto(U+'#home');g.wait_for_timeout(500);print(er[:3],g.inner_text('h1'))
    R=g.evaluate("[...UNITS.flatMap((u,i)=>['unit-'+(i+1),...[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`)]),'about','sounds','flashcards','about-me','home','course','talk','exams','hiri-motu']");bad=[]
    for h in R:
        g.evaluate('h=>location.hash=h',h);g.wait_for_timeout(15);t=g.inner_text('main')
        if 'undefined' in t or 'NaN' in t or not g.locator('h1').count() or g.evaluate('document.documentElement.scrollWidth')>1000:bad.append(h)
    print(len(R),'pages, bad',bad,er)
    for i,h in enumerate(['unit-1','unit-1-0','unit-1-1','unit-1-2','unit-1-3','flashcards','unit-3-2']):
        g.goto('about:blank');g.goto(U+'#'+h);g.wait_for_timeout(400);g.screenshot(path=f'n{i}.png',full_page=True)
