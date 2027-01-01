"""Every typed answer in the Tok Pisin lessons and chapter tests against the words taught so far. Strict: a word counts as taught when it is in a word list, or is named in a grammar tip's rule."""
from playwright.sync_api import sync_playwright as P
import pathlib,sys
R=pathlib.Path(__file__).resolve().parents[2];h=(R/'index.html').read_text();a='const drills=(i,n)=>{';assert h.count(a)==1
(R/'_audit.html').write_text(h.replace(a,'window.__D={drillSet,drillQ};'+a))
JS='''()=>{const {drillSet,drillQ}=__D,V={},out=[];let n0=0;const toks=t=>String(t).toLowerCase().split(/[^a-z]+/).filter(Boolean);
UNITS.forEach((u,i)=>[u.first,...u.lessons].forEach((l,k)=>u.v.slice(l.from,l.to).forEach(v=>toks(v[0]).forEach(x=>V[x]??=i*100+k+1))));
const R={},E={};UNITS.forEach((u,i)=>u.g.forEach((g,gi)=>{const n=i?+(Object.entries(LATE[i]||{}).find(([,v])=>v.includes(gi))?.[0]||1):+(Object.entries(INTRO).find(([,v])=>v.includes(gi))?.[0]||[1,2,3,4,5,6,7,8,9].find(m=>pointsFor(0,m).includes(gi))||1),at=i*100+n;toks(g[0]).forEach(w=>{if(!(R[w]<=at))R[w]=at});toks(g[1]).forEach(w=>{if(!(E[w]<=at))E[w]=at})}));
const ok=(w,at)=>V[w]<=at||R[w]<=at,s=x=>x===undefined?"never":`${Math.floor(x/100)+1}.${x%100}`;
const chk=(q,at,tag)=>{n0++;const A=(q.alt||[q[1]]),bad=A.map(a=>toks(a).filter(w=>!ok(w,at)));if(bad.every(b=>b.length))out.push(`${tag} "${q[0].slice(0,90)}" -> ${A.join("/")} | ${bad[0].map(w=>`${w}: list ${s(V[w])}, example ${s(E[w])}`).join("; ")}`)};
UNITS.forEach((u,i)=>{for(let n=1;n<=u.lessons.length+1;n++)drillSet(i,n).forEach(x=>{const q=drillQ(...x);if(q)chk(q,i*100+n,`drill ${i+1}.${n} [${x.map((v,k)=>k?v:v+1)}]`)});
 const walk=(x,p,at)=>{if(Array.isArray(x)&&typeof x[0]=="string"&&x[0].includes("___"))chk(x,at,p);else if(x&&x.q&&Array.isArray(x.q)&&String(x.q[0]).includes("___"))chk(x.q,at,p);else if(x&&typeof x=="object")Object.entries(x).forEach(([k,v])=>walk(v,p+"."+k,at))};
 u.lessons.forEach((l,k)=>{const at=i*100+k+2;walk(l,`lesson ${i+1}.${k+2}`,at)});walk(u.first,`lesson ${i+1}.1`,i*100+1);walk(u.x,`test ${i+1}`,i*100+99)});
return [n0,out]}'''
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.goto(f'file://{R}/_audit.html#home');g.wait_for_timeout(1000)
    n,o=g.evaluate(JS);print(n,'typed answers checked;',len(o),'not taught yet');print('\n'.join(o))
(R/'_audit.html').unlink()
