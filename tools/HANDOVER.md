# Lainim Tok Pisin: handover notes

Since 31 December 2026 one chat manages everything: this site, Bislama, the French course (`jhmainland/frenchforjesse`), usernames and the front page.

These notes are for any Claude chat that takes over the course. Talk to John in English about this project.

## Where the site lives

- **GitHub:** `jhmainland/lainimtokpisin`. It goes live at https://jhmainland.github.io/lainimtokpisin/ on every push to `main`. Commit as `John Mainland <jhmainland@users.noreply.github.com>`.
- **Claude artifact:** slug `858b485f-470d-46d3-858c-8ed2f7b3415b` ("Lainim Tok Pisin"). It is private to John (read = owner). Update it with `publish_files`, sending only the changed files. Before you publish, read each file you are replacing with `read_file`; otherwise the publish is refused with a 409.
- Keep the two the same. Every change goes to both, and to the English and French sites.
- When talking to John, say "updated", never "published", because he reads "published" as "shared".

## Files

- `index.html` is the English site. It holds the app script and loads the content files: content, specialist, grammar, early, vocab, sentences, first, drills, quiz, listen, exams, kapul, hirimotu, jumble, pages, languages, names, bislama. `names.js` (usernames) is also in `jhmainland/frenchforjesse`; change both together. `pacific/` is the front page shared with the French course.
- `fr/site.js` is the French site, bundled into one file.
- `trial.js` is the lesson engine of the Bislama trial and `bislama.js` its lessons and settings (Chapter One, English only). The app script's variables aren't visible to other script files, so the course gets what it needs when `index.html` runs `TRIALS`, just before the click listener.
- `tetum/` is a separate site, Aprende Tetun, in English and Portuguese: `course.js` (Volume I, every text in both languages), `sounds.js` (pronunciation guide), `app.js` (the whole site), `index.html` (the page and its look), `guide/` (Lafaek, cut from John's sheets, never redrawn). No build step. Its progress is kept on the device under `aprende-tetun-1` and travels with a username as `tpi.tet`, inside the Tok Pisin field, because the database rules only accept the fields they name (`names.js`, the same file in both repositories).
- Tetum sources: Williams-van Klinken's Peace Corps course (2015, chapters 1 to 15) and the short grammar of Tetun Dili (2002). Spelling: official, checked against the INL word list (2003) where the word is in it. The sentences are ours. No Timorese and no Portuguese speaker has checked the texts. After a change run `python3 tools/checks/tetum.py`; it also lists words used before they are taught.
- `tools/fr/` is the French build: `build.py` (turns s1/s2/s3.txt, m1.txt, g1/g2.txt and pages.py into fr.js), `freeze.py` (bundles every `<script src>` file into fr/site.js), `lang.js` and `NOTES.md`.
  - Run after every change to the English site: `sh tools/fr/run.sh`. On 31 December 2026 its output was checked against the live `fr/site.js` and matched, Word Drill, usernames and Bislama included.
  - `names.js` is not bundled: both sites share the one copy that `index.html` loads.
- `tools/checks/` holds the browser checks (Playwright with /usr/bin/google-chrome). Run with `PYTHONPATH=/home/claude/t`. The `sitecustomize.py` there unlocks every lesson part for tests.
  - `iso.py`: the French must not change when the English is broken. Expect errors [] and vandalised [].
  - `frc.py`: no English left on French pages. Expect missing [].
  - `t.py`: the whole English course, with a mock AI. Expect ERR []. It sometimes times out; just run it again.
  - Also `ps.py`, `wq.py`, `n.py` and `foot.py`. `fb.py` fails for an unrelated, known reason.
- `tools/setup.sh` links `/home/claude/tp` (the repo), `/home/claude/t` (checks) and `/home/claude/fr` (French build), which is where the scripts expect them.
- `tools/art/PICTURES.md` is the picture stock list: what is used where and what is still unused. The lithograph plates are in `tools/art/plates/` and the cut-outs in `tools/art/cutouts/`. `plate-haus-pos-2.png` (carved figures, sensitive) is left out of the repo on purpose and is only in John's zip.
- The text versions of the reference books used for fact-checking (Pacific Linguistics C-70, Verhaar's *Toward a Reference Grammar of Tok Pisin*, Crowley's *Bislama Reference Grammar*) are left out because they are copyrighted. No script needs them. Ask John for the PDFs if you need to check a fact.
- `tools/nius.py` builds `nius.json` (Harim nius: SBS Tok Pisin and Wantok episodes), run by a GitHub Action.

## John's standing rules

- **Pictures:** lithographs are never redrawn or added to. Crop them, or remove the paper, and nothing else. A Papuan reviewer will check everything later. The idols and funerary figures from the objects plate are excluded.
- **Tone:** nothing may judge Papua New Guineans.
- **AI:** keep it to a minimum. Sentence feedback is always positive and expects short sentences. It never corrects punctuation or capitals. On the French site, tu and vous are both right.
- **Data:** "I don't actually want unvetted people making changes to this data." The public can't edit course content.
- **Consistency:** apply each pattern consistently. Use *em i* in "X is a Y" sentences. Teach words in pairs.
- **Answers:** drill and test answers use only words already taught. Words in a grammar tip's example count as taught from that lesson.
- **French site:** keep the English comparisons and word origins. Polite requests use *Pourriez-vous*. Permission sentences use *vous*.
- **French that John gives you:** if it's wrong, tell him before you put it in. Missing accents don't count, because he has no French keyboard.
- **Trade-offs:** always tell him about quality trade-offs and side effects (lower-resolution images, a change that only works on one version, and so on) without waiting to be asked.
- **Kapul:** use the earlier pictures (tree kangaroos don't have long hind legs). Kapul stays in the Home and Contact & Donate headings; the other headings show objects (see PICTURES.md).

## How lessons work (English, and French via site.js)

- Each lesson's parts lock until the activity before them is done. The lock card says why and has an **Unlock now** button.
- Build the sentence finishes after five sentences, with a cheering Kapul, "Complete!" and **Go again**.
- One sentence has **Copy for your AI**, which copies a JSON task for the learner's own AI.

## Bislama trial (31 Dec 2026)

- Chapter One, *Mitim ol man*, has six lessons and is English only; the French site still shows the "planned" note. The grammar follows Crowley, *Bislama Reference Grammar* (University of Hawai'i Press, 2004). The book is copyrighted, so it isn't in the repo.
- Not in it yet: drills, listening, locks, AI feedback, exams and a French version. Finished lessons are saved with usernames (`S.bis.done`).
- The greetings aren't from Crowley and need a ni-Vanuatu reviewer. The speaker buttons use the Indonesian voice.

## Open offers John hasn't taken up yet

- A Resources page (waiting for his choices)
- Higher-resolution images
- A sample Samoan lesson
- Making the site installable
- An AI server
- Matching his edits to the French Word file when he sends it back

## Tetum site: pictures and layout (matches the French and Tok Pisin sites)
- `tools/tetum-art.py` cuts John's five PNGs (Lafaek with the flag, lighthouse, village, storm, plate of objects) into `tetum/art`, `tetum/covers` and `guide/flag.webp`. Each is used in one place: village = Volume I cover, lighthouse = home, storm = Lessons, objects = page headers and lists, Fig. 18 (spoon) = lesson marker, Figs 5 to 8 = Chapters 1 to 4. Figs 2, 19, 20, 21 and 21a are unused.
- The pictures' sources are not known yet, so the footer gives no credit for them. The lighthouse is signed FCOROZO; the signature stays in.
- Pages `volume-1` (the open book) and `flashcards`; each lesson has jump buttons, Jumble, Copy for your AI and its own flashcards; `ABOUT` in app.js is the note on the country in each chapter. Word Drill is reached from Lessons and home, not the top ribbon.
- Tetum language choice: two flags at the top right (Australia or Portugal, then Timor-Leste) open `#languages`; no more English/Português buttons in the ribbon. "All courses" is now "Learn another language" on that page.
- Tetum spelling was compared with the Ministry of Education's Grade 5 grammar, *Livru Dalen Tetun, Klase 5* (2015): te'in, loroloron and horibainhira were corrected to match. 83 of our word forms do not occur in that book. It is also a source for later volumes (prefixes, suffixes, an and malu, adverbs, quantifiers).
- Second set of Tetum pictures, cut by `tools/tetum-scenes.py`: banyan and boat = Chapter 1, family and board game = Chapter 2, buffalo and palm climber = Chapter 3, cooking = Chapter 4, stone gateway = Volume I page, man in the flowered coat = exam, water carrier = Word Drill. Sources not known yet, so no credit in the footer; the gateway may be a grave. The polite you is now written Ita-Boot, as in the Ministry's grammar.
- The shared front page (`pacific/`) is now the flag chooser John preferred to the cards: the same look as `#languages` in the Tok Pisin site, with Portuguese and the usernames added. Flags come from `languages.js`. Bislama is last and marked "in development" in both.
- Tetum: the Fig. labels above the objects were removed at John's request (1 January 2027). The file names keep the plate's numbers.
- `tools/checks/taught.py`: every typed Tok Pisin answer must use words already in a word list (or named in a tip's rule). Expect 0 not taught. Each grammar tip needs its own line of three drills in drills.js, or the site won't load.
- John asked (1 January 2027) for work to stay local: push and update the Claude versions only when he says so.
- The -im rule, as the sources have it (1 January 2027): most transitive verbs need -im (askim, putim); gat, save and kaikai never take it (kaikaim exists but means to bite); dring takes an object either way with no fixed difference (Buk Baibel, Exodus 7.18 dringim dispela wara, 7.21 dring dispela wara). John wants usage described as the sources show it, not a neat rule forced on it.
