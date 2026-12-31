# Test-only: open every lesson part, so the older checks can click straight into drills, sentences and quizzes.
try:
    from playwright.sync_api._generated import BrowserContext, Browser
    JS="for(const k of ['bilum-tp-1','lainim-fr-1']){try{if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({v:3,unl:{all:1}}))}catch(e){}}"
    _nc=Browser.new_context
    def nc(self,*a,**k):
        c=_nc(self,*a,**k);c.add_init_script(JS);return c
    Browser.new_context=nc
    _np=Browser.new_page
    def np_(self,*a,**k):
        pg=_np(self,*a,**k);pg.add_init_script(JS);return pg
    Browser.new_page=np_
except Exception:pass
