// Lanem Bislama, Chapter One: a trial chapter, taught in English. It sits beside the Tok Pisin course and does not touch it.
// Grammar notes follow Terry Crowley, Bislama Reference Grammar (University of Hawai'i Press, 2004). Greetings and example sentences are to be checked by a ni-Vanuatu reviewer.
// Each lesson: tips [title, text, Bislama example, English], words [Bislama, English, note], lines (In use) [Bislama, English], build: indexes into lines.
const BIS = {
  tp: "Mitim ol man", en: "Meeting people",
  lessons: [
    { bi: "Halo!", en: "Greetings",
      tips: [
        ["Spelt as it sounds", "Bislama words mostly come from English, but they are spelt the way they are said in Vanuatu. Read each letter as you see it, the way you would in Italian or Spanish.", "Tangkyu tumas.", "Thank you very much."],
        ["How are things?", "Olsem wanem? means \"like what?\" and is the everyday way to ask how someone is. The usual reply is that you are fine.", "Olsem wanem? Mi oraet nomo.", "How are things? I'm fine."]
      ],
      words: [["halo", "hello"], ["mi", "I, me"], ["gud moning", "good morning"], ["gud aftenun", "good afternoon"], ["gud naet", "good evening, good night"], ["olsem wanem?", "how are things?", "literally \"like what?\""], ["oraet", "fine, all right", "from English \"all right\""], ["nomo", "just, only"], ["tangkyu", "thank you"], ["tumas", "very much, a lot", "from English \"too much\""], ["lukim yu", "see you"]],
      lines: [["Halo! Olsem wanem?", "Hello! How are things?"], ["Mi oraet nomo.", "I'm fine."], ["Gud moning!", "Good morning!"], ["Tangkyu tumas.", "Thank you very much."], ["Gud naet. Lukim yu!", "Good night. See you!"], ["Gud aftenun, tangkyu.", "Good afternoon, thank you."]],
      build: [0, 1, 3, 4, 5] },
    { bi: "Mi, yu, hem", en: "I, you, he and she",
      tips: [
        ["One word for I and me", "A Bislama pronoun has the same form whether it is the subject or the object. Mi means both \"I\" and \"me\".", "Yu harem mi?", "Can you hear me?"],
        ["Hem: he, she or it", "Hem stands for a man, a woman or a thing. Bislama does not mark gender.", "Mi harem hem.", "I can hear him. / I can hear her."],
        ["Two kinds of \"we\"", "Use yumi when you include the person you are talking to, and mifala when you leave them out. A politician urging a crowd says yumi; people praying to God say mifala.", "Yumi go!", "Let's go! (all of us, you too)"],
        ["Counting people", "There are special words for two people: yumitu (you and I), mitufala (the two of us, not you), yutufala (you two). Some speakers also have forms for three, such as yutrifala, but many simply use the plural.", "Yumitu go!", "Let's go, the two of us!"]
      ],
      words: [["yu", "you (one person)"], ["hem", "he, she, it; him, her"], ["yumi", "we, us (including you)", "from English \"you\" + \"me\""], ["mifala", "we, us (not including you)", "from English \"me\" + \"fellow\""], ["yufala", "you (more than one)"], ["olgeta", "they, them"], ["yumitu", "we two (you and I)"], ["mitufala", "we two (not you)"], ["yutufala", "you two"], ["go", "go"], ["harem", "hear"]],
      lines: [["Yumi go!", "Let's go! (all of us)"], ["Yumitu go!", "Let's go, the two of us!"], ["Mitufala go.", "The two of us are going. (not you)"], ["Yu harem mi?", "Can you hear me?"], ["Mi harem yu.", "I can hear you."], ["Yufala go!", "Go, all of you!"], ["Mi harem olgeta.", "I can hear them."]],
      build: [0, 2, 3, 4, 5] },
    { bi: "Hem i tija", en: "Saying who someone is",
      tips: [
        ["The little word i", "After hem (he, she, it) and after a singular noun, put i before what you say about it.", "Hem i tija.", "She is a teacher."],
        ["No i after mi and yu", "Mi and yu never take i. Yumi usually goes without it too.", "Mi dokta.", "I am a doctor."],
        ["More than one: oli", "After olgeta (they), use oli. With other plurals speakers use oli or i; both are heard, and neither is wrong.", "Olgeta oli studen.", "They are students."],
        ["Saying no", "Put no straight before the part that is denied. After hem, it comes after i.", "Hem i no sik.", "He is not sick."]
      ],
      words: [["tija", "teacher"], ["dokta", "doctor"], ["polis", "police officer, the police"], ["studen", "student"], ["sik", "sick"], ["glad", "happy, glad"], ["wan", "a, one"], ["i", "links a subject to what is said about it"], ["oli", "the same, after they and other plurals"], ["no", "not; no"]],
      lines: [["Hem i tija.", "She is a teacher."], ["Mi dokta.", "I am a doctor."], ["Hem i wan polis.", "He is a police officer."], ["Olgeta oli studen.", "They are students."], ["Mi no sik.", "I am not sick."], ["Hem i no sik.", "He is not sick."], ["Yu glad?", "Are you happy?"]],
      build: [0, 2, 3, 4, 5] },
    { bi: "Nem blong mi", en: "Names and family",
      tips: [
        ["Asking a name", "Ask a person's name with huia, \"who\". Some people use wanem, \"what\", for all names. Hu is a short form of huia, but it can sound abrupt.", "Huia nem blong yu?", "What is your name?"],
        ["Blong for mine and yours", "Bislama has no separate words for my, your or mine. Put blong before the person.", "Hemia blong mi.", "That's mine."],
        ["Two names side by side", "To say that one thing is another, you can put the two side by side, with a little pause between them.", "Nem blong mi Lisa.", "My name is Lisa."]
      ],
      words: [["nem", "name"], ["blong", "of; my, your... (with a person)"], ["huia", "who"], ["wanem", "what"], ["hemia", "that, this (pointing)", "from hem + ia"], ["fren", "friend"], ["papa", "father"], ["mama", "mother"], ["pikinini", "child", "from Portuguese \"pequeno\", small"], ["boe", "boy"], ["gel", "girl"]],
      lines: [["Huia nem blong yu?", "What is your name?"], ["Nem blong mi Lisa.", "My name is Lisa."], ["Wanem nem blong yu?", "What is your name?"], ["Hemia fren blong mi.", "That is my friend."], ["Hemia mama blong mi.", "This is my mother."], ["Nem blong pikinini blong mi Tom.", "My child's name is Tom."], ["Hemia blong mi.", "That's mine."]],
      build: [0, 1, 3, 4, 6] },
    { bi: "Yu blong we?", en: "Where are you from?",
      tips: [
        ["Where you belong", "Blong also says where someone is from. Ask with we, \"where\", or name an island with wanem aelan.", "Yu blong wanem aelan?", "Which island are you from?"],
        ["The question word stays put", "Unlike English, a Bislama question word sits where the answer goes. You work in Vila, so: you work where?", "Yu stap wok we?", "Where do you work?"],
        ["Long: in, at, to", "Long is the all-purpose word for place: in, at, on or to.", "Mi wok long Vila.", "I work in Vila."]
      ],
      words: [["we", "where (also wea)"], ["aelan", "island"], ["ples", "place, home village"], ["taon", "town"], ["stap", "be (somewhere), live, stay"], ["long", "in, at, on, to"], ["wok", "work"], ["kam", "come"]],
      lines: [["Yu blong we?", "Where are you from?"], ["Mi blong Ostrelia.", "I'm from Australia."], ["Yu blong wanem aelan?", "Which island are you from?"], ["Mi blong Tanna.", "I'm from Tanna."], ["Yu stap wok we?", "Where do you work?"], ["Mi wok long Vila.", "I work in Vila."], ["Ples blong mi long Santo.", "My home village is on Santo."], ["Mi kam long taon.", "I'm coming to town."]],
      build: [0, 2, 4, 5, 6] },
    { bi: "Yu save toktok Bislama?", en: "Can you speak Bislama?",
      tips: [
        ["Asking yes or no", "A statement becomes a question by raising your voice at the end. You can also add no? or o? at the end, like \"or not?\".", "Yu save toktok Bislama no?", "Can you speak Bislama?"],
        ["Expecting a yes", "Add a? at the end when you expect the answer to be yes, like \"isn't it?\".", "Yu save toktok Inglis, a?", "You speak English, don't you?"],
        ["Yes, no and si", "Answer a negative question with yes to agree with it: \"You can't speak French?\" \"Yes\" means you can't. To say that you can, answer si. Nogat is a firm no.", "Yu no save toktok Franis? Si, mi save.", "You can't speak French? Yes I can."]
      ],
      words: [["save", "can, know how to; know"], ["toktok", "talk, speak"], ["smol", "a little, small"], ["mo", "and"], ["yes", "yes"], ["si", "yes (against a negative question)"], ["nogat", "no (firmly), none"], ["Bislama", "Bislama"], ["Inglis", "English"], ["Franis", "French"], ["a?", "isn't it? (at the end of a question)"]],
      lines: [["Yu save toktok Bislama?", "Can you speak Bislama?"], ["Yes, smol nomo.", "Yes, just a little."], ["Mi save toktok Inglis mo Franis.", "I can speak English and French."], ["Mi no save.", "I don't know."], ["Yu no save toktok Franis? Si, mi save.", "You can't speak French? Yes, I can."], ["Yu save toktok Inglis, a?", "You speak English, don't you?"], ["Nogat, mi no save.", "No, I can't."]],
      build: [0, 2, 3, 5, 6] }
  ]
};
const BIS_CREDIT = "The grammar notes follow Terry Crowley, Bislama Reference Grammar (University of Hawai\u2019i Press, 2004). This is a trial chapter: a ni-Vanuatu reviewer will check it before more chapters follow.";
TRIALS.bis = E => trialCourse({ data: BIS, key: "bis", home: "bislama", p: "b", lang: "bi", title: "Lanem Bislama: Learn Bislama", credit: BIS_CREDIT, hello: () => "Welkam!",
  intro: "This is a trial of the Bislama course: Chapter One, taught in English. Bislama is the national language of Vanuatu and a close cousin of Tok Pisin.",
  pic: E => E.kapulPic("flaengfoks"), head: (E, h) => E.kh("flaengfoks", h), say: (E, t) => E.sp(t),
  french: E => `<section class="band sun"><div class="in"><h1>Bislama</h1></div></section><section class="band"><div class="in"><div class="kapul flag bi-say">${E.kapulPic("flaengfoks")}<div><p class="tp" lang="bi" style="margin:0 0 10px">Kos blong Bislama i stap long plan, be i no redi yet. Bae mi wok long hem afta we ol man blong Papua Niu Gini oli jekem kos blong Tok Pisin.</p><p style="margin:0">The Bislama course is planned but not yet ready. I will turn my mind to it once the Tok Pisin course has been finalised with native speakers.</p></div></div></div></section>` }, E);
