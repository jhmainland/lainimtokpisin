FLAT='''try{const k="bilum-tp-1",s=JSON.parse(localStorage.getItem(k)||"{}");s.flat=true;s.pair="en-tpi";s.v=3;localStorage.setItem(k,JSON.stringify(s))}catch(e){}'''
from playwright.sync_api import sync_playwright as P
MOCK='''window.__p=[];window.claude={use:async n=>n!=="sample"?null:{json:async(p)=>{__p.push(p);
 if(p.includes("checking test items")){const a=JSON.parse(p.split("ITEMS:\\n")[1].split("\\nReturn only")[0]);return a.map(x=>({i:x.i,answer:__key[x.q]||x.options[0],sound:true}))}
 if(p.includes("new Tok Pisin exam paper")){const X=EXAMS[1];return {reading:X.reading,rq:X.rq,listening:X.listening,lq:X.lq,lang:X.lang}}
 if(p.includes("You are examiner"))return {scores:p.includes("examiner 1")?[4,4,3,4]:[3,3,3,3],comment:"Clear <b>message</b>.",fixes:[{you:"mi go",better:"mi bin go",why:"past"}]};
 if(p.includes("conversation test"))return {q:"Na wok bilong yu?"};
 if(p.includes("Role-play"))return {reply:"Moning! Yu laik baim wanem?",en:"What do you want to buy?",fix:{better:"Mi laik baim popo.",why:"laik"}};
 if(p.includes("learner translated"))return [{i:0,ok:true,note:"Fine."},{i:1,ok:true,note:"Fine"}];
 return {verdict:"Good",fixes:[],next:"bin"}}}};'''
with P() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
  g=b.new_page(viewport={'width':1200,'height':850});g.add_init_script(FLAT);g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script(MOCK)
  U='file:///home/claude/tp/index.html'
  g.goto(U);g.evaluate("()=>{window.__key={};Object.values(EXAMS).forEach(e=>[...e.rq,...e.lq,...e.lang].forEach(q=>__key[q[0]]=q[1]))}")
  g.wait_for_timeout(300)
  nav=lambda h:(g.evaluate("h=>location.hash=h",h),g.wait_for_timeout(250))
  def right(pre): 
    for r in g.query_selector_all(f'input[type=radio][value="1"][id^="{pre}"]'): g.check('#'+r.get_attribute('id'))
    for r in g.query_selector_all(f'input[data-gap][id^="{pre}"]'):
      i=r.get_attribute('id')
      if '-dr-' in i:continue
      r.fill(g.evaluate('''i=>{const m=i.match(/^u(\\d+)(?:-l(\\d+))?-(x?)(\\d+)$/),u=UNITS[m[1]-1];return m[3]?u.x[m[4]][1]:u.lessons[m[2]-1].gaps[m[4]].q[1]}''',i))
  for i in range(1,6):
    nav(f'unit-{i}');right(f'u{i}-x')
    g.fill(f'#u{i}-t0','xx yy');g.fill(f'#u{i}-t1','zz');g.click('[data-a=check]');g.wait_for_timeout(200)
  print(g.inner_text('[data-a=again] >> xpath=..'))
  nav('unit-3-5');n=g.evaluate("document.querySelectorAll('fieldset').length");right('u3-l5');g.click('[data-a=lcheck]');g.wait_for_timeout(200);print('lesson',n,g.inner_text('[data-a=again] >> xpath=..').replace('\n',' '));g.screenshot(path='les.png',full_page=True)
  bad=g.evaluate('''()=>{const b=[];UNITS.forEach((u,i)=>u.lessons.forEach(l=>{location.hash='';if(!l.gaps.length)b.push(l.title)}));return b}''');print('bad',bad)
  nav('hiri-motu');right('hm-x');g.click('[data-a=hcheck]');g.wait_for_timeout(200);print('hm',g.inner_text('[data-a=again] >> xpath=..').replace('\n',' '));g.screenshot(path='hm.png',full_page=True);nav('unit-14');g.screenshot(path='law.png',full_page=True);nav('unit-13-2');g.screenshot(path='med.png')
  nav('home');g.screenshot(path='home.png');g.screenshot(path='homefull.png',full_page=True)
  nav('unit-1');g.screenshot(path='unit.png',full_page=True)
  nav('talk');g.click('[data-a=scene]');g.wait_for_timeout(200);g.fill('#chat-in','Mi laikim popo');g.click('form button');g.wait_for_timeout(200);g.screenshot(path='talk.png')
  nav('exams');g.screenshot(path='exams.png');g.click('[data-a=fresh][data-n="1"]');g.wait_for_timeout(500);print(g.evaluate('location.hash'),g.inner_text('.clock'))
  print('vocab qs',len(g.query_selector_all('input[id^="ex-v"][value="1"]')));g.screenshot(path='ex.png',full_page=True)
  right('ex-');g.fill('#ex-w','Gude mi bin kam long balus');
  for i in range(4): g.fill('#ex-c','Mi tisa');g.click('form button');g.wait_for_timeout(200)
  g.reload();g.wait_for_timeout(400);print('STATE',g.evaluate("[location.hash,document.readyState,(localStorage.getItem('bilum-tp-1')||'none').slice(0,300),typeof UNITS,document.querySelector('h1')?.textContent]"));g.click('[data-a=submit]',timeout=4000);g.wait_for_timeout(500);print(g.evaluate('location.hash'),g.inner_text('.big'));g.screenshot(path='res.png',full_page=True)
  nav('review');g.click('[data-a=ok]');g.click('[data-a=fix] >> nth=1');g.fill('form.wide input','Em i <i>tisa');g.click('form.wide button');g.wait_for_timeout(200);g.screenshot(path='rev.png')
  nav('unit-1');print('Em i <i>tisa' in g.inner_text('main'));nav('talk');g.fill('#chat-in','x');g.click('form button');g.wait_for_timeout(200);print('Corrections from' in g.evaluate('__p.at(-1)'))
  g.set_viewport_size({'width':375,'height':780})
  for h in['home','about','about-me','course','unit-3','unit-3-5','unit-6-3','unit-15','hiri-motu','unit-14-3','talk','exams','result','review']:
    nav(h);w=g.evaluate('document.documentElement.scrollWidth');print(h,w)
    if h in('home',):g.screenshot(path='m.png')
  # no AI
  c=b.new_context();q=c.new_page();q.on('pageerror',lambda e:er.append('noai '+str(e)));q.goto(U+'#exams');q.click('[data-a=start][data-n="3"]');q.wait_for_timeout(200);q.fill('#ex-w','Gude');q.click('[data-a=submit]');q.wait_for_timeout(300);print(q.inner_text('h1'));
  q.emulate_media(color_scheme='dark');q.goto(U+'#home');q.wait_for_timeout(300);q.screenshot(path='dark.png',full_page=True)
  print('ERR',er)
