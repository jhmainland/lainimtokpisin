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

/* State: E.S.bis = {done:{n:1}, b:{n:{s,line,order,ok,fin,ever}}, q:{n:{i,pick,right,end}}} */
let BIS_V, BIS_A;
/* The site passes in its helpers once it has made them: they live inside its own script, out of reach of this file. */
function bisInstall(E) {
const bisS = () => { const x = E.S.bis ??= {}; x.done ??= {}; x.b ??= {}; x.q ??= {}; return x };
/* A finished lesson is saved to the username at once. Without a username, on the public site, a line offers one. */
const bisAsk = () => window.NAMES?.on && !NAMES.me ? `<p style="margin:10px 0 0"><a href="pacific/">Sign in or make a username</a> to keep your progress on your phone and your laptop.</p>` : "";
const bisFox = () => E.kapulPic("flaengfoks");
const bisWords = t => t.replace(/[.?!]+$/, "").split(/\s+/);
const bisShuffle = (n, seed) => { const a = [...Array(n).keys()]; let x = seed + 7; for (let i = n - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a.join() === [...Array(n).keys()].join() && n > 1 ? [...a.slice(1), a[0]] : a };
const bisBuild = n => { const L = BIS.lessons[n], st = bisS().b[n] ??= { s: 0, line: [] }, set = L.build.map(i => L.lines[i]);
  if (st.fin) { const last = set[set.length - 1]; return `<section class="band soft"><div class="in" id="bbuild">${E.kh("flaengfoks", `<h2>Build the sentence</h2><p><b>Complete!</b> You have built all the sentences.</p>`)}<p class="say">${E.esc(last[1])}</p><div class="build ok"><span class="say" style="margin:0" lang="bi">${E.esc(last[0])}</span></div><div class="row" style="margin-top:14px"><button class="go" data-a="bagain" data-n="${n}">Go again</button><span class="note">Sentence ${set.length} of ${set.length}</span></div></div></section>` }
  const [bi, en] = set[st.s], w = bisWords(bi), end = (bi.match(/[.?!]+$/) || [""])[0], order = bisShuffle(w.length, n * 10 + st.s);
  return `<section class="band soft"><div class="in" id="bbuild">${E.kh("flaengfoks", `<h2>Build the sentence</h2><p>Tap the words in order. Tap a word again to take it back.</p>`)}
  <p class="say">${E.esc(en)}</p><div class="build ${st.ok ? "ok" : ""}" aria-label="Your sentence">${st.ok || st.shown ? `<span class="say" style="margin:0" lang="bi">${E.esc(bi)}</span>` : st.line.map(i => `<button class="tile" data-a="bback" data-n="${n}" data-i="${i}">${E.esc(w[i])}</button>`).join("") + `<b>${E.esc(end)}</b>`}</div>
  ${st.ok || st.shown ? "" : `<div class="tray" aria-label="Words to use">${order.filter(i => !st.line.includes(i)).map(i => `<button class="tile" data-a="btap" data-n="${n}" data-i="${i}">${E.esc(w[i])}</button>`).join("")}</div>`}
  <p role="status" style="min-height:1.5em;margin:10px 0"><b>${E.esc(st.m || "")}</b></p>
  <div class="row">${st.ok || st.shown ? `<button class="go" data-a="bnext" data-n="${n}">Next sentence</button>` : `<button data-a="bshow" data-n="${n}">Show the answer</button>`}<span class="note">Sentence ${st.s + 1} of ${set.length}</span></div></div></section>` };
/* Word quiz: each Bislama word once, with four English meanings to choose from, all taken from this lesson or earlier ones. 75% or better finishes the lesson. */
const bisQuiz = n => { const L = BIS.lessons[n], q = bisS().q[n] ??= { i: 0, right: 0 }, W = L.words;
  if (q.end) { const ok = q.right / W.length >= .75; return `<section class="band"><div class="in" id="bquiz">${E.kh("flaengfoks", `<h2>Word quiz</h2><p>You got <b>${q.right} of ${W.length}</b> right.${ok ? ` Lesson finished${window.NAMES?.call() || ""}!` : " Get three quarters right to finish the lesson."}</p>`)}<div class="row">${ok && n < BIS.lessons.length - 1 ? `<a class="btn go" href="#bis-${n + 1}">Next lesson</a>` : ""}<button data-a="bqagain" data-n="${n}">Try the quiz again</button></div></div></section>` }
  const [bi, en] = W[q.i], all = BIS.lessons.slice(0, +n + 1).flatMap(x => x.words.map(y => y[1])).filter(x => x !== en);
  const pick = [...new Set(all)].sort((a, b) => ((a.length * 7 + q.i * 13) % 11) - ((b.length * 7 + q.i * 13) % 11)).slice(0, 3), opts = [...pick, en].sort((a, b) => (a + q.i).length % 5 - (b + q.i).length % 5 || a.localeCompare(b));
  return `<section class="band"><div class="in" id="bquiz">${E.kh("flaengfoks", `<h2>Word quiz</h2><p>What does this mean? ${q.i + 1} of ${W.length}</p>`)}
  <p class="say" lang="bi">${E.esc(bi)}${E.sp(bi)}</p><div class="row" style="flex-wrap:wrap">${opts.map(o => `<button data-a="bpick" data-n="${n}" data-o="${E.esc(o)}" ${q.pick ? "disabled" : ""} class="${q.pick && o === en ? "go" : ""}">${E.esc(o)}</button>`).join("")}</div>
  <p role="status" style="min-height:1.5em;margin:10px 0"><b>${q.pick ? (q.pick === en ? "Right." : `Not quite: ${E.esc(bi)} means ${E.esc(en)}.`) : ""}</b></p>${q.pick ? `<button class="go" data-a="bqnext" data-n="${n}">${q.i + 1 < W.length ? "Next word" : "See your score"}</button>` : ""}</div></section>` };

BIS_V = {
  bislamaFr() { return `<section class="band sun"><div class="in"><h1>Bislama</h1></div></section><section class="band"><div class="in"><div class="kapul flag bi-say">${bisFox()}<div><p class="tp" lang="bi" style="margin:0 0 10px">Kos blong Bislama i stap long plan, be i no redi yet. Bae mi wok long hem afta we ol man blong Papua Niu Gini oli jekem kos blong Tok Pisin.</p><p style="margin:0">The Bislama course is planned but not yet ready. I will turn my mind to it once the Tok Pisin course has been finalised with native speakers.</p></div></div></div></section>` },
  bislama() { if (E.LANG.fr) return BIS_V.bislamaFr(); const d = bisS().done, k = BIS.lessons.filter((_, n) => d[n]).length;
    return `<section class="band sun"><div class="in"><p class="note" style="margin:0 0 6px">Lanem Bislama: Learn Bislama</p><h1>Chapter One: ${E.esc(BIS.tp)}</h1><p style="margin:0">${E.esc(BIS.en)}. Level 1, A1.</p></div></section>
    <section class="band"><div class="in"><div class="kapul flag bi-say">${bisFox()}<div><p style="margin:0 0 10px">${E.esc(window.NAMES?.hail("Welkam!") ?? "Welkam!")} This is a trial of the Bislama course: Chapter One, taught in English. Bislama is the national language of Vanuatu and a close cousin of Tok Pisin.</p><p class="note" style="margin:0">${E.esc(BIS_CREDIT)}</p>${bisAsk()}</div></div></div></section>
    <section class="band soft"><div class="in"><h2>Lessons <span class="note" style="font-size:16px;font-weight:400">${k} of ${BIS.lessons.length} lessons finished</span></h2><ol class="lessons">${BIS.lessons.map((l, n) => `<li><a href="#bis-${n}">${E.paddle(d[n])}${E.esc(l.bi)} <span class="note">${E.esc(l.en)}</span></a></li>`).join("")}</ol></div></section>` },
  bisLesson(n) { if (E.LANG.fr || !BIS.lessons[n]) return BIS_V.bislama(); const L = BIS.lessons[n], sec = x => `<section class="band"><div class="in">${x}</div></section>`, nav = (m, d) => BIS.lessons[m] ? `<a href="#bis-${m}">${d === "p" ? `<b aria-hidden="true">\u2190</b> ${E.esc(BIS.lessons[m].bi)}` : `${E.esc(BIS.lessons[m].bi)} <b aria-hidden="true">\u2192</b>`}</a>` : "";
    return `<section class="band sun"><div class="in"><div class="topline ltop"><p class="note" style="margin:0">Lesson ${n + 1} of ${BIS.lessons.length}</p><div><a href="#bislama" class="note" style="color:inherit">Chapter One: ${E.esc(BIS.tp)}</a><div role="navigation" aria-label="Previous and next lesson">${nav(n - 1, "p")}${nav(n + 1, "n")}</div></div></div><h1 lang="bi">${E.esc(L.bi)}</h1><p style="margin:0">${E.esc(L.en)}</p></div></section>
    ${sec(`<div class="kapul tips">${bisFox()}<div><h3>${L.tips.length > 1 ? "Grammar tips" : "Grammar tip"}</h3>${L.tips.map(t => `<div class="tip"><p><b>${E.esc(t[0])}${/[.?!]$/.test(t[0]) ? "" : "."}</b> ${E.esc(t[1])}</p><p class="tp" lang="bi">${E.esc(t[2])}</p><p class="note">${E.esc(t[3])}</p></div>`).join("")}</div></div>`)}
    ${sec(`<h2>Words</h2><ul class="words">${L.words.map(v => `<li><span class="tp" lang="bi">${E.esc(v[0])}${E.sp(v[0].replace(/\?$/, ""))}</span><span>${E.esc(v[1])}${v[2] ? ` <span class="note">(${E.esc(v[2])})</span>` : ""}</span></li>`).join("")}</ul>`)}
    ${sec(`<h2>In use</h2><div class="two" style="gap:0 clamp(24px,5vw,64px)">${L.lines.map(s => `<div class="rule"><p class="tp" style="margin:0" lang="bi">${E.esc(s[0])}${E.sp(s[0])}</p><p class="note" style="margin:0">${E.esc(s[1])}</p></div>`).join("")}</div>`)}
    ${bisBuild(n)}${bisQuiz(n)}
    <section class="band soft"><div class="in"><p class="note" style="margin:0">${E.esc(BIS_CREDIT)}</p></div></section>` }
};
BIS_A = {
  btap: e => { const st = bisS().b[e.n]; if (st.ok) return; st.line.push(+e.i); const L = BIS.lessons[e.n], [bi] = L.lines[L.build[st.s]], w = bisWords(bi);
    if (st.line.length === w.length) { if (st.line.map(i => w[i]).join(" ") === w.join(" ")) { st.ok = 1; st.m = ""; if (st.s >= L.build.length - 1) { st.fin = st.ever = 1 } else st.m = "Correct!" } else st.m = "That isn\u2019t the order we have. Tap a word to take it back and try again." } E.keep(); E.draw() },
  bback: e => { const st = bisS().b[e.n]; st.line = st.line.filter(i => i !== +e.i); st.m = ""; E.keep(); E.draw() },
  bshow: e => { bisS().b[e.n].shown = 1; E.keep(); E.draw() },
  bnext: e => { const st = bisS().b[e.n], L = BIS.lessons[e.n]; if (st.s >= L.build.length - 1) { st.fin = st.ever = 1 } else Object.assign(st, { s: st.s + 1, line: [], ok: 0, shown: 0, m: "" }); E.keep(); E.draw() },
  bagain: e => { bisS().b[e.n] = { s: 0, line: [], ever: 1 }; E.keep(); E.draw(); E.$("bbuild")?.scrollIntoView({ block: "center" }) },
  bpick: e => { const q = bisS().q[e.n], en = BIS.lessons[e.n].words[q.i][1]; q.pick = e.o; if (e.o === en) q.right++; E.keep(); E.draw() },
  bqnext: e => { const q = bisS().q[e.n], W = BIS.lessons[e.n].words; q.pick = 0; if (q.i + 1 < W.length) q.i++; else { q.end = 1; if (q.right / W.length >= .75) { bisS().done[e.n] = 1; E.sync() } } E.keep(); E.draw() },
  bqagain: e => { bisS().q[e.n] = { i: 0, right: 0 }; E.keep(); E.draw(); E.$("bquiz")?.scrollIntoView({ block: "center" }) }
};
return { BIS_V, BIS_A } }
