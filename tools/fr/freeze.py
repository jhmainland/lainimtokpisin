# Builds the French site from the current English files. Run after every change, so both languages stay the same.
import re,shutil,os
F=os.path.dirname(os.path.abspath(__file__))+'/';T=os.path.dirname(os.path.dirname(F[:-1]))+'/';s=open(T+'index.html').read()
# names.js (usernames) is left out: both sites share the one copy that index.html loads.
names=[n for n in re.findall(r'<script src="([\w.]+)"></script>',s) if n!='names.js']
styles=re.findall(r'<style>(.*?)</style>',s,re.S);shell=s[s.index('<nav aria-label="Main">'):s.index('<script src="content.js">')]
# The picture credit is written straight into the French page frame.
EN_CREDIT=re.search(r'<p class="credit">.*?</p>',shell,re.S)[0]
shell=shell.replace(EN_CREDIT,'<p class="credit">Les illustrations de la vie et de la navigation en Papouasie-Nouvelle-Guinée qui figurent dans Lainim Tok Pisin sont adaptées de lithographies et de gravures du XIX<sup>e</sup>\u00a0siècle, tirées principalement de l\u2019<i>Atlas historique</i> (1833) de Jules Dumont d\u2019Urville et des <i>Samoafahrten</i> (1888) d\u2019Otto Finsch.</p>')
app=s[s.index('/* App. The French copy'):s.index('/* START (English only) */')]
part=lambda n,t:f'\n/* ==== {n} ==== */\n{t.strip()}\n'
o='// The French site, built from the English files. Do not edit by hand: see "French version" in README.md.\n(()=>{\n'
o+=part('styles',f'const CSS={__import__("json").dumps(styles,ensure_ascii=False)};')
o+=part('page frame',f'const SHELL={__import__("json").dumps(shell,ensure_ascii=False)};')
for n in names:o+=part(n,open(T+n).read())
o+=part('fr.js',open(F+'fr.js').read().replace('window.FR_DATA=','const FR_DATA='))
o+=part('lang.js',open(F+'lang.js').read().replace('let on="en",D=null','let on="en",D=FR_DATA'))
o+=part('start','''LTP.roots[LTP.side].forEach(n=>n.remove());LTP.side="fr";document.documentElement.lang="fr";
{const box=document.createElement("template");box.innerHTML=CSS.map(c=>`<style>${c}</style>`).join("")+SHELL;LTP.roots.fr=[...box.content.children];document.body.prepend(...LTP.roots.fr)}''')
o+=part('app','{\nconst SIDE="fr";\n'+app+'S.pair="fr-tpi";LANG.extra(VOLUMES,["title","stage","cap"]);LANG.set("fr",()=>{buildGloss();draw()});\n}')
o+='})();\n'
o=re.sub(r'(?<=["\'(`])(art|guide|covers)/(?=[\w$-])',r'fr/\1/',o)
os.makedirs(T+'fr',exist_ok=True)
for d in('art','guide','covers'):shutil.copytree(T+d,T+'fr/'+d,dirs_exist_ok=True)
open(T+'fr/site.js','w').write(o);print(names,len(o))
for d in('art','guide','covers'):
    for x in set(os.listdir(T+'fr/'+d))-set(os.listdir(T+d)):os.remove(T+'fr/'+d+'/'+x);print('removed',x)
print('left',[m for m in re.findall(r'.{25}(?<!fr/)\b(?:art|guide|covers)/[\w$].{15}',o)][:5])
