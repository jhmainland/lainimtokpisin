import re
src=open('t.py').read()
from playwright.sync_api import sync_playwright as P
MOCK=re.search(r"MOCK='''(.*?)'''",src,re.S).group(1).replace('\\\\','\\').replace('async(p)=>{__p.push(p);','async(p,o)=>{__p.push([p.length,p.slice(-400),(o||{}).modelTier]);window.__full=(window.__full||[]);__full.push(p);')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.add_init_script(MOCK);U='file:///home/claude/tp/index.html'
    g.goto(U);g.evaluate("()=>{window.__key={}}");g.wait_for_timeout(300)
    nav=lambda h:(g.evaluate("h=>location.hash=h",h),g.wait_for_timeout(200))
    def dump(l):
        r=g.evaluate("()=>{const a=__p;window.__p=[];return a}")
        print(l,[(x[0],x[2]) for x in r])
    nav('talk');g.click('[data-a=scene] >> nth=0');g.wait_for_timeout(200)
    for i in range(9):g.fill('#chat-in','Mi laik baim popo na kaukau. Em i hamas long wanpela?');g.click('form button');g.wait_for_timeout(150)
    dump('chat 10 turns')
    nav('unit-1');g.fill('#u1-w','Gude. Nem bilong mi John. Mi bilong Australia. Mi wok long Paris. '*2);g.click('[data-a=mark]');g.wait_for_timeout(200);dump('feedback')
    g.fill('#u1-t0','xx yy');g.fill('#u1-t1','zz');g.click('[data-a=check]');g.wait_for_timeout(200);dump('translation')
    nav('exams');g.click('[data-a=start][data-n="2"]');g.wait_for_timeout(200)
    g.fill('#ex-w','Mi laik tokaut long wanpela samting. '*18)
    for i in range(4):g.fill('#ex-c','Mi save wok long gaden wantaim famili bilong mi na mipela planim kaukau.');g.click('form button');g.wait_for_timeout(150)
    g.click('[data-a=submit]');g.wait_for_timeout(400);dump('exam L2')
    nav('exams');g.click('[data-a=fresh][data-n="1"]');g.wait_for_timeout(500);dump('new paper')
