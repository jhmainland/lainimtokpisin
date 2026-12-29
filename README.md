# Lainim Tok Pisin

Prototype online Tok Pisin course: 16 sub-courses of short lessons (four are specialist: health, law, mining and NGO work), over 1,300 words, an AI conversation tutor and three exams aimed at CEFR A2, B1 and B2.

**Status:** the Tok Pisin was drafted with AI and has not been checked by fluent speakers. The exam levels are targets, not validated or accredited.

## Files

- `content.js`: the core lessons and role-play scenes. Add new items at the end of a list, because saved progress depends on position.
- `early.js`: word lists and sentences for sub-courses 1 to 6, ordered so that sentences use words already taught.
- `drills.js`: three drill sentences for every grammar point, and Kapul's notes on single lessons.
- `languages.js`: the language page that opens first, its flags, and which language pairs are ready.
- `pages.js`: the text of About Tok Pisin, Sounds and alphabet, and Contact, and the donation link (`DONATE_URL`, empty for now).
- `vocab.js`: the extended word lists, grouped by theme, with English sources. Add new words at the end of a unit's last group.
- `specialist.js`: the four Level 3 specialist sub-courses.
- `grammar.js`: extra grammar points based on the Handbook of Tok Pisin.
- `sentences.js`: example sentences for every themed lesson. Practice questions are built from them, and the page stops with an error if any word is unused.
- `first.js`: the title and extra sentences for Lesson 1 of each sub-course.
- `exams.js`: the three papers, one per level, and the function that picks their 20 vocabulary questions from the lessons.
- `guide/`: pictures of Kapul, the tree kangaroo guide.
- `covers/`: pictures and cloth texture for the three volume covers, and the paddles (pul) that mark the "Before you begin" list.
- `art/`: canoes, paddles and scenes cut from old-style drawings. Plain paddle = not finished, painted paddle = finished; one canoe for each level and volume. The drawings come from old lithographs: do not add to them or redraw them.
- `kapul.js`: which picture goes where, with one grammar tip and one broad cultural fact per sub-course.
- `hirimotu.js`: ten first phrases in Hiri Motu, an extra at the end of Level 3.
- `listen.js`: two questions after each "Listen and read" dialogue.
- `quiz.js`: the eight questions in the "Find my level" pop-up. It marks itself, without the AI.
- `jumble.js`: word jumble and sentence building for every lesson, made from its own sentences unless a list is written by hand.
- `index.html`: styles, page and app code. There is no build step.

## Run it

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## What works outside Claude

The lessons, typed gap exercises, multiple choice questions, exact-match translation answers and part-marked exams work anywhere. Progress is saved in the browser only.

These features use services that exist only when the page runs as a Claude artifact, through `window.claude.use(...)`:

| Feature | Service | Replacement needed |
|---|---|---|
| Tutor, feedback, marking | `sample` | A server that calls the Claude API. Never put an API key in the page. |
| Synced progress | `db`, `user` | A database and sign-in |
| Read-aloud | `tts` | Recordings by fluent speakers |
| Speech input | `dictation` | A speech recognition service |
| Word list download | `downloads` | None: outside Claude the browser saves the file |

In `index.html`, start with `ask()` for the AI, `sync()` for storage, and `speak()` for audio.

## Sources and licence

Grammar notes and word origins draw on S.A. Wurm and P. Mühlhäusler (eds), *Handbook of Tok Pisin (New Guinea Pidgin)*, Pacific Linguistics C-70, Australian National University, 1985, https://doi.org/10.15144/PL-C70.cover, licensed CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). The material has been paraphrased and adapted, with new examples. Anything adapted from the Handbook must stay under CC BY-SA 4.0. The authors have not endorsed this course.

German word origins also draw on Engelberg and Stolberg (2017), https://ids-pub.bsz-bw.de/frontdoor/index/index/docId/6905.

## French version

- Every change goes into both languages at the same time.
- The French site is `fr/site.js` plus the pictures in `fr/`. It is built from the English files, the French texts (`FR_DATA`, English to French) and the code that puts them in place (`LANG`). Do not edit it by hand: change the English, translate the changed texts, then rebuild. Each part of `fr/site.js` starts with a `/* ==== name ==== */` line.
- Some pages are written separately for French speakers: About Tok Pisin (French creoles), Sounds, and Contact and Donate.
- The two sites meet only in `LTP` in `index.html`, which swaps one for the other. Progress is saved separately for each language.
