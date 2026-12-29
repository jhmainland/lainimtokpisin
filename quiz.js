// The "Find my level" quiz. to: "tp" = English into Tok Pisin, "en" = Tok Pisin into English. lv: the level it tests.
// o: the right answer first, then two wrong ones. They are shuffled on the page. Every right answer is a sentence from the course.
const QUIZ=[
{lv:1,to:"tp",t:"My name is Mike.",o:["Nem bilong mi Mike.","Nem bilong em Mike.","Mi lukim Mike."]},
{lv:1,to:"tp",t:"How much is the sweet potato?",o:["Hamas long kaukau?","Mi laik baim kaukau.","Kaukau i stap we?"]},
{lv:2,to:"tp",t:"I can't walk.",o:["Mi no inap wokabaut.","Mi no laik wokabaut.","Mi wok long wokabaut."]},
{lv:3,to:"tp",t:"If the government had listened, this problem would not have happened.",o:["Sapos gavman i bin harim, dispela hevi i no inap kamap.","Sapos gavman i harim, bai dispela hevi i kamap gen.","Gavman i harim olsem dispela hevi i kamap pinis."]},
{lv:1,to:"en",t:"Haus bilong yu i stap we?",o:["Where is your house?","Is your house big?","Whose house is this?"]},
{lv:2,to:"en",t:"Mi save kirap long sikis klok.",o:["I usually get up at six o'clock.","I got up at six o'clock today.","I want to get up at six o'clock."]},
{lv:2,to:"en",t:"Ren i pundaun, olsem na mipela i no go.",o:["It rained, so we didn't go.","It rained, but we still went.","If it rains, we won't go."]},
{lv:3,to:"en",t:"Wok i no ken stat inap long yupela i kisim tok orait.",o:["Work must not start until you get permission.","Work can start before you get permission.","Work has stopped because you lost permission."]}
];
