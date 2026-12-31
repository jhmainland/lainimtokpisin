from playwright.sync_api import sync_playwright as P
import json
JS='''()=>{const o=[],B='h1,h2,h3,p,button,a,li,label,legend,textarea,input,option,span.note,b,summary';
const walk=e=>{for(const c of e.children){if(c.matches('h1,h2,h3,p,button,a.btn,label,legend')||(c.matches('a,li,span,b,div')&&![...c.children].some(x=>x.matches('div,p,h1,h2,h3,button,a,ul,li,span,b,i')))){const t=c.innerText.trim();if(t)o.push([c.matches('.tp')?'tp':c.tagName.toLowerCase(),t]);c.querySelectorAll('textarea,input[placeholder]').forEach(x=>x.placeholder&&o.push(['placeholder',x.placeholder]))}else{if(c.matches('textarea,input')&&c.placeholder)o.push(['placeholder',c.placeholder]);walk(c)}}};
walk(document.querySelector('main'));return o}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();out={}
    g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(400)
    for h in ['home','course','about','unit-1','unit-2','unit-2-2','talk','exams','review','hiri-motu','about-me','flashcards']:
        g.evaluate('h=>location.hash=h',h);g.wait_for_timeout(60);out[h]=g.evaluate(JS)
    out['nav']=[['a',x] for x in g.locator('nav a').all_inner_texts()];out['footer']=[['p',x] for x in g.locator('footer').all_inner_texts()]
    json.dump(out,open('dump.json','w'),indent=0,ensure_ascii=False)
    for h in ['nav','footer','home','unit-2-2','talk','exams','review','about-me']:
        print('==',h)
        for t,x in out[h][:75]:print(t,'|',x[:330])
