# Step 1 of the French build: gathers every French text into fr.js, next to this file. Step 2 is freeze.py. Run both with: sh tools/fr/run.sh
import json,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from pages import *
UI.update({"Your results":"Vos résultats","Read both texts and answer.":"Lisez les deux textes et répondez.","Write in Tok Pisin. English is fine if you are stuck":"Écrivez en tok pisin. Le français est accepté si vous êtes bloqué","Speech recognition is not trained on Tok Pisin. Check the text before you send it.":"La reconnaissance vocale n'a pas appris le tok pisin. Vérifiez le texte avant de l'envoyer.","part-marked":"en partie corrigé","Hiri Motu":"Hiri motu"})
rd=lambda *f:[l for x in f for l in open(x).read().split('\n') if l and l[0]!='#']
K=json.load(open('../checks/keys.json'));M=json.load(open('../checks/misc.json'))
def nb(s):
    s=re.sub(r' ([?!:;»%])','\u00a0\\1',s);s=s.replace('« ','«\u00a0');return s.replace("'",'\u2019')
T={}
def put(e,f,src):
    f=nb(f)
    if e in T and T[e]!=f:print('CONFLICT',src,repr(e),'|',T[e],'|',f);return
    T[e]=f
g=rd('g1.txt','g2.txt');L=rd('s1.txt','s2.txt','s3.txt');assert len(g)==len(K['G']) and len(L)==len(K['L'])
for e,f in zip(K['L'],L):put(e,f,'L')
for l in open('m1.txt'):
    a,b=l.rstrip('\n').split('|',1);put(M[int(a)],b,'M')
for e,f in NEW.items():put(e,f,'NEW')
G={e:nb(f) for e,f in zip(K['G'],g)}
def deep(x):
    if isinstance(x,str):return nb(x)
    if isinstance(x,list):return [deep(y) for y in x]
    return {k:deep(v) for k,v in x.items()}
# Tok Pisin examples inside the page objects keep their own punctuation
D=dict(g=G,t=T,ui={k:nb(v) for k,v in UI.items()},speak=SPEAK,orig=deep(ORIG),about=deep(ABOUT),study=deep(STUDY),me=deep(ME),sounds=deep(SOUNDS))
open('fr.js','w').write('// The French version of every text in the course. Loaded only when a visitor chooses French; lang.js puts it in place.\n// g: word meanings, t: sentences, notes and questions (English to French), ui: buttons and headings, then the pages written for French speakers.\nwindow.FR_DATA='+json.dumps(D,ensure_ascii=False,indent=0)+';\n')
import os;print(len(G),len(T),os.path.getsize('fr.js'))
