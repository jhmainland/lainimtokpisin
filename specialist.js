// Level 3 specialist sub-courses: health, law, mining, NGO work. Load after content.js and before grammar.js.
// Same shapes as content.js, vocab.js (more, src, show) and sentences.js. Many entries are everyday phrases that describe a technical idea.
UNITS.push(
{ lv: 3, sp: "Health", tp: "Wok long haus sik", en: "Tok Pisin for health workers",
  note: "This teaches language, not medicine. Follow your own clinical training, and use a qualified interpreter when a misunderstanding could cause harm.",
  g: [
    ["Ask when something began with long wanem taim.", "Dispela pen i stat long wanem taim?", "When did this pain start?"],
    ["Inap long with a number says how long something has lasted.", "Yu gat kus inap long hamas de?", "For how many days have you had a cough?"],
    ["Give the technical word, then explain it in everyday words.", "Dispela em i antibaiotik, marasin bilong kilim ol jem.", "This is an antibiotic, a medicine that kills germs."],
    ["Check understanding by asking the person to tell you the plan.", "Nau yu tokim mi: bai yu kisim marasin olsem wanem?", "Now tell me: how will you take the medicine?"]
  ],
  v: [["jem","germ"],["antibaiotik","antibiotic"],["blut presa","blood pressure"],["ambulans","ambulance"],["bikpela hevi","emergency, serious problem"],["painimaut","to find out, to diagnose"],["testim blut","to test blood"],["pulim win","to breathe"],["skin i kol","to have chills"],["helt senta","health centre"],["wokman bilong haus sik","health worker"],["bodi","body"]],
  d: [["Nurse","Gude. Wanem hevi i bringim yu long klinik?","Hello. What problem brings you to the clinic?"],["Patient","Mi hat long pulim win, na bros bilong mi i pen.","I have trouble breathing, and my chest hurts."],["Nurse","Dispela i stat long wanem taim?","When did this start?"],["Patient","Long Sande nait. Nau em i kamap nogut moa.","On Sunday night. Now it is getting worse."],["Nurse","Mi laik sekim blut presa bilong yu. Em i orait long yu?","I'd like to check your blood pressure. Is that all right with you?"],["Patient","Em i orait.","That's fine."],["Nurse","Dispela em i bikpela hevi. Dokta i mas lukim yu nau yet.","This is an emergency. The doctor must see you right now."]],
  x: [["Yu gat skin hat inap long hamas de? What is the health worker asking?","How many days you have had a fever","How high your fever is","When your fever stopped","Inap long hamas de asks how long something has lasted."],
      ["Which sentence asks for agreement before an examination?","Mi laik sekim bel bilong yu. Em i orait long yu?","Yu mas slip long bet nau.","Bel bilong yu i orait.","Em i orait long yu? asks whether the person agrees."],
      ["Which phrase explains an antibiotic?","marasin bilong kilim ol jem","marasin bilong daunim pen","marasin bilong slip","Bilong before a verb gives the purpose of the medicine."]],
  t: [["When did this pain start?",["dispela pen i stat long wanem taim","pen i stat long wanem taim","wanem taim dispela pen i stat","long wanem taim dispela pen i stat"]],["I want to check your blood pressure.",["mi laik sekim blut presa bilong yu"]]],
  w: "A patient has had a fever for three days. Write the questions you would ask, and explain a blood test in everyday words." },

{ lv: 3, sp: "Law", tp: "Lo na kot", en: "Tok Pisin for lawyers",
  note: "This teaches language, not law. Court terms vary, and many lawyers use the English word and then explain it.",
  g: [
    ["Yu gat rait long plus a verb states a right.", "Yu gat rait long lukim loya.", "You have the right to see a lawyer."],
    ["Report a claim with i tok olsem. It does not say that the claim is true.", "Witnes i tok olsem em i lukim trak.", "The witness says that he saw the truck."],
    ["Bihainim, to follow, also means to obey a rule or order.", "Kampani i mas bihainim oda bilong kot.", "The company must obey the court order."],
    ["Rot bilong explains the way to do something, such as a legal step.", "Dispela em i rot bilong apil.", "This is how to appeal."]
  ],
  v: [["Nesenel Kot","National Court"],["Suprim Kot","Supreme Court"],["kot haus","courthouse"],["oda bilong kot","court order"],["klaien","client"],["keis","case"],["aplikesen","application"],["agensim","against"],["sutim tok","to accuse, to blame"],["sanap long kot","to appear in court"],["winim kot","to win a case, to be acquitted"],["lus long kot","to lose a case"]],
  d: [["Lawyer","Sindaun. Tok bilong yu i stap namel long yumi tupela tasol.","Sit down. What you say stays between the two of us."],["Client","Tenkyu. Wanpela kampani i digim graun bilong mipela na i no askim.","Thank you. A company dug up our land and did not ask."],["Lawyer","Yu gat pepa o witnes long dispela graun?","Do you have documents or witnesses for this land?"],["Client","Mi no gat pepa. Tasol ol lapun i save gut long boda.","I have no documents. But the old people know the boundary well."],["Lawyer","Orait. Tok bilong ol lapun i ken helpim keis bilong yu.","All right. What the old people say can help your case."],["Client","Bai kot i stopim wok bilong kampani?","Will the court stop the company's work?"],["Lawyer","Mi no inap promisim yu. Pastaim yumi mekim aplikesen, na jas bai skelim.","I can't promise you. First we make an application, and the judge will consider it."]],
  x: [["Ol i sutim tok long em. What did they do?","They accused him.","They shot him.","They interpreted for him.","Sutim tok is to blame or accuse."],
      ["Which sentence reports a claim without saying it is true?","Em i tok olsem trak i brukim banis.","Trak i brukim banis.","Mi save trak i brukim banis.","I tok olsem attributes the statement to the speaker."],
      ["Kampani i mas bihainim oda bilong kot. What must the company do?","Obey the court order","Appeal against the order","Ask the court for an order","Bihainim is to follow or obey."]],
  t: [["You have the right to see a lawyer.",["yu gat rait long lukim loya","yu gat rait long lukim wanpela loya","yu gat rait long toktok wantaim loya"]],["Who is your witness?",["husat i witnes bilong yu","husat em i witnes bilong yu","husat witnes bilong yu","witnes bilong yu em husat"]]],
  w: "A company truck destroyed a client's garden. Explain what evidence you need, what the court can do, and what you cannot promise." },

{ lv: 3, sp: "Mining", tp: "Wok bilong main", en: "Tok Pisin for mining projects",
  note: "Site safety rules come from the operator. Use the official briefing on site, and treat these phrases as language practice.",
  g: [
    ["Nogut at the start of a clause can mean in case. It gives the danger you want to avoid.", "Putim helmet, nogut ston i pundaun long yu.", "Wear a helmet, in case a rock falls on you."],
    ["I stap long plen yet makes clear that something is only planned.", "Rot i stap long plen yet.", "The road is still only a plan."],
    ["Pesen bilong gives a share.", "Ol papagraun i gat faipela pesen bilong projek.", "The landowners have five percent of the project."],
    ["Put paslain long first to show what must happen before something else.", "Paslain long wok i stat, yumi mas toktok.", "Before work starts, we must talk."]
  ],
  v: [["maining","mining"],["eksploresen","exploration"],["divelopa","developer"],["op pit","open pit"],["andagraun","underground"],["dril","drill, to drill"],["sempel","sample"],["ston i gat gol","gold ore"],["teiling","tailings, processing waste"],["dem","dam"],["papagraun kampani","landowner company"],["pasim main","to close a mine"]],
  d: [["Company","Gude olgeta. Mipela i laik dril long tripela hap long neks mun.","Hello everyone. We want to drill in three places next month."],["Landowner","Dril bai go daun hamas mita?","How many metres down will the drill go?"],["Company","Samting olsem tu handet mita. Bihain mipela bai pasim hul gen.","About two hundred metres. Afterwards we will close the hole again."],["Landowner","Long dispela hap i gat matmat. Yupela i no ken wok klostu.","There is a cemetery in this area. You must not work near it."],["Company","Tenkyu long tokim mipela. Plis soim mipela boda, na mipela bai makim long mep.","Thank you for telling us. Please show us the boundary, and we will mark it on the map."],["Landowner","Na sapos yupela i painim gol?","And if you find gold?"],["Company","Eksploresen i no promis bilong main. Sapos wok i go het, bai yumi sindaun na toktok gen.","Exploration is not a promise of a mine. If work goes ahead, we will sit down and talk again."]],
  x: [["Putim helmet, nogut ston i pundaun long yu. What does nogut mean here?","in case","never","badly","At the start of a clause, nogut can warn of a danger."],
      ["Rot i stap long plen yet. What do you know about the road?","It has not been built yet.","It is finished.","It has been closed.","I stap long plen yet means it is still only planned."],
      ["What is teiling?","Waste left after processing","Rock that contains gold","A camp for workers","It comes from English tailings."]],
  t: [["The company wants to drill here.",["kampani i laik dril long hia","kampani i laik dril hia"]],["Don't work near the cemetery.",["no ken wok klostu long matmat","yu no ken wok klostu long matmat","yupela i no ken wok klostu long matmat","yupela no ken wok klostu long matmat"]]],
  w: "Write a notice telling a community about planned exploration. Say what will happen and where, what is not yet decided, and how people can raise concerns." },

{ lv: 3, sp: "NGO work", tp: "Wok helpim", en: "Tok Pisin for NGO and community work",
  note: "Terms for gender, disability and protection are changing. Ask local partners which words people prefer.",
  g: [
    ["Bai yumi invites people to do something together. It is softer than yupela i mas.", "Bai yumi toktok pastaim long ol hevi.", "Let's talk first about the problems."],
    ["Open questions start a discussion better than yes or no questions.", "Wanem samting i hatwok tru long yupela?", "What is really hard for you?"],
    ["Wanwan gives each person a turn.", "Wanwan i ken tokaut.", "Each person can speak up."],
    ["Bai can sound like a promise. Say clearly what you cannot promise.", "Mipela i no inap promisim mani.", "We cannot promise money."]
  ],
  v: [["NGO","non-government organisation"],["woksop","workshop"],["trening","training"],["patna","partner"],["dona","donor"],["fan","fund, funding"],["akson plen","action plan"],["fasiliteta","facilitator"],["volantia","volunteer"],["nid","need"],["sapot","support"],["disabiliti","disability"]],
  d: [["Facilitator","Welkam long woksop. Tude mi no kam bilong skulim yupela. Mi kam bilong harim yupela.","Welcome to the workshop. Today I haven't come to teach you. I've come to listen to you."],["Woman","Gutpela. Planti taim ol NGO i kam, raitim nem, na i no kam bek.","Good. Often NGOs come, write down names, and don't come back."],["Facilitator","Mi harim. Wanem samting i hatwok tru long yupela nau?","I hear you. What is really hard for you now?"],["Woman","Wara. Ol meri i save wokabaut tupela aua long kisim wara.","Water. The women walk two hours to get water."],["Facilitator","Husat i save pasim tok long ol samting bilong wara?","Who makes the decisions about water?"],["Woman","Ol man tasol. Mipela ol meri i no gat sia long komiti.","Only the men. We women have no seat on the committee."],["Facilitator","Orait, bai yumi putim dispela namba wan long akson plen.","All right, let's put this first in the action plan."]],
  x: [["Which sentence invites people to work with you?","Bai yumi wokim plen wantaim.","Yupela i mas wokim plen.","Ol i wokim plen pinis.","Bai yumi includes the speaker and the listeners."],
      ["Which is an open question?","Wanem samting i hatwok long yupela?","Yupela i gat wara?","Yupela i laik wokim tenk, a?","It can't be answered with yes or no."],
      ["What does Mipela i no inap promisim mani tell people?","That money is not guaranteed","That the money has been spent","That they must pay","No inap promisim means cannot promise."]],
  t: [["Everyone can speak.",["olgeta i ken toktok","olgeta man i ken toktok","olgeta manmeri i ken toktok","olgeta i ken tokaut"]],["We (not you) will come back next month.",["mipela bai kam bek long neks mun","mipela bai i kam bek long neks mun","bai mipela i kam bek long neks mun","bai mipela kam bek long neks mun","long neks mun bai mipela i kam bek","neks mun bai mipela i kam bek"]]],
  w: "Write how you would open a community meeting about water. Welcome people, say why you came, ask two open questions, and say what you cannot promise." }
);

const SPECIAL = {
src: {"jem":"germ","antibaiotik":"antibiotic","blut presa":"blood pressure","ambulans":"ambulance","bikpela hevi":"big fellow, heavy","painimaut":"find him out","testim blut":"test him, blood","pulim win":"pull him, wind","skin i kol":"skin, cold","helt senta":"health centre","wokman bilong haus sik":"work man, belong, house, sick","bodi":"body",
"Nesenel Kot":"National Court","Suprim Kot":"Supreme Court","kot haus":"courthouse","oda bilong kot":"order, belong, court","klaien":"client","keis":"case","aplikesen":"application","agensim":"against him","sutim tok":"shoot him, talk","sanap long kot":"stand up, along, court","winim kot":"win him, court","lus long kot":"lose, along, court",
"maining":"mining","eksploresen":"exploration","divelopa":"developer","op pit":"open pit","andagraun":"underground","dril":"drill","sempel":"sample","ston i gat gol":"stone, got, gold","teiling":"tailings","dem":"dam","papagraun kampani":"papa, ground, company","pasim main":"fasten him, mine",
"NGO":"non-government organisation","woksop":"workshop","trening":"training","patna":"partner","dona":"donor","fan":"fund","akson plen":"action plan","fasiliteta":"facilitator","volantia":"volunteer","nid":"need","sapot":"support","disabiliti":"disability"},
show: ["pulim win,glasim","sutim tok,surukim kot","","redkros"],
origin: {"surukim kot":'from German "zurück", back, + English "court"'},
more: [
{ "Taking a history":"hamas de|how many days|how much, day;pen i kam na go|pain that comes and goes|pain, come, go;pen i stap olgeta taim|constant pain|pain, stop, altogether, time;wankain sik bipo|the same illness before|one kind, sick, before;alaji|allergy|allergy;smok|to smoke, smoke|smoke;kilo|kilogram, weight|kilo;no laik kaikai|to have no appetite|no, like;slip nogut|to sleep badly|sleep, no good;senis long bodi|change in the body|change, along, body",
"Describing symptoms":"hat long pulim win|to have trouble breathing|hard, along, pull him, wind;bel i tanim|nausea|belly, turn him;skin i skrap|itching|skin, scrap;skin i guria|to shiver|skin;ai i yelo|yellow eyes|eye, yellow;kus i gat blut|to cough up blood|got, blood;pispis i pen|pain when urinating|piss, pain;blut i ron|bleeding|blood, run;han i dai|numb hand|hand, die;het i raun|dizziness|head, round;makmak|spots, rash|mark mark",
"Naming illnesses":"sik hat|fever, malaria|sick, hot;niumonia|pneumonia|pneumonia;kensa|cancer|cancer;strok|stroke|stroke;hat atek|heart attack|heart attack;taifoid|typhoid|typhoid;sik AIDS|AIDS|sick, AIDS;sik bilong skin|skin disease|sick, belong, skin;sik bilong tingting|mental illness|sick, belong, think think;sik i kalap|infectious, the illness spreads|sick",
"In the clinic":"glasim|to examine closely|glass him;eksrei|X-ray|X-ray;skel|scales|scale;glas bilong skin hat|thermometer|glass, belong, skin, hot;buk bilong klinik|clinic record book|book, belong, clinic;wod|ward|ward;slip long haus sik|to stay in hospital|sleep, along, house, sick;pas bilong dokta|doctor's letter, referral|pass, belong, doctor;oksijen|oxygen|oxygen;tok orait bilong sikman|the patient's consent|talk all right, belong, sick man",
"Medicine and advice":"dringim marasin|to take medicine by mouth|drink him, medicine;tupela taim long de|twice a day|two fellow, time, along, day;pinisim olgeta marasin|to finish all the medicine|finish him, altogether, medicine;marasin bilong daunim pen|painkiller|medicine, belong, down him, pain;sut bilong stopim sik|vaccination|shoot, belong, stop him, sick;hevi bilong marasin|side effect|heavy, belong, medicine;karamapim sua|to dress a wound|cover him up, sore;klinpela nil|clean needle|clean fellow, needle;bihainim tok bilong dokta|to follow the doctor's advice|behind him, talk, belong, doctor;malolo gut|to rest well|good",
"Mothers, children and wellbeing":"klinik bilong ol mama|mothers' clinic|clinic, belong, all, mama;pen bilong karim|labour pains|pain, belong, carry him;susu bilong mama|breast milk|belong, mama;famili plening|family planning|family planning;kondom|condom|condom;gro gut|to grow well|grow, good;wari tumas|anxious, to worry too much|worry, too much;bel hevi tumas|deeply sad|belly heavy, too much;kaunsela|counsellor|counsellor;was gut long|to keep a close watch on|watch, good, along" },
{ "Courts and people":"Sif Jastis|Chief Justice|Chief Justice;prosikiuta|prosecutor|prosecutor;pablik solisita|public solicitor|public solicitor;klak bilong kot|court clerk|clerk, belong, court;man bilong tanim tok|interpreter|man, belong, turn him, talk;man i gat kot|the accused, defendant|man, got, court;man i bringim kot|person bringing the case|man, bring him, court;lain bilong vilis kot|village court officials|line, belong, village court;haus kalabus|jail|house, calaboose",
"Evidence and statements":"givim stetmen|to give a statement|give him, statement;rekot|record|record;kopi bilong pepa|copy of a document|copy, belong, paper;poto|photo|photo;fingapren|fingerprint|fingerprint;tok tru antap long Baibel|to swear on the Bible|talk true, on top, along, Bible;tok i no stret|a statement that is not right|talk, no, straight;haitim tok|to conceal information|hide him, talk;askim strong long witnes|to question a witness closely|ask him, strong, along, witness;lukim long ai|to see with one's own eyes|look him, along, eye",
"How a case moves":"de bilong kot|court date|day, belong, court;surukim kot|to adjourn a case|court;harim keis|to hear a case|hear him, case;skelim evidens|to weigh the evidence|scale him, evidence;skelim gen|to review|scale him, again;rausim sas|to dismiss a charge|charge;injaksen|injunction|injunction;beil|bail|bail;fain|a fine|fine;taim i pinis|the time limit has passed|time, finish;pasim keis|to close a case|fasten him, case",
"Contracts and land":"kondisen|condition, term|condition;brukim kontrak|to breach a contract|broke him, contract;putim nem|to sign one's name|put him, name;lis|lease|lease;taitol|title|title;ona|owner|owner;insurens|insurance|insurance;lo bilong tumbuna|customary law|law, belong;mani bilong bekim bagarap|damages, money for harm done|money, belong, back him, bugger up;rait bilong yusim graun|right to use land|right, belong, use him, ground",
"Crime and protection":"stil|theft, to steal|steal;vailens|violence|violence;paitim meri|violence against women|fight him, Mary;bagarapim narapela|to harm another person|bugger up him, another fellow;protekson oda|protection order|protection order;sef haus|safe house|safe house;ripot long polis|to report to the police|report, along, police;diskriminesen|discrimination|discrimination;rait bilong pikinini|child's right|right, belong;tok pret|to threaten, threat|talk, afraid" },
{ "Machines and people on site":"eksaveta|excavator|excavator;loda|loader|loader;damp trak|dump truck|dump truck;prosesing plent|processing plant|processing plant;geit|gate|gate;fiul|fuel|fuel;pawa stesin|power station|power station;leb|laboratory|lab;sif|work shift|shift;supavaisa|supervisor|supervisor;kontrakta|contractor|contractor;enjinia|engineer|engineer;jiolojis|geologist|geologist;opereta|machine operator|operator",
"Site safety":"sefti|safety|safety;helmet|helmet|helmet;but|boots|boot;glav|gloves|glove;sefti glas|safety glasses|safety glasses;sain bilong lukaut|warning sign|sign, belong, look out;aksiden|accident|accident;paia i kamap|a fire breaks out|fire, come up;dainamait|explosive, dynamite|dynamite;ples bung|assembly point|place;fes eid|first aid|first aid;risk|risk|risk;stopim masin|to stop a machine|stop him, machine",
"Water, land and dust":"wara i senis kala|the river changes colour|water, change, colour;das|dust|dust;nois|noise|noise;kemikal|chemical|chemical;sainait|cyanide|cyanide;testim wara|to test the water|test him, water;ol pis i dai|the fish are dying|all, fish, die;planim diwai gen|to replant trees|plant him, again;stretim graun bek|to restore the land|straight him, ground, back;envairomen ripot|environment report|environment report",
"Money and agreements":"memorendam|memorandum of agreement|memorandum;ekwiti|equity|equity;profit|profit|profit;kos|cost|cost;trast fan|trust fund|trust fund;akaun|account|account;sekim akaun|to audit, to check the accounts|check him, account;mani bilong yusim graun|payment for land use|money, belong, use him, ground;prais bilong gol|gold price|price, belong, gold;eksploresen laisens|exploration licence|exploration licence;wok kontrak|work contract|work contract",
"Community relations":"opisa bilong komuniti|community liaison officer|officer, belong, community;komplen|complaint, to complain|complain;harim krai bilong ol|to hear people's grievances|hear him, cry, belong, all;surukim ples|to relocate a village|place;nupela hauslain|new settlement|new fellow, house line;lis bilong ol papagraun|landowner list|list, belong, all, papa, ground;stadi long sindaun bilong ol|social impact study|study, along, sit down, belong, all;ol lain klostu long main|nearby communities|all, line, close to, along, mine;wok bilong ol asples|jobs for local people|work, belong, all, place;kisim tok orait pastaim|to get consent first|catch him, talk all right, first time" },
{ "Running a project":"plenim|to plan|plan him;propousel|proposal|proposal;stiakomiti|steering committee|steer, committee;sekim wok|to monitor|check him, work;skelim wok|to evaluate|scale him, work;ripot bilong projek|project report|report, belong, project;las de|deadline|last day;risit|receipt|receipt;skil|skill|skill;wok i go het|the work continues|work, go ahead;senis i stap longtaim|lasting change|change, stop, long time",
"Leading a discussion":"opim toktok|to start a discussion|open him, talk talk;grup toktok|group discussion|group, talk talk;taim bilong stori|storytelling session|time, belong, story;raitim tingting|to write down ideas|write him, think think;givim sans|to give a chance|give him, chance;pasim tok wantaim|to decide together|fasten him, talk, one time;rispek|respect|respect;sindaun raun|to sit in a circle|sit down, round;luksave long olgeta|to acknowledge everyone|look, along, altogether;piksa pepa|poster|picture paper",
"Water, food and income":"hul wara|well|hole, water;toilet|toilet, latrine|toilet;klinpela pasin|hygiene|clean fellow, fashion;sid|seed|seed;kako|cocoa|cocoa;liklik bisnis|small business|business;sevim mani|to save money|save him, money;lon|loan|loan;maket bilong ol mama|women's market|market, belong, all, mama;kaikai i gat strong|nutritious food|got, strong;klaimet senis|climate change|climate change",
"Disaster response":"redi long birua|prepared for disaster|ready, along;toksave hariap|early warning|talk, hurry up;tent|tent|tent;tapolin|tarpaulin|tarpaulin;skelim kaikai|to ration food, to share out food|scale him;raitim nem|to register names|write him, name;lain i lusim ples|displaced people|line, loose him, place;ples bilong hait|shelter|place, belong, hide;painim ol lain i lus|to search for missing people|find him, all, line, lose;redkros|Red Cross|Red Cross;Yunaited Nesen|United Nations|United Nations",
"Inclusion and protection":"jenda|gender|gender;inklusen|inclusion|inclusion;wankain rait|equal rights|one kind, right;meri lida|woman leader|Mary, leader;ol lain i gat disabiliti|people with disabilities|all, line, got, disability;lukautim pikinini|child protection, to look after a child|look out him;kaunselin|counselling|counselling;helpim lain|helpline|help him, line;haitim nem|to keep a name private|hide him, name;stap sef|to be safe|stop, safe" }],
sentences: [
{ "Taking a history":`Yu sik hamas de?|How many days have you been sick?
Em i gat pen i kam na go.|She has pain that comes and goes.
Pen i stap olgeta taim, o em i lus sampela taim?|Is the pain constant, or does it go away sometimes?
Yu bin gat wankain sik bipo?|Have you had the same illness before?
Yu gat alaji long sampela marasin?|Do you have an allergy to any medicine?
Yu save smok?|Do you smoke?
Yu hamas kilo nau?|What do you weigh now?
Tupela wik nau em i no laik kaikai.|For two weeks he has had no appetite.
Em i slip nogut long nait.|She sleeps badly at night.
Yu lukim sampela senis long bodi?|Have you noticed any change in your body?`,
"Describing symptoms":`Lapun i hat long pulim win.|The old man has trouble breathing.
Bel i tanim, na mi laik traut.|I feel nauseous, and I want to vomit.
Skin i skrap, na i gat makmak long han.|The skin itches, and there is a rash on the arm.
Em i pilim kol na skin i guria.|He feels cold and is shivering.
Ai i yelo liklik.|The eyes are a little yellow.
Kus i gat blut. Yu mas lukim dokta.|There is blood when you cough. You must see a doctor.
Pispis i pen inap long tripela de.|It has hurt to urinate for three days.
Blut i ron yet long sua.|The sore is still bleeding.
Han i dai, mi no inap pilim.|My hand is numb, I can't feel it.
Taim mi sanap, het i raun.|When I stand up, I get dizzy.`,
"Naming illnesses":`Long ples ol i kolim malaria sik hat.|In the village they call malaria sik hat.
Bebi i gat niumonia.|The baby has pneumonia.
Dokta i sekim em long kensa.|The doctor checked her for cancer.
Strok i save bagarapim toktok bilong man.|A stroke can damage a person's speech.
Papa i bin kisim hat atek.|Father had a heart attack.
Doti wara i ken bringim taifoid.|Dirty water can bring typhoid.
I gat marasin bilong helpim ol lain i gat sik AIDS.|There is medicine to help people who have AIDS.
Kaskas em i sik bilong skin.|Scabies is a skin disease.
Sik bilong tingting i no samting bilong sem.|Mental illness is nothing to be ashamed of.
Dispela sik i kalap long narapela man.|This illness spreads to other people.`,
"In the clinic":`Dokta i laik glasim yau bilong yu.|The doctor wants to examine your ear closely.
Eksrei i soim olsem bun i orait.|The X-ray shows that the bone is fine.
Putim bebi long skel.|Put the baby on the scales.
Nes i putim glas bilong skin hat long maus.|The nurse put the thermometer in the mouth.
Bringim buk bilong klinik.|Bring the clinic record book.
Sikman i stap long wod.|The patient is on the ward.
Yu mas slip long haus sik tude.|You need to stay in hospital today.
Kisim pas bilong dokta i go long bikpela haus sik.|Take the doctor's letter to the main hospital.
Nes i givim em oksijen.|The nurse gave him oxygen.
Tok orait bilong sikman i mas kam pastaim.|The patient's consent must come first.`,
"Medicine and advice":`Dringim marasin wantaim kaikai.|Take the medicine with food.
Nes i tok mi mas kisim tupela taim long de.|The nurse says I must take it twice a day.
Yu mas pinisim olgeta marasin.|You must finish all the medicine.
Dispela em i marasin bilong daunim pen.|This is a painkiller.
Ol pikinini i kisim sut bilong stopim sik.|The children had their vaccinations.
Yu pilim sampela hevi bilong marasin?|Do you feel any side effects?
Nes i karamapim sua.|The nurse dressed the wound.
Oltaim yusim klinpela nil.|Always use a clean needle.
Plis bihainim tok bilong dokta.|Please follow the doctor's advice.
Go long haus na malolo gut.|Go home and rest well.`,
"Mothers, children and wellbeing":`Klinik bilong ol mama i op long Tunde.|The mothers' clinic is open on Tuesday.
Pen bilong karim i stat pinis.|The labour pains have started.
Susu bilong mama i gutpela long bebi.|Breast milk is good for the baby.
Nes i toktok long famili plening na kondom.|The nurse talked about family planning and condoms.
Bebi i gro gut.|The baby is growing well.
Em i wari tumas na i no inap slip.|She is very anxious and can't sleep.
Mama i bel hevi tumas bihain long em i karim pikinini.|The mother is deeply sad after giving birth.
Yu laik toktok wantaim kaunsela?|Would you like to talk with a counsellor?
Plis was gut long em tude.|Please keep a close watch on her today.` },
{ "Courts and people":`Sif Jastis i opim nupela kot haus.|The Chief Justice opened the new courthouse.
Prosikiuta i kolim nem bilong witnes.|The prosecutor called the witness.
Pablik solisita i helpim ol lain i no gat mani.|The public solicitor helps people who have no money.
Klak bilong kot i lukautim ol pepa.|The court clerk looks after the documents.
Yu ken askim long man bilong tanim tok.|You can ask for an interpreter.
Man i gat kot i sanap long kot tude.|The accused appeared in court today.
Man i bringim kot i toktok pastaim.|The person bringing the case speaks first.
Lain bilong vilis kot i save gut long kastam.|The village court officials know custom well.
Em i stap long haus kalabus.|He is in jail.`,
"Evidence and statements":`Yu laik givim stetmen long polis?|Do you want to give a statement to the police?
Rekot bilong kot i soim de.|The court record shows the date.
Bringim kopi bilong pepa.|Bring a copy of the document.
Poto i soim olsem banis i bruk.|The photo shows that the fence is broken.
Polis i kisim fingapren.|The police took fingerprints.
Witnes i tok tru antap long Baibel.|The witness swore on the Bible.
Jas i ting olsem tok i no stret.|The judge thinks the statement is not right.
No ken haitim tok long loya bilong yu.|Don't conceal information from your lawyer.
Loya i askim strong long witnes.|The lawyer questioned the witness closely.
Yu lukim long ai bilong yu yet, o yu harim tasol?|Did you see it with your own eyes, or did you only hear about it?`,
"How a case moves":`De bilong kot em i Fonde.|The court date is Thursday.
Jas i surukim kot i go long neks mun.|The judge adjourned the case to next month.
Tripela jas bai harim keis.|Three judges will hear the case.
Jas i mas skelim evidens bilong tupela sait.|The judge must weigh the evidence of both sides.
Suprim Kot i skelim gen dispela keis.|The Supreme Court reviewed this case.
Kot i rausim sas.|The court dismissed the charge.
Injaksen i stopim wok inap long kot i harim keis.|The injunction stops the work until the court hears the case.
Kot i larim em i go long beil.|The court let him go on bail.
Em i mas peim fain.|He must pay a fine.
Yu no ken apil, long wanem taim i pinis.|You can't appeal, because the time limit has passed.
Polis i pasim keis.|The police closed the case.`,
"Contracts and land":`Ritim olgeta kondisen pastaim.|Read all the conditions first.
Kampani i brukim kontrak.|The company breached the contract.
No ken putim nem sapos yu no klia.|Don't sign if you don't understand.
Lis bilong stua i pinis long dispela yia.|The store's lease ends this year.
Husat i gat taitol long dispela graun?|Who has the title to this land?
Ona bilong haus i stap long Lae.|The owner of the house is in Lae.
Insurens i peim bagarap bilong trak.|The insurance paid for the damage to the truck.
Lo bilong tumbuna i strong yet long hia.|Customary law is still strong here.
Kot i givim em mani bilong bekim bagarap.|The court gave her damages.
Klen i gat rait bilong yusim graun.|The clan has the right to use the land.`,
"Crime and protection":`Polis i sasim em long stil.|The police charged him with theft.
Vailens i no pasin bilong stretim hevi.|Violence is not a way to solve a problem.
Paitim meri i brukim lo.|Violence against women breaks the law.
Lo i tambuim man long bagarapim narapela.|The law forbids a person to harm another.
Kot i givim em protekson oda.|The court gave her a protection order.
Em na ol pikinini i stap long sef haus.|She and the children are at a safe house.
Yu ken ripot long polis tude.|You can report it to the police today.
Diskriminesen long wok i no stret.|Discrimination at work is not right.
Skul em i rait bilong pikinini.|School is a child's right.
Em i tok pret long mi long fon.|He threatened me on the phone.` },
{ "Machines and people on site":`Opereta i statim eksaveta.|The operator started the excavator.
Loda i pulimapim damp trak.|The loader fills the dump truck.
Ston i go long prosesing plent.|The rock goes to the processing plant.
Stop long geit na soim kad.|Stop at the gate and show your card.
Fiul bilong pawa stesin i sot.|Fuel for the power station is short.
Leb i testim ol sempel.|The laboratory tests the samples.
Sif bilong nait i stat long sikis klok.|The night shift starts at six o'clock.
Askim supavaisa bilong yu.|Ask your supervisor.
Kontrakta i kisim tenpela nupela wokman.|The contractor hired ten new workers.
Enjinia i sekim dem.|The engineer checked the dam.
Jiolojis i makim ples bilong dril.|The geologist marked the place to drill.`,
"Site safety":`Sefti i namba wan samting.|Safety is the most important thing.
Putim helmet, but, glav na sefti glas.|Put on your helmet, boots, gloves and safety glasses.
Lukim sain bilong lukaut.|Look at the warning sign.
Ripotim aksiden wantu.|Report an accident at once.
Sapos paia i kamap, go long ples bung.|If a fire breaks out, go to the assembly point.
Ol i yusim dainamait long brukim ston.|They use explosives to break the rock.
Husat i save long fes eid?|Who knows first aid?
Dispela wok i gat bikpela risk.|This job has a big risk.
Stopim masin pastaim, bihain klinim.|Stop the machine first, then clean it.`,
"Water, land and dust":`Bihain long ren wara i senis kala.|After the rain the river changes colour.
Das bilong rot i go long ol haus.|Dust from the road gets into the houses.
Nois bilong masin i no pinis long nait.|The noise of the machines doesn't stop at night.
Kemikal i no ken go long wara.|Chemicals must not go into the river.
Sainait em i posin.|Cyanide is a poison.
Ol i save testim wara long olgeta mun.|They test the water every month.
Ol pis i dai long wara.|The fish are dying in the river.
Kampani i mas planim diwai gen.|The company must replant trees.
Taim main i pinis, ol i mas stretim graun bek.|When the mine ends, they must restore the land.
Envairomen ripot i stap long opis.|The environment report is at the office.`,
"Money and agreements":`Olgeta sait i sainim memorendam.|All sides signed the memorandum of agreement.
Ol papagraun i gat ekwiti long projek.|The landowners have equity in the project.
Dispela yia kampani i no mekim profit.|This year the company made no profit.
Kos bilong fiul i go antap.|The cost of fuel is rising.
Mani i stap long trast fan.|The money is in the trust fund.
Husat i lukautim akaun?|Who looks after the account?
Wanpela saveman i mas sekim akaun.|An expert must audit the accounts.
Klen i kisim mani bilong yusim graun.|The clan received payment for land use.
Prais bilong gol i go daun.|The gold price is falling.
Eksploresen laisens bilong ol i pinis.|Their exploration licence has expired.
Wok kontrak bilong mi em i tupela yia.|My work contract is for two years.`,
"Community relations":`Opisa bilong komuniti i kam long Mande.|The community liaison officer comes on Monday.
Sapos yu gat komplen, raitim long hia.|If you have a complaint, write it here.
Kampani i mas harim krai bilong ol.|The company must hear their grievances.
Ol i laik surukim ples i go antap long maunten.|They want to relocate the village up the mountain.
Nupela hauslain i gat wara saplai.|The new settlement has a water supply.
Lis bilong ol papagraun i no stret yet.|The landowner list is not right yet.
Stadi long sindaun bilong ol i kisim wanpela yia.|The social impact study took one year.
Ol lain klostu long main i laik save moa.|The communities near the mine want to know more.
Kontrak i tok long wok bilong ol asples.|The contract covers jobs for local people.
Yu mas kisim tok orait pastaim.|You must get consent first.` },
{ "Running a project":`Bai yumi plenim wok wantaim.|Let's plan the work together.
Dona i laikim propousel bilong mipela.|The donor likes our proposal.
Stiakomiti i bung long olgeta mun.|The steering committee meets every month.
Husat bai sekim wok long ples?|Who will monitor the work in the village?
Bihain long wanpela yia mipela bai skelim wok.|After one year we will evaluate the work.
Ripot bilong projek i go long dona.|The project report goes to the donor.
Las de bilong salim pepa em i Fraide.|The deadline for sending the papers is Friday.
Lukautim ol risit gut.|Keep the receipts carefully.
Trening i givim ol nupela skil.|The training gives them new skills.
Fan i pinis, tasol wok i go het.|The funding has ended, but the work continues.
Mipela i laikim senis i stap longtaim.|We want lasting change.`,
"Leading a discussion":`Wanpela lapun i opim toktok.|An old man started the discussion.
Long grup toktok ol i ken askim planti samting.|In the group discussion they can ask many things.
Bihain long kaikai i gat taim bilong stori.|After the meal there is a storytelling session.
Plis raitim tingting bilong yupela long pepa.|Please write down your ideas on the paper.
Givim sans long ol yangpela tu.|Give the young people a chance too.
Meri na man i mas pasim tok wantaim.|Women and men must decide together.
Yumi soim rispek long tok bilong narapela.|We show respect for what others say.
Bai yumi sindaun raun.|Let's sit in a circle.
Gutpela fasiliteta i luksave long olgeta.|A good facilitator acknowledges everyone.
Piksa pepa i helpim ol lain i no save rit.|The poster helps people who can't read.`,
"Water, food and income":`Ol i digim hul wara klostu long skul.|They dug a well near the school.
Komuniti i wokim sikispela nupela toilet.|The community built six new toilets.
Klinpela pasin i daunim sik.|Hygiene reduces illness.
Projek i givim sid long ol fama.|The project gives seeds to the farmers.
Prais bilong kako i gutpela nau.|The price of cocoa is good now.
Em i statim liklik bisnis.|She started a small business.
Ol mama i save sevim mani long grup.|The mothers save money in a group.
Mi laik kisim lon long benk.|I want to get a loan from the bank.
Maket bilong ol mama i gat nupela ruf.|The women's market has a new roof.
Ol pikinini i mas kisim kaikai i gat strong.|Children must get nutritious food.
Klaimet senis i bringim moa saiklon.|Climate change brings more cyclones.`,
"Disaster response":`Ples i mas redi long birua.|The village must be prepared for disaster.
Toksave hariap i ken helpim planti laip.|An early warning can save many lives.
Redkros i bringim tent na tapolin.|The Red Cross brought tents and tarpaulins.
Ol volantia i skelim kaikai.|The volunteers shared out the food.
Plis raitim nem bilong olgeta famili.|Please register the names of all the families.
Ol lain i lusim ples i nidim blanket.|The displaced people need blankets.
Skul i kamap ples bilong hait.|The school became a shelter.
Ol i go painim ol lain i lus.|They went to search for the missing people.
Yunaited Nesen i salim balus wantaim kago.|The United Nations sent a plane with supplies.`,
"Inclusion and protection":`Trening i toktok long jenda na inklusen.|The training covers gender and inclusion.
Meri na man i gat wankain rait.|Women and men have equal rights.
Ol i makim em olsem meri lida.|They chose her as a woman leader.
Ol lain i gat disabiliti i mas stap long komiti.|People with disabilities must be on the committee.
Olgeta wokman i mas save long lukautim pikinini.|Every worker must know about child protection.
Yu ken kisim kaunselin long hia.|You can get counselling here.
Ringim helpim lain sapos yu pret.|Call the helpline if you are afraid.
Mipela bai haitim nem bilong yu.|We will keep your name private.
Bikpela samting em olsem yu stap sef.|The important thing is that you are safe.` }]
};
