// Example sentences for every themed lesson: one "Tok Pisin|English" per line.
// Every word in a lesson's list must appear in at least one of its sentences. Practice questions are built from these.
// Add new sentences at the END of a lesson, because review ids depend on order.
const SENTENCES = [
...EARLY.sentences, // sub-courses 1 to 6: early.js
{ // 7
"Head and face":`Ai bilong mi i pen.|My eye hurts.
Dok i gat longpela yau.|The dog has long ears.
Wara i kam long nus bilong pikinini.|The child's nose is running.
Opim maus na soim mi tang.|Open your mouth and show me your tongue.
Klinim tit long moning na long nait.|Clean your teeth in the morning and at night.
Wasim pes bilong yu.|Wash your face.
Nek bilong mi i drai.|My throat is dry.
Gras bilong het i longpela.|The hair is long.
Kru bilong het i stap insait long het.|The brain is inside the head.`,
"Body":`Skin bilong en i hat.|His skin is hot.
Han bilong mi i solap.|My hand is swollen.
Mi katim pinga.|I cut my finger.
Solda na baksait bilong mi i pen.|My shoulder and back hurt.
Bros bilong en i pen taim em i kus.|His chest hurts when he coughs.
Skru bilong mi i no strong.|My knee is not strong.
Em i brukim pinga bilong lek.|He broke his toe.
Bun i bruk.|The bone is broken.
Blut i kamap long sua.|Blood is coming from the sore.
Ol i kukim lewa bilong pik.|They cooked the pig's liver.
Smok i bagarapim waitlewa.|Smoke damages the lungs.`,
"Symptoms":`Skin i les, na mi laik slip.|I feel run down, and I want to sleep.
Bel i pen, na mi traut tupela taim.|My stomach hurts, and I vomited twice.
Pikinini i gat pekpek wara.|The child has diarrhoea.
Dokta i laik testim pekpek na pispis bilong yu.|The doctor wants to test your stool and urine.
Klinim sua long sop na wara.|Clean the sore with soap and water.
Mi gat liklik kat long han.|I have a small cut on my hand.
Lek bilong en i solap.|Her leg is swollen.
Kaskas i stap long han bilong pikinini.|There is scabies on the child's hand.
Tuhat i kam daun long pes.|Sweat is running down his face.
Em i gat sotwin, em i no inap ran.|He is short of breath, he can't run.
Mi ai raun na pundaun.|I got dizzy and fell down.
Lapun i aipas na yaupas.|The old person is blind and deaf.
Em i no longlong, em i sik tasol.|He is not mad, he is just sick.
Sua i gat infeksen.|The sore is infected.
Mi mas lukim dokta.|I need to see a doctor.`,
"Illnesses":`Natnat i save karim malaria.|Mosquitoes carry malaria.
Tibi i save bagarapim waitlewa.|Tuberculosis damages the lungs.
Dokta i tok em i gat sik suga.|The doctor says she has diabetes.
Nes i lukautim sikman na sikmeri.|The nurse looks after the male and female patients.`,
"Treatment":`Klinik i op long Mande.|The clinic is open on Monday.
Aidpos i stap long ples.|The aid post is in the village.
Baim marasin long haus marasin.|Buy the medicine at the pharmacy.
Nes i givim sut long pikinini.|The nurse gave the child an injection.
Dokta i givim mi ol tablet.|The doctor gave me some tablets.
Putim plasta long kat, na bandis long bikpela sua.|Put a plaster on the cut, and a bandage on the big sore.
Dokta i sekim blut.|The doctor checked the blood.
Em i bin kisim operesen.|She had an operation.
Dispela marasin i oraitim mi.|This medicine cured me.
Mi orait gen.|I'm well again.
Helt bilong pikinini em i bikpela samting.|A child's health is an important matter.
Dispela wara i sef long dring.|This water is safe to drink.
Wasman i was long haus sik.|The guard keeps watch at the hospital.`,
"Birth and death":`Meri i gat bel.|The woman is pregnant.
Em i karim pikinini long haus sik.|She gave birth at the hospital.
Mama i givim susu long bebi.|The mother is breastfeeding the baby.
Planti kakaruk i dai long dispela sik.|Many chickens die from this disease.
Tumbuna bilong mi i dai pinis.|My grandparent is dead.
Ol i planim em long matmat.|They buried him in the cemetery.`,
"Advice words":`Yu mas malolo.|You must rest.
Yu ken go long haus nau.|You can go home now.
Yu no ken wok tude.|You must not work today.
Yu inap wokabaut?|Are you able to walk?
Sapos yu sik yet, kam bek.|If you are still sick, come back.`},
{ // 8
"Landscape":`Raunwara i stap antap long maunten.|The lake is up on the mountain.
Hetwara i stap long bikbus.|The river's source is in the deep forest.
Pukpuk i stap long maus wara.|There are crocodiles at the river mouth.
Mipela i waswas long wara kalap.|We bathed at the waterfall.
Ol i hait long hul bilong ston.|They hid in the cave.
Rat i go insait long hul.|The rat went into the hole.
Kunai i longpela moa long mi.|The tall grass is taller than me.
Trak i pas long tais.|The truck is stuck in the swamp.
Maunten paia i pairap.|The volcano erupted.
Planti pis i stap long rip.|There are many fish on the reef.
Si i bikpela tude.|The sea is rough today.
Digim baret bilong wara.|Dig a ditch for the water.`,
"Spirits and enemies":`Ol i tok masalai i stap long dispela wara.|They say a spirit lives in this river.
Em i pret long tewel bilong man i dai pinis.|He is afraid of the dead man's spirit.
Ol i tok sanguma i kamapim dispela sik.|They say sorcery caused this illness.
Bipo ol i pret long posin.|In the past they were afraid of sorcery.
Birua i kam long nait.|The enemy came at night.
Polis i kisim stilman.|The police caught the thief.
Pait i bringim trabel long ples.|The fight brought trouble to the village.`,
"Hunting and fishing":`Em i sutim pisin long bunara.|He shot a bird with a bow.
Ol i ronim welpik na tromoi spia.|They chased the wild pig and threw a spear.
Ol i kisim pis long supsup.|They catch fish with a pronged spear.
Putim umben long wara.|Put the net in the water.
Putim kaikai long huk.|Put food on the hook.
Kapul i pas long trep.|The cuscus is caught in the trap.
Ol i kilim i dai tupela pik.|They killed two pigs.
Em i kilim snek long stik.|He hit the snake with a stick.
Pik i ronowe na hait long bus.|The pig ran away and hid in the bush.`,
"What people do in stories":`Mi tingim ples bilong mi.|I think of my village.
Mi lusim tingting long nem bilong en.|I forgot his name.
Em i lukluk long mi na lap.|She looked at me and laughed.
Bebi i krai.|The baby is crying.
Long nait mi driman long tumbuna.|At night I dreamed about my ancestors.
Husat i stilim mani?|Who stole the money?
Em i giamanim mipela.|He deceived us.
Rat i trikim pusi.|The rat tricked the cat.
Dok i pretim ol pikinini.|The dog frightened the children.
Singautim ol lain i kam.|Call the group to come.
Mi save long dispela man.|I know this man.
Em i kirap nogut taim em i lukim snek.|She was startled when she saw the snake.
Kirapim pikinini, skul i stat.|Wake the child, school is starting.
Dok bilong mi i lus.|My dog is lost.`,
"Feelings":`Em i sem long toktok.|He is too shy to talk.
Mama i amamas nogut tru.|Mother is overjoyed.
Papa i kros long mi.|Father is angry with me.
Mi pilim sori long em.|I feel sorry for her.
Tarangu, em i no gat famili.|Poor thing, he has no family.`,
"Linking a story":`Bihain long kaikai mipela i slip.|After the meal we slept.
Mi no kam long wanem mi sik.|I didn't come because I was sick.
Mipela i stap long haus bikos ren i pundaun.|We stayed at home because it was raining.
Wasim han paslain long kaikai.|Wash your hands before the meal.
Ren i kam, olsem na mipela i stap long haus.|It rained, so we stayed at home.
Mipela i wokabaut inap long tudak.|We walked until dark.
Em nau! Yu save pinis.|That's it! Now you know.
Em i pret nogut tru.|He is terribly afraid.
Tok bilong yu i tru tumas.|What you say is very true.
Lapun i tokim mipela wanpela tumbuna stori.|The old man told us a legend.`},
{ // 9
"Giving a view":`Mi ting em bai kam.|I think he will come.
Bilip bilong en i strong.|Her faith is strong.
Mi no bilipim dispela stori.|I don't believe this story.
Mi agri long tingting bilong yu.|I agree with your idea.
Sampela i no wanbel long dispela senis.|Some disagree with this change.
Mi askim long mani, na ol i tok nogat.|I asked for money, and they refused.
Em i tok strong olsem skul i mas op.|He insisted that the school must open.
Siaman i tok klia long dispela wok.|The chairman explained this work clearly.
Tenkyu, nau mi klia.|Thank you, now I understand.
Wanem em i as tingting bilong yu?|What is your main idea?
Yu gat rait long toktok.|You have a right to speak.
Mi no save long dispela hap tok.|I don't know this phrase.`,
"Linking an argument":`Mi no kam, long wanem mi sik.|I didn't come, because I was sick.
Em i amamas bikos em i win.|She is happy because she won.
Maski em i dia, mi laik baim.|Although it is expensive, I want to buy it.
Em i wokabaut olsem papa bilong en.|He walks like his father.
Mekim kain olsem.|Do it like this.
Long dispela as, mi no wanbel.|For this reason, I don't agree.
Long narapela sait, bris bai helpim ol pipel.|On the other hand, the bridge will help people.
Em i pinis bilong tok bilong mi.|That is the conclusion of my talk.`,
"Comparing and judging":`Dispela tim i winim mipela.|This team beat us.
Tupela pikinini i wanmak.|The two children are the same size.
Mi laik save moa yet.|I want to know even more.
Dispela wok i hat.|This job is hard.
Skul i impoten tru.|School is very important.
Graun em i bikpela samting long mipela.|Land is an important matter to us.
Wanpela samting i rong.|Something is wrong.
Em i kros long samting nating.|He is angry about something unimportant.
Yu laikim wanem kain musik?|What kind of music do you like?
Maket i gat kain kain kaikai.|The market has all kinds of food.
Nupela rot i gutpela moa.|The new road is better.
Sik i kamap nogut moa.|The illness got worse.`,
"Custom and society":`Dispela em i kastam bilong mipela.|This is our custom.
Yumi mas strongim pasin tumbuna na kalsa.|We must strengthen ancestral custom and culture.
Em i gutpela pasin long helpim ol lapun.|It is good behaviour to help old people.
Stil em i pasin nogut.|Stealing is bad behaviour.
Laip long taun i hat.|Life in town is hard.
Planti yut i no gat wok.|Many young people have no work.
Maniman i mas helpim rabisman.|The rich man must help the poor man.
Em i stap long rabis haus.|He lives in a poor house.
Ol raskol i stilim kar.|The criminals stole a car.
Em i spak na pait.|He got drunk and fought.
Drag i bagarapim ol yangpela.|Drugs ruin young people.
Wantok sistem i helpim planti pipel.|The wantok system helps many people.`,
"Education and media":`Edukesen i opim rot long wok.|Education opens the way to work.
Em i pinisim haiskul na go long yunivesiti.|She finished high school and went to university.
Tisa i skulim ol pikinini.|The teacher teaches the children.
Saveman i raitim buk.|The expert wrote a book.
Ples i no gat intanet.|The village has no internet.
Mobail fon i dia.|Mobile phones are expensive.
Ol yangpela i putim video long sosel midia.|Young people put videos on social media.`,
"Working for change":`Wokbung i strongim komuniti.|Working together strengthens the community.
Yumi mas bung wantaim.|We must unite.
Mipela i sapotim dispela tingting.|We support this idea.
Soim mi rot.|Show me the way.
Yusim dispela tul.|Use this tool.
Siaman i stiaim miting.|The chairman steers the meeting.
Ples i no gat pawa.|The village has no electricity.
Em i no gat strong bilong wok.|He has no strength to work.
Memba i mekim tok promis.|The member made a promise.
Ol meri i pait long rait bilong ol.|The women fight for their rights.
Stua i daunim prais.|The store lowered the price.`},
{ // 10
"Land and groups":`Papa bilong graun i no wanbel.|The landowner does not agree.
Mi gat liklik hap graun.|I have a small plot of land.
Wara em i boda namel long tupela klen.|The river is the border between two clans.
No ken go long ples tambu.|Don't go to the sacred place.
Tupela traib i sekan.|The two tribes made peace.
Hauslain bilong mipela i stap long maunten.|Our hamlet is on the mountain.
Kampani i mas save long pasin bilong graun.|The company must know about land custom.
Dispela em i tumbuna graun bilong mipela.|This is our ancestral land.`,
"Leaders and officials":`Hetman i toktok pastaim.|The head man speaks first.
Kaunsila i makim ples long kaunsil.|The councillor represents the village on the council.
Siaman i opim miting, na sekreteri i raitim tok.|The chairman opens the meeting, and the secretary writes down what is said.
Tresara i lukautim mani bilong komiti.|The treasurer looks after the committee's money.
Ol meri i kirapim wanpela grup.|The women started a group.
Asosiesen i helpim komuniti.|The association helps the community.
Bipo luluai na tultul i wok wantaim gavman.|In the past the village head and his official worked with the government.`,
"In the meeting":`Olgeta i vot.|Everyone voted.
Hetman i givim tok welkam.|The head man gave a speech of welcome.
Ol pikinini i mas harim tok.|Children must obey.
No ken tok bek long papa.|Don't answer back to your father.
Bung i pasim tok long wokim bris.|The meeting decided to build a bridge.
Ol lida i stretim tok namel long tupela klen.|The leaders settled the issue between the two clans.
Ol papagraun i askim strong long kompensesen.|The landowners demanded compensation.
Mi laik tok tenkyu long yupela.|I want to thank you all.
Ritim kontrak pastaim, bihain sainim.|Read the contract first, then sign it.
Agrimen i stap long Tok Inglis.|The agreement is in English.
Wanem mining bilong dispela tok?|What is the meaning of this word?`,
"Mining and projects":`Dispela main i gat gol, silva na kopa.|This mine has gold, silver and copper.
Ges projek i stat pinis.|The gas project has started.
Ol pipel i laikim developmen.|The people want development.
Bulldosa i klinim rot.|The bulldozer cleared the road.
Ol wokman i slip long kem.|The workers sleep at the camp.
Kampani i no gat laisens.|The company has no licence.
Ol i tilim roialti long ol klen.|They distribute the royalties to the clans.
Kampani i mas peim kompensesen.|The company must pay compensation.
Papagraun i gat sea long bisnis.|The landowner has a share in the business.`,
"Services":`Gavman i mas bringim sevis long ples.|The government must bring services to the village.
Wara saplai i bagarap, long wanem paip i bruk.|The water supply has failed because the pipe is broken.
Tenk i pulap long wara.|The tank is full of water.
Nupela bilding i gat jenereta.|The new building has a generator.
Yumi mas lukautim envairomen.|We must look after the environment.
No ken tromoi pipia long wara.|Don't throw rubbish in the river.
Pikinini i dring doti wara na i sik.|The child drank dirty water and got sick.
Pipia bilong main i go long wara.|Mine waste goes into the river.`,
"Disputes and peace":`Ol papagraun i blokim rot.|The landowners blocked the road.
Polis i pasim rot bihain long birua.|The police closed the road after the accident.
Vilis kot i harim kros bilong graun.|The village court heard the land dispute.
Majistret i harim tupela sait.|The magistrate heard both sides.
Ol i givim pik long belkol.|They gave pigs as a peace payment.
Ol mama i statim wok bel isi.|The mothers started the peace work.
Dispela kontrak i kamapim hevi.|This contract caused a problem.
Tupela klen i kamap wanbel.|The two clans came to agreement.
Pasin bilong bekim i no stretim hevi.|Payback does not solve the problem.`},
{ // 11
"Government":`Praim minista i makim nupela minista.|The prime minister chose a new minister.
Gavana i visitim distrik.|The governor visited the district.
Spika i opim palamen.|The speaker opened parliament.
Opisisen i no wanbel long polisi.|The opposition does not agree with the policy.
Opisa bilong dipatmen i raitim ripot.|The department's officer wrote a report.
Dispela rijon i gat planti kopi.|This region has a lot of coffee.
Lokal level gavman i lukautim rot bilong ples.|Local-level government looks after the village road.
Mama lo i strongim rait bilong ol pipel.|The constitution strengthens people's rights.
Long de bilong independens ol i litimapim plak.|On Independence Day they raise the flag.
Mi kisim visa long embasi.|I got a visa at the embassy.`,
"Elections":`Dispela pati i gat planti kandidet.|This party has many candidates.
Kempen i stat pinis.|The campaign has started.
Putim pepa long bokis vot.|Put the paper in the ballot box.
Husat bai yu votim?|Who will you vote for?
Em i winim ileksen.|She won the election.
Long mun Jun ol pipel bai makim memba.|In June the people will choose a member.`,
"Money and the economy":`Wokman i save peim takis.|Workers pay tax.
Mi putim mani long benk.|I deposited money in the bank.
Ekonomi i no strong.|The economy is not strong.
Gavman i givim tupela milien kina.|The government gave two million kina.
Tenpela pesen i no gat wok.|Ten percent have no work.
Taim petrol i sot, prais i go antap.|When petrol is short, the price rises.
Sapos prais i go daun, ol fama bai wari.|If the price falls, the farmers will worry.
Wol maket i senisim prais bilong kopi.|The world market changes the price of coffee.`,
"Law and order":`Jas i tok em i gilti.|The judge said he is guilty.
Ol i kotim kampani.|They took the company to court.
Em i go long kalabus.|He went to prison.
Polis i holim pas tupela man.|The police arrested two men.
Polis i sasim em long stil.|The police charged him with stealing.
Kot i rausim dispela sas.|The court dismissed this charge.
Em i no asua bilong mi.|It is not my fault.
Witnes i givim evidens long kot.|The witness gave evidence in court.
Sapos yu brukim lo, bai yu go long kot.|If you break the law, you will go to court.
Em i no wanbel long disisen, olsem na em i apil.|He does not agree with the decision, so he is appealing.
Korapsen i bagarapim kantri.|Corruption ruins the country.
Soldia bilong ami i karim gan.|The army soldier carries a gun.`,
"News and media":`Mi harim nius long redio.|I heard the news on the radio.
Em i ritim niuspepa.|She is reading the newspaper.
Ripota i mekim intaviu wantaim minista.|The reporter did an interview with the minister.
Ol i ripotim birua long polis.|They reported the accident to the police.
Gavana i givim stetmen.|The governor gave a statement.
Program i kamap long televisen.|The programme is on television.
Lukim websait bilong kampani.|Look at the company's website.`,
"Events and disasters":`Tait em i bikpela birua.|The flood is a disaster.
Graun i bruk na karamapim rot.|There was a landslide, and it covered the road.
Bikpela san i bagarapim ol gaden.|The drought ruined the gardens.
Long taim hangre ol i kisim rais.|In the food shortage they received rice.
Sunami i bagarapim ples long nambis.|The tsunami destroyed the village on the coast.
Saiklon i rausim ruf.|The cyclone took off the roof.
Planti famili i slip long kea senta.|Many families are sleeping at the care centre.
Ol soldia i mekim wok helpim.|The soldiers are doing relief work.
Ol tisa i straik.|The teachers are on strike.
Ol sumatin i mekim protes.|The students held a protest.
Olpela bom i stap yet long graun.|An old bomb is still in the ground.`,
"Reporting change":`Nupela main bai kamapim wok.|The new mine will create jobs.
Lo i banisim ol pikinini.|The law protects children.
Namba bilong sikman i go antap.|The number of patients is rising.
Bikpela senis i kamap.|A big change is happening.
Ol nes i singaut long moa mani.|The nurses are calling for more money.
Minista i tok long helt.|The minister talked about health.
Memba i tok olsem wok i pinis.|The member said that the work is finished.
Ripot i soim olsem planti skul i pas.|The report shows that many schools are closed.
Ol papagraun i tok nogat long projek.|The landowners rejected the project.`},
{ // 12
"Emotions in the belly":`Mi bel gut nau.|I'm content now.
Em i bel nogut long tok bilong mi.|He is upset by what I said.
Ol i bel kaskas long mani bilong en.|They are jealous of his money.
Stilman i tanim bel na givim bek mani.|The thief had a change of heart and gave back the money.
Tok bilong lida i kirapim bel bilong ol.|The leader's words stirred them up.
Bel i kirap taim mi harim singsing.|I feel stirred when I hear the singing.
Dispela man i givim bel long meri.|This man made the woman pregnant.
Mi gat tupela tingting long dispela wok.|I'm in two minds about this job.
Bihain long toktok em i kisim bel isi.|After the talk he found peace.`,
"Kinds of talk":`Em i tok win tasol, i no tru.|It's only a rumour, it's not true.
No ken tok baksait long wanwok.|Don't gossip about your workmate.
Ol i tok bilas long em.|They mocked him.
Em i spak na tok nogut.|He got drunk and swore.
Mama i tok kros long mi.|Mother scolded me.
Em i tok giaman long polis.|He lied to the police.
Tok tru, yu kisim mani?|Tell the truth, did you take the money?
Mi laik tok stret long yu.|I want to speak plainly to you.
Tok isi, bebi i slip.|Speak softly, the baby is asleep.
Dokta i givim tok lukaut long malaria.|The doctor gave a warning about malaria.
Mi tok sori long yu.|I apologise to you.
Husat inap tanim tok?|Who can interpret?
As bilong tok em i graun.|The point of the discussion is land.
Olgeta i wanbel, na tok i dai.|Everyone agreed, and the matter was closed.`,
"Character":`Dispela mangi i bikhet.|This boy is disobedient.
Em i bikmaus na i no save harim narapela.|He is loud and doesn't listen to others.
No ken hambak long rot.|Don't fool about on the road.
Lesman i slip long haus.|The lazy man sleeps at home.
Mi man nating, mi no gat mani.|I'm a nobody, I have no money.
Em i man bilong toktok, i no man bilong wok.|He is a talker, not a hard worker.
Papa i strongnek, em i no senisim tingting.|Father is stiff-necked, he doesn't change his mind.
Em i jeles long brata bilong en.|He is jealous of his brother.
Mi mangal long kar bilong yu.|I long for your car.
Mama i gat pasin isi.|Mother has gentle ways.
Em i ting em i save tumas.|He thinks he knows everything.`,
"Fast speech":`Mi sa wok lo taun.|I work in town.
Em haus blo mi.|That's my house.
Mipla go nau.|We're going now.
Yupla go we?|Where are you all going?
Disla kar i bagarap.|This car is broken.
Wanpla man i kam.|A man came.
Em i tok osem.|He said it like that.`,
"Everyday expressions":`Em tasol, tenkyu.|That's all, thank you.
Olaman, pis i bikpela!|Wow, the fish is big!
Yu bilong Lae, laka?|You're from Lae, right?
Dispela man ya em i tisa.|This man here is a teacher.
No wari, mi ken wet.|No worries, I can wait.
Sori tru, mi let.|Very sorry, I'm late.
Larim i stap, bai mi stretim.|Leave it alone, I'll fix it.
Maski long en, yumi go.|Never mind about it, let's go.
Sapos yu no inap kam, i orait.|If you can't come, it's fine.
I no samting, em i liklik kat.|It's nothing, it's a small cut.
Ol i raun nambaut.|They are wandering here and there.`,
"Size and degree":`Traipela pik i kam!|A huge pig is coming!
Wara i kol tru.|The water is very cold.
Givim mi liklik tasol.|Give me only a little.
Ol i stilim olgeta samting.|They stole everything.
Em i kros nating nating.|He is angry for no reason at all.`}
];
SENTENCES.push(...SPECIAL.sentences);
/* Build the lessons. Each theme's sentences are lined up in order, then cut into lessons of about 15 words,
   at the edge of a theme where possible. A lesson can hold two short themes. Lesson 1 is topped up to about 15 words from the first theme.
   Sub-course 1 is laid out by hand, one theme to a lesson. */
const hasWord=(s,w)=>{const m=new RegExp("(^|[^A-Za-z])("+w+")(?![A-Za-z])","i").exec(s);return m?m.index+m[1].length:-1};
UNITS.forEach((u,i)=>{
  const items=[]; // one sentence with the words it teaches
  u.groups.slice(1).forEach(([title,from,to])=>{const words=u.v.slice(from,to),lines=SENTENCES[i][title].split("\n").map(l=>l.split("|")),at={};
    words.forEach(w=>{const longer=words.map(x=>x[0]).filter(x=>x!==w[0]&&hasWord(x,w[0])>=0);
      const masked=s=>longer.reduce((t,x)=>{const p=hasWord(t,x);return p<0?t:t.slice(0,p)+"#".repeat(x.length)+t.slice(p+x.length)},s);
      const k=lines.findIndex(l=>hasWord(masked(l[0]),w[0])>=0);if(k<0)throw Error(`No sentence uses "${w[0]}" in ${title}`);
      (at[k]??=[]).push({v:w,at:hasWord(masked(lines[k][0]),w[0])})});
    lines.forEach((l,k)=>at[k]&&items.push({title,line:l,w:at[k]}))});
  const core=u.v.slice(0,12+(i?0:3));
  if(i)while(items.length&&core.length+items[0].w.length<=15){const x=items.shift();core.push(...x.w.map(y=>y.v));u.s.push(x.line)}
  let cuts;
  if(!i)cuts=items.map((x,k)=>k).filter(k=>k&&items[k].title!==items[k-1].title).concat(items.length);
  else{const N=items.length,best=[[0,[]]]; // cheapest way to cut the first e sentences into lessons
    for(let e=1;e<=N;e++){let size=0;best[e]=null;for(let b=e-1;b>=0;b--){size+=items[b].w.length;if(size>18)break;if(!best[b])continue;
      const c=best[b][0]+(size-15)**2+(e<N&&items[e].title===items[e-1].title?6:0);if(!best[e]||c<best[e][0])best[e]=[c,[...best[b][1],e]]}}
    cuts=best[N][1]}
  u.core=core.length;u.v=core;let b=0;
  u.lessons=cuts.map((e,n)=>{const part=items.slice(b,e);b=e;const from=u.v.length,parts=[],gaps=[];
    part.forEach((x,k)=>{if(parts.at(-1)?.title!==x.title)parts.push({title:x.title,from:u.v.length});x.w.forEach(y=>{u.v.push(y.v);gaps.push({line:k,at:y.at,len:y.v[0].length,v:y.v})});parts.at(-1).to=u.v.length});
    const words=u.v.slice(from),lines=part.map(x=>x.line);
    gaps.forEach((g,j)=>{const [tp,en]=lines[g.line],w=g.v,wrong=[];for(let d=1;d<words.length&&wrong.length<2;d++){const x=words[(j+d)%words.length];if(x[1]!==w[1]&&hasWord(tp,x[0])<0)wrong.push(x[0])}
      g.q=[tp.slice(0,g.at)+"___"+tp.slice(g.at+g.len)+"  ("+en+")",w[0],wrong[0],wrong[1],tp]});
    return{title:parts.map(p=>p.title).join(" + "),parts,from,to:u.v.length,lines,gaps,n:n+1}})});
