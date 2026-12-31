from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(accept_downloads=True);er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/Lainim Tok Pisin.html#flashcards');g.wait_for_timeout(600)
    for k in ['u1','u3-l3']:
        with g.expect_download() as d:g.click(f'[data-a=wsave][data-k="{k}"]')
        t=open(d.value.path()).read();print(d.value.suggested_filename,len(t.strip().split('\n')),repr(t[:160]))
    print(er)
