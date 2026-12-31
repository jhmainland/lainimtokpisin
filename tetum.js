// Aprende Tetun, Chapter One: a trial chapter, taught in English. It sits beside the Tok Pisin course and shares its lesson engine with Bislama (trial.js).
// The variety is Tetun Dili (Tetun Prasa), not Tetun Terik. Grammar and words follow two books:
//   Catharina Williams-van Klinken, Tetun Language Course, 3rd edition (Peace Corps East Timor, 2015), chapters 1 to 5;
//   Catharina Williams-van Klinken, John Hajek and Rachel Nordlinger, A short grammar of Tetun Dili (LINCOM Europa, 2002).
// The spelling is the official one (Government Decree 1/2004). The books use their own learner's spelling: hau, diak, nee, nebee, koalia, laós, baa, senhór are ha'u, di'ak, ne'e, ne'ebé, ko'alia, la'ós, bá, señór here.
// The sentences are ours, built on the patterns in the books, and are to be checked by a Timorese reviewer.
// Each lesson: tips [title, text, Tetum example, English], words [Tetum, English, note], lines (In use) [Tetum, English], build: indexes into lines.
const TET = {
  tp: "Hasoru malu", en: "Meeting people",
  lessons: [
    { bi: "Bondia!", en: "Greetings",
      meet: ["Bondia! Ha'u-nia naran Lafaek.",
        "Good morning! My name is Lafaek, the Tetum word for crocodile. Out of respect, many Timorese call a crocodile Avó Lafaek, Grandfather Crocodile.",
        "They tell a story here about one of us. A boy once found a young crocodile too weak to reach the sea, and carried him there. The two became friends, and for years the boy crossed the oceans on the crocodile's back. When the crocodile grew old and knew he would die, he turned himself into an island, so that the boy and his children would always have a home. That island is Timor, and its mountains are the ridges of his back.",
        "I will be with you in every lesson.",
        "The story is our short retelling of the Timorese legend Lafaek Di'ak, the Good Crocodile. There are many versions."],
      tips: [
        ["Three greetings", "Bondia is for the morning, botardi for the afternoon and bonoiti for the evening and night. All three come from Portuguese, and so do the everyday goodbyes.", "Botardi, señór.", "Good afternoon, sir."],
        ["How are you?", "Di'ak ka lae? means \"well or not?\". There is no short way to say \"and you?\", so ask the whole question back.", "Ha'u di'ak. Señór di'ak ka lae?", "I'm well. How are you, sir?"],
        ["Thank you depends on you", "A man says obrigadu and a woman says obrigada, whoever they are thanking.", "Di'ak, obrigada.", "Well, thank you. (a woman speaking)"],
        ["The apostrophe", "It marks a small catch in the throat, like the one in the middle of \"uh-oh\". Many people in Dili leave it out when they speak, and many leave it out in writing, so you will also see hau and diak. Most words are stressed on the second-last syllable.", "Ha'u di'ak.", "I'm well."]
      ],
      words: [["bondia", "good morning", "from Portuguese \"bom dia\""], ["botardi", "good afternoon", "from Portuguese \"boa tarde\""], ["bonoiti", "good evening, good night", "from Portuguese \"boa noite\""], ["di'ak", "good, well"], ["ha'u", "I, me"], ["señór", "sir, Mr", "also written senhór"], ["señora", "madam, Mrs", "also written senhora"], ["obrigadu", "thank you (a man speaking)"], ["obrigada", "thank you (a woman speaking)"], ["até logu", "see you later today"], ["até amañá", "see you tomorrow", "also written amanhá"], ["adeus", "goodbye"]],
      lines: [["Bondia, señora. Di'ak ka lae?", "Good morning, madam. How are you?"], ["Ha'u di'ak, obrigadu.", "I'm well, thank you. (a man speaking)"], ["Señór di'ak ka lae?", "How are you, sir?"], ["Botardi, señór.", "Good afternoon, sir."], ["Bonoiti. Até amañá!", "Good night. See you tomorrow!"], ["Adeus, señora. Até logu!", "Goodbye, madam. See you later!"]],
      build: [0, 1, 2, 4, 5] },
    { bi: "Ha'u, ita, nia", en: "I, you, he and she",
      tips: [
        ["One form each", "Nia is he, she, him and her. A pronoun never changes its form: the word order shows who does what.", "Nia haree ha'u.", "She sees me. / He sees me."],
        ["Choosing the right \"you\"", "Use ita to one adult, and ita-boot to be formal. Ó is for children, close friends and family, and can sound rude to anyone else. Imi is for more than one person.", "Ha'u haree imi.", "I can see you all."],
        ["A title is better still", "People often use a title where English says \"you\". Maun (older brother), mana (older sister) and alin (younger brother or sister) are friendly, and you can use them with people outside your family.", "Mana di'ak ka lae?", "How are you? (to a woman around your age or a little older)"],
        ["Two kinds of \"we\"", "Ita also means \"we\" when it includes the person you are talking to. Ami leaves them out. If you know Tok Pisin, that is yumi and mipela.", "Ami bá Dili.", "We are going to Dili. (not you)"]
      ],
      words: [["nia", "he, she; him, her"], ["ita", "you (polite); we (including you)"], ["ita-boot", "you (formal)"], ["ó", "you (to a child or a close friend)"], ["ami", "we, us (not including you)"], ["imi", "you (more than one)"], ["sira", "they, them"], ["bá", "go"], ["haree", "see"], ["maun", "older brother"], ["mana", "older sister"], ["alin", "younger brother or sister"]],
      lines: [["Mana di'ak ka lae?", "How are you, older sister?"], ["Ha'u haree nia.", "I can see her."], ["Nia haree ha'u.", "She can see me."], ["Ami bá Dili.", "We are going to Dili. (not you)"], ["Imi haree sira.", "You all see them."], ["Bondia, maun. Ita di'ak ka lae?", "Good morning, older brother. How are you?"], ["Alin, até logu!", "See you later, little brother!"]],
      build: [0, 1, 2, 3, 5] },
    { bi: "Ha'u mestri", en: "Saying who someone is",
      tips: [
        ["No word for \"am\" or \"is\"", "Put the two halves side by side. Tetum has no word for \"to be\", or for \"a\" in sentences like this one.", "Nia doutór.", "She is a doctor."],
        ["Not: la", "Put la straight before a verb or a describing word.", "Ha'u la kole.", "I'm not tired."],
        ["Not: la'ós", "Before a noun, use la'ós instead. It often comes with a correction.", "Nia la'ós doutór. Nia mestri.", "He is not a doctor. He is a teacher."],
        ["Words stay the same", "Nouns have no plural ending and verbs have no tenses. Ami bá can mean we go, we went or we will go, and the rest of the talk makes it clear.", "Sira mestri.", "They are teachers."]
      ],
      words: [["mestri", "teacher (a man)", "from Portuguese \"mestre\""], ["mestra", "teacher (a woman)"], ["doutór", "doctor"], ["polísia", "police, police officer"], ["moras", "sick"], ["kole", "tired"], ["hamlaha", "hungry"], ["hamrook", "thirsty"], ["la", "not (before a verb or a describing word)"], ["la'ós", "not (before a noun)"], ["maibé", "but"]],
      lines: [["Ha'u mestra.", "I am a teacher. (a woman speaking)"], ["Sira polísia.", "They are police officers."], ["Ha'u la moras.", "I am not sick."], ["Nia la'ós mestri. Nia doutór.", "He is not a teacher. He is a doctor."], ["Ami hamlaha, maibé ami la hamrook.", "We are hungry, but we are not thirsty."], ["Ha'u la'ós doutór.", "I am not a doctor."], ["Nia moras.", "She is sick."]],
      build: [2, 3, 4, 5, 1] },
    { bi: "Ha'u-nia naran", en: "Names and family",
      tips: [
        ["Asking a name", "Ask with saida, \"what\". You will also hear the short form sá: naran sá? The question word sits where the answer goes.", "Ita-nia naran saida?", "What is your name?"],
        ["With or without nia", "You can also leave nia out when you give a name. Both ways are common.", "Ha'u naran Lisa.", "My name is Lisa."],
        ["Mine and yours", "Put nia between the owner and the thing. The official spelling joins it to ha'u, ita and the other pronouns with a hyphen.", "Maria nia uma.", "Maria's house."],
        ["His and hers", "Nia is already \"he\" or \"she\", so one nia is enough for \"his\" and \"her\".", "Nia inan di'ak ka lae?", "How is her mother?"]
      ],
      words: [["naran", "name"], ["saida", "what"], ["sé", "who"], ["ne'e", "this"], ["ha'u-nia", "my"], ["ita-nia", "your (polite); our (including you)"], ["inan", "mother"], ["aman", "father"], ["oan", "child, son or daughter"], ["kaben", "husband or wife"], ["belun", "friend"], ["uma", "house, home"]],
      lines: [["Ita-nia naran saida?", "What is your name?"], ["Ha'u-nia naran Lisa.", "My name is Lisa."], ["Ne'e sé?", "Who is this?"], ["Ne'e ha'u-nia inan.", "This is my mother."], ["Nia ha'u-nia belun.", "She is my friend."], ["Ne'e Maria nia uma.", "This is Maria's house."], ["Ha'u-nia oan nia naran Tomás.", "My child's name is Tomás."]],
      build: [0, 1, 3, 5, 6] },
    { bi: "Ita hosi ne'ebé?", en: "Where are you from?",
      tips: [
        ["Hosi: from", "Hosi says where you come from, and it needs no other verb. Some people say husi. Ne'ebé, \"where\", takes the place of the answer.", "Ha'u hosi Austrália.", "I'm from Australia."],
        ["Iha: in, at, on", "Iha is the all-purpose word for place. Where something is: iha ne'ebé? Here: iha ne'e. There: iha ne'ebá.", "Maria iha uma.", "Maria is at home."],
        ["Where are you going?", "Ita bá ne'ebé? is a friendly greeting to someone walking by, not a nosy question. A short, vague answer is fine.", "Bá uma.", "Going home."]
      ],
      words: [["hosi", "from", "also husi"], ["ne'ebé", "where"], ["iha", "in, at, on"], ["iha ne'e", "here"], ["iha ne'ebá", "there"], ["hela", "live, stay"], ["servisu", "work", "from Portuguese \"serviço\""], ["mai", "come"], ["eskola", "school"], ["Austrália", "Australia"]],
      lines: [["Ita hosi ne'ebé?", "Where are you from?"], ["Ha'u hosi Austrália.", "I'm from Australia."], ["Ita hela iha ne'ebé?", "Where do you live?"], ["Ha'u hela iha Dili.", "I live in Dili."], ["Nia servisu iha eskola.", "She works at a school."], ["Ita bá ne'ebé?", "Where are you going?"], ["Ami bá uma.", "We are going home. (not you)"], ["Sira hela iha ne'ebá.", "They live there."]],
      build: [0, 2, 3, 4, 7] },
    { bi: "Ita hatene Tetun ka?", en: "Can you speak Tetum?",
      tips: [
        ["Tetun or Tetum?", "English often uses the Portuguese spelling, Tetum. In the language itself it is Tetun, with an n, and the stress is on the first syllable.", "Ha'u ko'alia Tetun.", "I speak Tetum."],
        ["Asking yes or no", "Add ka to the end of a sentence to make it a question.", "Ita kole ka?", "Are you tired?"],
        ["Yes: say the verb again", "Sin and lae mean yes and no, but the usual answer repeats the main word of the question, with la in front for no.", "Ita hatene Inglés ka? Hatene. / La hatene.", "Do you know English? I do. / I don't."],
        ["Know and can", "Hatene is to know something or know how to do it. Bele is to be able or allowed to.", "Ha'u bele bá ka?", "May I go?"]
      ],
      words: [["hatene", "know, know how to"], ["ko'alia", "speak, talk"], ["kompriende", "understand", "also komprende"], ["bele", "can, may"], ["ka", "makes a question; or"], ["sin", "yes"], ["lae", "no"], ["uitoan", "a little", "also oituan"], ["neineik", "slowly"], ["favór ida", "please"], ["deskulpa", "sorry"], ["ho", "and, with"], ["Inglés", "English"], ["Portugés", "Portuguese"]],
      lines: [["Ita hatene ko'alia Tetun ka?", "Do you know how to speak Tetum?"], ["Hatene uitoan.", "Yes, a little."], ["Ha'u ko'alia Inglés ho Portugés.", "I speak English and Portuguese."], ["Deskulpa, ha'u la kompriende.", "Sorry, I don't understand."], ["Favór ida, ko'alia neineik.", "Please speak slowly."], ["Ita bele ko'alia Inglés ka?", "Can you speak English?"], ["Lae, ha'u la hatene.", "No, I don't know."]],
      build: [0, 2, 3, 4, 5] }
  ]
};
const TET_CREDIT = "The grammar notes follow Catharina Williams-van Klinken, Tetun Language Course (Peace Corps East Timor, 2015), and Williams-van Klinken, Hajek and Nordlinger, A short grammar of Tetun Dili (LINCOM Europa, 2002). The spelling is the official one of Timor-Leste. This is a trial chapter: a Timorese reviewer has not checked it yet.";
/* There is no listen button: no voice here has learnt Tetum. The guide is called Lafaek (John's choice for now; Avó Lafaek, Grandfather Crocodile, is the respectful form, so ask the Timorese reviewer). Crocodiles are sacred to many Timorese. He tells the legend about another crocodile and never claims to be the ancestor himself. */
TRIALS.tet = E => trialCourse({ data: TET, key: "tet", home: "tetum", p: "tet", lang: "tet", title: "Aprende Tetun: Learn Tetum", credit: TET_CREDIT,
  hello: () => { const h = new Date().getHours(); return h >= 4 && h < 12 ? "Bondia!" : h >= 12 && h < 18 ? "Botardi!" : "Bonoiti!" },
  intro: "This is a trial of the Tetum course: Chapter One, taught in English. Tetum is an official language of Timor-Leste, with Portuguese, and the one most Timorese share. You will learn the Tetum of Dili, the capital.",
  pic: E => E.kapulPic("lafaek"), head: (E, h) => E.kh("lafaek", h), say: () => "",
  french: E => `<section class="band sun"><div class="in"><h1>Tetum</h1></div></section><section class="band"><div class="in"><div class="kapul flag bi-say">${E.kapulPic("lafaek")}<div><p style="margin:0">The Tetum course has just begun. Its first chapter is open as a trial, for now only in English.</p></div></div></div></section>` }, E);
