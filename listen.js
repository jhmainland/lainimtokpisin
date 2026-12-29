// Two questions after each "Listen and read" dialogue, one row for each sub-course.
// [question, right answer, wrong, wrong, number of the dialogue line that gives the answer, counting from 0]. The page shuffles the answers.
const LISTEN = [
[["How are the two speakers?","They are both all right","One of them is sick","They are both hungry",1],["What are the two speakers called?","Kathy and Mike","Kathy and Lae","Mike and Goroka",4]],
[["How much is one heap of sweet potato?","Five kina","Two kina","Nine kina",1],["What does the customer buy?","One heap of sweet potato and two papayas","Two heaps of sweet potato and one papaya","Only two papayas",4]],
[["Where are the speaker's mother and father?","In the village","In Lae","At the market",1],["How many children does the speaker have?","Three","Two","One",3]],
[["What did the speaker do yesterday?","Went to the garden and planted taro","Fixed up the house","Went to the market",1],["Has the speaker eaten?","Not yet","Yes, already","Yes, in the garden",5]],
[["What does the speaker do at six o'clock?","Gets up and makes a fire","Carries water","Walks to school",1],["What is the child doing right now?","Washing","Walking to school","Sleeping",3]],
[["How do you get to the hospital?","Go straight to the bridge, then turn right","Go straight to the bridge, then turn left","Cross the bridge and keep going straight",1],["What is the problem with the car?","It is broken","It has no petrol","It is too small",3]],
[["When did the illness start?","On Monday","On Sunday","Last night",3],["Can the patient work tomorrow?","No, rest comes first","Yes, but only in the morning","Yes, after a blood test",6]],
[["Why did the two brothers go to the bush?","To look for pigs","To catch fish","To cut wood",0],["How did they know the village was near?","They heard a dog barking","They saw a fire","They heard their mother calling",4]],
[["What do some people say about mobile phones?","They ruin young people's behaviour","They cost too much","They break too easily",0],["What do the two speakers agree on?","Children must grow up well","Schools should ban phones","Parents work too hard",5]],
[["What does the company want to build?","A road near the river","A bridge over the river","A school near the road",2],["When can the work start?","When the landowners give permission","As soon as the meeting ends","When the company has paid",5]],
[["What will the government build?","A new bridge","A new road","A new hospital",0],["How did the two men die?","In a flood","In a car accident","In a fire",4]],
[["Why is the second speaker sad?","The boss gave the job to someone else","The boss is sick","The boss shouted at him",3],["What might he do next?","Talk with the boss","Leave his job","Tell the other man",5]],
[["What is wrong with the patient?","Trouble breathing and chest pain","A headache and a fever","A stomach ache and vomiting",1],["When must the doctor see the patient?","Right now","Tomorrow morning","On Sunday night",6]],
[["What did the company do?","Dug up the land without asking","Built a road through the village","Refused to pay its workers",1],["Who knows the boundary well?","The old people","The judge","The company",3]],
[["How deep will the drill go?","About two hundred metres","About three hundred metres","About twenty metres",2],["Why must the company not work near one place?","There is a cemetery there","There is a school there","The river floods there",3]],
[["How long do the women walk to get water?","Two hours","One hour","Three hours",3],["Who makes the decisions about water?","Only the men","The women's group","The NGO",5]]
].map((s,i)=>s.map(([q,a,b,c,line])=>[q,a,b,c,"\u201c"+UNITS[i].d[line][1]+"\u201d"]));
