from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(400)
    r=g.evaluate("""()=>UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>{const n=l.n,R=(n?introAt(i,n+1):pointsFor(i,1))||[];return {i:i+1,n:n+1,t:l.title,k:n?null:KAPUL[i].g,r:R.map(j=>j+': '+UNITS[i].g[j].join(' | ')),N:NOTE_AT.filter(x=>x.i===i&&x.n===n+1).map(({key})=>key+' :: '+NOTES[key][1]+' | '+NOTES[key][2].join(' ')+' | '+NOTES[key][3])}}))""")
    for x in r:
        if x['r'] or x['k'] or x['N']:
            print(f"\n== {x['i']}.{x['n']} {x['t']}");
            if x['k']:print(' KAPUL',x['k'])
            for q in x['r']:print(' RULE',q)
            for q in x['N']:print(' NOTE',q)
