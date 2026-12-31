from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');R=[]
    for _ in range(3):
        g=b.new_context().new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300)
        R.append(g.evaluate("[1,2,3].map(n=>drawVocab(n).map(x=>x.id+' '+x.q[0]+' > '+x.q.slice(1,4).join(' / ')))"))
    print('same',R[0]==R[1]==R[2],[len(x) for x in R[0]]);[print('\n'.join(x),'\n') for x in R[0]]
