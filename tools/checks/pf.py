from playwright.sync_api import sync_playwright as P
M='''window.__p=[];window.claude={use:async n=>n==='sample'?{json:async p=>{__p.push(p);if(p.includes("Role-play"))return {reply:"Gutpela!",en:"Good!",fix:__p.length%2?{better:"Mi laik kaikai.",why:"full stop"}:{better:"Mi laikim kaikai.",why:"laikim"}};
 return {verdict:"Lovely, slip is just right here.",fixes:[{you:"mi laik slip",better:"Mi laik slip.",why:"capital"},{you:"slip",better:"silip",why:"x"}],next:"Try pren."}}}:null}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    for l in('en','fr'):
        c=b.new_context(viewport={'width':800,'height':900});c.add_init_script(M);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/tp/index.html');g.wait_for_timeout(300);g.check(f'input[name=speak][value={l}]',force=True);g.click('[data-a=langgo]');g.wait_for_timeout(800)
        g.evaluate("location.hash='unit-1-4'");g.wait_for_timeout(150);g.fill('textarea[data-one]','mi laik slip');g.click('[data-a=lmark]');g.wait_for_timeout(300);print(l,g.inner_html('.paper'),'| rule sent:','Never correct, mark down or mention punctuation' in g.evaluate("__p.at(-1)"));g.locator('.paper').screenshot(path=f'pf_{l}.png')
        g.evaluate("location.hash='talk'");g.wait_for_timeout(150);g.locator('[data-a=scene]').first.click();g.wait_for_timeout(300)
        for t in(1,2):g.fill('#chat-in','mi laik kaikai');g.click('form button.go');g.wait_for_timeout(300);print('  tips shown:',g.locator('.talk .fix').count(),'calls',g.evaluate("__p.length"))
    print(er)
