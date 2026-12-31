// Switches the whole site between English and French. The content files hold English; fr.js holds the French.
// Course texts are swapped in place (slots), so exports and AI requests use the chosen language too.
// Fixed page texts (buttons, headings) are translated as they appear, from FR_DATA.ui and the patterns below.
const LANG=(()=>{
let on="en",D=null,slots=null;const extra=[],missing=new Set(),jumbleOwn=new Set(Object.keys(JUMBLE)),undo=[];
const load=()=>D?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="fr.js";s.onload=()=>{D=window.FR_DATA;D?ok():no()};s.onerror=no;document.head.append(s)});
const T=s=>D.t[s]??(missing.add(s),s),W=s=>D.g[s]??T(s),soft=s=>D.t[s]??s;
const NAME={English:["l\u2019anglais","anglais"],Tolai:["le tolai","tolai"],Portuguese:["le portugais","portugais"],German:["l\u2019allemand","allemand"],Samoan:["le samoan","samoan"],Polynesian:["le polyn\u00e9sien","polyn\u00e9sien"],Fijian:["le fidjien","fidjien"],Malay:["le malais","malais"],Motu:["le motu","motu"]};
/* A word's origin: from English "x" + Tolai "y" */
const origin=o=>{if(!o)return"";if(D.orig[o])return D.orig[o];const q=s=>s.replace(/"([^"]*)"/g,"\u00ab\u00a0$1\u00a0\u00bb");
  let s=o.replace(/^partly from /,"en partie from ").replace(/ and /g," et ").replace(/, perhaps also /g,", peut-\u00eatre aussi ").replace(/^perhaps from /,"peut-\u00eatre from ");
  s=s.replace(/from (\w+) /,(m,l)=>NAME[l]?"de "+NAME[l][0]+" ":m).replace(/from (?=")/,"de ").replace(/\b(\w+)(?= ")/g,(m,l)=>NAME[l]?NAME[l][1]:m).replace(/de le /g,"du ");
  if(/\bfrom\b/.test(s))missing.add("ORIGIN "+o);return q(s)};
const build=()=>{slots=[];const seen=new Map(),put=(o,k,fr)=>{let s=seen.get(o);if(!s)seen.set(o,s=new Set());if(s.has(k))return;s.add(k);if(fr!==o[k])slots.push([o,k,o[k],fr])},S=(o,k,f=T)=>{if(o[k])put(o,k,f(o[k]))};
  const title=s=>s.split(" + ").map(T).join(" + ");
  UNITS.forEach(u=>{["en","note","w"].forEach(k=>S(u,k));u.g.forEach(g=>{S(g,0);S(g,2)});u.d.forEach(d=>{S(d,2);if(D.speak[d[0]])put(d,0,D.speak[d[0]])});u.s.forEach(s=>S(s,1));
    [u.first,...u.lessons].forEach(l=>{S(l,"title",title);l.parts.forEach(p=>S(p,"title"));l.lines.forEach(x=>S(x,1))})});
  /* French readers see every origin, since the English source is not obvious to them. */
  VOCAB_BANK&&[1,2,3].forEach(n=>VOCAB_BANK[n].forEach(b=>{const [i,l,j]=b.id.split("-").map(Number),v=UNITS[i-1].v[UNITS[i-1].lessons[l-1].from+j],q=b.q,r=origin(shown(v[0],v[2]));
    put(q,0,q[0].replace(/  What does "(.*)" mean here\?$/,"  Que veut dire \u00ab\u00a0$1\u00a0\u00bb ici\u00a0?"));[1,2,3].forEach(k=>S(q,k,W));put(q,4,`${v[0]}\u00a0: ${W(v[1])}${r?` (${r})`:""}`)}));
  UNITS.forEach(u=>u.v.forEach(v=>{const r=origin(shown(v[0],v[2]));S(v,1,W);put(v,3,r)}));
  Object.values(KAPUL).forEach(k=>["g","c"].forEach(x=>{S(k[x],0);S(k[x],2)}));
  Object.values(NOTES).forEach(n=>{S(n,1);n[2].forEach((_,j)=>S(n[2],j));S(n,4)});
  DRILLS.forEach(u=>u.forEach(g=>g.forEach(q=>put(q,0,q[0].replace(/^(.*?\s+\()(.*)\)$/s,(m,a,b)=>a+T(b)+")")))));
  [1,2,3].forEach(n=>{const e=EXAMS[n];S(e,"write");put(e,"reading",e.reading.replace(/^TEXT (\d): (.*)$/gm,(m,k,t)=>`TEXTE ${k}\u00a0: ${({"A LETTER":"UNE LETTRE","A NOTICE":"UN AVIS","A STORY":"UNE HISTOIRE","AN OPINION PIECE":"UNE TRIBUNE","A NEWS ITEM":"UNE NOUVELLE"})[t]||t}`));["rq","lq","lang"].forEach(p=>e[p].forEach(q=>q.forEach((_,j)=>S(q,j,soft))))});
  LEVELS.forEach(l=>{S(l,"name");S(l,"can")});SCENES.forEach(s=>S(s,1));
  S(HIRI,"intro");S(HIRI,"note");HIRI.p.forEach(p=>{S(p,1);if(p[3])S(p,3)});HIRI.x.forEach(q=>q.forEach((_,j)=>S(q,j,soft)));
  QUIZ.forEach(q=>q.to==="tp"?S(q,"t"):q.o.forEach((_,j)=>S(q.o,j)));LISTEN.forEach(s=>s.forEach(q=>[0,1,2,3].forEach(j=>S(q,j))));
  Object.keys(EXTRA_GLOSS).forEach(k=>S(EXTRA_GLOSS,k,W));jumbleOwn.forEach(k=>JUMBLE[k].forEach(x=>S(x,1)));
  [[ABOUT,D.about],[STUDY,D.study],[ME,D.me],[SOUNDS,D.sounds]].forEach(([o,f])=>Object.keys(f).forEach(k=>put(o,k,f[k])));
  extra.forEach(([list,keys])=>list.forEach(o=>keys.forEach(k=>o[k]&&put(o,k,D.ui[o[k]]??(missing.add(o[k]),o[k])))))};
/* Texts with numbers or names in them. */
const n1=(n,a,b)=>+n>1?b:a,RE=[
/* Word Drill and the Dictionary's review bar. */
[/^(\d+) words? to review today, (\d+) up to speed\.$/,(m,a,b)=>`${a} mot${n1(a,"","s")} à réviser aujourd’hui, ${b} à jour.`],[/^(\d+) words? to review today$/,(m,a)=>`${a} mot${n1(a,"","s")} à réviser aujourd’hui`],[/^All (\d+) words? up to speed\.( This round is picked at random\.)?$/,(m,a,b)=>(a==="1"?"Le mot est à jour.":`Les ${a} mots sont à jour.`)+(b?" Cette série est tirée au hasard.":"")],[/^All (\d+) words? up to speed\. Review some at random$/,(m,a)=>(a==="1"?"Le mot est à jour.":`Les ${a} mots sont à jour.`)+" Révisez-en au hasard"],
[/^There (?:is|are) (\d+) words? left to review today\.$/,(m,a)=>`Il reste ${a} mot${n1(a,"","s")} à réviser aujourd’hui.`],[/^All (\d+) words? you are reviewing$/,(m,a)=>a==="1"?"Le mot que vous révisez":`Les ${a} mots que vous révisez`],[/^Download (?:all|the) (\d+) words? you are (?:reviewing|drilling) in one file, with an example for each\.$/,(m,a)=>`Téléchargez ${a==="1"?"le mot que vous révisez":`les ${a} mots que vous révisez`} en un seul fichier, avec un exemple pour chacun.`],
[/^Download (\d+) words?$/,(m,a)=>`Télécharger ${a} mot${n1(a,"","s")}`],[/^(\d+) words? saved\. Import the file into Anki or Flashcards Deluxe\.$/,(m,a)=>`${a} mot${n1(a,"","s")} enregistré${n1(a,"","s")}. Importez le fichier dans Anki ou Flashcards Deluxe.`],[/^(\d+) words?$/,(m,a)=>`${a} mot${n1(a,"","s")}`],[/^(\d+) shown$/,(m,a)=>`${a} affiché${n1(a,"","s")}`],
[/^(.*) is switched off\. You can switch it on again in the Dictionary\.$/s,"$1 est désactivé. Vous pouvez le réactiver dans le dictionnaire."],[/^Review (.*)$/s,"Réviser $1"],
[/^(\d+) of (\d+) lessons finished$/,(m,a,b)=>`${a} le\u00e7on${n1(a,"","s")} termin\u00e9e${n1(a,"","s")} sur ${b}`],[/^All (\d+) lessons finished$/,(m,a)=>`Les ${a} le\u00e7ons sont termin\u00e9es`],
[/^Lesson (\d+)$/,"Le\u00e7on $1"],[/^Locked until you finish "(.*)" above\. You can also unlock it now and skip ahead\.$/,(m,t)=>`Verrouill\u00e9 jusqu\u2019\u00e0 ce que vous terminiez \u00ab\u00a0${({"Words":"Les mots","Build the sentence":"Construire la phrase","Listen and read":"\u00c9couter et lire","Drill time!":"\u00c0 l\u2019entra\u00eenement\u00a0!","One sentence":"Une phrase"})[t]||t}\u00a0\u00bb ci-dessus. Vous pouvez aussi d\u00e9verrouiller cette partie maintenant et passer \u00e0 la suite.`],[/^Updated (.*)\.$/,"Mis \u00e0 jour le $1."],[/^(.*) \u00b7 (\d+) min$/,"$1 \u00b7 $2\u00a0min"],[/^(\d+) found$/,m=>{const n=+m.split(" ")[0];return n+(n>1?" r\u00e9sultats":" r\u00e9sultat")}],[/^Listen: (.*)$/s,"\u00c9couter\u00a0: $1"],[/^Lesson (\d+) of (\d+)$/,"Le\u00e7on $1 sur $2"],[/^Lesson (\d+): (.*)$/,"Le\u00e7on $1\u00a0: $2"],[/^Lesson (\d+) of (\d+)\. (\d+) words, all used below\.$/,"Le\u00e7on $1 sur $2. $3 mots, tous utilis\u00e9s ci-dessous."],
[/^Level (\d), (.*)$/,"Niveau $1, $2"],[/^Level (\d)$/,"Niveau $1"],[/^Level (\d) part-marked$/,"Niveau $1 en partie corrig\u00e9"],[/^Level (\d) passed$/,"Niveau $1 r\u00e9ussi"],[/^Level (\d) not yet passed$/,"Niveau $1 pas encore r\u00e9ussi"],[/^Level (\d) exam$/,"Examen de niveau $1"],[/^Return to your Level (\d) exam$/,"Reprendre votre examen de niveau $1"],
[/^Back to Volume (IV|I+): (.*)$/,"Retour au volume $1\u00a0: $2"],[/^Volume (IV|I+): (.*)$/,"Volume $1\u00a0: $2"],[/^Volume (IV|I+)\. (.*) \(CEFR\)$/,"Volume $1. $2 (CECRL)"],
[/^(.*)\. Level (\d), (\w+)\. (\d+) lessons, (\d+) words\.$/,"$1. Niveau $2, $3. $4 le\u00e7ons, $5 mots."],[/^(Specialist: )?(.*)\. (\d+) of (\d+) lessons$/,(m,s,t,a,b)=>`${s?"Sp\u00e9cialit\u00e9\u00a0: ":""}${t}. ${a} le\u00e7on${n1(a,"","s")} sur ${b}`],
[/^Continue: (.*)$/s,"Continuer\u00a0: $1"],[/^Start: (.*)$/s,"Commencer\u00a0: $1"],[/^Take a short quiz of (\d+) translations and Kapul will suggest where to start\.$/,"Faites un petit quiz de $1 traductions et Kapul vous dira par o\u00f9 commencer."],[/^Last time: Volume (IV|I+), (.*)$/,"La derni\u00e8re fois\u00a0: volume $1, $2"],
[/^Question (\d+) of (\d+)$/,"Question $1 sur $2"],[/^You got (\d+) of (\d+)$/,(m,a,b)=>`Vous avez ${a} bonne${n1(a,"","s")} r\u00e9ponse${n1(a,"","s")} sur ${b}`],[/^Start with Volume (IV|I+): (.*)$/,"Commencez par le volume $1\u00a0: $2"],[/^Go to (.*)$/,"Aller \u00e0 $1"],
[/^Download every word from its (\d+) lessons in one set of flashcards\.$/,"T\u00e9l\u00e9chargez tous les mots de ses $1 le\u00e7ons en une seule s\u00e9rie de cartes."],[/^(\d+) cards$/,"$1 cartes"],
[/^(Previous|Next) (lesson|page|chapter): (?:Lesson (\d+)|(.*))$/,(m,a,b,n,t)=>`${b==="page"?"Page":b==="lesson"?"Le\u00e7on":"Chapitre"} ${a==="Next"?(b==="chapter"?"suivant":"suivante"):(b==="chapter"?"pr\u00e9c\u00e9dent":"pr\u00e9c\u00e9dente")}\u00a0: ${n?"le\u00e7on "+n:t}`],
[/^Chapter (\w+)$/,(m,a)=>`Chapitre ${({One:"un",Two:"deux",Three:"trois",Four:"quatre",Five:"cinq",Six:"six",Seven:"sept",Eight:"huit",Nine:"neuf",Ten:"dix",Eleven:"onze",Twelve:"douze",Thirteen:"treize",Fourteen:"quatorze",Fifteen:"quinze",Sixteen:"seize"})[a]||a}`],
[/^Back to Chapter (\w+): (.*)$/s,(m,a,t)=>`Retour au chapitre ${({One:"un",Two:"deux",Three:"trois",Four:"quatre",Five:"cinq",Six:"six",Seven:"sept",Eight:"huit",Nine:"neuf",Ten:"dix",Eleven:"onze",Twelve:"douze",Thirteen:"treize",Fourteen:"quatorze",Fifteen:"quinze",Sixteen:"seize"})[a]||a}\u00a0: ${t}`],
[/^Chapter (\w+): (.*)$/s,(m,a,t)=>`Chapitre ${({One:"un",Two:"deux",Three:"trois",Four:"quatre",Five:"cinq",Six:"six",Seven:"sept",Eight:"huit",Nine:"neuf",Ten:"dix",Eleven:"onze",Twelve:"douze",Thirteen:"treize",Fourteen:"quatorze",Fifteen:"quinze",Sixteen:"seize"})[a]||a}\u00a0: ${t}`],
[/^(\d+) of (\d+)\.$/,"$1 sur $2."],[/^(\d+) of (\d+) words used$/,(m,a,b)=>`${a} mot${n1(a,"","s")} utilis\u00e9${n1(a,"","s")} sur ${b}`],[/^(\d+) of (\d+) words right$/,(m,a,b)=>`${a} mot${n1(a,"","s")} juste${n1(a,"","s")} sur ${b}`],[/^Sentence (\d+) of (\d+)$/,"Phrase $1 sur $2"],[/^All (\d+) words are back together\.$/,"Les $1 mots sont de nouveau r\u00e9unis."],
[/^Not there\. Try another place for (.*)\.$/,"Pas l\u00e0. Essayez une autre place pour $1."],[/^Place for (.*)$/,"Place pour\u00a0: $1"],[/^Correct: (.*)$/s,"Exact\u00a0: $1"],[/^You got all (\d+) words right first time\.$/,"Vous avez trouv\u00e9 les $1 mots du premier coup."],[/^You got (\d+) of (\d+) words right first time, and the rest after another try\.$/,"Vous avez trouv\u00e9 $1 mots sur $2 du premier coup, et les autres ensuite."],
[/^(Correct|Not this time|No answer)\. (.*)$/s,(m,a,b)=>({Correct:"Exact","Not this time":"Pas cette fois","No answer":"Pas de r\u00e9ponse"}[a]+". "+b.replace("The word is","Le mot est"))],[/^(?:Nearly\. Check the spelling\. The word is)$/,"Presque. V\u00e9rifiez l\u2019orthographe. Le mot est"],
[/^Missing word\. (.*)$/s,(m,a)=>"Mot manquant. "+a.replace(/\bblank\b/g,"\u2026")],[/^(\d+) minutes\. Writing (\d+) to (\d+) words\.(?: Best so far: (\d+)%( \(part-marked\))?\.)?$/,(m,a,b,c,d,e)=>`${a} minutes. Texte de ${b} \u00e0 ${c} mots.${d?` Meilleur r\u00e9sultat\u00a0: ${d}\u00a0%${e?" (en partie corrig\u00e9)":""}.`:""}`],
[/^words\. Aim for (\d+) to (\d+)\.$/,"mots. Visez de $1 \u00e0 $2."],[/^Play \((\d) left\)$/,"\u00c9couter (encore $1)"],[/^Send answer (\d) of 4$/,"Envoyer la r\u00e9ponse $1 sur 4"],[/^(\d+:\d\d) left$/,"Il reste $1"],
[/^Marker one gave (\d+)\/20, marker two (\d+)\/20\.$/,"Le premier correcteur a donn\u00e9 $1/20, le second $2/20."],[/^You chose (.*)\. Correct:$/s,(m,a)=>`${a==="nothing"?"Vous n\u2019avez rien choisi":"Vous avez choisi\u00a0: "+a}. Bonne r\u00e9ponse\u00a0:`],
[/^(?:(\d+) multiple choice unanswered|All multiple choice answered), (writing done|writing is empty), (?:(\d) conversation answers to go|conversation done)\.$/,(m,a,b,c)=>`${a?a+" questions \u00e0 choix multiples sans r\u00e9ponse":"Toutes les questions \u00e0 choix multiples ont une r\u00e9ponse"}, ${b==="writing done"?"texte \u00e9crit":"texte vide"}, ${c?"encore "+c+" r\u00e9ponses dans la conversation":"conversation termin\u00e9e"}.`]];
const ui=s=>{const t=s.trim();if(!t||!/[A-Za-z]/.test(t))return s;let r=D.ui[t];if(r===undefined)for(const [a,b] of RE)if(a.test(t)){r=t.replace(a,b);break}return r===undefined||r===t?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0]};
/* Tok Pisin and the visitor's own words are left alone. */
const SKIP='[lang="tpi"],[lang="ho"],.tp,.tile,.slot:not([aria-label]),.front,textarea,s,script,style',ATTR=["aria-label","aria-valuetext","placeholder","alt","data-l"];
const node=n=>{if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest(SKIP))return;const v=ui(n.nodeValue);if(v!==n.nodeValue){if(p.closest("nav,footer"))undo.push([n,n.nodeValue]);n.nodeValue=v}}
  else if(n.nodeType===1){if(!n.closest(".front"))ATTR.forEach(a=>{const v=n.getAttribute(a);if(v){const w=ui(v);if(w!==v)n.setAttribute(a,w)}});n.childNodes.forEach(node)}};
const watch=new MutationObserver(l=>{if(LTP.side!=="fr")return;l.forEach(m=>m.type==="childList"?m.addedNodes.forEach(node):node(m.target))});
return{
get fr(){return on==="fr"},missing,ui,
/* Translate freshly drawn parts at once, before the screen shows them. */
now:n=>node(n),
extra:(list,keys)=>extra.push([list,keys]),
/* Returns a promise. after: runs once the texts have changed, to redraw the page. */
async set(l,after){if(l==="fr")try{await load()}catch(e){l="en"}
  if(l!==on){if(l==="fr"&&!slots)build();slots?.forEach(([o,k,en,fr])=>o[k]=l==="fr"?fr:en);Object.keys(JUMBLE).forEach(k=>jumbleOwn.has(k)||delete JUMBLE[k]);on=l;
    if(l==="en")undo.splice(0).forEach(([n,t])=>n.nodeValue=t)}
  document.documentElement.lang=l;after?.();
  if(l==="fr"){node(document.body);watch.observe(document.body,{childList:true,subtree:true,characterData:true})}else watch.disconnect()},
drill:x=>`J'apprends le ${x.lang==="Hiri Motu"?"hiri motu":"tok pisin"}${x.level==="beginner"?"":` (${x.level})`}. Interroge-moi sur la liste de mots ci-dessous.

Comment m'interroger :
- Pose une seule question à la fois et attends ma réponse.
- Varie les questions : vers le français, vers le ${x.lang==="Hiri Motu"?"hiri motu":"tok pisin"}, et des phrases à trous.
- Après chaque réponse, dis-moi si j'ai juste et montre le mot correct.
- Fais revenir les mots que je rate jusqu'à ce que je les aie réussis deux fois chacun.
- Utilise l'orthographe et les sens de cette liste. Si tu ajoutes tes propres phrases et que tu n'es pas sûr, dis-le.
- Explique en français. À la fin, liste les mots que je dois revoir.

Liste de mots : ${ui(x.title).replace(/: all words$/," : tous les mots")}
${x.rows.map(r=>`- ${r[0]} = ${r[1]}${r[2]?` | Exemple : ${r[2]} (${r[3]})`:""}`).join("\n")}

Remarque : cette liste vient de Lainim Tok Pisin. C'est une version de travail que des locuteurs natifs n'ont pas encore vérifiée.${x.extra?" "+x.extra:""}

Commence par la première question.`}
})();
