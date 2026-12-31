// The trial chapters: one lesson engine shared by Bislama (bislama.js) and Tetum (tetum.js). Each course describes itself in an object C:
// data (chapter and lessons), key (where it is kept in S, and the start of its lesson addresses), home (its address), p (the start of its button names),
// lang, title, intro, credit, hello(), pic(E) (the picture beside the speech bubble), head(E, html) (a heading with its picture), say(E, text) (a listen button, or ""), french(E) (its page on the French site).
// A lesson can open with meet: [greeting, paragraphs..., small note], where the guide introduces himself.
// State: E.S[key] = {done:{n:1}, b:{n:{s,line,order,ok,fin,ever}}, q:{n:{i,pick,right,end}}}. Only done travels with a username (names.js).
const TRIALS = {};
/* The site passes in its helpers once it has made them: they live inside its own script, out of reach of this file. */
function trialCourse(C, E) {
const D = C.data;
const st0 = () => { const x = E.S[C.key] ??= {}; x.done ??= {}; x.b ??= {}; x.q ??= {}; return x };
/* A finished lesson is saved to the username at once. Without a username, on the public site, a line offers one. */
const ask = () => window.NAMES?.on && !NAMES.me ? `<p style="margin:10px 0 0"><a href="pacific/">Sign in or make a username</a> to keep your progress on your phone and your laptop.</p>` : "";
const split = t => t.replace(/[.?!]+$/, "").split(/\s+/);
const shuffle = (n, seed) => { const a = [...Array(n).keys()]; let x = seed + 7; for (let i = n - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a.join() === [...Array(n).keys()].join() && n > 1 ? [...a.slice(1), a[0]] : a };
const build = n => { const L = D.lessons[n], st = st0().b[n] ??= { s: 0, line: [] }, set = L.build.map(i => L.lines[i]);
  if (st.fin) { const last = set[set.length - 1]; return `<section class="band soft"><div class="in" id="bbuild">${C.head(E, `<h2>Build the sentence</h2><p><b>Complete!</b> You have built all the sentences.</p>`)}<p class="say">${E.esc(last[1])}</p><div class="build ok"><span class="say" style="margin:0" lang="${C.lang}">${E.esc(last[0])}</span></div><div class="row" style="margin-top:14px"><button class="go" data-a="${C.p}again" data-n="${n}">Go again</button><span class="note">Sentence ${set.length} of ${set.length}</span></div></div></section>` }
  const [bi, en] = set[st.s], w = split(bi), end = (bi.match(/[.?!]+$/) || [""])[0], order = shuffle(w.length, n * 10 + st.s);
  return `<section class="band soft"><div class="in" id="bbuild">${C.head(E, `<h2>Build the sentence</h2><p>Tap the words in order. Tap a word again to take it back.</p>`)}
  <p class="say">${E.esc(en)}</p><div class="build ${st.ok ? "ok" : ""}" aria-label="Your sentence">${st.ok || st.shown ? `<span class="say" style="margin:0" lang="${C.lang}">${E.esc(bi)}</span>` : st.line.map(i => `<button class="tile" data-a="${C.p}back" data-n="${n}" data-i="${i}">${E.esc(w[i])}</button>`).join("") + `<b>${E.esc(end)}</b>`}</div>
  ${st.ok || st.shown ? "" : `<div class="tray" aria-label="Words to use">${order.filter(i => !st.line.includes(i)).map(i => `<button class="tile" data-a="${C.p}tap" data-n="${n}" data-i="${i}">${E.esc(w[i])}</button>`).join("")}</div>`}
  <p role="status" style="min-height:1.5em;margin:10px 0"><b>${E.esc(st.m || "")}</b></p>
  <div class="row">${st.ok || st.shown ? `<button class="go" data-a="${C.p}next" data-n="${n}">Next sentence</button>` : `<button data-a="${C.p}show" data-n="${n}">Show the answer</button>`}<span class="note">Sentence ${st.s + 1} of ${set.length}</span></div></div></section>` };
/* Word quiz: each word once, with four English meanings to choose from, all taken from this lesson or earlier ones. 75% or better finishes the lesson. */
const quiz = n => { const L = D.lessons[n], q = st0().q[n] ??= { i: 0, right: 0 }, W = L.words;
  if (q.end) { const ok = q.right / W.length >= .75; return `<section class="band"><div class="in" id="bquiz">${C.head(E, `<h2>Word quiz</h2><p>You got <b>${q.right} of ${W.length}</b> right.${ok ? ` Lesson finished${window.NAMES?.call() || ""}!` : " Get three quarters right to finish the lesson."}</p>`)}<div class="row">${ok && n < D.lessons.length - 1 ? `<a class="btn go" href="#${C.key}-${n + 1}">Next lesson</a>` : ""}<button data-a="${C.p}qagain" data-n="${n}">Try the quiz again</button></div></div></section>` }
  const [bi, en] = W[q.i], all = D.lessons.slice(0, +n + 1).flatMap(x => x.words.map(y => y[1])).filter(x => x !== en);
  const pick = [...new Set(all)].sort((a, b) => ((a.length * 7 + q.i * 13) % 11) - ((b.length * 7 + q.i * 13) % 11)).slice(0, 3), opts = [...pick, en].sort((a, b) => (a + q.i).length % 5 - (b + q.i).length % 5 || a.localeCompare(b));
  return `<section class="band"><div class="in" id="bquiz">${C.head(E, `<h2>Word quiz</h2><p>What does this mean? ${q.i + 1} of ${W.length}</p>`)}
  <p class="say" lang="${C.lang}">${E.esc(bi)}${C.say(E, bi)}</p><div class="row" style="flex-wrap:wrap">${opts.map(o => `<button data-a="${C.p}pick" data-n="${n}" data-o="${E.esc(o)}" ${q.pick ? "disabled" : ""} class="${q.pick && o === en ? "go" : ""}">${E.esc(o)}</button>`).join("")}</div>
  <p role="status" style="min-height:1.5em;margin:10px 0"><b>${q.pick ? (q.pick === en ? "Right." : `Not quite: ${E.esc(bi)} means ${E.esc(en)}.`) : ""}</b></p>${q.pick ? `<button class="go" data-a="${C.p}qnext" data-n="${n}">${q.i + 1 < W.length ? "Next word" : "See your score"}</button>` : ""}</div></section>` };

const V = {
  home() { if (E.LANG.fr) return C.french(E); const d = st0().done, k = D.lessons.filter((_, n) => d[n]).length;
    return `<section class="band sun"><div class="in"><p class="note" style="margin:0 0 6px">${C.title}</p><h1>Chapter One: ${E.esc(D.tp)}</h1><p style="margin:0">${E.esc(D.en)}. Level 1, A1.</p></div></section>
    <section class="band"><div class="in"><div class="kapul flag bi-say">${C.pic(E)}<div><p style="margin:0 0 10px">${E.esc(window.NAMES?.hail(C.hello()) ?? C.hello())} ${E.esc(C.intro)}</p><p class="note" style="margin:0">${E.esc(C.credit)}</p>${ask()}</div></div></div></section>
    <section class="band soft"><div class="in"><h2>Lessons <span class="note" style="font-size:16px;font-weight:400">${k} of ${D.lessons.length} lessons finished</span></h2><ol class="lessons">${D.lessons.map((l, n) => `<li><a href="#${C.key}-${n}">${E.paddle(d[n])}${E.esc(l.bi)} <span class="note">${E.esc(l.en)}</span></a></li>`).join("")}</ol></div></section>` },
  lesson(n) { if (E.LANG.fr || !D.lessons[n]) return V.home(); const L = D.lessons[n], sec = x => `<section class="band"><div class="in">${x}</div></section>`, nav = (m, d) => D.lessons[m] ? `<a href="#${C.key}-${m}">${d === "p" ? `<b aria-hidden="true">\u2190</b> ${E.esc(D.lessons[m].bi)}` : `${E.esc(D.lessons[m].bi)} <b aria-hidden="true">\u2192</b>`}</a>` : "";
    return `<section class="band sun"><div class="in"><div class="topline ltop"><p class="note" style="margin:0">Lesson ${n + 1} of ${D.lessons.length}</p><div><a href="#${C.home}" class="note" style="color:inherit">Chapter One: ${E.esc(D.tp)}</a><div role="navigation" aria-label="Previous and next lesson">${nav(n - 1, "p")}${nav(n + 1, "n")}</div></div></div><h1 lang="${C.lang}">${E.esc(L.bi)}</h1><p style="margin:0">${E.esc(L.en)}</p></div></section>
    ${L.meet ? sec(`<div class="kapul flag bi-say" id="meet">${C.pic(E)}<div><p class="tp" lang="${C.lang}" style="margin:0 0 10px">${E.esc(L.meet[0])}</p>${L.meet.slice(1, -1).map(x => `<p style="margin:0 0 10px">${E.esc(x)}</p>`).join("")}<p class="note" style="margin:0">${E.esc(L.meet.at(-1))}</p></div></div>`) : ""}
    ${sec(`<div class="kapul tips">${C.pic(E)}<div><h3>${L.tips.length > 1 ? "Grammar tips" : "Grammar tip"}</h3>${L.tips.map(t => `<div class="tip"><p><b>${E.esc(t[0])}${/[.?!]$/.test(t[0]) ? "" : "."}</b> ${E.esc(t[1])}</p><p class="tp" lang="${C.lang}">${E.esc(t[2])}</p><p class="note">${E.esc(t[3])}</p></div>`).join("")}</div></div>`)}
    ${sec(`<h2>Words</h2><ul class="words">${L.words.map(v => `<li><span class="tp" lang="${C.lang}">${E.esc(v[0])}${C.say(E, v[0].replace(/\?$/, ""))}</span><span>${E.esc(v[1])}${v[2] ? ` <span class="note">(${E.esc(v[2])})</span>` : ""}</span></li>`).join("")}</ul>`)}
    ${sec(`<h2>In use</h2><div class="two" style="gap:0 clamp(24px,5vw,64px)">${L.lines.map(s => `<div class="rule"><p class="tp" style="margin:0" lang="${C.lang}">${E.esc(s[0])}${C.say(E, s[0])}</p><p class="note" style="margin:0">${E.esc(s[1])}</p></div>`).join("")}</div>`)}
    ${build(n)}${quiz(n)}
    <section class="band soft"><div class="in"><p class="note" style="margin:0">${E.esc(C.credit)}</p></div></section>` }
};
const A = {
  [C.p + "tap"]: e => { const st = st0().b[e.n]; if (st.ok) return; st.line.push(+e.i); const L = D.lessons[e.n], [bi] = L.lines[L.build[st.s]], w = split(bi);
    if (st.line.length === w.length) { if (st.line.map(i => w[i]).join(" ") === w.join(" ")) { st.ok = 1; st.m = ""; if (st.s >= L.build.length - 1) { st.fin = st.ever = 1 } else st.m = "Correct!" } else st.m = "That isn\u2019t the order we have. Tap a word to take it back and try again." } E.keep(); E.draw() },
  [C.p + "back"]: e => { const st = st0().b[e.n]; st.line = st.line.filter(i => i !== +e.i); st.m = ""; E.keep(); E.draw() },
  [C.p + "show"]: e => { st0().b[e.n].shown = 1; E.keep(); E.draw() },
  [C.p + "next"]: e => { const st = st0().b[e.n], L = D.lessons[e.n]; if (st.s >= L.build.length - 1) { st.fin = st.ever = 1 } else Object.assign(st, { s: st.s + 1, line: [], ok: 0, shown: 0, m: "" }); E.keep(); E.draw() },
  [C.p + "again"]: e => { st0().b[e.n] = { s: 0, line: [], ever: 1 }; E.keep(); E.draw(); E.$("bbuild")?.scrollIntoView({ block: "center" }) },
  [C.p + "pick"]: e => { const q = st0().q[e.n], en = D.lessons[e.n].words[q.i][1]; q.pick = e.o; if (e.o === en) q.right++; E.keep(); E.draw() },
  [C.p + "qnext"]: e => { const q = st0().q[e.n], W = D.lessons[e.n].words; q.pick = 0; if (q.i + 1 < W.length) q.i++; else { q.end = 1; if (q.right / W.length >= .75) { st0().done[e.n] = 1; E.sync() } } E.keep(); E.draw() },
  [C.p + "qagain"]: e => { st0().q[e.n] = { i: 0, right: 0 }; E.keep(); E.draw(); E.$("bquiz")?.scrollIntoView({ block: "center" }) }
};
return { ...V, A } }
