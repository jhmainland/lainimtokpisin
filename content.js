// Lainim Tok Pisin: all fixed course and exam content. Edit here; the app reads it.
// Multiple choice: [question, correct answer, wrong, wrong, explanation]. The app shuffles the options.
// Translate items: [English prompt, [accepted answers, lower case, no punctuation]].
// Item ids used by the review desk come from position (u1-v0 = unit 1, first word), so add new items at the END of a list.

const LEVELS = [
  { n: 1, cefr: "A1", name: "Level 1", can: "Handle greetings, prices, family, places and simple plans." },
  { n: 2, cefr: "A2", name: "Level 2", can: "Manage travel, health and daily routines, and tell a story in order." },
  { n: 3, cefr: "B1", name: "Level 3", can: "Argue a view, follow news and meetings, and shift register." }
];

const UNITS = [
{ lv: 1, tp: "Gude! Yu husat?", en: "Meeting people",
  g: [
    ["There is no word for \"is\", \"am\" or \"are\". Put the two parts side by side.", "Mi Kapul.", "I am Kapul."],
    ["Many small words have more than one meaning. Bilong can be \"of\", \"from\" or \"for\". Long, which you will meet soon, can be \"in\", \"at\", \"on\", \"to\" or \"from\". Let the rest of the sentence tell you.", "Nem bilong mi Kathy. Mi bilong Ostrelia.", "My name is Kathy. I am from Australia."],
    ["There are two words for \"we\". Yumi includes the person you are talking to. Mipela leaves them out.", "Yumi orait. Mipela i sik.", "We are all right (you and I). We are sick (not you)."],
    ["The ending -pela goes on numbers, on many describing words and on mipela and yupela. It never stands alone.", "Tupela bikpela ples.", "Two big villages."],
    ["Long covers in, at, on, to and from.", "Mi wok long Lae.", "I work in Lae."],
    ["After em, ol, a name or a noun, put i before what you say about them. Leave it out after mi, yu and yumi.", "Em i tisa. Ol i kam. Mi tisa.", "She is a teacher. They are coming. I am a teacher."],
    ["Put no before the verb or description to make a negative.", "Em i no kam. Mi no tisa.", "He didn't come. I'm not a teacher."],
    ["Laik before a verb means want to. There is no word for the English \"to\": the next verb follows straight on.", "Mi laik go.", "I want to go."],
    ["Question words can stay where the answer would go. Moving them to the front adds emphasis.", "Haus bilong yu i stap we?", "Where is your house?"]
  ],
  v: [["gude","hello"],["mi","I, me"],["yu","you (one person)"],["em","he, she, it"],["ol","they; also marks plurals"],["nem","name"],["bilong","of, from, for"],["wanem","what, which"],["kapul","cuscus, tree kangaroo"],["orait","all right, okay"],["yu orait","are you all right?"],["nem bilong yu wanem","what is your name?"],["na","and"],["tenkyu","thank you"],["lukim yu","see you"]],
  d: [["A","Gude! Yu orait?","Hello! Are you all right?"],["B","Mi orait, tenkyu. Na yu?","I'm all right, thank you. And you?"],["A","Mi orait. Nem bilong yu wanem?","I'm all right. What is your name?"],["B","Nem bilong mi Kathy. Na yu?","My name is Kathy. And you?"],["A","Nem bilong mi Mike.","My name is Mike."],["B","Na nem bilong kapul wanem?","And what is the tree kangaroo's name?"],["A","Nem bilong em Kapul!","His name is Kapul!"],["B","Lukim yu, Mike!","See you, Mike!"]],
  x: [["Complete: Nem ___ mi Kathy. (My name is Kathy.)","bilong","wanem","na","Bilong links the name to its owner: name of me."],
      ["Nem bilong kapul wanem?","Nem bilong em Kapul.","Nem bilong yu Kapul.","Nem bilong mi Kathy.","The question asks about the tree kangaroo, so the answer uses em, he."],
      ["How do you say \"I am all right\"?","Mi orait.","Yu orait?","Mi bilong orait.","There is no word for \"am\"."]],
  t: [["What is your name?",["nem bilong yu wanem","wanem nem bilong yu","husat nem bilong yu"]],["His name is Mike.",["nem bilong em mike","nem bilong em i mike"]]],
  w: "" },

{ lv: 1, tp: "Long maket", en: "At the market",
  g: [
    ["Numbers and many adjectives take -pela before a noun. It comes from English \"fellow\".", "Tripela banana.", "Three bananas."],
    ["I gat means \"there is\" or \"there are\".", "I gat planti kumu long maket.", "There are lots of greens at the market."],
    ["Hamas asks how much or how many.", "Hamas long kaukau?", "How much is the sweet potato?"],
    ["After a negative question, yes agrees with the negative, so it means \"no, I don't\".","Yu no laik kopi? Yes, mi no laik.","Don't you want coffee? No, I don't."]
  ],
  v: [["maket","market"],["kina","kina, the currency"],["toea","toea, one hundredth of a kina"],["kaukau","sweet potato"],["buai","betel nut"],["kumu","leafy greens"],["popo","papaya"],["hip","heap, pile"],["baim","to buy, to pay"],["salim","to sell, to send"],["mani","money"],["stua","store, shop"]],
  d: [["A","Moning! Hamas long kaukau?","Good morning! How much is the sweet potato?"],["B","Wanpela hip i faiv kina.","One heap is five kina."],["A","Na popo?","And the papaya?"],["B","Popo i tu kina.","The papaya is two kina."],["A","Orait, mi laik baim wanpela hip kaukau na tupela popo.","All right, I want to buy one heap of sweet potato and two papayas."],["B","Em i nain kina olgeta.","That's nine kina altogether."]],
  x: [["Which means \"three pineapples\"?","tripela painap","painap tripela","tripela bilong painap","The number, with -pela, comes before the noun."],
      ["Which means \"There are many people at the market\"?","I gat planti man long maket.","Planti man i baim maket.","Maket i bilong planti man.","I gat states that something exists or is present."],
      ["At the market: Meri i salim kumu. What is she doing?","Selling greens","Buying greens","Cooking greens","Salim covers sell and send. Buying is baim."]],
  t: [["How much is this?",["hamas long dispela","dispela i hamas","dispela hamas","hamas long dispela samting"]],["I want to buy two coconuts.",["mi laik baim tupela kokonas","mi laik baim tupela kulau"]]],
  w: "Write a short market conversation: greet the seller, ask two prices, say what you want and pay." },

{ lv: 1, tp: "Famili na ples", en: "Family and home",
  g: [
    ["Bilong links a thing to its owner: thing first, owner second.", "Haus bilong papa.", "Father's house."],
    ["Long covers in, at, on, to and from. Context tells you which.", "Mi stap long Goroka.", "I live in Goroka."],
    ["For exact positions, add a word before long.", "Dok i stap aninit long haus.", "The dog is under the house."],
    ["We asks \"where\", and it usually comes last.", "Yu stap we?", "Where are you?"]
  ],
  v: [["papa","father"],["mama","mother"],["brata","brother; for some speakers, a sibling of the same sex"],["susa","sister; for some speakers, a sibling of the opposite sex"],["tumbuna","grandparent, ancestor, grandchild"],["kandre","relative on the mother's side: uncle, aunt, nephew or niece"],["famili","family"],["tambu","in-law; forbidden, sacred"],["gaden","food garden"],["insait long","inside"],["antap long","on top of"],["klostu long","near"]],
  d: [["A","Famili bilong yu i stap we?","Where is your family?"],["B","Papa na mama i stap long ples. Mi stap long Lae.","My father and mother are in the village. I live in Lae."],["A","Yu gat hamas pikinini?","How many children do you have?"],["B","Mi gat tripela: tupela meri na wanpela man.","I have three: two girls and a boy."],["A","Haus bilong yu i stap klostu long maket?","Is your house near the market?"],["B","Nogat, em i stap longwe liklik.","No, it's a little far."]],
  x: [["Which means \"my mother's garden\"?","gaden bilong mama bilong mi","mama bilong gaden bilong mi","mi bilong gaden bilong mama","Thing first, then owner, then the owner's owner."],
      ["Which means \"The dog is under the house\"?","Dok i stap aninit long haus.","Dok i stap antap long haus.","Dok i stap insait long haus.","Aninit long is under, antap long is on top of, insait long is inside."],
      ["Someone asks: Yu stap we? What do they want to know?","Where you are","How you are","Who you are with","We means where. How are you is Yu stap gut?"]],
  t: [["My father's house is big.",["haus bilong papa bilong mi i bikpela","haus bilong papa i bikpela"]],["They live in Madang.",["ol i stap long madang","ol i sindaun long madang","ol i save stap long madang"]]],
  w: "Describe your family and home: who is in it, where they live, and where your house is." },

{ lv: 1, tp: "Asde, nau, tumora", en: "Yesterday, now, tomorrow",
  g: [
    ["Bin before the verb marks the past. Leave it out when the time is already clear.", "Mi bin go long taun asde.", "I went to town yesterday."],
    ["Bai marks the future. It can come before or after the subject.", "Tumora bai mi kam.", "I will come tomorrow."],
    ["Pinis after the verb says the action is complete.", "Mi kaikai pinis.", "I have already eaten."],
    ["No plus yet means not yet.", "Em i no kam yet.", "He hasn't come yet."]
  ],
  v: [["asde","yesterday"],["taim","time, when"],["tumora","tomorrow"],["nau","now"],["moning","morning"],["apinun","afternoon"],["nait","night"],["wik","week"],["mun","month, moon"],["yia","year"],["pastaim","first, beforehand"],["bihain","later, afterwards"]],
  d: [["A","Asde yu bin mekim wanem?","What did you do yesterday?"],["B","Mi bin go long gaden na planim taro.","I went to the garden and planted taro."],["A","Na tumora?","And tomorrow?"],["B","Tumora bai mi stretim haus.","Tomorrow I will fix up the house."],["A","Yu kaikai pinis?","Have you eaten?"],["B","Nogat, mi no kaikai yet.","No, I haven't eaten yet."]],
  x: [["Which sentence is about tomorrow?","Bai mi go long Goroka.","Mi bin go long Goroka.","Mi go pinis long Goroka.","Bai marks the future, bin the past, pinis completion."],
      ["Bas i go pinis. What has happened?","The bus has left.","The bus is about to leave.","The bus never left.","Pinis marks a completed action."],
      ["Which means \"He hasn't come yet\"?","Em i no kam yet.","Em i kam no yet.","Em i kam pinis.","No goes before the verb and yet comes at the end."]],
  t: [["I saw him yesterday.",["mi bin lukim em asde","asde mi bin lukim em","mi lukim em asde","asde mi lukim em"]],["We (not you) will come tomorrow.",["tumora bai mipela i kam","bai mipela i kam tumora","mipela bai i kam tumora","mipela bai kam tumora","tumora mipela bai kam","tumora bai mipela kam","bai mipela kam tumora"]]],
  w: "Write about your week: two things you did, one thing you have not done yet, and two plans." },

{ lv: 2, tp: "Olgeta de", en: "Daily life",
  g: [
    ["Save before a verb marks a habit. On its own it still means know.", "Mi save kirap long sikis klok.", "I usually get up at six o'clock."],
    ["Wok long before a verb marks something in progress.", "Em i wok long kukim kaikai.", "She is cooking food."],
    ["I stap after the verb also shows that an action is going on.", "Ol i toktok i stap.", "They are talking."],
    ["Oltaim means always, sampela taim means sometimes.", "Oltaim em i save karim wara.", "He always carries water."]
  ],
  v: [["kirap","to get up, to start"],["waswas","to wash, to bathe"],["kukim","to cook, to burn"],["wokim","to make, to build"],["paia","fire"],["malolo","to rest"],["pilai","to play"],["harim","to hear, to listen"],["raitim","to write"],["olgeta de","every day"],["oltaim","always"],["sampela taim","sometimes"]],
  d: [["A","Long moning yu save mekim wanem?","What do you usually do in the morning?"],["B","Mi save kirap long sikis klok na wokim paia.","I get up at six and make a fire."],["A","Na pikinini bilong yu?","And your child?"],["B","Nau em i wok long waswas. Bihain em i save wokabaut i go long skul.","Right now he's washing. Afterwards he walks to school."],["A","Long apinun em i save helpim yu?","Does he help you in the afternoon?"],["B","Yes, oltaim em i save karim wara.","Yes, he always carries water."]],
  x: [["Which means \"I am writing a letter now\"?","Mi wok long raitim pas.","Mi save raitim pas.","Mi raitim pas pinis.","Wok long marks an action in progress. Save is habit, pinis is completed."],
      ["Em i save dring kopi. What does this usually mean?","He drinks coffee regularly.","He is drinking coffee right now.","He has finished his coffee.","Save before a verb marks a habit."],
      ["Ol i pilai i stap. What are they doing?","They are playing.","They have stopped playing.","They want to play.","I stap after the verb shows the action is going on."]],
  t: [["She always works in the garden.",["em i save wok long gaden oltaim","oltaim em i save wok long gaden","em i wok long gaden oltaim"]],["What are you doing? (to one person)",["yu wok long mekim wanem","yu mekim wanem","yu mekim wanem i stap","yu wokim wanem"]]],
  w: "Compare a normal working day with what is happening around you right now. Use save and wok long." },

{ lv: 2, tp: "Long rot", en: "Getting around",
  g: [
    ["Remember transitive verbs: when something is acted on, the verb usually ends in -im.", "Mi brukim glas.", "I broke the glass."],
    ["The same root without -im describes what happened to the thing.", "Glas i bruk.", "The glass broke."],
    ["Add i kam for movement towards you, i go for movement away.", "Kisim bilum i kam.", "Bring the string bag."],
    ["Han sut is the right hand, han kais the left.", "Tanim long han kais.", "Turn left."]
  ],
  v: [["rot","road, way"],["bris","bridge"],["PMV","public minibus or truck"],["draiva","driver"],["bagarap","broken, ruined"],["stretim","to fix, to straighten"],["karim","to carry"],["kisim","to get, to take"],["tanim","to turn"],["stret","straight, correct"],["longwe","far"],["haus sik","hospital, clinic"]],
  d: [["A","Plis, haus sik i stap we?","Please, where is the hospital?"],["B","Yu go stret, kamap long bris, na tanim long han sut.","Go straight, get to the bridge and turn right."],["A","Em i longwe?","Is it far?"],["B","Nogat, klostu tasol. Tasol kar bilong yu i bagarap.","No, just nearby. But your car is broken."],["A","Yes, mi laik painim man bilong stretim kar.","Yes, I want to find someone to fix the car."],["B","Orait, bai mi kisim brata bilong mi i kam.","All right, I'll bring my brother."]],
  x: [["Which means \"Bring the water here\"?","Kisim wara i kam.","Kisim wara i go.","Wara i kisim i kam.","I kam shows movement towards the speaker."],
      ["The window broke by itself. Which fits?","Windo i bruk.","Windo i brukim.","Brukim windo.","Without -im, the verb describes the state of the thing."],
      ["Tanim long han kais. Which way do you go?","Left","Right","Back","Han kais is left, han sut is right."]],
  t: [["He fixed my car.",["em i stretim kar bilong mi","em i bin stretim kar bilong mi","em i stretim kar bilong mi pinis","em i stretim pinis kar bilong mi","em i fiksim kar bilong mi","em i bin fiksim kar bilong mi"]],["Take this book to the teacher.",["kisim dispela buk i go long tisa","karim dispela buk i go long tisa"]]],
  w: "A visitor is lost and their car has broken down. Give directions and explain how they can get help." },

{ lv: 2, tp: "Sik na marasin", en: "Health and advice",
  g: [
    ["Mas means must. No ken forbids.", "Yu no ken dring bia.", "You must not drink beer."],
    ["Inap means able to. No inap means cannot.", "Mi no inap wokabaut.", "I can't walk."],
    ["To say something hurts, name the body part and add i pen.", "Het bilong mi i pen.", "My head hurts."],
    ["Sapos opens an if clause. Bai usually opens the result.", "Sapos yu no malolo, bai yu sik moa.", "If you don't rest, you will get sicker."]
  ],
  v: [["sik","sick, illness"],["marasin","medicine"],["dokta","doctor"],["nes","nurse"],["het","head"],["bel","belly, seat of the emotions"],["lek","leg, foot"],["pen","pain, to hurt"],["kus","cough, a cold"],["skin i hat","to have a fever"],["natnat","mosquito"],["taunam","mosquito net"]],
  d: [["A","Wanem samting i rong?","What is wrong?"],["B","Het bilong mi i pen na skin i hat.","My head hurts and I have a fever."],["A","Dispela sik i stat long wanem taim?","When did this illness start?"],["B","Long Mande. Mi no inap slip gut long nait.","On Monday. I can't sleep well at night."],["A","Yu mas testim blut. Bihain bai mi toksave long yu.","You must have a blood test. Then I'll let you know."],["B","Orait. Mi ken wok tumora?","All right. Can I work tomorrow?"],["A","Nogat, yu mas malolo pastaim.","No, you must rest first."]],
  x: [["Which means \"You must not smoke here\"?","Yu no ken smok long hia.","Yu no save smok long hia.","Yu no laik smok long hia.","No ken forbids. No save would mean you don't usually smoke."],
      ["Em i no inap kam. What does this mean?","He cannot come.","He does not want to come.","He has not come yet.","No inap means not able. Not wanting is no laik."],
      ["Which means \"If it rains, we will stay home\"?","Sapos ren i kam, bai yumi stap long haus.","Ren i kam pinis, yumi bin stap long haus.","Tasol ren i kam, yumi stap long haus.","Sapos opens the condition and bai the result."]],
  t: [["My leg hurts.",["lek bilong mi i pen","lek bilong mi pen"]],["You must drink water. (to one person)",["yu mas dring wara"]]],
  w: "Write to a friend who is unwell. Ask about their symptoms and tell them to rest and see a nurse." },

{ lv: 2, tp: "Stori bilong bipo", en: "Telling a story",
  g: [
    ["Taim opens a when clause.", "Taim mi liklik, mi stap long ples.", "When I was small, I lived in the village."],
    ["Olsem na gives the consequence, tasol the contrast.", "Ren i pundaun, olsem na mipela i no go.", "It rained, so we didn't go."],
    ["Report speech with tok olsem.", "Em i tok olsem em bai kam bek.", "She said that she would come back."],
    ["Bilong before a verb gives a purpose.", "Ol i go long bus bilong painim pik.", "They went to the bush to look for pigs."]
  ],
  v: [["stori","story, to chat"],["lapun","old person, old"],["bus","bush, forest"],["maunten","mountain"],["solwara","sea"],["tudak","dark"],["pundaun","to fall"],["painim","to look for"],["lusim","to leave, to lose"],["pret","afraid"],["singaut","to call out"],["wanpela taim","once, one time"]],
  d: [["1","Wanpela taim tupela brata i go long bus bilong painim pik.","Once two brothers went to the bush to look for pigs."],["2","Taim tudak i kamap, tupela i lusim rot.","When it got dark, they lost the path."],["3","Liklik brata i pret na i krai.","The younger brother was afraid and cried."],["4","Bikpela brata i tok olsem, \"No ken pret. Yumi bihainim wara i go daun.\"","The older brother said, \"Don't be afraid. Let's follow the river down.\""],["5","Bihain tupela i harim dok i singaut, olsem na tupela i save ples i stap klostu.","Later they heard a dog barking, so they knew the village was near."],["6","Tupela i kamap long ples, na mama i amamas tru.","They reached the village, and their mother was very happy."]],
  x: [["Complete: Mi sik, ___ mi no go long wok.","olsem na","tasol","sapos","Staying home is the consequence, so olsem na fits."],
      ["In the story, how did the brothers know the village was close?","They heard a dog.","They saw a fire.","Their mother called.","Tupela i harim dok i singaut."],
      ["Taim em i kam, mi slip i stap. What does this mean?","When he came, I was sleeping.","After he came, I went to sleep.","He came because I was asleep.","Taim sets the moment and i stap shows the sleep was going on."]],
  t: [["She said that she is sick.",["em i tok olsem em i sik","em i tok em i sik"]],["When I was small, I lived in Lae.",["taim mi liklik mi stap long lae","taim mi liklik mi bin stap long lae","taim mi liklik yet mi stap long lae"]]],
  w: "Tell a true story about a time something went wrong. Say what happened, what people said, and how it ended." },

{ lv: 3, tp: "Tingting bilong mi", en: "Giving a view",
  g: [
    ["Ting olsem introduces an opinion.", "Mi ting olsem skul em i bikpela samting.", "I think that school is important."],
    ["Long wanem gives a reason, in the middle of a sentence.", "Mi no wanbel, long wanem dispela i no stret.", "I don't agree, because this is not right."],
    ["Compare with moa long.", "Rot i bagarap moa long bipo.", "The road is worse than before."],
    ["Maski concedes a point.", "Maski em i hatwok, yumi mas traim.", "Even though it is hard work, we must try."]
  ],
  v: [["tingting","thought, opinion"],["wanbel","to agree, in agreement"],["tok pait","argument, to debate"],["as","origin, reason, base"],["tru","true, really"],["giaman","false, to lie"],["senis","change"],["hevi","problem, heavy"],["strongim","to strengthen, to support"],["luksave","to recognise, to acknowledge"],["pasin","behaviour, custom, way"],["yangpela","young person"]],
  d: [["A","Sampela man i tok mobail fon i bagarapim pasin bilong ol yangpela.","Some people say mobile phones ruin young people's behaviour."],["B","Mi no wanbel. Fon i ken helpim ol long skul tu.","I don't agree. Phones can also help them at school."],["A","Tru, tasol planti pikinini i no save harim tok bilong papamama moa.","True, but many children no longer listen to their parents."],["B","Dispela hevi i no kamap long fon tasol. Papamama tu i mas givim taim long pikinini.","That problem doesn't come only from phones. Parents must also give time to their children."],["A","Mi luksave long tingting bilong yu.","I recognise your point of view."],["B","Yumi tupela i wanbel long wanpela samting: pikinini i mas kamap gut.","The two of us agree on one thing: children must grow up well."]],
  x: [["Maski em i lapun, em i wok strong. What does maski add?","Even though he is old","Because he is old","If he is old","Maski concedes a point that does not change the outcome."],
      ["Which means \"This road is longer than the other one\"?","Dispela rot i longpela moa long narapela.","Dispela rot i longpela na narapela tu.","Dispela rot i longpela tasol.","Comparison uses moa long."],
      ["In a meeting, mipela i wanbel means:","We agree.","We are hungry.","We are angry.","Wanbel is literally \"one belly\", so of one mind."]],
  t: [["I think this idea is good.",["mi ting olsem dispela tingting i gutpela","mi ting dispela tingting i gutpela","mi ting olsem dispela em i gutpela tingting"]],["I do not agree with you.",["mi no wanbel long yu","mi no wanbel wantaim yu","mi no wanbel long tingting bilong yu","mi no agri long yu","mi no agri wantaim yu"]]],
  w: "Should mobile phones be allowed in schools? Give your view, answer one opposing argument and conclude." },

{ lv: 3, tp: "Bung bilong komuniti", en: "The community meeting",
  g: [
    ["To say \"the people who\", put i straight after the noun. Husat i is also heard, especially in towns.", "Ol papagraun i stap long bung i tok nogat.", "The landowners who are at the meeting said no."],
    ["We opens a clause about a place.", "Dispela em i hap we kampani i laik wokim rot.", "This is the place where the company wants to build a road."],
    ["Pronouns can count: mitupela is the two of us, not you.", "Mitupela i makim ples bilong mipela.", "The two of us represent our village."],
    ["Inap long can mean until.", "Wok i no ken stat inap long yupela i kisim tok orait.", "Work must not start until you get permission."]
  ],
  v: [["papagraun","customary landowner"],["graun","land, ground"],["bung","meeting, to gather"],["toksave","notice, to inform"],["tok orait","permission, to approve"],["mausman","spokesperson"],["makim","to represent, to mark, to choose"],["lida","leader"],["kampani","company"],["bagarapim","to damage, to ruin"],["wok painimaut","investigation, research"],["wari","worry, concern"]],
  d: [["Chair","Tenkyu tru long olgeta husat i kam long dispela bung.","Many thanks to everyone who has come to this meeting."],["Mausman","Mi makim ol papagraun. Mipela i laik harim stret tingting bilong kampani.","I represent the landowners. We want to hear directly what the company thinks."],["Company","Mipela i laik wokim rot long hap i stap klostu long wara.","We want to build a road in the area near the river."],["Mausman","Mipela i save dringim dispela wara. Sapos yupela i bagarapim, husat bai stretim?","We drink this water. If you damage it, who will fix it?"],["Company","Mipela bai mekim wok painimaut pastaim na kam bek long yupela.","We will do a study first and come back to you."],["Chair","Orait. Wok i no ken stat inap long yupela i kisim tok orait.","All right. Work must not start until you get permission."]],
  x: [["What does a mausman do?","Speaks for a group","Owns the land","Takes the minutes","Maus is mouth: the person who speaks for others."],
      ["Man i makim mipela means:","the person who represents us","the person who employs us","the person who disagrees with us","Makim can mean represent."],
      ["Complete: Hap ___ ol bai wokim skul. (The place where they will build the school.)","we","husat","sapos","We introduces a clause about a place."]],
  t: [["They did not ask us (not you).",["ol i no bin askim mipela","ol i no askim mipela"]],["The woman who spoke is a leader.",["meri i toktok em i lida","meri husat i toktok em i lida","meri husat i bin toktok em i lida","meri husat i bin toktok i lida","meri i bin toktok em i lida","meri husat i bin toktok em i wanpela lida"]]],
  w: "You are the mausman for your village. Write what you will say to a company that wants to build a road on your land." },

{ lv: 3, tp: "Nius na gavman", en: "News and government",
  g: [
    ["Instead of a passive, use ol for an unnamed agent.", "Ol i bin kotim em.", "He was taken to court."],
    ["For what might have been: sapos with bin, then inap or no inap.", "Sapos gavman i bin harim, dispela hevi i no inap kamap.", "If the government had listened, this problem would not have happened."],
    ["Attribute information with i tok or i tokaut olsem.", "Memba i tokaut olsem wok bai stat long Jun.", "The member announced that work will start in June."],
    ["Reports and studies can soim olsem.", "Ripot i soim olsem planti skul i no gat tisa.", "The report shows that many schools have no teacher."]
  ],
  v: [["gavman","government"],["palamen","parliament"],["memba","member of parliament"],["ileksen","election"],["lo","law"],["kot","court"],["polis","police"],["kalabusim","to imprison, to arrest"],["tokaut","to announce, to speak out"],["ripot","report"],["baset","budget"],["tait","flood"]],
  d: [["News","Gavman i tokaut olsem bai i wokim nupela bris long provins.","The government has announced that it will build a new bridge in the province."],["News","Memba i tok wok bai stat long mun Jun.","The member says work will start in June."],["Reporter","Tasol sampela pipel i askim, mani i stap we?","But some people are asking, where is the money?"],["Memba","Baset i makim pinis mani bilong dispela wok.","The budget has already set aside money for this work."],["Reporter","Sapos ol i bin wokim bris bipo, tupela man i no inap dai long tait.","If the bridge had been built earlier, two men would not have died in the flood."],["Memba","Em i tru. Dispela hevi i mas pinis.","That is true. This problem must end."]],
  x: [["Which means \"The man was arrested\"?","Ol polis i kalabusim man.","Man i kalabusim ol polis.","Man i laik kalabusim.","Tok Pisin names an agent instead of using a passive."],
      ["Gavman i tokaut long dispela. What did the government do?","Announced it","Kept it secret","Cancelled it","Tokaut is to speak out publicly."],
      ["Sapos yu bin tokim mi, mi inap helpim yu. What does it mean?","If you had told me, I could have helped you.","If you tell me, I will help you.","When you told me, I helped you.","Sapos with bin points to something that did not happen."]],
  t: [["They are building a new school.",["ol i wok long wokim nupela skul","ol i wokim nupela skul i stap","ol i wokim nupela skul"]],["The report shows that many people have no water.",["ripot i soim olsem planti man i no gat wara","ripot i soim olsem planti pipel i no gat wara","ripot i soim olsem planti manmeri i no gat wara"]]],
  w: "Write a short radio news item about a local project. Report what the government said and one critical reaction." },

{ lv: 3, tp: "Tok bokis, tok piksa", en: "Register and imagery",
  g: [
    ["Fast speech shortens common words: save to sa, long to lo, bilong to blo. Recognise it, and write the full forms.", "Mi save go long taun. (Mi sa go lo taun.)", "I usually go to town."],
    ["Bel, the belly, carries emotion.", "Bel bilong en i hat.", "He is angry."],
    ["Ating softens a suggestion.", "Ating yumi ken toktok bihain.", "Perhaps we can talk later."],
    ["Tok combines with other words to name kinds of speech.", "Em i tok pilai tasol.", "He is only joking."]
  ],
  v: [["tok bokis","coded or hidden speech"],["tok piksa","figurative speech, imagery"],["tok pilai","joke, to joke"],["tok hait","secret"],["tok gris","flattery"],["mauswara","empty talk"],["bel hat","angry"],["bel isi","calm, at peace"],["bel hevi","sad"],["het strong","stubborn"],["ating","perhaps"],["sori","sorry, sympathy"]],
  d: [["A","Harim, yu kros long mi?","Listen, are you angry with me?"],["B","Nogat. Bel bilong mi i hevi liklik.","No. I'm a little sad."],["A","Bilong wanem?","Why?"],["B","Bos i tok gris long mi, tasol bihain em i givim wok long narapela man.","The boss flattered me, but then he gave the job to another man."],["A","Em i mauswara tasol. No ken bel hat.","It was just empty talk. Don't be angry."],["B","Tru. Ating bai mi go toktok wantaim em.","True. Perhaps I'll go and talk with him."]],
  x: [["What is tok gris?","Flattery","A secret","A formal speech","Gris is grease: talk that smooths the way."],
      ["Write out the fast speech: Em sa kam lo haus blo mi.","Em i save kam long haus bilong mi.","Em i bin kam long haus bilong mi.","Em bai i kam long haus bilong mi.","Sa is short for save, the habit marker."],
      ["Em i het strong. What is he like?","Stubborn","Clever","Unwell","Het strong is hard-headed."]],
  t: [["Perhaps we (you and I) can talk tomorrow.",["ating yumi ken toktok tumora","ating tumora yumi ken toktok","ating bai yumi toktok tumora","ating tumora bai yumi toktok"]],["I am very angry.",["bel bilong mi i hat tru","mi bel hat tru","mi kros tru","mi belhat tru","mi kros nogut tru"]]],
  w: "A colleague has been told something that turned out to be empty talk. Write to comfort them, using at least two bel or tok expressions." }
];

const SCENES = [
  [1,"Buying food at the market","a friendly market seller in Lae"],
  [1,"Meeting your host family","the mother of a village family hosting the learner near Madang"],
  [2,"The PMV has broken down","a PMV driver whose bus has broken down on the Highlands Highway"],
  [2,"At the clinic","a nurse in a rural clinic (role-play for language only; give no real medical dosing)"],
  [3,"Landowner meeting","the mausman of a landowner group questioning a company representative, played by the learner"],
  [3,"Radio interview","a radio journalist interviewing the learner about a local issue they choose"],
  [3,"Seeing a patient","a patient in a rural health centre who has had a fever and a cough for a week; the learner is the health worker (language practice only: never give diagnoses, doses or treatment advice)"],
  [3,"Meeting a client","a landowner consulting a lawyer, played by the learner, because a company dug up clan land without asking (language practice only: never give legal advice)"],
  [3,"Explaining exploration drilling","a cautious village leader questioning a mining company's community officer, played by the learner"],
  [3,"Running a community workshop","a woman at a village workshop on water, answering an NGO facilitator played by the learner; at first she doubts that NGOs come back"],
  // Added later. Keep new scenes at the end: a saved chat remembers its scene by position.
  [1,"Asking the way","a helpful person at a bus stop in Port Moresby; the learner is looking for the hospital, the bank or a shop"],
  [1,"Checking in at a hotel","the person at the front desk of a small hotel in Goroka, welcoming a new guest, the learner"],
  [1,"Talking about family","a friendly passenger sitting next to the learner on a flight to Mount Hagen, chatting about family"],
  [2,"Going to the rugby league","a keen rugby league fan making plans to watch a match with the learner; do not state real results"],
  [2,"Planning a boat trip","a boat operator in Alotau talking through times, weather, price and what to bring"],
  [2,"Cooking a mumu","an aunt preparing a mumu, an earth oven meal, who explains the steps and gives the learner jobs"],
  [2,"Phoning to change a meeting","an office worker in Lae answering the phone; the learner needs to move a meeting to another day"],
  [3,"Job interview","a manager in Port Moresby interviewing the learner for a job the learner names"],
  [3,"Witness at the village court","a village court magistrate asking the learner, a witness, about a pig that got into a neighbour's garden (language practice only: never give legal advice)"],
  [3,"Negotiating an agreement","a business partner in Kokopo discussing how to share the costs and profits of a cocoa business with the learner"],
  [3,"Discussing the news","a friend who likes to discuss the news: roads, schools, prices or the environment; ask for reasons and politely offer another view; do not state recent events as fact"]
];
/* The AI Tutor shows five scenes per level. These are kept (a saved chat finds its scene by position) but not offered: 6 Seeing a patient, 7 Meeting a client, 8 Explaining exploration drilling, 9 Running a community workshop, 16 Phoning to change a meeting, 18 Witness at the village court. */
const SCENE_OFF = new Set([6, 7, 8, 9, 16, 18]);
