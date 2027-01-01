// Grammar drills: DRILLS[sub-course][grammar point] = three gaps. [answer] marks the blank; [a/b] accepts either.
// Lesson 1 uses them all together. Each later lesson goes back to one point, plus two from earlier work.
const DRILLS = `
Mi [Kapul].|I am Kapul.;Mi [orait].|I am all right.;Yu [orait]?|Are you all right?
Nem [bilong] mi Kathy.|My name is Kathy. (of);Mi [bilong] Ostrelia.|I am from Australia. (from);Nem [bilong] em Mike.|His name is Mike. (of)
[Yumi] orait.|We are all right. (you too);[Mipela] i sik.|We are sick. (not you);[Yupela] orait?|Are you all well?
[Gutpela] moning!|Good morning!;[Tupela] bebi.|Two babies.;[Bikpela] ples.|A big village.
Mi wok [long] Lae.|I work in Lae.;Mi wok [long] ples.|I work in the village.;Wok bilong mi [long] Madang.|My work in Madang.
Em [i] tisa.|She is a teacher.;Ol [i] gat planti pik.|They have lots of pigs.;Pik [i] slip.|The pig is asleep.
Mi [no] tisa.|I am not a teacher.;Em i [no] kam.|He didn't come.;Ol i [no] slip.|They are not asleep.
Mi [laik] go.|I want to go.;Yu [laik] kaikai?|Do you want to eat?;Em i laik [go] long Lae.|She wants to go to Lae.
Yu bilong [wanem] ples?|Which village are you from?;[Husat] i kam?|Who came?;Haus bilong yu i stap [we]?|Where is your house?
Mi orait. [Na] yu?|I'm all right. And you?;Kathy [na] Mike.|Kathy and Mike.;Mi orait [na] em orait.|I'm all right and he is all right.
#
[Tripela] popo.|Three papayas.;[Wanpela] man i kam.|One man came.;[Bikpela] maket.|A big market.
I [gat] planti kumu long maket.|There are lots of greens at the market.;I [gat] tupela stua.|There are two stores.;[I gat] buai long maket.|There is betel nut at the market.
[Hamas] long popo?|How much is the papaya?;[Hamas] man i kam?|How many men came?;Yu gat [hamas] pikinini?|How many children do you have?
Yu no save? [Yes], mi no save.|Don't you know? No, I don't.;Yu no gat mani? [Yes], mi no gat.|Don't you have any money? No, I don't.;Em i no kam? [Yes], em i no kam.|Didn't he come? No, he didn't.
I [no gat] man i kam.|Nobody came.;I [no gat] kaukau.|There is no sweet potato.;I [no gat] mani.|There is no money.
Yu laikim kopi, [a]?|You want coffee, don't you?;Em i tisa, [a]?|She's a teacher, isn't she?;Yu kam [o nogat]?|Are you coming or not?
[Inap] yu givim mi wara?|Can you give me some water?;[Inap yu] helpim mi?|Can you help me?;[Inap] yu tokim mi gen?|Can you tell me again?
Wara i [kol/kolpela].|The water is cold.;Haus i [bikpela].|The house is big.;Klos i [doti].|The clothes are dirty.
#
Haus [bilong] papa.|Father's house.;Gaden [bilong] mama i bikpela.|Mother's garden is big.;Brata [bilong] mi i stap long Lae.|My brother lives in Lae.
Mi stap [long] Goroka.|I live in Goroka.;Ol i go [long] gaden.|They are going to the garden.;Em i kam [long] Madang.|He came from Madang.
Dok i stap aninit [long] haus.|The dog is under the house.;Pisin i stap [antap long] haus.|The bird is on top of the house.;Mama i stap [insait long] haus.|Mother is inside the house.
Yu stap [we]?|Where are you?;Famili bilong yu i stap [we]?|Where is your family?;Yu go [we]?|Where are you going?
Papamama i lapun. [Tupela] i stap long ples.|My parents are old. The two of them live in the village.;Mi gat tupela brata. [Tupela] i wok long Lae.|I have two brothers. They both work in Lae.;Papa na mama i kam. [Tupela] i amamas.|Father and mother came. They are both happy.
Em i pik [bilong] ples.|It is a village pig.;Mi man [bilong] Ostrelia.|I am a man from Australia.;Em i kaikai [bilong] Sepik.|It is food from the Sepik.
Haus bilong [en/em] i nupela.|His house is new. (his);Mama bilong [en/em] i stap long Lae.|Her mother lives in Lae. (her);Em i wokim haus bilong [em] yet.|He is building his own house. (his)
#
Mi [bin] go long maket asde.|I went to the market yesterday.;Ol i [bin] kam long moning.|They came in the morning.;Asde yu [bin] mekim wanem?|What did you do yesterday?
Tumora [bai] mi kam.|I will come tomorrow.;[Bai] yumi go long Lae.|We will go to Lae.;Em [bai] kam long apinun.|He will come in the afternoon.
Mi kaikai [pinis].|I have already eaten.;Em i go [pinis].|He has already gone.;Ol i kam [pinis].|They have arrived.
Em i no kam [yet].|He hasn't come yet.;Mi [no] kaikai yet.|I haven't eaten yet.;Ol i no go [yet].|They haven't gone yet.
Ren i pundaun [nau].|It has started to rain.;Em i krai [nau].|She has started to cry.;Ol i wok [nau].|They have started to work.
Kaikai pastaim, [bai] yumi go.|Eat first, then we'll go.;Slip pastaim, [bai] yu wok.|Sleep first, then you'll work.;Kam pastaim, [bai] yumi toktok.|Come first, then we'll talk.
Mi [lukim] haus.|I see the house.;Em i [opim] dua.|She opened the door.;Mi [helpim] mama.|I am helping mother.
Em i no save [dring] bia.|He doesn't drink beer. (never);Em i [dringim/dring] bia bilong mi.|He drank my beer. (that one);Husat i [dringim/dring] kopi bilong mi?|Who drank my coffee?
#
Mi [save] kirap long sikis klok.|I usually get up at six o'clock.;Em i [save] wok long gaden.|She usually works in the garden.;Ol i [save] pilai long Sarere.|They usually play on Saturday.
Em i [wok long] kukim kaikai.|She is cooking food.;Mi [wok long] raitim pas.|I am writing a letter.;Ol i [wok long] pilai.|They are playing.
Ol i toktok [i stap].|They are talking.;Pikinini i slip [i stap].|The child is sleeping.;Mama i kukim rais [i stap].|Mother is cooking rice.
[Oltaim] em i save karim wara.|He always carries water.;[Sampela taim] mi save kukim rais.|Sometimes I cook rice.;Mi save malolo long Sande [oltaim].|I always rest on Sunday.
Ol i toktok i stap [i stap].|They kept on talking for a long time.;Ren i pundaun i stap [i stap].|It kept on raining for a long time.;Mi wet i stap [i stap].|I waited and waited.
Em i mas [i] go nau.|He must go now. (with the extra little word);Yu ken [i] kam insait.|You may come in. (with the extra little word);Ol i laik [i] stap.|They want to stay. (with the extra little word)
Mi [stap] gut.|I am well.;Klos bilong mi i [stap] klin.|My clothes are clean. (for now);Meri bilong mi i [stap] bos.|My wife is in charge at the moment.
Dispela pik i bikpela [moa] long narapela.|This pig is bigger than the other one.;Haus bilong yu i bikpela moa [long] haus bilong mi.|Your house is bigger than my house.;Kumul em i naispela winim [olgeta].|The bird of paradise is the most beautiful of all.
#
Mi [brukim] glas.|I broke the glass.;Em i [opim] dua.|She opened the door.;Mekanik i [stretim/fiksim] kar.|The mechanic fixed the car.
Glas i [bruk].|The glass broke.;Dua i [op].|The door is open.;Sia i [bruk].|The chair broke.
Kisim bilum i [kam].|Bring the string bag.;Karim kago i [go].|Take the cargo away.;Kisim wara i [kam].|Bring the water.
Tanim long han [kais].|Turn left.;Tanim long han [sut].|Turn right.;Haus sik i stap long han [sut].|The hospital is on the right.
[Traim] opim dua.|Try to open the door.;[Traim] kisim tiket.|Try to get a ticket.;[Traim] stretim kar.|Try to fix the car.
Ol i go [gen] long Lae.|They went to Lae again.;Tokim mi [gen].|Tell me again.;Kar i bagarap [gen].|The car has broken down again.
#
Yu [no ken] dring bia.|You must not drink beer.;Yu [mas] kisim marasin.|You must take medicine.;Yu [mas] malolo.|You must rest.
Mi [no inap] wokabaut.|I can't walk.;Em i [inap] kaikai.|She is able to eat.;Mi [no inap] slip.|I can't sleep.
Het bilong mi i [pen].|My head hurts.;Bel bilong en i [pen].|Her stomach hurts.;Lek bilong pikinini i [pen].|The child's leg hurts.
[Sapos] yu no malolo, bai yu sik moa.|If you don't rest, you will get sicker.;[Sapos] yu sik, go long haus sik.|If you are sick, go to the hospital.;Sapos ren i pundaun, [bai] mi stap long haus.|If it rains, I will stay at home.
[Nogut] yu dringim dispela wara.|You had better not drink this water.;[Maski] long wari.|Don't bother worrying.;[Nogut] yu wok tude.|You had better not work today.
Yu [ken] go, tasol yu inap wokabaut?|You may go, but are you able to walk?;Yu [ken] sindaun hia.|You may sit here.;Yu [inap] karim dispela?|Are you able to carry this?
#
[Taim] mi liklik, mi stap long ples.|When I was small, I lived in the village.;[Taim] em i kam, mi slip.|When he came, I was asleep.;[Taim] ren i pundaun, mipela i stap insait.|When it rained, we stayed inside.
Ren i pundaun, [olsem na] mipela i no go.|It rained, so we didn't go.;Mi sik, [olsem na] mi no kam.|I was sick, so I didn't come.;Mi laik go, [tasol] mi no gat mani.|I want to go, but I have no money.
Em i [tok olsem] em bai kam bek.|She said that she would come back.;Ol i [tok olsem] rot i bagarap.|They said that the road is ruined.;Papa i [tok olsem] yu mas kam.|Father said that you must come.
Ol i go long bus [bilong] painim pik.|They went to the bush to look for pigs.;Mi kam [bilong] lukim yu.|I came to see you.;Em i gat naip [bilong] katim gras.|He has a knife for cutting grass.
Em i [kirap na] toktok.|He began to speak.;Ol i [kirap na] singaut.|They began to shout.;Pikinini i [kirap na] krai.|The child began to cry.
Asde mipela i go long bus. Mipela i [painim] pik.|Yesterday we went to the bush. We looked for pigs.;Asde mi go long maket. Mi [baim] kumu.|Yesterday I went to the market. I bought greens.;Asde em i kam. Em i [kaikai] wantaim mipela.|Yesterday he came. He ate with us.
#
Mi [ting olsem] skul em i bikpela samting.|I think that school is important.;Mi [ting olsem] em i tru.|I think that it is true.;Mi [ting olsem] yu rong.|I think that you are wrong.
Mi no wanbel, [long wanem/bikos] dispela i no stret.|I don't agree, because this is not right.;Mi no kam, [long wanem/bikos] mi sik.|I didn't come, because I was sick.;Em i amamas, [long wanem/bikos] pikinini i kam bek.|She is happy, because the child came back.
Rot i bagarap [moa long] bipo.|The road is worse than before.;Haus bilong yu i bikpela [moa long] haus bilong mi.|Your house is bigger than my house.;Sip i bikpela [moa long] bot.|A ship is bigger than a boat.
[Maski] em i hatwok, yumi mas traim.|Even though it is hard work, we must try.;[Maski] ren i pundaun, bai mi go.|Even if it rains, I will go.;[Maski] em i dia, mi laik baim.|Even though it is expensive, I want to buy it.
Sapos yu gat mani, [orait/em nau] yu ken kam.|If you have money, then you can come.;Sapos yu redi, [orait/em nau] yumi go.|If you are ready, then let's go.;Sapos yu laik, [orait/em nau] bai mi helpim yu.|If you like, then I will help you.
Ol i no kam, [long wanem/bikos] rot i bagarap.|They didn't come, because the road is ruined.;Mi hangre, [long wanem/bikos] mi no kaikai yet.|I'm hungry, because I haven't eaten yet.;Mi les, [long wanem/bikos] mi wok long nait.|I'm tired, because I worked at night.
#
Ol papagraun [i] stap long bung i tok nogat.|The landowners who are at the meeting said no.;Meri [i] toktok em i lida.|The woman who is speaking is the leader.;Man [i] kam asde em i loya.|The man who came yesterday is a lawyer.
Dispela em i hap [we] kampani i laik wokim rot.|This is the place where the company wants to build a road.;Dispela em i ples [we] mi stap bipo.|This is the village where I used to live.;Mi save long hap [we] ol i bung.|I know the place where they meet.
[Mitupela] i makim ples bilong mipela.|The two of us represent our village.;[Mitupela] i kam wantaim.|The two of us came together (not you).;[Yutupela] i stap we?|Where are you two?
Wok i no ken stat [inap long] yupela i kisim tok orait.|Work must not start until you get permission.;Wet [inap long] mi kam bek.|Wait until I come back.;Stap hia [inap long] tumora.|Stay here until tomorrow.
Mi [yet] i wokim haus.|I built the house myself.;Em [yet] i tokim mi.|He told me himself.;Yu [yet] i tok olsem.|You said so yourself.
Ol i makim em [bai] em i toktok long ol.|They chose him so that he would speak for them.;Mi kam [bilong/long] toktok wantaim yu.|I came to talk with you.;Ol i bung [bilong/long] painim rot.|They met to find a way.
#
[Ol] i bin kotim em.|He was taken to court.;[Ol] i stilim kar.|The car was stolen.;[Ol] i makim nupela memba.|A new member was chosen.
Sapos gavman i bin harim, dispela hevi i [no inap] kamap.|If the government had listened, this problem would not have happened.;Sapos mi [bin] save, mi inap helpim yu.|If I had known, I could have helped you.;Sapos ol i bin kam, mi [inap] lukim ol.|If they had come, I could have seen them.
Memba i [tokaut olsem] wok bai stat long Jun.|The member announced that work will start in June.;Minista i [tok olsem] rot bai op.|The minister says that the road will open.;Gavman i [tokaut olsem] skul bai op long Mande.|The government announced that school will open on Monday.
Ripot i [soim olsem] planti skul i no gat tisa.|The report shows that many schools have no teacher.;Ripot i [soim olsem] prais i go antap.|The report shows that prices are going up.;Dispela wok i [soim olsem] ol i save.|This work shows that they know how.
[Sapos] mi save, mi inap tokim yu.|If I had known, I could have told you.;[Sapos] mi gat mani, mi inap baim.|If I had money, I could buy it.;Sapos yu askim, mi [inap] helpim yu.|If you had asked, I could have helped you.
Rot i [pas] pinis.|The road has been closed.;Haus i [bagarap] pinis.|The house has been ruined.;Stua i [op] pinis.|The store has been opened.
#
Mi [save] go long taun.|I usually go to town. (You may hear: sa);Em i stap [long] haus.|He is at home. (You may hear: lo);Haus [bilong] mi.|My house. (You may hear: blo)
[Bel] bilong en i hat.|He is angry.;[Bel] bilong mi i hevi.|I am sad.;[Bel] bilong mi i isi.|I feel calm.
[Ating] yumi ken toktok bihain.|Perhaps we can talk later.;[Ating] em i no save.|Perhaps he doesn't know.;[Ating] bai ren i pundaun.|Perhaps it will rain.
Em i tok [pilai] tasol.|He is only joking.;Em i tok [tru].|He is telling the truth.;Dispela em i tok [hait].|This is a secret.
Mi kam [nating].|I just came, for no special reason.;Em i krai [nating].|She is crying for no reason.;Mi askim [nating].|I was just asking.
Yu save pinis, [laka]?|You already know, don't you?;Em i gutpela stori, [laka]?|It's a good story, isn't it?;Yumi go nau, [laka]?|Let's go now, shall we?
#
Dispela pen i stat long [wanem taim]?|When did this pain start?;Kus i stat long [wanem taim]?|When did the cough start?;Yu kisim marasin long [wanem taim]?|When did you take the medicine?
Yu gat kus [inap long] hamas de?|For how many days have you had a cough?;Mi gat pen [inap long] tripela de.|I have had pain for three days.;Em i sik [inap long] wanpela wik.|She has been sick for a week.
Dispela em i antibaiotik, marasin [bilong] kilim ol jem.|This is an antibiotic, a medicine that kills germs.;Dispela em i marasin [bilong] kus.|This is a medicine for coughs.;Klinik em i haus [bilong] helpim ol sikman.|A clinic is a house for helping patients.
Nau yu [tokim] mi: bai yu kisim marasin olsem wanem?|Now tell me: how will you take the medicine?;Plis, [tokim] mi gen.|Please tell me again.;Bai yu kisim marasin [olsem wanem]?|How will you take the medicine?
#
Yu gat [rait long] lukim loya.|You have the right to see a lawyer.;Em i gat [rait long] toktok.|He has the right to speak.;Yu gat [rait long] askim.|You have the right to ask.
Witnes i [tok olsem] em i lukim trak.|The witness says that he saw the truck.;Em i [tok olsem] em i no stilim.|He says that he didn't steal it.;Polis i [tok olsem] em i ronowe.|The police say that he ran away.
Kampani i mas [bihainim] oda bilong kot.|The company must obey the court order.;Yumi mas [bihainim] lo.|We must obey the law.;Em i no [bihainim] oda.|He did not obey the order.
Dispela em i [rot bilong] apil.|This is how to appeal.;Dispela em i [rot bilong] painim loya.|This is how to find a lawyer.;Toktok em i [rot bilong] stretim hevi.|Talking is the way to settle a problem.
#
Putim helmet, [nogut] ston i pundaun long yu.|Wear a helmet, in case a rock falls on you.;Kisim ambrela, [nogut] ren i pundaun.|Take an umbrella, in case it rains.;Wokabaut isi, [nogut] yu pundaun.|Walk slowly, in case you fall.
Rot i stap long [plen] yet.|The road is still only a plan.;Nupela skul i stap long [plen] yet.|The new school is still only a plan.;Dispela wok i stap long plen [yet].|This work is still only a plan.
Ol papagraun i gat faipela [pesen bilong] projek.|The landowners have five percent of the project.;Gavman i gat tenpela [pesen bilong] projek.|The government has ten percent of the project.;Em i kisim tupela [pesen bilong] mani.|He gets two percent of the money.
[Paslain long] wok i stat, yumi mas toktok.|Before work starts, we must talk.;[Paslain long] yu go insait, putim helmet.|Before you go in, put on a helmet.;[Paslain long] yu kaikai, wasim han.|Before you eat, wash your hands.
#
[Bai yumi] toktok pastaim long ol hevi.|Let's talk first about the problems.;[Bai yumi] malolo liklik.|Let's rest a little.;[Bai yumi] stat nau.|Let's start now.
[Wanem samting] i hatwok tru long yupela?|What is really hard for you?;[Wanem samting] i gutpela long dispela ples?|What is good about this place?;[Wanem samting] yupela i laikim?|What would you like?
[Wanwan] i ken tokaut.|Each person can speak up.;[Wanwan] i ken askim.|Each person can ask.;Givim buk long [wanwan] man.|Give a book to each person.
Mipela i no inap [promisim] mani.|We cannot promise money.;Mi no inap [promisim] yu.|I cannot promise you.;Mipela i [no inap] mekim olgeta samting.|We cannot do everything.
`.trim().split("\n#\n").map((s,i)=>s.split("\n").map((l,g)=>l.split(";").map(x=>{
  const [t,en]=x.split("|"),m=t.match(/\[([^\]]+)\]/),alt=m[1].split("/"),q=[t.replace(m[0],"___")+"  ("+en+")",alt[0]];q.alt=alt;q.tp=t.replace(m[0],alt[0]);return q})));
DRILLS.forEach((d,i)=>{if(d.length!==UNITS[i].g.length)throw Error(`Sub-course ${i+1}: ${d.length} sets of drills for ${UNITS[i].g.length} grammar points`)});

/* Which grammar points a lesson works on. Sub-course 1 brings its points in one or two at a time, over seven lessons.
   The others introduce theirs in Lesson 1, and each later lesson goes back to one or two. */
const INTRO = {1:[0,1,9],2:[2],3:[3,4],4:[5],5:[6],6:[7],8:[8]};
// Points that sub-courses after the first save for a later lesson: index of the sub-course -> lesson -> points.
const LATE = {1:{3:[6],5:[7]},2:{4:[6]},3:{3:[7]},4:{3:[6],6:[7]}}; /* 4:{6:[7]} comparisons come in with the last lesson of Chapter Five */
const introAt = (i,n) => i?LATE[i]?.[n]:n>1?INTRO[n]:undefined;
// Points that Kapul already explains in the same lesson, so the plain version is left out there. They are still drilled. {sub-course from 0: [points]}
const SAID = {0:[0,1,2,3,4,5,7],1:[7],2:[0],4:[0,6],5:[0],8:[1],10:[2],11:[0]};
const pointsFor = (i,n) => { const G=DRILLS[i].length,L=UNITS[i].lessons.length;
  if(i===0)return INTRO[n]||(n===7?[2]:[(n*4)%G]); /* Lesson 7 has no new point and goes back to yumi and mipela. The question words are taught in Lesson 8. */
  const late=LATE[i]||{},wait=Object.entries(late).filter(([k])=>k>=n).flatMap(x=>x[1]),A=DRILLS[i].map((_,g)=>g).filter(g=>!wait.includes(g));
  if(n===1)return A;if(late[n])return late[n];
  const g=(n-2)%A.length;return L<A.length&&n-2+L<A.length?[A[g],A[n-2+L]]:[A[g]]};

// Notes from Kapul: "sub-course|theme" -> [picture, title, paragraphs, Tok Pisin example, English, optional link as [text, address]]. "core" is Lesson 1; "#2" is a second note on the same theme.
// A note appears in the lesson where its theme starts.
const NOTES = {
"1|Questions and first actions":["lookup","Questions that teach you words",["Three questions will get you more words than any list. Point at something and ask wanem dispela samting? Ask how to say something with yu tok olsem wanem long Tok Pisin? And when you miss the answer, say tokim mi gen.","People are usually pleased to be asked. Write the answer down the way it sounds: that is how Tok Pisin is spelled."],"Wanem dispela samting?","What is this?"],
"2|Drinks and flavours":["back","Where did -pela go?",["Three groups are worth knowing. These always keep -pela after i: bikpela, longpela, sotpela, nupela, olpela, yangpela, blupela and braunpela.","These can go either way: blak, wait, ret, grin, yelo, hat, kol, klin, nais and pat. You will hear both wara i kol and wara i kolpela.","These never have it after i: doti, drai, hevi, isi and klia. Gut is a special case. Food is gutpela, but a person who is well is stap gut."],"Kaikai i gutpela. Mi stap gut.","The food is good. I am well."],
"5|At school":["point","Is stap the word for \"is\"?",["Mostly, no. Stap means to stay, to live or to be somewhere: em i stap long haus.","But it can also link a person or thing to a state, usually one that is true for now and could change. Klos i stap klin: the clothes are clean, at least today. Em i stap bos: he is in charge at the moment.","Don't use it for what something simply is. A dog is always a dog, so say em i dok."],"Klos i stap klin.","The clothes are clean."],
"5|At church":["sit","Church in Papua New Guinea",["Most Papua New Guineans are Christian, and church has a big role in community life. There are Catholic, Lutheran, United, Anglican, Seventh-day Adventist, Pentecostal and many other churches. They also run many of the country's schools and health centres.","A Catholic priest is a pater. In many other churches the minister is a pasto. Meetings often open with a prayer, so listen for yumi beten."],"Yumi beten.","Let us pray."],
"1|core":["point","Small words, many jobs",["Tok Pisin gets by with fewer words than English, so each one works harder. You will often see one word with several English meanings beside it. Don't try to learn them all at once. Learn the first, and let the others come as you meet them."],"Nem bilong mi Kapul. Mi bilong Papua Niugini.","My name is Kapul. I am from Papua New Guinea."],
"1|We, you all, and good manners":["wave","Two ways to say \"we\"",["English has one word for \"we\". Tok Pisin has two, and mixing them up changes the meaning.","Yumi is yu + mi: you and me. The person you are talking to is included. Mipela is mi + pela: me and my group, but not you. Before you say \"we\", ask yourself: is the person in front of me part of it?","You will also see a little word, i, after mipela. Lesson 4 explains it."],"Yumi orait. Mipela i orait.","We are all right (you too). We are all right (but not you)."],
"1|People, work and places":["sit","What is -pela?",["Pela comes from English \"fellow\", but today it is just an ending. It has three jobs.","It builds words for groups of people: mi becomes mipela, and yu becomes yupela. It goes on numbers when you count things: wanpela meri, tupela bebi. And it goes on many short describing words: gutpela, bikpela, nupela.","Not every describing word takes it. Sik and orait never do. So learn each word in the form you meet it."],"Wanpela gutpela man.","One good man."],
"1|People, work and places#2":["point","What does long mean?",["Long is the busiest word in Tok Pisin. It covers in, at, on, to and from, and the rest of the sentence shows which one is meant. Mi wok long Lae is \"I work in Lae\". Mi go long Lae is \"I go to Lae\".","It is not the same as bilong. Long is about where. Bilong is about whose, or where someone is from. And it has nothing to do with English \"long\", which is longpela."],"Mi wok long ples.","I work in the village."],
"1|Em i, ol i: talking about others":["head","The little word i",["When you talk about someone else, put i between the person and what you say about them: em i kam, ol i slip. Do the same after a name or a thing: Mike i kam, pik i slip. It has no meaning of its own. Think of it as a signpost that says \"here comes the news\".","After mi, yu and yumi, leave it out: mi kam, yu kam, yumi kam. After mipela and yupela, put it in: mipela i kam.","People often drop it when they talk fast, so don't worry if you miss it."],"Mi kam. Em i kam. Ol i kam.","I came. She came. They came."],
"1|Em i, ol i: talking about others#2":["back","Words with a surprising past",["Pikinini comes from English \"pickaninny\", which goes back to Portuguese pequenino, \"little one\". The English word is offensive today. In Tok Pisin, pikinini is simply the everyday word for a child of any background.","Bagarap started as English \"bugger up\", but it just means broken or ruined. You can say it to anyone. Neither word is rude in Tok Pisin."],"Mi gat wanpela pikinini.","I have one child."],
"1|Places in Papua New Guinea":["walk","Finding your way around Papua New Guinea",["Mosbi (Port Moresby), on the south coast, is the capital. Lae is the second-largest city, and the main road to the Highlands starts there. Hailans is the mountainous centre. The Sepik is a great river, and the region around it in the north-west. Madang is a town on the north coast, with a sheltered harbour.","Niu Ailan and Niu Briten are large islands to the north-east. Bogenvil, further east, is an autonomous region with its own government."],"Yu bilong wanem hap bilong Papua Niugini?","Which part of Papua New Guinea are you from?"],
"1|Places in Papua New Guinea#3":["think","I, em or em i?",["I comes before an action or a description when the subject is a person or a thing (anything except mi or yu): Lae i stap long Morobe. Haus i bikpela.","When you say what something is, Tok Pisin links the two parts with em, em i or sometimes nothing at all. All three are correct. In this course we use em i: Mosbi em i bikpela siti. Kantri bilong mi em i Papua Niugini.","Em on its own means he, she or it, and it takes i like any other subject: Em i tisa. Saying your name is the one place we keep it short: Nem bilong mi Kathy."],"Goroka em i taun, na em i stap long Hailans.","Goroka is a town, and it is in the Highlands."],
"1|Places in Papua New Guinea#2":["reach","Want to, without the \"to\"",["Laik means \"want to\". Tok Pisin has no extra word for the English \"to\", so the next verb follows straight on: mi laik go, I want to go. Later you will meet laikim, with -im, which means to like or want a thing."],"Mi laik kaikai.","I want to eat."],
"1|How you feel, and describing things":["love","How to say \"I love you\"",["Laikim covers both like and love. Add tru to make it stronger. Lewa is the liver, and it works like \"heart\" in English: yu lewa bilong mi means you are my darling.","Listen out for the phrase yu lewa bilong mi in Anita, a song by the Papua New Guinean singer John Wong."],"Anita, yu lewa bilong mi.","Anita, you are my darling.",["Listen to Anita on YouTube","https://www.youtube.com/watch?v=4IigrXnCzIo"]],
"2|Numbers":["sit","Two sets of numbers",["Use the -pela numbers to count things: tupela haus. For money, the clock and dates, use the short ones: wan, tu, tri, foa, faiv, sikis, seven, et, nain, ten. So five kina is faiv kina."],"Tupela popo i faiv kina.","Two papayas are five kina."],
"2|Numbers#2":["wave","How many is yumi?",["Yumi can be two people or a whole crowd, as long as it includes the person you are talking to.","To be exact, add a number or olgeta. Yumi tupela is the two of us, yumi tripela is the three of us, and yumi olgeta is all of us.","Mipela works the same way, but leaves the listener out: mipela tupela is the two of us, but not you."],"Kaikai bilong yumi olgeta.","Food for all of us."],
"5|Comparing things":["lookup","Bigger, better, best",["To say bigger, put moa after the describing word: bikpela moa. Add long for than: bikpela moa long narapela, bigger than the other one.","For the biggest or the best, say winim olgeta, more than all the others. In everyday speech you will also hear tru: gutpela tru, very good or the best.","Olsem says two things are alike: longpela olsem papa, as tall as Dad."],"Mosbi em i bikpela siti winim olgeta.","Port Moresby is the biggest city of all."],
"8|Linking a story#3":["think","Because",["Long wanem and bikos both mean because. Put either one in front of the reason: mi no kam long wanem mi sik.","Long wanem is the older, long-established word. Bikos comes from English and is very common, especially in towns. Both are correct."],"Mipela i stap long haus bikos ren i pundaun.","We stayed at home because it was raining."],
/* Shown only on the French site (last item "fr"): French speakers expect a polite you. */
"1|We, you all, and good manners#5":["point","No tu or vous",["Tok Pisin has no polite form of you. Yu is one person and yupela is more than one, whoever you are talking to: a child, a friend or a government minister.","Politeness comes from other words instead: plis and tenkyu, a warm greeting, and respectful ways of addressing people, such as calling an older man papa or an older woman mama."],"Tenkyu tru, mama.","Thank you very much.","","fr"],
/* More notes for French speakers only. */
"1|Em i, ol i: talking about others#3":["think", "No masculine or feminine", ["Em means he, she or it. Tok Pisin has no grammatical gender: there is no le or la, and describing words never change to agree. Bikpela man, bikpela meri: big man, big woman, with the same bikpela."], "Em i tisa.", "He is a teacher. She is a teacher.", "", "fr"],
"1|People, work and places#3":["lookup", "Verbs never change", ["A Tok Pisin verb has one form. It never changes for the person: mi wok, yu wok, em i wok, ol i wok. There are no endings like je travaille, tu travailles, ils travaillent to learn."], "Mi wok. Ol i wok.", "I work. They work.", "", "fr"],
"1|Questions and first actions#2":["leaf", "No le, la, les, un or une", ["A noun can stand on its own: haus can mean a house or the house. Wanpela works like un or une, dispela like ce or cette, and ol in front of a noun marks the plural, a little like les."], "Wanpela haus. Dispela haus. Ol haus.", "A house. This house. The houses.", "", "fr"],
"1|Questions and first actions#3":["peek", "Questions keep their word order", ["A question keeps the order of a statement. Put the question word where the answer would go, as in spoken French: Yu go we? is Tu vas où ? With no question word, just let your voice rise at the end."], "Yu go we?", "Where are you going?", "", "fr"],
"1|Countries and languages#2":["sit", "One word for ne … pas", ["Tok Pisin needs only one word for a negative: put no before the verb or the description. Mi no save is je ne sais pas."], "Mi no save.", "I don't know.", "", "fr"],
"4|core#2":["climb", "Small words instead of tenses", ["Tok Pisin shows time with small words, never with verb endings. Here is how they line up with French.", "Bin: something in the past, like the passé composé or the imparfait. Mi bin go, je suis allé.", "Bai: the future. Bai mi go, j'irai.", "Pinis after the verb: finished, already done. Mi kaikai pinis, j'ai déjà mangé.", "In Chapter Five you will also meet save for a habit (mi save go, je vais d'habitude, or j'allais) and wok long for être en train de (mi wok long kaikai, je suis en train de manger)."], "Asde mi bin go long Lae. Tumora bai mi go long Madang.", "Yesterday I went to Lae. Tomorrow I will go to Madang.", "", "fr"],
"2|Eating together#3":["peek", "False friends", ["Some Tok Pisin words look French but are not. Bel is the belly, not beau. Les means tired or lazy, not the article les. Later you will meet pen, which is the English pain: douleur, not bread.", "And one true friend: save, to know, comes from Portuguese saber, a cousin of savoir."], "Mi les.", "I am tired.", "", "fr"],
"2|Eating together":["sniff","Food worth talking about",["Mumu is often called the national dish: meat, sweet potato and greens cooked slowly over hot stones in the ground, and shared. On the coast you may also meet kokoda, raw fish in lime juice and coconut milk, a dish well known in Fiji too.","Buai, betel nut, is chewed with daka and kambang, often while people sit and talk. It is a big part of social life and of market trade."],"Dispela mumu i swit moa!","This mumu is delicious!"],
"2|Eating together#2":["leaf","Two ways to be full",["Pulap means full: a bag, a bus or a house can be pulap. When you have eaten enough, it is your belly that is full: bel bilong mi i pulap."],"Bilum i pulap. Bel bilong mi i pulap.","The string bag is full. I'm full."],
"3|core":["head","Two family words to learn well",["Kandre is a general word. It covers relatives on your mother's side, such as an uncle, an aunt, a nephew or a niece, so ask if you need to know which.","Tambu means both \"forbidden\" and \"in-law\". It comes from the same Pacific root as English taboo. In many Papua New Guinean communities, people show respect to their in-laws by keeping certain rules, such as not saying their names. That is the likely link between the two meanings."],"Em i tambu bilong mi.","He is my in-law."],
"3|Village houses":["flag","Homes in Papua New Guinea",["There is no single style of house. On the coast and along big rivers, many houses stand on posts, some of them over the water. The posts keep out floods and let the air through. In the cool Highlands, traditional houses are low and often round, with thick grass roofs and a fire inside to hold the heat.","In the Sepik, the tall haus tambaran is a ceremonial house, known for its carving and painting. In the Trobriand Islands, decorated yam houses show off a good harvest. In towns you will see houses and flats much like those anywhere else."],"Haus bilong mipela i sanap antap long wara.","Our house stands over the water."],
"3|Around the village":["point","One little word: gras",["Gras means grass, but also anything that grows like it: hair, fur and feathers. Gras bilong het, \"grass of the head\", is your hair. Gras bilong dok is a dog's fur, and gras bilong pisin is a bird's feathers. A man's beard can be mausgras, \"mouth grass\"."],"Gras bilong pisin i naispela.","The bird's feathers are beautiful."],
"3|Position":["walk","When to add long",["Antap, insait and ausait can stand alone: em i stap antap, it is up there. When you say what it is on, in or outside, add long to link the noun: antap long haus, on top of the house.","Aninit, baksait, namel and arere work the same way."],"Em i stap insait. Em i stap insait long haus.","She is inside. She is inside the house."],
"4|Months":["sit","Counting Christmases",["Krismas means Christmas, and also a year of someone's age. To ask how old someone is, ask how many Christmases they have."],"Yu gat hamas krismas? Mi gat tenpela krismas.","How old are you? I am ten."]
};
const NOTE_AT = Object.keys(NOTES).map((key,id)=>{const [u,t]=key.split("#")[0].split("|"),i=u-1,l=UNITS[i].lessons.find(l=>l.parts.some(p=>p.title===t));if(t!=="core"&&!l)throw Error("No lesson for note "+key);return{key,id,i,n:t==="core"?1:l.n+1}});
