FLAT='''try{const k="bilum-tp-1",s=JSON.parse(localStorage.getItem(k)||'{}');s.flat=true;s.pair="en-tpi";s.v=3;localStorage.setItem(k,JSON.stringify(s))}catch(e){}'''
from playwright.sync_api import sync_playwright as P
import re
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1000,'height':800});g.add_init_script(FLAT);er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300)
    L=g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>({h:`unit-${i+1}-${l.n}`,id:`u${i+1}-l${l.n}`,w:l.gaps.map(x=>x.q[1])})))");bad=[];wide=[]
    n=lambda s:' '+re.sub(r'\s+',' ',re.sub('[^a-z\\s]',' ',s.lower())).strip()+' '
    for x in L:
        g.evaluate('h=>location.hash=h',x['h']);g.wait_for_selector(f"#{x['id']}-0")
        T=g.evaluate("[...document.querySelectorAll('fieldset.gap')].filter(f=>!f.querySelector('[id*=\"-dr-\"]')).map(f=>f.querySelector('.tp').innerText)")
        if g.locator('fieldset.gap input:not([id*="-dr-"])').count()!=len(x['w']):bad.append((x['h'],'count'))
        for w in x['w']:
            for t in T:
                if x['h']!='unit-1-0' and n(w) in n(t.replace('Tok Pisin','')):bad.append((x['h'],w,t))
        for j,w in enumerate(x['w']):g.fill(f"#{x['id']}-{j}",w)
        g.click('[data-a=lcheck]');s=g.inner_text('[data-a=again]:not([data-k$="-dr"]) >> xpath=..')
        if f"{len(x['w'])} of {len(x['w'])}." not in s:bad.append((x['h'],s))
    print(len(L),'lessons, problems:',bad,er)
    # every drill can be answered with its key, and the one-sentence counter works
    D=g.evaluate("UNITS.flatMap((u,i)=>[0,...u.lessons.map(l=>l.n)].map(n=>[i,n]))");bd=[]
    for i,n in D:
        g.evaluate('h=>location.hash=h',f'unit-{i+1}'+f'-{n}');g.wait_for_selector('[data-a=dcheck]')
        for e in g.query_selector_all('input[id*="-dr-"]'):
            a,b_,c=e.get_attribute('id').split('-dr-')[1].split('-');e.fill(g.evaluate('([a,b,c])=>DRILLS[a][b][c][1]',[int(a),int(b_),int(c)]))
        k=len(g.query_selector_all('input[id*="-dr-"]'));g.click('[data-a=dcheck]')
        if f'{k} of {k}.' not in g.inner_text('[data-a=again][data-k$="-dr"] >> xpath=..'):bd.append((i+1,n))
        if i==0 and n<4:
            if g.locator('[data-one]').count():bd.append((i+1,n,'writing shown'))
            continue
        w=g.evaluate('([i,n])=>{const u=UNITS[i],l=les(i,n);return u.v.slice(l.from,l.to).map(v=>v[0])}',[i,n]);g.fill(f'#u{i+1}-l{n}-w',' , '.join(w))
        if f'{len(w)} of {len(w)} words used' not in g.inner_text(f'#u{i+1}-l{n}-chips'):bd.append((i+1,n,'chips'))
    print(len(D),'lessons drilled, problems:',bd,er)
