// Kapul, the tree kangaroo guide. Per sub-course: g = grammar tip about a common mistake, c = broad cultural fact. Each is [tip, Tok Pisin example, English].
// Keep cultural tips high level: well-established facts, never claims about how people behave or feel.
const KAPUL = [
{g:["English speakers often look for a word for \"is\". You don't need one. Say who, then say what.","Mi Kapul.","I am Kapul."],
 c:["Papua New Guinea has more than 800 languages. Tok Pisin helps people from different places talk to each other.","Yu save long wanem tok ples?","Which local languages do you know?"]},
{g:["Don't add -s for a plural. A number, or ol, does that job.","Tupela buk, ol buk.","Two books, the books."],
 c:["Markets have a big role in daily life. They are places to buy, sell and meet people.","Mi laik go long maket.","I want to go to the market."]},
{g:["Read bilong as \"of\" and the word order makes sense.","Haus bilong papa bilong mi.","The house of my father."],
 c:["Family reaches far beyond parents and children. Your wantoks, people who share your language or home area, are part of it too. Wantoks help each other with food, a place to stay, school fees or finding work, and they can count on the same help in return.","Wantok i save helpim wantok.","Wantoks help each other."]},
{g:["You don't have to mark tense in every sentence. If the time is clear, a plain verb is fine.","Asde mi go long maket.","Yesterday I went to the market."],
 c:["Papua New Guinea became independent on 16 September 1975, and the day is a national holiday.","De bilong Independens i stap long Septemba.","Independence Day is in September."]},
{g:["Save has two jobs. Alone or with long it means know. Before another verb it means usually.","Mi save long em. Mi save lukim em.","I know him. I usually see him."],
 c:["Rugby league is widely followed, and people also play football, netball, volleyball and basketball.","Yu laikim wanem tim?","Which team do you like?"]},
{g:["Ask yourself whether something is being acted on. If it is, the verb probably ends in -im.","Mi opim dua. Dua i op.","I opened the door. The door is open."],
 c:["The country has four regions, the Highlands, Momase, New Guinea Islands and Southern, and 22 provinces.","Yu bilong wanem provins?","Which province are you from?"]},
{g:["To say must not, use no ken. No mas is uncommon and usually weaker.","Yu no ken wokabaut.","You must not walk."],
 c:["Most people live in rural areas, where aid posts and health centres are an important part of health care.","Aidpos i stap we?","Where is the aid post?"]},
{g:["Keep a story moving with short sentences joined by bihain, nau or olsem na.","Mi kamap long ples. Bihain mi kaikai.","I arrived in the village. Afterwards I ate."],
 c:["Storytelling is an important way of passing on history and knowledge.","Plis, tokim mi wanpela stori.","Please tell me a story."]},
{g:["Put a reason after long wanem, and a result after olsem na.","Mi sik, olsem na mi no kam.","I was sick, so I didn't come."],
 c:["Bilums, the looped string bags, are made and used across the country, in many different designs.","Husat i wokim dispela bilum?","Who made this bilum?"]},
{g:["Choose \"we\" with care in a meeting. Yumi takes in the listeners, mipela speaks only for your side.","Mipela i harim yupela. Yumi ken wok wantaim.","We hear you. We can all work together."],
 c:["About 97 percent of the land is held under customary ownership, so land matters to almost every project.","Dispela graun i bilong wanem klen?","Which clan does this land belong to?"]},
{g:["Say where your information comes from. I tok olsem keeps a report separate from your own view.","Minista i tok olsem rot bai op.","The minister says that the road will open."],
 c:["Wantok is a long-running newspaper written in Tok Pisin. Reading it is good practice at this level.","Mi save ritim Wantok niuspepa.","I read Wantok newspaper."]},
{g:["Learn to recognise sa, lo and blo when you hear them, but write save, long and bilong.","Mi save wok long taun.","I work in town."],
 c:["Singsings bring groups together to share music, dance and dress. The Goroka and Mount Hagen shows are well known.","Singsing i stat long wanem taim?","When does the singsing start?"]},
{g:["Ask one short question at a time, then wait for the answer.","Pen i stap we?","Where is the pain?"],
 c:["Public health information is often shared in Tok Pisin as well as English.","Yu laik toktok long Tok Pisin o Tok Inglis?","Would you like to talk in Tok Pisin or English?"]},
{g:["Yes can confirm a negative question. When the answer matters, ask a positive question.","Yu lukim trak?","Did you see the truck?"],
 c:["Village courts are part of the legal system. They deal with many local disputes and can take custom into account.","Vilis kot i stap we?","Where is the village court?"]},
{g:["Separate a wish from a plan. I laik is what you want, bai is what will happen.","Mipela i laik dril long hia.","We want to drill here."],
 c:["Minerals and energy provide most of the country's export earnings.","Wanem main i stap long dispela provins?","Which mine is in this province?"]},
{g:["I ken gives permission, i mas gives an obligation. Choose the one you mean.","Yupela i ken askim.","You can ask."],
 c:["Churches, community groups and NGOs all have a big role in local services.","Wanem grup i wok long hia?","Which groups work here?"]}
];
// Pictures of Kapul. flag = home page, wave = welcome, read and write = practice, tick = a drill or sentence done, cheer = a lesson or exam passed,
// listen = sounds and listening, laptop = AI tutor, point and flag = facts and tips, rest = not open yet, head = contact, face = menu bar and tutor messages.
const KAPUL_PIC={
 "leaf": [
  "guide/leaf.webp",
  488,
  492,
  "Kapul the tree kangaroo nibbling a leaf"
 ],
 "peek": [
  "guide/peek.webp",
  388,
  520,
  "Kapul the tree kangaroo peeking out from behind a tree"
 ],
 "drink": [
  "guide/drink.webp",
  614,
  371,
  "Kapul the tree kangaroo drinking from a stream"
 ],
 "sniff": [
  "guide/sniff.webp",
  620,
  304,
  "Kapul the tree kangaroo sniffing a red hibiscus"
 ],
 "lie": [
  "guide/lie.webp",
  564,
  416,
  "Kapul the tree kangaroo lying along a mossy branch"
 ],
 "climb": [
  "guide/climb.webp",
  306,
  520,
  "Kapul the tree kangaroo climbing a tree trunk"
 ],
 "love": [
  "guide/love.webp",
  348,
  500,
  "Kapul the tree kangaroo holding a red hibiscus, with little hearts"
 ],
 "quill": [
  "guide/quill.webp",
  560,
  494,
  "Kapul the tree kangaroo writing on a long scroll with a quill"
 ],
 "gym": [
  "guide/gym.webp",
  419,
  500,
  "Kapul the tree kangaroo lifting weights in a green headband"
 ],
 "walk": [
  "guide/walk.webp",
  500,
  421,
  "Kapul the tree kangaroo walking along a branch"
 ],
 "lookup": [
  "guide/lookup.webp",
  360,
  469,
  "Kapul the tree kangaroo sitting on a rock and looking up"
 ],
 "reach": [
  "guide/reach.webp",
  502,
  447,
  "Kapul the tree kangaroo reaching for fruit"
 ],
 "think": [
  "guide/think.webp",
  314,
  393,
  "Kapul the tree kangaroo with a paw to its mouth, thinking"
 ],
 "leap": [
  "guide/leap.webp",
  640,
  354,
  "Kapul the tree kangaroo leaping from branch to branch"
 ],
 "back": [
  "guide/back.webp",
  391,
  474,
  "Kapul the tree kangaroo looking back over its shoulder"
 ],
 "laptop": [
  "guide/laptop.webp",
  493,
  504,
  "Kapul the tree kangaroo wearing a headset and using a laptop"
 ],
 "tick": [
  "guide/tick.webp",
  476,
  504,
  "Kapul the tree kangaroo holding up a green tick"
 ],
 "listen": [
  "guide/listen.webp",
  479,
  487,
  "Kapul the tree kangaroo listening with headphones"
 ],
 "write": [
  "guide/write.webp",
  456,
  483,
  "Kapul the tree kangaroo writing in a book"
 ],
 "point": [
  "guide/point.webp",
  467,
  502,
  "Kapul the tree kangaroo pointing"
 ],
 "cheer": [
  "guide/cheer.webp",
  527,
  484,
  "Kapul the tree kangaroo celebrating with both arms up"
 ],
 "sit": [
  "guide/sit.webp",
  429,
  520,
  "Kapul the tree kangaroo sitting on a branch"
 ],
 "flag": [
  "guide/flag.webp",
  559,
  520,
  "Kapul the tree kangaroo holding the flag of Papua New Guinea"
 ],
 "wave": [
  "guide/wave.webp",
  525,
  505,
  "Kapul the tree kangaroo waving"
 ],
 "read": [
  "guide/read.webp",
  523,
  448,
  "Kapul the tree kangaroo reading a book"
 ],
 "head": [
  "guide/head.webp",
  373,
  458,
  "Kapul the tree kangaroo in close-up"
 ],
 "rest": [
  "guide/rest.webp",
  550,
  374,
  "Kapul the tree kangaroo resting on a rock"
 ],
 "flaengfoks": [
  "guide/flaengfoks.webp",
  559,
  532,
  "A flying fox holding the flag of Vanuatu"
 ],
 "lafaek": [
  "guide/lafaek.webp",
  569,
  560,
  "A stone crocodile holding the flag of Timor-Leste"
 ],
 "face": [
  "guide/face.webp",
  200,
  192,
  ""
 ]
};
const kapulPic=p=>{const [src,w,h,alt]=KAPUL_PIC[p];return `<img src="${src}" width="${w}" height="${h}" alt="${alt}"${w/h>1.25?' class="wide"':""}>`};
