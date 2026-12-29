// Lesson 1 of each sub-course: its title, then "Tok Pisin|English" sentences for core words that have no sentence elsewhere.
// Lesson 1 is built like the other lessons: every word gets one sentence, first from this list, then from the sub-course's own sentences,
// grammar examples and dialogue. Add new sentences at the end of a list, because reviewers' corrections go by position.
const FIRST = [
["Names and greetings",`Gude! Yu orait?|Hello! Are you all right?
Mi orait, tenkyu.|I'm all right, thank you.
Nem bilong yu wanem?|What is your name?
Nem bilong mi Kathy. Na yu?|My name is Kathy. And you?
Mi Mike.|I'm Mike.
Nem bilong em Mike.|His name is Mike.
Nem bilong ol Kathy na Mike.|Their names are Kathy and Mike.
Nem bilong kapul wanem?|What is the tree kangaroo's name?
Lukim yu, Mike!|See you, Mike!`],
["Buying and selling",`Mi no laik buai.|I don't want betel nut.
Em i salim popo long maket.|She sells papayas at the market.
Mi baim wanpela hip kaukau.|I bought one heap of sweet potato.`],
["Close family",`Brata bilong mi i stap long Lae.|My brother lives in Lae.
Susa bilong mi em i tisa.|My sister is a teacher.
Tumbuna bilong mi i lapun.|My grandparent is old.
Mama i stap long gaden.|Mother is in the garden.
Papa i stap insait long haus.|Father is inside the house.
Kapul i stap antap long haus.|The tree kangaroo is on top of the house.
Haus bilong mi i stap klostu long maket.|My house is near the market.`],
["Yesterday, today and tomorrow",`Yu kam long wanem taim?|What time did you come?
Long moning mi go long wok.|In the morning I go to work.
Mi malolo long apinun.|I rest in the afternoon.
Long nait mi slip.|At night I sleep.
Mi stap wanpela wik long Lae.|I stayed in Lae for one week.
Mi stap tupela mun long ples.|I stayed in the village for two months.
Bihain bai mi go long ples.|Later I will go to the village.`],
["Daily routine",`Mi laik malolo nau.|I want to rest now.
Ol pikinini i pilai long ples.|The children play in the village.
Yu harim mi?|Do you hear me?
Em i raitim nem bilong en.|He writes his name.
Em i laik waswas.|She wants to have a wash.`],
["On the road",`Dispela rot i go long Lae.|This road goes to Lae.`],
["Body and illness",`Dokta i givim mi marasin.|The doctor gave me medicine.
Nes i lukim lek bilong mi.|The nurse looked at my leg.
Bel bilong mi i pen.|My stomach hurts.
Mi gat kus.|I have a cough.
I gat planti natnat long nait.|There are a lot of mosquitoes at night.`],
["Out in the bush",`Papa i stori long mipela.|Father told us a story.
Dispela man i lapun.|This man is old.`],
["Opinions",`Wanem as bilong dispela hevi?|What is the cause of this problem?
Em i no tru, em i giaman.|It isn't true, it's a lie.
Planti senis i kamap long ples.|Many changes have happened in the village.
Skul i strongim ol pikinini.|School makes children stronger.`],
["Landowners and meetings",`Mi gat toksave long yupela.|I have a notice for you all.
Em i mausman bilong ples.|He is the village spokesperson.
Ol i makim nupela lida.|They chose a new leader.
Mi gat wanpela wari.|I have one concern.
Dispela graun i bilong mipela.|This land is ours.`],
["Government and law",`Memba i toktok long palamen.|The member spoke in parliament.
Ileksen bai kamap long neks yia.|The election will be held next year.
Yumi mas bihainim lo.|We must follow the law.
Em i go long kot.|He went to court.
Polis i kalabusim wanpela man.|The police locked up a man.`],
["Feelings and hidden talk",`Stap bel isi tasol.|Just stay calm.
Dispela pikinini i het strong.|This child is stubborn.
Mi sori tru long yu.|I'm very sorry for you.`],
["At the clinic",``],
["In court",`Ol i apil long Suprim Kot.|They appealed to the Supreme Court.
Em bai sanap long kot tumora.|He will appear in court tomorrow.`],
["Exploration and mining",``],
["Working with communities",`Mipela i gat trening long Trinde.|We have training on Wednesday.
Dona i givim fan long projek.|The donor gave funding to the project.
Fasiliteta i statim woksop.|The facilitator started the workshop.
Tripela volantia i helpim mipela.|Three volunteers helped us.`]
];
UNITS.forEach((u,i)=>{const words=u.v.slice(0,u.core),[title,own]=FIRST[i];
  const pool=[...own.split("\n").filter(Boolean).map((x,j)=>[...x.split("|"),"f"+j]),...u.s.map((x,j)=>[x[0],x[1],"c"+j]),...u.g.map((x,j)=>[x[1],x[2],"g"+j]),...u.d.map((x,j)=>[x[1],x[2],"d"+j])];
  const lines=[],gaps=[];
  if(!i)lines.push(...pool.filter(x=>x[2][0]==="f")); // all of the first lesson's sentences are used, with its words spread over them
  words.forEach(v=>{const w=v[0],longer=words.map(x=>x[0]).filter(x=>x!==w&&hasWord(x,w)>=0);
    const mask=s=>longer.reduce((t,x)=>{const p=hasWord(t,x);return p<0?t:t.slice(0,p)+"#".repeat(x.length)+t.slice(p+x.length)},s),find=L=>L.findIndex(l=>hasWord(mask(l[0]),w)>=0);
    let k=i?find(lines):lines.map((l,x)=>[hasWord(mask(l[0]),w)<0?99:gaps.filter(g=>g.line===x).length,x]).sort((a,b)=>a[0]-b[0])[0][1];if(k<0){const p=find(pool);if(p<0)throw Error(`No sentence uses "${w}" in Lesson 1 of sub-course ${i+1}`);k=lines.push(pool[p])-1}
    const [tp,en]=lines[k],at=hasWord(mask(tp),w);gaps.push({line:k,at,len:w.length,v,q:[tp.slice(0,at)+"___"+tp.slice(at+w.length)+"  ("+en+")",w,"","",tp]})});
  /* The first lesson of the course reuses a handful of words, so its exercise leaves the untested ones showing. */
  u.first={title,parts:[{title,from:0,to:u.core}],from:0,to:u.core,lines,gaps,n:0,show:!i}});
/* A sub-course's lesson: 0 is Lesson 1, then u.lessons[0] is Lesson 2, and so on. */
const les=(i,n)=>+n?UNITS[i]?.lessons[n-1]:UNITS[i]?.first;
