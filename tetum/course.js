// Aprende Tetun, Volume I. Every text is in English and Portuguese (European Portuguese, as in Timor-Leste).
// The variety is Tetun Dili (Tetun Prasa). Grammar and words follow Catharina Williams-van Klinken, Tetun Language Course, 3rd edition (Peace Corps East Timor, 2015),
// chapters 1 to 15, and Williams-van Klinken, Hajek and Nordlinger, A short grammar of Tetun Dili (LINCOM Europa, 2002).
// The spelling is the official one, checked against the word list of the Instituto Nacional de Linguística (2003) where the word is in it. The books use a learner's spelling of their own.
// The sentences are ours, built on the books' patterns. Neither the Tetum nor the Portuguese has been checked by a native speaker yet.
// CH({ tp, en, pt, lessons:[{ bi, en, pt, pose,
//   meet  [Tetum, [English paragraphs], [Portuguese paragraphs]]: Lafaek introduces himself (the last paragraph is a small note)
//   tips  [Tetum example, [heading, text, translation], [the same in Portuguese]]
//   w     one word a line: Tetum|English|Portuguese|note in English|note in Portuguese. Every word needs a sentence that uses it. Always add new words at the end.
//   s     one sentence a line: Tetum|English|Portuguese
//   gap   Sentence with [answer]|English|Portuguese|wrong, wrong
//   talk  a conversation: speaker|Tetum|English|Portuguese ;  ask  [English question, Portuguese question, [right, wrong, wrong] in English, the same in Portuguese] }]})
const COURSE = [], CH = c => COURSE.push(c);

CH({ tp: "Hasoru malu", en: "Meeting people", pt: "Conhecer pessoas", lessons: [
{ bi: "Bondia!", en: "Greetings", pt: "Cumprimentos", pose: "wave",
meet: ["Bondia! Ha'u-nia naran Lafaek.",
  ["Good morning! My name is Lafaek, the Tetum word for crocodile. Out of respect, many Timorese call a crocodile Avó Lafaek, Grandfather Crocodile.",
   "They tell a story here about one of us. A boy once found a young crocodile too weak to reach the sea, and carried him there. The two became friends, and for years the boy crossed the oceans on the crocodile's back. When the crocodile grew old and knew he would die, he turned himself into an island, so that the boy and his children would always have a home. That island is Timor, and its mountains are the ridges of his back.",
   "I will be with you in every lesson.",
   "The story is our short retelling of the Timorese legend Lafaek Di'ak, the Good Crocodile. There are many versions."],
  ["Bom dia! Chamo-me Lafaek, a palavra tétum para crocodilo. Por respeito, muitos timorenses chamam ao crocodilo Avó Lafaek, o Avô Crocodilo.",
   "Conta-se aqui uma história sobre um de nós. Um dia, um rapaz encontrou um crocodilo pequeno, demasiado fraco para chegar ao mar, e levou-o até lá. Ficaram amigos e, durante anos, o rapaz atravessou os oceanos às costas do crocodilo. Quando envelheceu e soube que ia morrer, o crocodilo transformou-se numa ilha, para que o rapaz e os seus filhos tivessem sempre uma casa. Essa ilha é Timor, e as montanhas são as escamas das suas costas.",
   "Vou acompanhar-te em todas as lições.",
   "A história é a nossa versão resumida da lenda timorense Lafaek Di'ak, o Bom Crocodilo. Há muitas versões."]],
tips: [
["Botardi, señór.", ["Three greetings","Bondia is for the morning, botardi for the afternoon and bonoiti for the evening and night. All three come from Portuguese, and so do the everyday goodbyes.","Good afternoon, sir."], ["Três cumprimentos","Bondia, botardi e bonoiti vêm do português e usam-se como em português. As despedidas do dia a dia também: até logu, até amañá, adeus.","Boa tarde, senhor."]],
["Ha'u di'ak. Señór di'ak ka lae?", ["How are you?","Di'ak ka lae? means \"well or not?\". There is no short way to say \"and you?\", so ask the whole question back.","I'm well. How are you, sir?"], ["Como está?","Di'ak ka lae? quer dizer «bem ou não?». Não há uma forma curta de dizer «e o senhor?»: repete-se a pergunta inteira.","Estou bem. O senhor está bom?"]],
["Di'ak, obrigada.", ["Thank you depends on you","A man says obrigadu and a woman says obrigada, whoever they are thanking.","Well, thank you. (a woman speaking)"], ["Obrigadu ou obrigada","Como em português, o homem diz obrigadu e a mulher diz obrigada.","Bem, obrigada. (fala uma mulher)"]]],
w: `bondia|good morning|bom dia|from Portuguese "bom dia"|de «bom dia»
botardi|good afternoon|boa tarde|from Portuguese "boa tarde"|de «boa tarde»
bonoiti|good evening, good night|boa noite|from Portuguese "boa noite"|de «boa noite»
di'ak|good, well|bom, bem
ha'u|I, me|eu, me
señór|sir, Mr|senhor|also written senhór|também se escreve senhór
señora|madam, Mrs|senhora|also written senhora|também se escreve senhora
obrigadu|thank you (a man speaking)|obrigado
obrigada|thank you (a woman speaking)|obrigada
até logu|see you later today|até logo
até amañá|see you tomorrow|até amanhã|also written amanhá|também se escreve amanhá
adeus|goodbye|adeus`,
s: `Bondia, señora. Di'ak ka lae?|Good morning, madam. How are you?|Bom dia, senhora. Como está?
Ha'u di'ak, obrigadu.|I'm well, thank you. (a man speaking)|Estou bem, obrigado.
Señór di'ak ka lae?|How are you, sir?|O senhor está bom?
Di'ak, obrigada.|Well, thank you. (a woman speaking)|Bem, obrigada.
Botardi, señór.|Good afternoon, sir.|Boa tarde, senhor.
Bonoiti. Até amañá!|Good night. See you tomorrow!|Boa noite. Até amanhã!
Adeus, señora. Até logu!|Goodbye, madam. See you later!|Adeus, senhora. Até logo!`,
gap: `Señór di'ak ka [lae]?|How are you, sir?|O senhor está bom?|la, di'ak
[Bonoiti], señora.|Good evening, madam.|Boa noite, senhora.|Bondia, Adeus
[Ha'u] di'ak, obrigadu.|I'm well, thank you.|Estou bem, obrigado.|Señór, Lae` },

{ bi: "Ha'u, ita, nia", en: "I, you, he and she", pt: "Eu, você, ele e ela", pose: "point",
tips: [
["Nia haree ha'u.", ["One form each","Nia is he, she, him and her. A pronoun never changes its form: the word order shows who does what.","She sees me. / He sees me."], ["Uma só forma","Nia é ele e ela. O pronome nunca muda de forma: é a ordem das palavras que mostra quem faz o quê.","Ela vê-me. / Ele vê-me."]],
["Ha'u haree imi.", ["Choosing the right \"you\"","Use ita to one adult, and ita-boot to be formal. Ó is for children, close friends and family, and can sound rude to anyone else. Imi is for more than one person.","I can see you all."], ["Tu, você, vocês","Usa ita com um adulto e ita-boot em situações formais. Ó é como «tu»: para crianças, amigos próximos e família; com outras pessoas pode soar mal. Imi é «vocês».","Estou a ver-vos."]],
["Mana di'ak ka lae?", ["A title is better still","People often use a title where English says \"you\". Maun (older brother), mana (older sister) and alin (younger brother or sister) are friendly, and you can use them with people outside your family.","How are you? (to a woman around your age or a little older)"], ["Ainda melhor, um título","Em vez de «você», diz-se muitas vezes um título, como em português («o senhor quer...»). Maun (irmão mais velho), mana (irmã mais velha) e alin (irmão ou irmã mais novos) são simpáticos e usam-se também fora da família.","Como está? (a uma mulher da nossa idade ou um pouco mais velha)"]],
["Ami bá Dili.", ["Two kinds of \"we\"","Ita also means \"we\" when it includes the person you are talking to. Ami leaves them out. If you know Tok Pisin, that is yumi and mipela.","We are going to Dili. (not you)"], ["Dois «nós»","Ita também quer dizer «nós» quando inclui a pessoa com quem se fala. Ami deixa-a de fora.","Nós vamos a Díli. (tu não)"]]],
w: `nia|he, she; him, her|ele, ela
ita|you (polite); we (including you)|você; nós (contigo)
ita-boot|you (formal)|o senhor, a senhora (formal)
ó|you (to a child or a close friend)|tu
ami|we, us (not including you)|nós (sem ti)
imi|you (more than one)|vocês
sira|they, them|eles, elas
bá|go|ir
haree|see|ver
maun|older brother|irmão mais velho
mana|older sister|irmã mais velha
alin|younger brother or sister|irmão mais novo, irmã mais nova`,
s: `Mana di'ak ka lae?|How are you, older sister?|Como está, mana?
Ha'u haree nia.|I can see her.|Estou a vê-la.
Nia haree ha'u.|She can see me.|Ela vê-me.
Ami bá Dili.|We are going to Dili. (not you)|Nós vamos a Díli. (tu não)
Imi haree sira.|You all see them.|Vocês veem-nos.
Ó haree nia.|You see him. (to a child)|Tu vê-lo.
Ita-boot di'ak ka lae?|How are you? (formal)|Como está o senhor? (formal)
Bondia, maun. Ita di'ak ka lae?|Good morning, older brother. How are you?|Bom dia, mano. Como está?
Alin, até logu!|See you later, little brother!|Até logo, maninho!`,
gap: `[Ami] bá Dili.|We are going to Dili. (not you)|Nós vamos a Díli. (tu não)|Ita, Imi
Nia haree [ha'u].|She can see me.|Ela vê-me.|nia, sira
[Imi] haree sira.|You all see them.|Vocês veem-nos.|Nia, Ha'u` },

{ bi: "Ha'u mestri", en: "Saying who someone is", pt: "Dizer quem é alguém", pose: "sit",
tips: [
["Nia doutór.", ["No word for \"am\" or \"is\"","Put the two halves side by side. Tetum has no word for \"to be\", or for \"a\" in sentences like this one.","She is a doctor."], ["Sem «ser» nem «estar»","Põem-se as duas partes lado a lado. O tétum não tem verbo «ser» ou «estar», nem artigo em frases como esta.","Ela é médica."]],
["Ha'u la kole.", ["Not: la","Put la straight before a verb or a describing word.","I'm not tired."], ["Não: la","Põe la mesmo antes do verbo ou do adjetivo.","Não estou cansado."]],
["Nia la'ós doutór. Nia mestri.", ["Not: la'ós","Before a noun, use la'ós instead. It often comes with a correction.","He is not a doctor. He is a teacher."], ["Não: la'ós","Antes de um nome usa-se la'ós. Muitas vezes vem com uma correção.","Ele não é médico. É professor."]],
["Sira mestri.", ["Words stay the same","Nouns have no plural ending and verbs have no tenses. Ami bá can mean we go, we went or we will go, and the rest of the talk makes it clear.","They are teachers."], ["As palavras não mudam","Os nomes não têm plural e os verbos não se conjugam. Ami bá pode ser «vamos», «fomos» ou «iremos»: o contexto diz qual.","Eles são professores."]]],
w: `mestri|teacher (a man)|professor|from Portuguese "mestre"|de «mestre»
mestra|teacher (a woman)|professora
doutór|doctor|médico, doutor
polísia|police, police officer|polícia
moras|sick|doente
kole|tired|cansado
hamlaha|hungry|com fome
hamrook|thirsty|com sede
la|not (before a verb or a describing word)|não (antes de um verbo ou adjetivo)
la'ós|not (before a noun)|não (antes de um nome)
maibé|but|mas`,
s: `Ha'u mestra.|I am a teacher. (a woman speaking)|Sou professora.
Sira polísia.|They are police officers.|Eles são polícias.
Ha'u la moras.|I am not sick.|Não estou doente.
Nia la'ós mestri. Nia doutór.|He is not a teacher. He is a doctor.|Ele não é professor. É médico.
Ami hamlaha, maibé ami la hamrook.|We are hungry, but we are not thirsty.|Temos fome, mas não temos sede.
Ha'u la'ós doutór.|I am not a doctor.|Não sou médico.
Nia moras.|She is sick.|Ela está doente.
Ita kole.|You are tired.|Está cansado.`,
gap: `Ha'u [la] moras.|I am not sick.|Não estou doente.|la'ós, lae
Nia [la'ós] mestri.|He is not a teacher.|Ele não é professor.|la, lae
Ami hamlaha, [maibé] ami la hamrook.|We are hungry, but we are not thirsty.|Temos fome, mas não temos sede.|la, la'ós` },

{ bi: "Ha'u-nia naran", en: "Names and family", pt: "Nomes e família", pose: "flower",
tips: [
["Ita-nia naran saida?", ["Asking a name","Ask with saida, \"what\". You will also hear the short form sá: naran sá? The question word sits where the answer goes.","What is your name?"], ["Perguntar o nome","Pergunta-se com saida, «o quê». Também se ouve a forma curta sá: naran sá? A palavra interrogativa fica no lugar da resposta.","Como se chama?"]],
["Ha'u naran Lisa.", ["With or without nia","You can also leave nia out when you give a name. Both ways are common.","My name is Lisa."], ["Com ou sem nia","Ao dizer um nome, também se pode deixar cair nia. As duas formas são comuns.","Chamo-me Lisa."]],
["Maria nia uma.", ["Mine and yours","Put nia between the owner and the thing. The official spelling joins it to ha'u, ita and the other pronouns with a hyphen.","Maria's house."], ["Meu e seu","Põe nia entre o dono e a coisa, ao contrário do português. A ortografia oficial liga-o com hífen a ha'u, ita e aos outros pronomes.","A casa da Maria."]],
["Nia inan di'ak ka lae?", ["His and hers","Nia is already \"he\" or \"she\", so one nia is enough for \"his\" and \"her\".","How is her mother?"], ["Dele e dela","Nia já é «ele» ou «ela», por isso basta um nia para «dele» e «dela».","Como está a mãe dela?"]]],
w: `naran|name|nome
saida|what|o quê
sé|who|quem
ne'e|this|este, isto
ha'u-nia|my|meu, minha
ita-nia|your (polite); our (including you)|seu, sua; nosso (contigo)
inan|mother|mãe
aman|father|pai
oan|child, son or daughter|filho, filha
kaben|husband or wife|marido, mulher|also "to marry"|também «casar»
belun|friend|amigo, amiga
uma|house, home|casa`,
s: `Ita-nia naran saida?|What is your name?|Como se chama?
Ha'u-nia naran Lisa.|My name is Lisa.|Chamo-me Lisa.
Ne'e sé?|Who is this?|Quem é este?
Ne'e ha'u-nia inan.|This is my mother.|Esta é a minha mãe.
Nia ha'u-nia belun.|She is my friend.|Ela é minha amiga.
Ha'u-nia aman la moras.|My father is not sick.|O meu pai não está doente.
Ne'e ita-nia kaben ka?|Is this your husband?|Este é o seu marido?
Ne'e Maria nia uma.|This is Maria's house.|Esta é a casa da Maria.
Ha'u-nia oan nia naran Tomás.|My child's name is Tomás.|O meu filho chama-se Tomás.`,
gap: `Ita-nia naran [saida]?|What is your name?|Como se chama?|sé, ne'e
Ne'e [sé]?|Who is this?|Quem é este?|saida, naran
Ne'e Maria [nia] uma.|This is Maria's house.|Esta é a casa da Maria.|ne'e, ita` },

{ bi: "Ita hosi ne'ebé?", en: "Where are you from?", pt: "De onde é?", pose: "lookup",
tips: [
["Ha'u hosi Austrália.", ["Hosi: from","Hosi says where you come from, and it needs no other verb. Some people say husi. Ne'ebé, \"where\", takes the place of the answer.","I'm from Australia."], ["Hosi: de","Hosi diz de onde se é e não precisa de outro verbo. Há quem diga husi. Ne'ebé, «onde», fica no lugar da resposta.","Sou da Austrália."]],
["Maria iha uma.", ["Iha: in, at, on","Iha is the all-purpose word for place. Where something is: iha ne'ebé? Here: iha ne'e. There: iha ne'ebá.","Maria is at home."], ["Iha: em","Iha serve para qualquer lugar. Onde está: iha ne'ebé? Aqui: iha ne'e. Ali: iha ne'ebá.","A Maria está em casa."]],
["Bá uma.", ["Where are you going?","Ita bá ne'ebé? is a friendly greeting to someone walking by, not a nosy question. A short, vague answer is fine.","Going home."], ["Aonde vai?","Ita bá ne'ebé? é um cumprimento simpático a quem passa, não uma pergunta indiscreta. Basta uma resposta curta e vaga.","Vou para casa."]]],
w: `hosi|from|de|also husi|também husi
ne'ebé|where|onde
iha|in, at, on|em
iha ne'e|here|aqui
iha ne'ebá|there|ali, lá
hela|live, stay|morar, ficar
serbisu|work|trabalhar, trabalho|also servisu; from Portuguese "serviço"|também servisu; de «serviço»
mai|come|vir
eskola|school|escola
Austrália|Australia|Austrália
Portugál|Portugal|Portugal`,
s: `Ita hosi ne'ebé?|Where are you from?|De onde é?
Ha'u hosi Austrália.|I'm from Australia.|Sou da Austrália.
Nia hosi Portugál.|He is from Portugal.|Ele é de Portugal.
Ita hela iha ne'ebé?|Where do you live?|Onde mora?
Ha'u hela iha Dili.|I live in Dili.|Moro em Díli.
Nia serbisu iha eskola.|She works at a school.|Ela trabalha numa escola.
Ita bá ne'ebé?|Where are you going?|Aonde vai?
Mai iha ne'e!|Come here!|Venha cá!
Sira hela iha ne'ebá.|They live there.|Eles moram ali.`,
gap: `Ha'u [hosi] Austrália.|I'm from Australia.|Sou da Austrália.|iha, mai
Ha'u hela [iha] Dili.|I live in Dili.|Moro em Díli.|hosi, bá
Ita bá [ne'ebé]?|Where are you going?|Aonde vai?|ne'e, saida` },

{ bi: "Ita hatene Tetun ka?", en: "Can you speak Tetum?", pt: "Sabe tétum?", pose: "listen",
tips: [
["Ha'u ko'alia Tetun.", ["Tetun or Tetum?","English often uses the Portuguese spelling, Tetum. In the language itself it is Tetun, with an n, and the stress is on the first syllable.","I speak Tetum."], ["Tetun ou tétum?","Em português escreve-se tétum. Na própria língua é Tetun, com n, e o acento também cai na primeira sílaba.","Falo tétum."]],
["Ita kole ka?", ["Asking yes or no","Add ka to the end of a sentence to make it a question.","Are you tired?"], ["Perguntas de sim ou não","Junta ka no fim da frase para fazer uma pergunta.","Está cansado?"]],
["Ita hatene Inglés ka? Hatene. / La hatene.", ["Yes: say the verb again","Sin and lae mean yes and no, but the usual answer repeats the main word of the question, with la in front for no.","Do you know English? I do. / I don't."], ["Sim: repete-se o verbo","Sin e lae são sim e não, mas, como em português, responde-se quase sempre repetindo o verbo, com la antes para dizer que não.","Sabe inglês? Sei. / Não sei."]],
["Ha'u bele bá ka?", ["Know and can","Hatene is to know something or know how to do it. Bele is to be able or allowed to.","May I go?"], ["Saber e poder","Hatene é saber alguma coisa ou saber fazê-la. Bele é poder.","Posso ir?"]]],
w: `hatene|know, know how to|saber
ko'alia|speak, talk|falar
kompriende|understand|compreender|also komprende|também komprende
bele|can, may|poder
ka|makes a question; or|faz uma pergunta; ou
sin|yes|sim
lae|no|não
uitoan|a little|um pouco|also oituan|também oituan
neineik|slowly|devagar
favór ida|please|por favor
deskulpa|sorry|desculpe
ho|and, with|e, com
Inglés|English|inglês
Portugés|Portuguese|português`,
s: `Ita hatene ko'alia Tetun ka?|Do you know how to speak Tetum?|Sabe falar tétum?
Sin, hatene uitoan.|Yes, a little.|Sim, sei um pouco.
Ha'u ko'alia Inglés ho Portugés.|I speak English and Portuguese.|Falo inglês e português.
Deskulpa, ha'u la kompriende.|Sorry, I don't understand.|Desculpe, não compreendo.
Favór ida, ko'alia neineik.|Please speak slowly.|Por favor, fale devagar.
Ita bele ko'alia Inglés ka?|Can you speak English?|Pode falar inglês?
Lae, ha'u la hatene.|No, I don't know.|Não, não sei.`,
gap: `Ita hosi Dili [ka]?|Are you from Dili?|É de Díli?|la, sé
Ha'u [bele] bá ka?|May I go?|Posso ir?|hatene, hela
Favór ida, ko'alia [neineik].|Please speak slowly.|Por favor, fale devagar.|kole, moras`,
talk: `Rosa|Bondia, señór. Di'ak ka lae?|Good morning, sir. How are you?|Bom dia, senhor. Como está?
Ben|Di'ak, obrigadu. Mana di'ak ka lae?|Well, thank you. How are you?|Bem, obrigado. E a mana, como está?
Rosa|Ha'u di'ak. Ita-nia naran saida?|I'm well. What is your name?|Estou bem. Como se chama?
Ben|Ha'u-nia naran Ben. Ha'u hosi Austrália.|My name is Ben. I'm from Australia.|Chamo-me Ben. Sou da Austrália.
Rosa|Aa! Ita hatene ko'alia Tetun!|Oh! You can speak Tetum!|Ah! Sabe falar tétum!
Ben|Uitoan de'it. Favór ida, ko'alia neineik.|Just a little. Please speak slowly.|Só um pouco. Por favor, fale devagar.
Rosa|Di'ak. Ita hela iha Dili ka?|All right. Do you live in Dili?|Está bem. Mora em Díli?
Ben|Hela. Ha'u serbisu iha eskola.|I do. I work at a school.|Moro. Trabalho numa escola.`,
ask: [["Where is Ben from?","De onde é o Ben?",["Australia","Dili","Portugal"],["Da Austrália","De Díli","De Portugal"]],
["Where does he work?","Onde trabalha ele?",["At a school","At a hospital","At home"],["Numa escola","Num hospital","Em casa"]],
["What does he ask Rosa to do?","O que pede ele à Rosa?",["Speak slowly","Speak English","Come home"],["Que fale devagar","Que fale inglês","Que vá para casa"]]] }
]});

CH({ tp: "Uma-kain", en: "Family and home", pt: "Família e casa", lessons: [
{ bi: "Ha'u-nia família", en: "My family", pt: "A minha família", pose: "hug",
tips: [
["Ha'u-nia biin ho ha'u-nia alin-mane.", ["Older or younger?","Tetum cares more about age than about brother or sister. Maun is an older brother and biin an older sister, but alin is anyone younger. Add mane (man) or feto (woman) if it matters.","My older sister and my younger brother."], ["Mais velho ou mais novo?","Em tétum conta mais a idade do que o sexo. Maun é o irmão mais velho e biin a irmã mais velha, mas alin é qualquer irmão mais novo. Junta mane (homem) ou feto (mulher) se for preciso.","A minha irmã mais velha e o meu irmão mais novo."]],
["Ha'u-nia inan-aman hela iha Baucau.", ["Two words in one","Tetum likes to join two related words. Inan-aman, mother and father, is parents. Maun-alin, older and younger, is brothers and sisters.","My parents live in Baucau."], ["Duas palavras numa","O tétum gosta de juntar duas palavras do mesmo género. Inan-aman, mãe e pai, são os pais. Maun-alin, mais velho e mais novo, são os irmãos.","Os meus pais moram em Baucau."]],
["Feto ne'e ha'u-nia tia.", ["This woman","Ne'e comes after the noun: feto ne'e, this woman. On its own, before the rest, it means \"this is\".","This woman is my aunt."], ["Esta mulher","Ne'e vem depois do nome: feto ne'e, esta mulher. Sozinho, no início, quer dizer «isto é».","Esta mulher é minha tia."]]],
w: `família|family|família
inan-aman|parents|pais
maun-alin|brothers and sisters|irmãos
biin|older sister (when you talk about her)|irmã mais velha (ao falar dela)|to talk to her, say mana|para falar com ela, diz-se mana
alin-mane|younger brother|irmão mais novo
alin-feto|younger sister|irmã mais nova
avó|grandparent|avô, avó
tiu|uncle|tio
tia|aunt|tia
feto|woman|mulher
mane|man|homem
ami-nia|our (not including you)|nosso, nossa (sem ti)
sira-nia|their|deles, delas`,
s: `Ne'e ha'u-nia família.|This is my family.|Esta é a minha família.
Ha'u-nia inan-aman hela iha Baucau.|My parents live in Baucau.|Os meus pais moram em Baucau.
Ha'u-nia biin naran Rosa.|My older sister is called Rosa.|A minha irmã mais velha chama-se Rosa.
Nia alin-mane moras.|Her younger brother is sick.|O irmão mais novo dela está doente.
Nia alin-feto mestra.|His younger sister is a teacher.|A irmã mais nova dele é professora.
Ami-nia avó hela iha ne'e.|Our grandmother lives here.|A nossa avó mora aqui.
Sira-nia uma iha Dili.|Their house is in Dili.|A casa deles é em Díli.
Feto ne'e ha'u-nia tia.|This woman is my aunt.|Esta mulher é minha tia.
Mane ne'e la'ós ha'u-nia tiu.|This man is not my uncle.|Este homem não é meu tio.
Ha'u-nia maun-alin hela iha Austrália.|My brothers and sisters live in Australia.|Os meus irmãos moram na Austrália.`,
gap: `Feto [ne'e] ha'u-nia tia.|This woman is my aunt.|Esta mulher é minha tia.|nia, iha
Ha'u-nia [inan-aman] hela iha Baucau.|My parents live in Baucau.|Os meus pais moram em Baucau.|maun-alin, naran
[Sira-nia] uma iha Dili.|Their house is in Dili.|A casa deles é em Díli.|Sira, Ami-nia` },

{ bi: "Ida, rua, tolu", en: "Counting to ten", pt: "Contar até dez", pose: "reach",
tips: [
["Uma rua.", ["The number comes second","Say the thing first, then the number: uma rua, two houses. The noun stays the same, with no plural.","Two houses."], ["O número vem depois","Diz-se primeiro a coisa e depois o número: uma rua, duas casas. O nome não muda, porque não há plural.","Duas casas."]],
["Mestri na'in-rua.", ["Counting people","For people, put na'in before the number. You can leave it out with ida, one: mestri ida.","Two teachers."], ["Contar pessoas","Para pessoas, põe na'in antes do número. Com ida, um, normalmente não se usa: mestri ida.","Dois professores."]],
["Ema na'in-hira?", ["How many?","Hira stands where the number would go. It is \"how many\" and \"how much\".","How many people?"], ["Quantos?","Hira fica no lugar do número. Tanto é «quantos» como «quanto».","Quantas pessoas?"]]],
w: `ida|one; a|um, uma
rua|two|dois, duas
tolu|three|três
haat|four|quatro
lima|five|cinco
neen|six|seis
hitu|seven|sete
ualu|eight|oito|also walu|também walu
sia|nine|nove
sanulu|ten|dez
hira|how many, how much|quantos, quanto
na'in|goes before the number when you count people|vai antes do número ao contar pessoas
ema|person, people|pessoa, gente`,
s: `Ida, rua, tolu, haat, lima.|One, two, three, four, five.|Um, dois, três, quatro, cinco.
Neen, hitu, ualu, sia, sanulu.|Six, seven, eight, nine, ten.|Seis, sete, oito, nove, dez.
Ema na'in-hira hela iha ne'e?|How many people live here?|Quantas pessoas moram aqui?
Ema na'in-ualu hela iha ne'e.|Eight people live here.|Moram aqui oito pessoas.
Ha'u haree uma tolu.|I can see three houses.|Vejo três casas.
Mestri na'in-rua hosi Portugál.|Two teachers are from Portugal.|Dois professores são de Portugal.
Mestri ida hosi Austrália.|One teacher is from Australia.|Um professor é da Austrália.`,
gap: `Mestri [na'in]-rua hosi Portugál.|Two teachers are from Portugal.|Dois professores são de Portugal.|ida, ema
Ema na'in-[hira] hela iha ne'e?|How many people live here?|Quantas pessoas moram aqui?|saida, sé
Ha'u haree uma [tolu].|I can see three houses.|Vejo três casas.|na'in-tolu, hira` },

{ bi: "Ita iha oan ka?", en: "Have and have not", pt: "Ter e não ter", pose: "sit",
tips: [
["Nia iha livru rua.", ["Iha is also \"have\"","The word for in, at and on is also the word for have. What follows tells you which it is.","He has two books."], ["Iha também é «ter»","A palavra para «em» também é a palavra para «ter». O que vem a seguir mostra qual é.","Ele tem dois livros."]],
["Ha'u la iha karreta.", ["Not having: la iha","Say la iha for not having something. To say that someone is not in a place, use la'ós iha: nia la'ós iha uma.","I don't have a car."], ["Não ter: la iha","Para não ter, diz-se la iha. Para dizer que alguém não está num lugar, usa-se la'ós iha: nia la'ós iha uma.","Não tenho carro."]],
["Ita iha oan ka?", ["A friendly question","People will often ask whether you are married and have children. It is a normal way to get to know you. Answer Iha or La iha.","Do you have children?"], ["Uma pergunta simpática","É normal perguntarem-te se és casado e se tens filhos: é uma forma de te conhecerem. Responde-se Iha ou La iha.","Tem filhos?"]]],
w: `la iha|not have; there isn't|não ter; não há
oan-mane|son|filho
oan-feto|daughter|filha
labarik|child (a young person)|criança
bebé|baby|bebé
klosan|single, unmarried|solteiro
livru|book|livro
karreta|car|carro|also kareta|também kareta
asu|dog|cão
manu|chicken, bird|galinha, ave
karau|buffalo|búfalo
de'it|only, just|só, apenas`,
s: `Ita iha oan ka?|Do you have children?|Tem filhos?
Iha. Ha'u iha oan-feto ida.|Yes. I have one daughter.|Tenho. Tenho uma filha.
Nia iha oan-mane na'in-rua.|She has two sons.|Ela tem dois filhos.
Ha'u klosan. Ha'u la iha oan.|I'm single. I don't have children.|Sou solteiro. Não tenho filhos.
Sira iha bebé ida.|They have a baby.|Eles têm um bebé.
Labarik ne'e iha livru tolu.|This child has three books.|Esta criança tem três livros.
Ami iha asu ida de'it.|We only have one dog.|Só temos um cão.
Ha'u-nia tiu iha karau lima ho manu sanulu.|My uncle has five buffaloes and ten chickens.|O meu tio tem cinco búfalos e dez galinhas.
Nia la iha karreta.|He doesn't have a car.|Ele não tem carro.
Nia la'ós iha uma.|She is not at home.|Ela não está em casa.`,
gap: `Ha'u [la iha] karreta.|I don't have a car.|Não tenho carro.|la'ós, la hela
Nia [la'ós] iha uma.|She is not at home.|Ela não está em casa.|la, lae
Ami iha asu ida [de'it].|We only have one dog.|Só temos um cão.|hira, ka` },

{ bi: "Ita tinan hira?", en: "Age and bigger numbers", pt: "Idade e números maiores", pose: "rest",
tips: [
["Ha'u tinan tolunulu.", ["You are your years","Tinan is year. Put it between the person and the number: I, years, thirty.","I am thirty."], ["A idade","Tinan é ano. Põe-se entre a pessoa e o número: eu, anos, trinta. Não se usa «ter».","Tenho trinta anos."]],
["Ruanulu-resin-lima.", ["Building numbers","Tens end in -nulu: ruanulu, twenty, tolunulu, thirty. To add units, use resin, \"extra\": sanulu-resin-ida is ten and one extra, eleven.","Twenty-five."], ["Formar números","As dezenas acabam em -nulu: ruanulu, vinte, tolunulu, trinta. Para juntar as unidades usa-se resin, «a mais»: sanulu-resin-ida é dez e mais um, onze.","Vinte e cinco."]],
["Atus ida, atus rua, rihun ida.", ["Three sets of numbers","People also count in Portuguese and Indonesian, above all for prices, dates and big numbers. The Tetum numbers will always be understood.","One hundred, two hundred, one thousand."], ["Três maneiras de contar","Também se conta em português e em indonésio, sobretudo preços, datas e números grandes. Ou seja, já sabes metade! Os números em tétum compreendem-se sempre.","Cem, duzentos, mil."]]],
w: `tinan|year|ano
sanulu-resin-ida|eleven|onze
ruanulu|twenty|vinte
tolunulu|thirty|trinta
haatnulu|forty|quarenta
limanulu|fifty|cinquenta
neenulu|sixty|sessenta
atus|hundred|cem, cento
rihun|thousand|mil
katuas|old man|velho, homem idoso|also a respectful way to say "sir"|também forma respeitosa de tratar
ferik|old woman|velha, mulher idosa`,
s: `Ita tinan hira?|How old are you?|Quantos anos tem?
Ha'u tinan tolunulu.|I am thirty.|Tenho trinta anos.
Ha'u-nia oan tinan sanulu-resin-ida.|My child is eleven.|O meu filho tem onze anos.
Ha'u-nia aman tinan limanulu-resin-rua.|My father is fifty-two.|O meu pai tem cinquenta e dois anos.
Nia tinan ruanulu, nia maun tinan haatnulu.|She is twenty, her older brother is forty.|Ela tem vinte anos, o irmão mais velho tem quarenta.
Katuas ne'e tinan neenulu.|This old man is sixty.|Este velho tem sessenta anos.
Ferik ne'e iha oan na'in-hitu.|This old woman has seven children.|Esta velha tem sete filhos.
Eskola ne'e iha labarik atus ida.|This school has a hundred children.|Esta escola tem cem crianças.
Ema rihun ida hela iha ne'e.|A thousand people live here.|Moram aqui mil pessoas.`,
gap: `Ha'u [tinan] tolunulu.|I am thirty.|Tenho trinta anos.|iha, na'in
Ha'u-nia oan tinan sanulu-[resin]-ida.|My child is eleven.|O meu filho tem onze anos.|nulu, atus
Eskola ne'e iha labarik [atus] ida.|This school has a hundred children.|Esta escola tem cem crianças.|rihun, hira` },

{ bi: "Uma boot ida", en: "Describing things", pt: "Descrever coisas", pose: "point",
tips: [
["Uma boot ida.", ["The describing word follows","Say the thing, then what it is like, then ida or ne'e: uma boot ida, a big house; uma boot ne'e, this big house.","A big house."], ["O adjetivo vem depois","Como em português, diz-se primeiro a coisa e depois como ela é. Ida ou ne'e vêm no fim: uma boot ida, uma casa grande; uma boot ne'e, esta casa grande.","Uma casa grande."]],
["Karreta ne'e foun.", ["This car is new","Put ne'e in the middle and you have a whole sentence, with no word for \"is\".","This car is new."], ["Este carro é novo","Com ne'e no meio já é uma frase completa, sem verbo «ser».","Este carro é novo."]],
["Boot loos, boot liu.", ["Very and more","Both come after the word. Loos is \"very\". Liu is \"more\", and can also be \"most\" or \"too\", depending on the talk.","Very big, bigger."], ["Muito e mais","Os dois vêm depois da palavra. Loos é «muito». Liu é «mais», e pode ser «o mais» ou «demasiado», conforme a conversa.","Muito grande, maior."]],
["Maria bonita, José bonitu.", ["A rare exception","Tetum words don't change for men and women. Bonitu, from Portuguese, is one of the few that do.","Maria is pretty, José is handsome."], ["Uma exceção rara","As palavras em tétum não têm masculino nem feminino. Bonitu, que vem do português, é uma das poucas que mudam.","A Maria é bonita, o José é bonito."]]],
w: `boot|big|grande
ki'ik|small|pequeno
foun|new|novo
tuan|old (of things)|velho (coisas)
aat|bad, broken|mau, estragado
bonitu|good-looking (of a man)|bonito|feminine: bonita|feminino: bonita
naruk|long|comprido, longo
badak|short|curto
aas|high, tall|alto
loos|very; true, right|muito; certo
liu|more; past|mais; passado
foho|mountain|montanha
lisaun|lesson|lição`,
s: `Ami iha uma boot ida.|We have a big house.|Temos uma casa grande.
Karreta ne'e foun.|This car is new.|Este carro é novo.
Karreta tuan ne'e aat.|This old car is broken.|Este carro velho está estragado.
Asu ne'e ki'ik loos.|This dog is very small.|Este cão é muito pequeno.
Foho ne'e aas loos.|This mountain is very high.|Esta montanha é muito alta.
José bonitu.|José is good-looking.|O José é bonito.
Lisaun ne'e naruk.|This lesson is long.|Esta lição é comprida.
Livru ne'e badak liu.|This book is shorter.|Este livro é mais curto.
Uma ne'e boot liu.|This house is bigger.|Esta casa é maior.`,
gap: `Ami iha uma [boot ida].|We have a big house.|Temos uma casa grande.|ida boot, boot rua
Foho ne'e aas [loos].|This mountain is very high.|Esta montanha é muito alta.|la, ka
Karreta [ne'e] foun.|This car is new.|Este carro é novo.|iha, nia` },

{ bi: "Iha uma laran", en: "Inside the house", pt: "Dentro de casa", pose: "read",
tips: [
["Livru iha meza leten.", ["On, under, inside","Put iha before the noun and the place word after it: iha meza leten is \"at the table's top\", on the table.","The book is on the table."], ["Em cima, em baixo, dentro","Põe iha antes do nome e a palavra de lugar depois: iha meza leten é «na parte de cima da mesa», em cima da mesa.","O livro está em cima da mesa."]],
["Iha asu ida iha uma laran.", ["There is","At the start of a sentence, iha is \"there is\". That is why you can meet it twice in one line.","There is a dog in the house."], ["Há","No início da frase, iha é «há». Por isso pode aparecer duas vezes na mesma frase.","Há um cão dentro de casa."]],
["Dapur iha kotuk.", ["Face and back","Some place words are parts of the body. Oin is also face, and kotuk is also back.","The kitchen is at the back."], ["Cara e costas","Algumas palavras de lugar são partes do corpo. Oin também é cara, e kotuk também é costas.","A cozinha fica atrás."]]],
w: `laran|inside|dentro
leten|on top, above|em cima
okos|under, below|em baixo
oin|in front; face|à frente; cara
kotuk|behind; back|atrás; costas
sorin|beside; side|ao lado; lado
meza|table|mesa
kadeira|chair|cadeira
kuartu|room, bedroom|quarto
odamatan|door|porta
janela|window|janela
dapur|kitchen|cozinha|from Indonesian|do indonésio`,
s: `Ha'u-nia inan iha uma laran.|My mother is inside the house.|A minha mãe está dentro de casa.
Livru iha meza leten.|The book is on the table.|O livro está em cima da mesa.
Asu iha kadeira okos.|The dog is under the chair.|O cão está debaixo da cadeira.
Karreta iha uma oin.|The car is in front of the house.|O carro está à frente da casa.
Dapur iha kotuk.|The kitchen is at the back.|A cozinha fica atrás.
Ha'u-nia uma iha eskola sorin.|My house is beside the school.|A minha casa fica ao lado da escola.
Uma ne'e iha kuartu tolu.|This house has three bedrooms.|Esta casa tem três quartos.
Odamatan ne'e aat.|This door is broken.|Esta porta está estragada.
Kuartu ne'e iha janela rua.|This room has two windows.|Este quarto tem duas janelas.`,
gap: `Livru iha meza [leten].|The book is on the table.|O livro está em cima da mesa.|laran, okos
Karreta iha uma [oin].|The car is in front of the house.|O carro está à frente da casa.|kotuk, laran
[Iha] asu ida iha uma laran.|There is a dog in the house.|Há um cão dentro de casa.|Ne'e, Nia`,
talk: `Ben|Bondia! Ne'e ita-nia uma ka?|Good morning! Is this your house?|Bom dia! Esta é a sua casa?
Rosa|Sin. Uma ne'e ki'ik, maibé ami-nia família boot!|Yes. The house is small, but our family is big!|Sim. A casa é pequena, mas a nossa família é grande!
Ben|Ema na'in-hira hela iha ne'e?|How many people live here?|Quantas pessoas moram aqui?
Rosa|Na'in-hitu. Ha'u, ha'u-nia kaben, ha'u-nia inan-aman ho oan na'in-tolu.|Seven. Me, my husband, my parents and three children.|Sete. Eu, o meu marido, os meus pais e três filhos.
Ben|Ita-nia oan tinan hira?|How old are your children?|Que idade têm os seus filhos?
Rosa|Tomás tinan sanulu, Ana tinan hitu, ho bebé tinan ida.|Tomás is ten, Ana is seven, and the baby is one.|O Tomás tem dez anos, a Ana tem sete e o bebé tem um.
Ben|Tomás iha ne'ebé?|Where is Tomás?|Onde está o Tomás?
Rosa|Nia iha uma kotuk ho asu.|He is behind the house with the dog.|Está atrás da casa com o cão.`,
ask: [["How many people live in the house?","Quantas pessoas moram na casa?",["Seven","Three","Ten"],["Sete","Três","Dez"]],
["How old is Ana?","Quantos anos tem a Ana?",["Seven","Ten","One"],["Sete","Dez","Um"]],
["Where is Tomás?","Onde está o Tomás?",["Behind the house","At school","In the kitchen"],["Atrás da casa","Na escola","Na cozinha"]]] }
]});

CH({ tp: "Halo planu", en: "Time, places and plans", pt: "Horas, lugares e planos", lessons: [
{ bi: "Tuku hira?", en: "Telling the time", pt: "As horas", pose: "lookup",
tips: [
["Agora tuku lima.", ["O'clock","Tuku comes before the number. Tuku hira? is \"what time?\".","It is five o'clock now."], ["As horas","Tuku vem antes do número. Tuku hira? é «que horas?».","Agora são cinco horas."]],
["Tuku sanulu ho balu.", ["Half past","Balu is half, or some. Ho balu, \"and a half\", is half past.","Half past ten."], ["E meia","Balu é metade, ou alguns. Ho balu é «e meia».","Dez e meia."]],
["Tuku lima dadeer, tuku lima lokraik.", ["Morning or afternoon","Add dadeer, lokraik or kalan after the hour. Dadeer runs until about eleven, and meiudia is the middle of the day.","Five in the morning, five in the afternoon."], ["Da manhã ou da tarde","Junta dadeer, lokraik ou kalan depois da hora. Dadeer vai até às onze, mais ou menos, e meiudia é o meio do dia.","Cinco da manhã, cinco da tarde."]]],
w: `tuku|o'clock|horas (no relógio)
agora|now|agora
balu|half; some|meia, metade; alguns
dadeer|morning|manhã
meiudia|midday|meio-dia
lokraik|afternoon|tarde
kalan|night, evening|noite
oras|hour, time|hora, tempo
minutu|minute|minuto
loke|open|abrir
tama|enter, go in, start|entrar`,
s: `Agora tuku hira?|What time is it now?|Que horas são agora?
Agora tuku sanulu ho balu.|It is half past ten now.|Agora são dez e meia.
Eskola tama tuku hitu dadeer.|School starts at seven in the morning.|A escola começa às sete da manhã.
Agora meiudia.|It is midday now.|Agora é meio-dia.
Ita mai tuku hira?|What time are you coming?|A que horas vem?
Ha'u mai tuku haat lokraik.|I'm coming at four in the afternoon.|Venho às quatro da tarde.
Ami bá uma tuku neen kalan.|We go home at six in the evening.|Vamos para casa às seis da noite.
Nia serbisu oras ualu.|She works eight hours.|Ela trabalha oito horas.
Ha'u iha minutu lima de'it.|I only have five minutes.|Só tenho cinco minutos.
Sira loke odamatan tuku sia.|They open the door at nine.|Eles abrem a porta às nove.`,
gap: `Agora [tuku] hira?|What time is it now?|Que horas são agora?|oras, tinan
Agora tuku sanulu ho [balu].|It is half past ten now.|Agora são dez e meia.|ida, minutu
Ha'u mai tuku haat [lokraik].|I'm coming at four in the afternoon.|Venho às quatro da tarde.|dadeer, meiudia` },

{ bi: "Ohin, aban, horisehik", en: "Days of the week", pt: "Os dias da semana", pose: "read",
tips: [
["Ohin loron saida?", ["Days you may know","The names of the days come from Portuguese. In official writing you will also see loron in front: loron-segunda.","What day is it today?"], ["Dias conhecidos","Os nomes dos dias vêm do português, sem «feira». Em textos oficiais também se vê loron antes: loron-segunda.","Que dia é hoje?"]],
["Horisehik ha'u bá Baucau.", ["Time words do the work","The verb never changes, so words such as horisehik and aban tell you when. They usually open the sentence, or close it.","Yesterday I went to Baucau."], ["As palavras de tempo","O verbo não muda, por isso são palavras como horisehik e aban que dizem quando. Costumam abrir ou fechar a frase.","Ontem fui a Baucau."]],
["Ohin loron ha'u la serbisu.", ["Two parts of today","Ohin loron is today as a whole. Ohin on its own often means earlier today, and orsida means later today.","I'm not working today."], ["Duas partes de hoje","Ohin loron é o dia de hoje. Ohin sozinho é muitas vezes «há pouco», e orsida é «daqui a pouco, mais logo».","Hoje não trabalho."]]],
w: `Segunda|Monday|segunda-feira
Tersa|Tuesday|terça-feira
Kuarta|Wednesday|quarta-feira
Kinta|Thursday|quinta-feira
Sesta|Friday|sexta-feira
Sábadu|Saturday|sábado
Domingu|Sunday|domingo
loron|day|dia
semana|week|semana
ohin|today; earlier today|hoje; há pouco
aban|tomorrow|amanhã
horisehik|yesterday|ontem|also horiseik|também horiseik`,
s: `Ohin loron saida?|What day is it today?|Que dia é hoje?
Ohin loron Segunda.|Today is Monday.|Hoje é segunda-feira.
Aban Tersa.|Tomorrow is Tuesday.|Amanhã é terça-feira.
Horisehik Domingu.|Yesterday was Sunday.|Ontem foi domingo.
Kuarta ami bá Baucau.|On Wednesday we are going to Baucau.|Na quarta-feira vamos a Baucau.
Kinta ho Sesta nia iha Dili.|On Thursday and Friday she is in Dili.|Na quinta e na sexta ela está em Díli.
Ha'u la serbisu iha Sábadu.|I don't work on Saturday.|Não trabalho ao sábado.
Semana ida iha loron hitu.|A week has seven days.|Uma semana tem sete dias.`,
gap: `[Aban] ha'u bá Baucau.|Tomorrow I am going to Baucau.|Amanhã vou a Baucau.|Horisehik, Agora
[Horisehik] Domingu.|Yesterday was Sunday.|Ontem foi domingo.|Aban, Semana
Semana ida iha [loron] hitu.|A week has seven days.|Uma semana tem sete dias.|tinan, oras` },

{ bi: "Ona, sei, seidauk", en: "Already, will, not yet", pt: "Já, vai, ainda não", pose: "laptop",
tips: [
["Nia mai ona.", ["Already: ona","Ona goes after the verb. Something has happened, or is under way, and it matters now. Ha'u bá ona is what you say as you leave: I'm off.","She has come. / She is on her way."], ["Já: ona","Ona vem depois do verbo. Alguma coisa já aconteceu, ou já começou, e isso conta agora. Ha'u bá ona é o que se diz ao sair: vou andando.","Ela já veio. / Ela já vem a caminho."]],
["Ha'u sei bá aban.", ["Will: sei","Sei goes before the verb, for something that is sure to happen. With a time word, you can often leave it out.","I will go tomorrow."], ["Futuro: sei","Sei vem antes do verbo, para algo que vai mesmo acontecer. Com uma palavra de tempo, muitas vezes nem é preciso.","Irei amanhã."]],
["Sira seidauk mai.", ["Not yet: seidauk","Seidauk goes straight before the verb. On its own, it is a handy answer: Seidauk! Not yet!","They haven't come yet."], ["Ainda não: seidauk","Seidauk vem mesmo antes do verbo. Sozinho, é uma resposta muito útil: Seidauk! Ainda não!","Eles ainda não vieram."]],
["Bainhira mak ita bá? Ita mai hori-bainhira?", ["Two words for when","Bainhira asks about the future and usually opens the sentence, followed by mak. Hori-bainhira asks about the past.","When are you going? When did you come?"], ["Duas palavras para «quando»","Bainhira pergunta pelo futuro e costuma abrir a frase, seguido de mak. Hori-bainhira pergunta pelo passado.","Quando vai? Quando veio?"]]],
w: `ona|already, now|já
sei|will|vai (futuro)
seidauk|not yet|ainda não
hela (2)|in the middle of doing (after a verb)|estar a fazer (depois do verbo)
tiha ona|have already done|já (ação terminada)
bainhira|when (in the future)|quando (no futuro)
hori-bainhira|when (in the past)|quando (no passado)
orsida|later today, soon|mais logo, daqui a pouco
to'o|arrive; until, enough|chegar; até; bastar
fila|go back; turn|voltar; virar
mak|points to the word before it|destaca a palavra anterior`,
s: `Nia to'o ona.|He has arrived.|Ele já chegou.
Sira seidauk mai.|They haven't come yet.|Eles ainda não vieram.
Ha'u sei bá aban.|I will go tomorrow.|Irei amanhã.
Ami serbisu hela.|We are working.|Estamos a trabalhar.
Rosa fila tiha ona.|Rosa has already gone back.|A Rosa já voltou.
Bainhira mak ita bá Dili?|When are you going to Dili?|Quando vai a Díli?
Ita mai hori-bainhira?|When did you come?|Quando veio?
Orsida ha'u fila.|I'm going back later today.|Volto mais logo.`,
gap: `Sira [seidauk] mai.|They haven't come yet.|Eles ainda não vieram.|ona, sei
Ami serbisu [hela].|We are working.|Estamos a trabalhar.|sei, mak
Ita mai [hori-bainhira]?|When did you come?|Quando veio?|bainhira, orsida` },

{ bi: "Loro-loron", en: "Every day", pt: "Todos os dias", pose: "write",
tips: [
["Loro-loron, dadeer-dadeer.", ["Say it twice for \"every\"","Loron is day, and loro-loron is every day. The first half often loses its last letter. Dadeer-dadeer is every morning.","Every day, every morning."], ["Repetir é dizer «todos»","Loron é dia, e loro-loron é todos os dias. A primeira metade perde muitas vezes a última letra. Dadeer-dadeer é todas as manhãs.","Todos os dias, todas as manhãs."]],
["Ha'u hariis, depois ha'u han.", ["And then","Depois links one step to the next. You will hear it all through any Timorese story.","I bathe, then I eat."], ["Depois","Depois liga um passo ao seguinte, tal como em português. Ouve-se a toda a hora em qualquer história timorense.","Tomo banho e depois como."]],
["Ha'u tenke bá deskansa.", ["Go and do","If you have to go somewhere to do it, put bá before the verb. Tenke, \"must\", comes before both.","I must go and rest."], ["Ir fazer","Se é preciso ir a algum lugar para o fazer, põe bá antes do verbo. Tenke, «ter de», vem antes dos dois.","Tenho de ir descansar."]]],
w: `loro-loron|every day|todos os dias
hadeer|wake up, get up|acordar, levantar-se
hariis|bathe, wash yourself|tomar banho
halo|do, make|fazer
lee|read|ler
hakerek|write|escrever
aprende|learn|aprender
hanorin|teach|ensinar
rona|hear, listen to|ouvir
deskansa|rest|descansar
toba|lie down, sleep|deitar-se, dormir
depois|then, after that|depois
tenke|must, have to|ter de|also tenki|também tenki`,
s: `Ha'u hadeer tuku neen.|I get up at six.|Levanto-me às seis.
Depois ha'u hariis.|Then I bathe.|Depois tomo banho.
Ita halo saida?|What are you doing?|O que está a fazer?
Ha'u lee livru.|I am reading a book.|Estou a ler um livro.
Loro-loron ami aprende Tetun.|Every day we learn Tetum.|Todos os dias aprendemos tétum.
Nia hanorin Portugés.|She teaches Portuguese.|Ela ensina português.
Tomás hakerek nia naran.|Tomás is writing his name.|O Tomás escreve o seu nome.
Ita rona ka?|Can you hear?|Está a ouvir?
Ha'u tenke deskansa.|I must rest.|Tenho de descansar.
Labarik sira toba tuku ualu.|The children go to sleep at eight.|As crianças deitam-se às oito.`,
gap: `[Loro-loron] ami aprende Tetun.|Every day we learn Tetum.|Todos os dias aprendemos tétum.|Horisehik, Seidauk
Ita [halo] saida?|What are you doing?|O que está a fazer?|toba, tama
Ha'u [tenke] deskansa.|I must rest.|Tenho de descansar.|hela, ona` },

{ bi: "Liman loos, liman karuk", en: "Finding the way", pt: "Encontrar o caminho", pose: "point",
tips: [
["Fila ba liman loos.", ["Left hand, right hand","Liman is hand or arm. Liman loos, the \"right\" hand, is the right, and liman karuk is the left. Fila ba is \"turn to\".","Turn right."], ["Mão direita, mão esquerda","Liman é mão ou braço. Liman loos é a direita e liman karuk a esquerda. Fila ba é «virar para».","Vire à direita."]],
["Bá loos de'it.", ["Straight ahead","You met loos as \"very\". It is also \"straight\" and \"correct\".","Just go straight ahead."], ["Sempre em frente","Já conheces loos como «muito». Também é «direito» e «certo».","Vá sempre em frente."]],
["Ha'u la'o ba merkadu.", ["Bá and ba","Bá with an accent is the verb go. Ba without one is the small word \"to\", for moving away from here. Towards here, use mai.","I'm walking to the market."], ["Bá e ba","Bá com acento é o verbo «ir». Ba sem acento é a palavrinha «para», quando alguém se afasta. Para cá, usa-se mai.","Vou a pé para o mercado."]],
["Para iha ne'e!", ["Getting on and off","You sa'e, climb, into a minibus, and tun, go down, to get off. To stop it, call out Para!","Stop here!"], ["Subir e descer","Num miniautocarro, sobe-se, sa'e, e desce-se, tun. Para o fazer parar, grita-se Para!","Pare aqui!"]]],
w: `dalan|road, way|estrada, caminho
la'o|walk|andar
liman loos|right-hand side|lado direito
liman karuk|left-hand side|lado esquerdo
ba|to (away from here)|para (daqui para lá)
para|stop|parar
besik|near|perto
dook|far|longe
sa'e|go up, get on|subir
tun|go down, get off|descer|also tuun|também tuun
mikrolét|minibus|miniautocarro
merkadu|market|mercado
ospitál|hospital|hospital
igreja|church|igreja`,
s: `Merkadu iha ne'ebé?|Where is the market?|Onde fica o mercado?
Fila ba liman loos.|Turn right.|Vire à direita.
Ospitál iha liman karuk.|The hospital is on the left.|O hospital fica à esquerda.
Igreja besik merkadu.|The church is near the market.|A igreja fica perto do mercado.
La dook, ita bele la'o.|It's not far, you can walk.|Não é longe, pode ir a pé.
Dalan ne'e naruk.|This road is long.|Esta estrada é comprida.
Ha'u sa'e mikrolét iha ne'e.|I get on the minibus here.|Apanho o miniautocarro aqui.
Favór ida, para iha ne'e.|Please stop here.|Por favor, pare aqui.
Nia tun iha igreja.|He gets off at the church.|Ele desce na igreja.`,
gap: `Fila ba liman [karuk].|Turn left.|Vire à esquerda.|dook, leten
Ha'u [sa'e] mikrolét iha ne'e.|I get on the minibus here.|Apanho o miniautocarro aqui.|tun, toba
La [dook], ita bele la'o.|It's not far, you can walk.|Não é longe, pode ir a pé.|besik, loos` },

{ bi: "Aban ita bá pasiar?", en: "Making plans", pt: "Combinar planos", pose: "wave",
tips: [
["Aban ita bá pasiar?", ["Shall we?","To suggest something, just say it with ita, as a statement or a question. Mai ita is a warmer \"let's\": Mai ita la'o!","Shall we go out tomorrow?"], ["Vamos?","Para propor alguma coisa, basta dizê-la com ita, como afirmação ou pergunta. Mai ita é um «vamos» mais caloroso: Mai ita la'o!","Vamos passear amanhã?"]],
["Ha'u atu bá uma.", ["About to: atu","Atu goes before the verb for what you mean to do or are about to do.","I'm about to go home."], ["Ir fazer: atu","Atu vem antes do verbo, para o que se pretende ou está prestes a fazer.","Vou agora para casa."]],
["Nia lakohi mai.", ["Want and not want","Hakarak is to want. The opposite is one word, lakohi, not la hakarak. To turn down an invitation, a kind excuse is more polite than lakohi.","She doesn't want to come."], ["Querer e não querer","Hakarak é querer. O contrário é uma só palavra, lakohi, e não la hakarak. Para recusar um convite, uma desculpa simpática é mais delicada do que lakohi.","Ela não quer vir."]]],
w: `pasiar|go out, go for a walk or a drive|passear
hakarak|want|querer
lakohi|not want|não querer
atu|about to, going to|ir (fazer), estar para
hamutuk|together|juntos
hasoru|meet|encontrar
malu|each other|um ao outro
hein|wait, wait for|esperar
festa|party, festival|festa
joga|play (a game)|jogar
bola|ball, football|bola, futebol
tasi|sea|mar
tasi-ibun|beach|praia|literally "the sea's mouth"|à letra, «boca do mar»`,
s: `Aban ita bá pasiar?|Shall we go out tomorrow?|Vamos passear amanhã?
Ita bá tasi-ibun hamutuk.|Let's go to the beach together.|Vamos juntos à praia.
Tasi besik.|The sea is near.|O mar fica perto.
Ha'u atu bá uma.|I'm about to go home.|Vou agora para casa.
Ita hasoru malu tuku hira?|What time shall we meet?|A que horas nos encontramos?
Ha'u hein ita iha ne'e.|I'll wait for you here.|Espero por si aqui.
Labarik sira hakarak joga bola.|The children want to play football.|As crianças querem jogar à bola.
Nia lakohi mai.|She doesn't want to come.|Ela não quer vir.
Sábadu iha festa ida.|There is a party on Saturday.|No sábado há uma festa.`,
gap: `Ha'u [atu] bá uma.|I'm about to go home.|Vou agora para casa.|ona, mak
Nia [lakohi] mai.|She doesn't want to come.|Ela não quer vir.|la'ós, lae
Ita hasoru [malu] tuku hira?|What time shall we meet?|A que horas nos encontramos?|hamutuk, sira`,
talk: `Rosa|Ben, aban ita halo saida?|Ben, what are you doing tomorrow?|Ben, o que faz amanhã?
Ben|Aban Sábadu. Ha'u la serbisu.|Tomorrow is Saturday. I'm not working.|Amanhã é sábado. Não trabalho.
Rosa|Ami atu bá tasi-ibun. Ita hakarak mai ka?|We are going to the beach. Do you want to come?|Nós vamos à praia. Quer vir?
Ben|Hakarak! Tasi-ibun dook ka?|I do! Is the beach far?|Quero! A praia é longe?
Rosa|La dook. Ita sa'e mikrolét iha merkadu oin.|It's not far. We get on the minibus in front of the market.|Não é longe. Apanhamos o miniautocarro à frente do mercado.
Ben|Ita hasoru malu tuku hira?|What time shall we meet?|A que horas nos encontramos?
Rosa|Tuku ualu ho balu dadeer.|Half past eight in the morning.|Às oito e meia da manhã.
Ben|Di'ak. Ha'u hein ita iha ne'ebá. Até amañá!|Good. I'll wait for you there. See you tomorrow!|Está bem. Espero por vocês lá. Até amanhã!`,
ask: [["Where are they going?","Aonde vão?",["To the beach","To the market","To church"],["À praia","Ao mercado","À igreja"]],
["What time will they meet?","A que horas se encontram?",["Half past eight","Eight o'clock","Half past nine"],["Às oito e meia","Às oito","Às nove e meia"]],
["Where do they get on the minibus?","Onde apanham o miniautocarro?",["In front of the market","At the beach","At Rosa's house"],["À frente do mercado","Na praia","Em casa da Rosa"]]] }
]});

CH({ tp: "Han ho hemu", en: "Food and shopping", pt: "Comida e compras", lessons: [
{ bi: "Mai han!", en: "Come and eat!", pt: "Venha comer!", pose: "flower",
tips: [
["Etu, foos, hare.", ["Three words for rice","Etu is cooked rice on your plate. Foos is the rice you buy to cook. Hare is rice still growing in the field.","Cooked rice, uncooked rice, rice in the field."], ["Três palavras para arroz","Etu é o arroz cozido, no prato. Foos é o arroz cru que se compra. Hare é o arroz ainda no campo.","Arroz cozido, arroz cru, arroz no campo."]],
["Ha'u hemu bee de'it, obrigadu.", ["A polite no","Offers of food and drink are generous and frequent. To say no, thank the person and give a small reason, or ask for something simpler.","I'll just drink water, thank you."], ["Um não delicado","Oferece-se comida e bebida com muita generosidade. Para recusar, agradece-se e dá-se uma pequena razão, ou pede-se algo mais simples.","Bebo só água, obrigado."]],
["Ita hakarak xá ka kafé?", ["This or that?","Between two things, ka is \"or\".","Would you like tea or coffee?"], ["Isto ou aquilo?","Entre duas coisas, ka é «ou».","Quer chá ou café?"]]],
w: `han|eat|comer|also haan|também haan
hemu|drink|beber
hahán|food|comida
etu|cooked rice|arroz cozido
paun|bread|pão
ikan|fish|peixe
na'an|meat|carne
modo|vegetables|legumes
ai-fuan|fruit|fruta
bee|water|água
kafé|coffee|café
xá|tea|chá`,
s: `Mai han!|Come and eat!|Venha comer!
Ita hakarak hemu saida?|What would you like to drink?|O que quer beber?
Ha'u hemu bee de'it, obrigada.|I'll just drink water, thank you.|Bebo só água, obrigada.
Ita hakarak xá ka kafé?|Would you like tea or coffee?|Quer chá ou café?
Ami han etu ho ikan.|We eat rice with fish.|Comemos arroz com peixe.
Nia la han na'an.|She doesn't eat meat.|Ela não come carne.
Sira han modo ho ai-fuan.|They eat vegetables and fruit.|Eles comem legumes e fruta.
Hahán ne'e di'ak loos!|This food is very good!|Esta comida é muito boa!
Dadeer ha'u han paun.|In the morning I eat bread.|De manhã como pão.`,
gap: `Ita hakarak xá [ka] kafé?|Would you like tea or coffee?|Quer chá ou café?|ho, iha
Ami han [etu] ho ikan.|We eat rice with fish.|Comemos arroz com peixe.|foos, xá
Ita hakarak [hemu] saida?|What would you like to drink?|O que quer beber?|han, hela` },

{ bi: "Ha'u bosu ona", en: "Hungry and full", pt: "Com fome e satisfeito", pose: "rest",
tips: [
["Ita han ona ka seidauk?", ["Have you eaten?","Ask with ona ka seidauk, \"already or not yet\". Answer Han ona or Seidauk.","Have you eaten yet?"], ["Já comeu?","Pergunta-se com ona ka seidauk, «já ou ainda não». Responde-se Han ona ou Seidauk.","Já comeu ou ainda não?"]],
["Ita han lai!", ["First: lai","Lai after a verb means \"first, before anything else\", and makes an invitation sound gentle.","Let's eat first!"], ["Primeiro: lai","Lai depois do verbo quer dizer «primeiro, antes do resto» e torna o convite mais suave.","Vamos comer primeiro!"]],
["Fó bee mai ha'u.", ["Give me","Fó ... mai gives towards the speaker, and fó ... ba gives to anyone else: fó bee ba nia, give him water.","Give me some water."], ["Dá-me","Fó ... mai é dar a quem fala, e fó ... ba é dar a outra pessoa: fó bee ba nia, dá-lhe água.","Dê-me água."]],
["Ha'u foin han.", ["Just now","Foin before the verb means that you have only just done it. It is a good reason to turn down more food.","I've just eaten."], ["Agora mesmo","Foin antes do verbo quer dizer que se acabou de fazer. É uma boa razão para não comer mais.","Acabei de comer."]]],
w: `bosu|full, having eaten enough|satisfeito, cheio
lai|first, for now|primeiro
foin|only just|acabar de
tan|more|mais
barak|many, much|muito, muitos
fó|give|dar
matabixu|have breakfast|tomar o pequeno-almoço
tein|cook|cozinhar
manas|hot|quente
malirin|cold|frio
kopu|glass, cup|copo`,
s: `Ita han ona ka seidauk?|Have you eaten yet?|Já comeu ou ainda não?
Seidauk. Ha'u hamlaha!|Not yet. I'm hungry!|Ainda não. Tenho fome!
Ita han lai!|Let's eat first!|Vamos comer primeiro!
Han tan!|Eat some more!|Coma mais!
Obrigadu, ha'u bosu ona.|Thank you, I'm full.|Obrigado, estou satisfeito.
Ha'u foin han.|I've just eaten.|Acabei de comer.
Fó bee kopu ida mai ha'u.|Give me a glass of water.|Dê-me um copo de água.
Kafé ne'e manas loos.|This coffee is very hot.|Este café está muito quente.
Bee ne'e malirin.|This water is cold.|Esta água está fria.
Rosa tein hela.|Rosa is cooking.|A Rosa está a cozinhar.
Ami matabixu tuku hitu.|We have breakfast at seven.|Tomamos o pequeno-almoço às sete.
Ema barak iha ne'e.|There are many people here.|Há muita gente aqui.`,
gap: `Ha'u bosu [ona].|I'm full.|Já estou satisfeito.|seidauk, lai
Fó bee [mai] ha'u.|Give me some water.|Dê-me água.|ba, hosi
Ha'u [foin] han.|I've just eaten.|Acabei de comer.|tan, manas` },

{ bi: "Ha'u gosta haas", en: "Likes and tastes", pt: "Gostos e sabores", pose: "hug",
tips: [
["Ha'u gosta haas.", ["To like: gosta","Gosta takes a thing or a verb straight after it: gosta haas, gosta han haas. For wanting something now, use hakarak.","I like mangoes."], ["Gostar: gosta","Gosta não leva «de»: gosta haas, gosta han haas. Para querer alguma coisa agora, usa-se hakarak.","Gosto de manga."]],
["Ha'u la dún gosta ai-manas.", ["Not really: la dún","La dún before the word softens a no. It is kinder than saying la gosta.","I don't much like chilli."], ["Não muito: la dún","La dún antes da palavra suaviza o não. É mais simpático do que la gosta.","Não gosto muito de piripíri."]],
["Ha'u mós gosta.", ["Me too: mós","Mós, \"also\", goes before the verb, not at the end.","I like it too."], ["Eu também: mós","Mós, «também», vem antes do verbo, e não no fim.","Eu também gosto."]]],
w: `gosta|like|gostar
la dún|not very, not much|não muito|also laduun|também laduun
mós|also, too|também
haas|mango|manga
hudi|banana|banana
sabraka|orange|laranja
ai-dila|papaya|papaia
ai-manas|chilli|piripíri|literally "hot plant"|à letra, «planta quente»
masin-midar|sugar|açúcar|literally "sweet salt"|à letra, «sal doce»
midar|sweet|doce
moruk|bitter|amargo
siin|sour|azedo
koko|try, taste|provar, experimentar`,
s: `Ha'u gosta haas.|I like mangoes.|Gosto de manga.
Ha'u mós gosta.|I like it too.|Eu também gosto.
Ita gosta hudi ka sabraka?|Do you like bananas or oranges?|Gosta de bananas ou de laranjas?
Ai-dila ne'e midar.|This papaya is sweet.|Esta papaia é doce.
Kafé ne'e moruk.|This coffee is bitter.|Este café está amargo.
Sabraka ne'e siin loos.|This orange is very sour.|Esta laranja é muito azeda.
Ha'u la dún gosta ai-manas.|I don't much like chilli.|Não gosto muito de piripíri.
Ita hakarak masin-midar ka?|Would you like sugar?|Quer açúcar?
Ha'u bele koko ka?|May I taste it?|Posso provar?`,
gap: `Ha'u [mós] gosta.|I like it too.|Eu também gosto.|ona, tan
Ha'u [la dún] gosta ai-manas.|I don't much like chilli.|Não gosto muito de piripíri.|la'ós, lakohi
Ai-dila ne'e [midar].|This papaya is sweet.|Esta papaia é doce.|moruk, siin` },

{ bi: "Folin hira?", en: "How much is it?", pt: "Quanto custa?", pose: "laptop",
tips: [
["Haas ne'e folin hira?", ["Asking the price","Folin is price. You can also just say hira: Haas ne'e hira? Timor-Leste uses the US dollar.","How much are these mangoes?"], ["Perguntar o preço","Folin é preço. Também se pode dizer só hira: Haas ne'e hira? Em Timor-Leste usa-se o dólar americano.","Quanto custam estas mangas?"]],
["Bele hatún ka?", ["Bargaining","Hatún is to bring down, from tun, go down. Ask with a smile. Karun liu! is \"too expensive!\".","Can you lower the price?"], ["Regatear","Hatún é baixar, de tun, descer. Pede-se com um sorriso. Karun liu! é «caro demais!».","Pode baixar o preço?"]],
["Hudi kilu ida.", ["The amount comes after","Say what you want, then how much of it: hudi kilu ida, one kilo of bananas.","One kilo of bananas."], ["A quantidade vem depois","Diz-se primeiro o que se quer e depois quanto: hudi kilu ida, um quilo de bananas.","Um quilo de bananas."]]],
w: `sosa|buy|comprar
fa'an|sell|vender
osan|money|dinheiro
folin|price|preço
dolar|dollar|dólar
karun|expensive|caro
baratu|cheap|barato
hatún|lower, bring down|baixar
selu|pay|pagar
kilu|kilogram|quilo
loja|shop|loja`,
s: `Haas ne'e folin hira?|How much are these mangoes?|Quanto custam estas mangas?
Kilu ida dolar rua.|One kilo is two dollars.|Um quilo são dois dólares.
Karun liu! Bele hatún ka?|Too expensive! Can you lower it?|Muito caro! Pode baixar?
Ikan ne'e baratu.|This fish is cheap.|Este peixe é barato.
Ha'u hakarak sosa hudi kilu ida.|I want to buy a kilo of bananas.|Quero comprar um quilo de bananas.
Nia fa'an modo iha merkadu.|She sells vegetables at the market.|Ela vende legumes no mercado.
Ha'u la iha osan.|I don't have any money.|Não tenho dinheiro.
Ita selu iha ne'e.|You pay here.|Paga-se aqui.
Loja ne'e mós fa'an livru.|This shop also sells books.|Esta loja também vende livros.`,
gap: `Haas ne'e [folin] hira?|How much are these mangoes?|Quanto custam estas mangas?|tinan, tuku
Karun liu! Bele [hatún] ka?|Too expensive! Can you lower it?|Muito caro! Pode baixar?|selu, fa'an
Ha'u hakarak sosa [hudi kilu ida].|I want to buy a kilo of bananas.|Quero comprar um quilo de bananas.|ida kilu hudi, kilu hudi ida` },

{ bi: "Dala ruma, sempre, nunka", en: "How often, and why", pt: "Com que frequência, e porquê", pose: "sit",
tips: [
["Ha'u sempre hemu kafé. Nia nunka han na'an.", ["Always and never","Sempre and nunka go before the verb. Nunka is negative already, so it needs no la.","I always drink coffee. She never eats meat."], ["Sempre e nunca","Sempre e nunka vêm antes do verbo. Nunka já é negativo, por isso não leva la.","Bebo sempre café. Ela nunca come carne."]],
["Loron ida dala tolu.", ["Times: dala","Dala is \"time, occasion\". Dala ruma is sometimes, dala barak is often, and dala tolu is three times. The period comes first.","Three times a day."], ["Vezes: dala","Dala é «vez». Dala ruma é às vezes, dala barak é muitas vezes e dala tolu é três vezes. O período vem primeiro.","Três vezes por dia."]],
["Tansá mak ita la han? Tanba ha'u bosu.", ["Why? Because","Tansá, or tanbasá, opens the question, usually with mak. The answer starts with tanba.","Why aren't you eating? Because I'm full."], ["Porquê? Porque","Tansá, ou tanbasá, abre a pergunta, quase sempre com mak. A resposta começa por tanba.","Porque não come? Porque estou satisfeito."]],
["Lalika selu!", ["No need: lalika","Lalika before a verb is a friendly \"don't bother\". For \"you must not\", use la bele.","No need to pay!"], ["Não é preciso: lalika","Lalika antes do verbo é um «não vale a pena» simpático. Para proibir, usa-se la bele.","Não é preciso pagar!"]]],
w: `sempre|always|sempre
nunka|never|nunca
dala ruma|sometimes|às vezes
dala barak|often|muitas vezes
dala|time, occasion|vez
tansá|why|porquê|also tanbasá|também tanbasá
tanba|because|porque
presiza|need|precisar
lalika|no need to, don't bother|não é preciso
batar|corn, maize|milho
manu-tolun|egg|ovo|also mantolun|também mantolun
susubeen|milk|leite`,
s: `Ha'u sempre hemu kafé.|I always drink coffee.|Bebo sempre café.
Nia nunka han na'an.|She never eats meat.|Ela nunca come carne.
Dala ruma ami han batar.|Sometimes we eat corn.|Às vezes comemos milho.
Dala barak ha'u bá merkadu.|I often go to the market.|Vou muitas vezes ao mercado.
Semana ida dala rua ami han ikan.|Twice a week we eat fish.|Comemos peixe duas vezes por semana.
Tansá mak ita la han?|Why aren't you eating?|Porque não come?
Tanba ha'u moras.|Because I'm sick.|Porque estou doente.
Ita presiza saida?|What do you need?|De que precisa?
Ha'u presiza manu-tolun ho susubeen.|I need eggs and milk.|Preciso de ovos e leite.
Lalika selu!|No need to pay!|Não é preciso pagar!`,
gap: `Nia [nunka] han na'an.|She never eats meat.|Ela nunca come carne.|la dún, seidauk
[Tansá] mak ita la han?|Why aren't you eating?|Porque não come?|Tanba, Saida
[Lalika] selu!|No need to pay!|Não é preciso pagar!|La'ós, Nunka` },

{ bi: "Iha merkadu", en: "At the market", pt: "No mercado", pose: "reach",
tips: [
["Dolar lima, oinsá?", ["How about it?","Oinsá is \"how\". After an offer, it is \"how about that?\", which is just what you need when bargaining.","Five dollars, how about that?"], ["Que tal?","Oinsá é «como». Depois de uma proposta é «que tal?», mesmo o que faz falta para regatear.","Cinco dólares, que tal?"]],
["Bee botir rua, ikan lata ida.", ["Bottles, tins and boxes","The container works like kilu: the thing, the container, the number.","Two bottles of water, one tin of fish."], ["Garrafas, latas e caixas","A embalagem funciona como kilu: a coisa, a embalagem, o número.","Duas garrafas de água, uma lata de peixe."]],
["Hotu-hotu hira?", ["All together","Hotu is \"all\" and also \"finished\". Said twice, hotu-hotu, it is every single one.","How much is it all together?"], ["Tudo junto","Hotu é «todos» e também «acabar». Repetido, hotu-hotu, é tudo, sem faltar nada.","Quanto é tudo?"]]],
w: `foos|uncooked rice|arroz cru
botir|bottle|garrafa
lata|tin, can|lata
kaixa|box|caixa
buat|thing|coisa
seluk|other, another|outro
lori|take, bring, carry|levar, trazer
hili|choose, pick|escolher
oinsá|how; how about|como; que tal
hotu-hotu|all, everything|tudo, todos
ajuda|help|ajudar
parabéns|congratulations|parabéns`,
s: `Ha'u presiza foos kilu lima.|I need five kilos of rice.|Preciso de cinco quilos de arroz.
Bee botir rua, favór ida.|Two bottles of water, please.|Duas garrafas de água, por favor.
Ha'u sosa ikan lata ida.|I'm buying one tin of fish.|Compro uma lata de peixe.
Ita bele hili.|You can choose.|Pode escolher.
Ita hakarak buat seluk ka?|Would you like anything else?|Quer mais alguma coisa?
Hotu-hotu hira?|How much is it all together?|Quanto é tudo?
Dolar lima, oinsá?|Five dollars, how about that?|Cinco dólares, que tal?
Ita bele ajuda ha'u ka?|Can you help me?|Pode ajudar-me?
Ha'u lori kaixa ne'e ba uma.|I'm taking this box home.|Levo esta caixa para casa.
Parabéns! Ita ko'alia Tetun di'ak.|Congratulations! You speak Tetum well.|Parabéns! Fala bem tétum.`,
gap: `Dolar lima, [oinsá]?|Five dollars, how about that?|Cinco dólares, que tal?|tansá, saida
Bee [botir rua], favór ida.|Two bottles of water, please.|Duas garrafas de água, por favor.|rua botir, na'in-rua
Ita hakarak buat [seluk] ka?|Would you like anything else?|Quer mais alguma coisa?|hotu, ida ne'e`,
talk: `Ben|Botardi, tia. Haas ne'e folin hira?|Good afternoon. How much are these mangoes?|Boa tarde, tia. Quanto custam estas mangas?
Tia|Kilu ida dolar tolu.|One kilo is three dollars.|Um quilo são três dólares.
Ben|Karun uitoan. Bele hatún ka?|That's a little expensive. Can you lower it?|É um pouco caro. Pode baixar?
Tia|Haas ne'e midar loos! Mai koko lai.|These mangoes are very sweet! Come and taste first.|Estas mangas são muito doces! Venha provar primeiro.
Ben|Hmm, di'ak loos! Kilu rua dolar lima, oinsá?|Mmm, very good! Two kilos for five dollars, how about that?|Hum, muito boas! Dois quilos por cinco dólares, que tal?
Tia|Di'ak. Ita hakarak buat seluk ka?|All right. Would you like anything else?|Está bem. Quer mais alguma coisa?
Ben|Lae, ne'e de'it. Obrigadu, tia.|No, just that. Thank you.|Não, é só isto. Obrigado, tia.
Tia|Ita ko'alia Tetun di'ak! Até logu!|You speak Tetum well! See you later!|Fala bem tétum! Até logo!`,
ask: [["What does Ben buy?","O que compra o Ben?",["Mangoes","Bananas","Rice"],["Mangas","Bananas","Arroz"]],
["How much does he pay?","Quanto paga?",["Five dollars","Three dollars","Six dollars"],["Cinco dólares","Três dólares","Seis dólares"]],
["How many kilos does he take?","Quantos quilos leva?",["Two","One","Five"],["Dois","Um","Cinco"]]] }
]});

/* Texts for the Volume I exam: [Tetum lines, questions as in ask]. */
const READING = [
["Bondia! Ha'u-nia naran Rosa. Ha'u tinan tolunulu-resin-lima. Ha'u mestra iha Baucau. Ha'u-nia kaben naran José. Nia doutór iha ospitál. Ami iha oan-feto ida ho oan-mane na'in-rua. Ami-nia uma ki'ik, maibé iha merkadu sorin. Loro-loron ha'u hadeer tuku lima ho balu.",
 [["What does Rosa do?","O que faz a Rosa?",["She is a teacher","She is a doctor","She sells at the market"],["É professora","É médica","Vende no mercado"]],
  ["How many children do they have?","Quantos filhos têm?",["Three","Two","One"],["Três","Dois","Um"]],
  ["Where is their house?","Onde fica a casa deles?",["Beside the market","Beside the hospital","Behind the school"],["Ao lado do mercado","Ao lado do hospital","Atrás da escola"]],
  ["What time does Rosa get up?","A que horas se levanta a Rosa?",["Half past five","Five o'clock","Half past six"],["Às cinco e meia","Às cinco","Às seis e meia"]]]],
["Alin, ha'u seidauk to'o uma. Ha'u iha merkadu. Ha'u sosa ona ikan ho modo, maibé ami la iha foos. Ita bele sosa foos kilu rua ka? Loja iha igreja oin loke hela. Orsida ita tein hamutuk. Mana Ana mós mai han. Até logu!",
 [["Where is the writer?","Onde está quem escreve?",["At the market","At home","At church"],["No mercado","Em casa","Na igreja"]],
  ["What do they still need?","O que falta ainda?",["Rice","Fish","Vegetables"],["Arroz","Peixe","Legumes"]],
  ["Where is the shop?","Onde fica a loja?",["In front of the church","Behind the market","Near the hospital"],["À frente da igreja","Atrás do mercado","Perto do hospital"]],
  ["What will Ana do?","O que vai fazer a Ana?",["Come and eat","Cook the fish","Buy rice"],["Vir comer","Cozinhar o peixe","Comprar arroz"]]]]
];
