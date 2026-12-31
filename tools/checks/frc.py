from playwright.sync_api import sync_playwright as P
import re,json,sys
EN=re.compile(r"\b(the|and|of|you|your|this|that|with|from|is|are|to|in|words?|lessons?|for|not|it|have|what|which|how|English|Start|Show|Try|again|Check|Next|Previous|Skip|Lesson|Level)\b")
W="""()=>{const o=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(p.closest('script,style,[lang=tpi],[lang=ho],.tp,.tile,.slot,textarea'))continue;const t=n.nodeValue.trim();if(t)o.push(t)}document.querySelectorAll('*').forEach(e=>['aria-label','placeholder','alt','aria-valuetext'].forEach(a=>{const v=e.getAttribute(a);if(v)o.push('@'+v)}));return o}"""
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    c=b.new_context(viewport={'width':1200,'height':900});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));U='file:///home/claude/tx/index.html'
    g.goto(U);g.wait_for_timeout(500);g.check('input[name=speak][value=fr]',force=True);g.wait_for_timeout(200);print(g.inner_text('.frontgo'));g.screenshot(path='/home/claude/t/fr_front.png');g.click('[data-a=langgo]');g.wait_for_timeout(900);print(g.evaluate("[location.hash,document.documentElement.lang,LTP.side]"))
    pages=g.evaluate("['home','course','volume-1','volume-2','volume-3','about','sounds','flashcards','talk','exams','about-me','hiri-motu',...UNITS.flatMap((u,i)=>['unit-'+(i+1),...[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`)])]")
    bad={}
    def scan(v):
        for t in g.evaluate(W):
            if EN.search(t) and not re.search('[«»éèêàùçôî’]',t) :bad.setdefault(t,v)
    for v in pages:
        g.evaluate("h=>location.hash=h",v);g.wait_for_timeout(50);scan(v)
        for a in('jumble','skipjumble','show','rcheck','dcheck','wqstart'):
            e=g.locator(f'[data-a={a}]')
            if e.count() and (v.endswith('-0') or v in('unit-1-1','unit-6-3')):
                e.first.click();g.wait_for_timeout(30);scan(v+' '+a)
    print(len(pages),'pages; missing',json.dumps(g.evaluate("[...FRT.LANG.missing]"),ensure_ascii=False)[:3000]);print('errors',er)
    print(len(bad));[print(k[:160],'<<',v) for k,v in list(bad.items())[:90]]
