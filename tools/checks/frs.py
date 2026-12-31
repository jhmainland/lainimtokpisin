from playwright.sync_api import sync_playwright as P
import re,json
src=open('/home/claude/t/frx.py').read();MOCK=src.split("MOCK='''")[1].split("'''")[0];W=open('/home/claude/t/frc.py').read().split('W="""')[1].split('"""')[0]
EN=re.compile(r"\b(the|and|of|you|your|this|that|with|from|is|are|to|in|words?|lessons?|for|not|it|have|what|which|how|English|Start|Show|Try|again|Check|Next|Previous|Skip|Lesson|Level|text|answer|a|an|passed|marked|total|best|listening|reading|writing|speaking)\b",re.I)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];bad={}
    for w in(1200,390):
        c=b.new_context(viewport={'width':w,'height':900});c.add_init_script(MOCK);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tx/index.html');g.wait_for_timeout(400)
        g.check('input[name=speak][value=fr]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(700)
        def scan(v):
            for t in g.evaluate(W):
                if EN.search(t):bad.setdefault(t,v)
        def nav(h):g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(150);scan(h)
        def shot(n,full=False):
            g.evaluate("scrollTo(0,0)");g.wait_for_timeout(250);g.screenshot(path=f'/home/claude/t/fr_{n}_{w}.png',full_page=full)
        wide=[]
        for h in['home','course','volume-3','unit-1','unit-1-1','unit-14','about','sounds','flashcards','talk','exams','about-me','hiri-motu','unit-9-3']:
            nav(h);x=g.evaluate("document.documentElement.scrollWidth-innerWidth");x>0 and wide.append((h,x))
            if h in('home','unit-1-1','about','exams','course','about-me'):shot(h,h in('about','unit-1-1','home'))
        print(w,'too wide',wide)
        nav('talk');g.click('[data-a=scene]');g.wait_for_timeout(200);scan('chat')
        for n in(1,2,3):
            nav('exams');g.click(f'[data-a=start][data-n="{n}"]');g.wait_for_timeout(200);scan(f'exam{n}')
            g.fill('#ex-w','Gude mi bin kam');g.fill('#ex-c','Mi tisa');g.click('form button.go');g.wait_for_timeout(150);scan(f'exam{n}+')
            if n==1:shot('exam')
            g.click('[data-a=submit]');g.wait_for_timeout(500);scan(f'result{n}');nav('exams')
        nav('unit-1-2');g.click('[data-a=wqstart]');g.wait_for_timeout(80);scan('wq')
        for a in('zzz',):
            g.locator('[data-a=wqnext],[data-a=wqgo]').count() and g.locator('[data-a=wqnext],[data-a=wqgo]').first.click();g.wait_for_timeout(50);g.fill('#wq-in',a);g.keyboard.press('Enter');g.wait_for_timeout(80);scan('wqbad');g.locator('.wq').first.count() and None
        g.locator('[data-a=wqright]').scroll_into_view_if_needed();g.screenshot(path=f'/home/claude/t/fr_wq_{w}.png')
    print('errors',er);[print(repr(k[:170]),'<<',v) for k,v in bad.items() if not re.search(r"[«éèêàç’]|\b(les|est|une|vous|un|des|du|et|pour|le)\b",k)]
    print('--- mixed');[print(repr(k[:170]),'<<',v) for k,v in bad.items() if re.search(r"\b(the|and|you|your|this|with|from|word|lesson|answer|marked|is)\b",k)]
