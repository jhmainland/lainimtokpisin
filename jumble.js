// Word jumble and sentence building, for every lesson. A lesson's key is "u1" for Lesson 1 of sub-course 1, "u1-l1" for Lesson 2, and so on.
// Sentences come from the lesson's own examples (see below). To write a list by hand instead, add its key here:
// [Tok Pisin, English, other accepted order, ...]. Use sentences with one natural order, or list the others.
const JUMBLE = {
u1: [
["Nem bilong yu wanem?","What is your name?","Wanem nem bilong yu?"],
["Nem bilong mi Kathy.","My name is Kathy."],
["Mi orait, tenkyu.","I'm all right, thank you.","Tenkyu, mi orait."],
["Nem bilong ol Kathy na Mike.","Their names are Kathy and Mike.","Nem bilong ol Mike na Kathy."],
["Nem bilong kapul wanem?","What is the tree kangaroo's name?","Wanem nem bilong kapul?"]
]};
const lessonAt=k=>{const m=k.match(/^u(\d+)(?:-l(\d+))?$/),i=m[1]-1,n=+(m[2]||0);return{i,n,u:UNITS[i],l:les(i,n)}};
const lessonKey=(i,n)=>`u${i+1}${+n?"-l"+n:""}`;
/* Each lesson has FIVE fixed sentences, always in the same order, and no AI. They are picked from the lesson's own examples:
   2 to 9 words, best 3 to 7, and together using as many of the lesson's new words as possible.
   A line that holds two sentences is split when its English splits the same way. */
const FIVE=5;
const jumbleList=k=>JUMBLE[k]??=(()=>{const {u,n,l}=lessonAt(k),cut=t=>t.split(/(?<=[.?!])\s+(?=[A-Z])/),seen=new Set(),size=t=>t.split(" ").length,plainTp=t=>" "+t.toLowerCase().replace(/[^a-z\s]/g," ").replace(/\s+/g," ").trim()+" ";
  const all=[...l.lines,...(n?[]:u.d.map(d=>[d[1],d[2]]))].flatMap(([a,b])=>{const A=cut(a),B=cut(b);return A.length===B.length?A.map((x,j)=>[x,B[j]]):[]})
    .filter(([t])=>{const c=size(t),key=t.toLowerCase();if(c<2||c>9||/["(:]/.test(t)||seen.has(key))return false;seen.add(key);return true});
  const words=u.v.slice(l.from,l.to).map(v=>plainTp(v[0])),used=new Set(),pick=[];
  while(pick.length<Math.min(FIVE,all.length)){let best=-1,top=-99;all.forEach(([t],i)=>{if(pick.includes(i))return;const c=size(t),p=plainTp(t),s=words.filter(w=>!used.has(w)&&p.includes(w)).length+(c<3?-2:c>7?-1:0);if(s>top){top=s;best=i}});
    pick.push(best);const p=plainTp(all[best][0]);words.forEach(w=>p.includes(w)&&used.add(w))}
  return pick.sort((a,b)=>a-b).map(i=>all[i])})();
