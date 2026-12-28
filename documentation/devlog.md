# Devlog

## 28 Dec 2026

**Did**
- Showed the first question from `math.json` on the page: intro, formula, task and all 4 options
- Reordered the question area (intro → formula → task → options) and let the columns grow with their content
- Built instant checking in `checking.js`:
  - Check button reacts to clicks
  - Finds the selected option, with a message if nothing is selected
  - Gets the current question through a shared position variable
  - Compares the choice with the answer
  - Colours the correct option green and a wrong choice red

**Decisions**
- Option text lives in a `<span>` inside each label, so JS can change the text without removing the radio button
- Radio `value`s are the option indexes (0–3), matching `"answer"` in the JSON
- One shared position variable for the current question instead of hard-coded `[0]`s
- The correct option is found by its value, not its position, so it keeps working if options are shuffled later
- Explanation box moved to 2 Jan (with the record grid); today's milestone was checking itself
- Questions: existing mock material is used only as a map of topics and difficulty; new questions are drafted with AI and every one is solved and checked by me before it goes in (idea: a `"verified"` field)

**Problems**
- Safari kept showing an old cached version of the JS; fixed with Cmd + Option + R (Cmd + Shift + R opens Reader mode in Safari)
- Wrote the file path `question_bank/math.json` instead of the `questions` variable when reading data
- Setting a label's `textContent` wiped out the radio button inside it; fixed by putting the text in a span
- Copied code selected `button` elements, but the options are labels, so nothing happened
- After "no option chosen", the function kept running; fixed with an early `return` (guard clause)
- Radio values are text (`"3"`) while the answer is a number (`3`); converted with `Number()` and compared with `===`
- A template literal written with single quotes didn't insert the variable; needs backticks
- Typed `git status` into the terminal running the server; Git needs a second terminal

**Learned**
- The DOM: selecting elements and changing `textContent`
- Arrays vs objects: index first, then field (`questions[i].field`)
- Event listeners, the `:checked` selector, attribute selectors
- Guard clauses with early `return`
- `===` vs `==`, and converting text to numbers
- `classList.add`, `closest()`, template literals
- How shared variables work between plain script files (declare once, load order matters)
- Server log codes: 200 (sent) and 304 (browser used its cached copy)

**Next**
- Small test batch of questions: a few more in `math.json` and the first ones in `ct.json`
- Math/CT filter and the Next button, so practice mode works in the browser
- When Next loads a question: clear the colour classes
- Lock the options and the Check button after checking
- Explanation box (2 Jan)

## 27 Dec 2026 (back after 2 days off sick)

**Did**
- Created the project folder structure from the architecture (systems/, question_bank/, additions/, documentation/) and moved files into it
- Built the practice screen skeleton: three-column grid (filters, question, records), filter checkboxes, question + formula placeholders, 4 answer options, Check and Next buttons
- Set up a local server (site now runs on localhost)
- Linked JavaScript and loaded `math.json` with fetch: the first question appears in the Console

**Decisions**
- Skipped the home screen for now; the practice screen comes first since instant checking depends on it
- Radio buttons for answer options (only one can be picked)
- Separate flex container for the Check/Next buttons
- Plain script tags for now (JS modules considered for later)

**Problems**
- `display: flexbox` isn't valid CSS, so the whole line was ignored
- In a column flexbox, each checkbox and its label became separate rows; fixed by grouping them inside the label
- A tutorial's grid code used W3.CSS library classes (`w3-grid`), which hid the line that turns on the grid; my own class needed it written out
- `width: 1fr` does nothing: `fr` only works in grid column/row setup
- Stylesheet link was inside `<body>`; moved to `<head>`
- `console.log(readJson())` printed `undefined`: fetch is asynchronous, so the data has to be printed inside `.then`, once it has arrived
- Copied fetch code was written as a class method and set the question list to `true` on errors; rewrote it as a normal function that keeps the list empty and prints the error

**Learned**
- Grid vs flexbox (2D vs 1D), nesting grids, `gap`, relative units
- The CSS box model, and using Safari's inspector to see sizes
- Classes and CSS selectors
- Why JSON can't load from `file://`, and running a local server
- fetch, promises, and variable scope (`let` at the top of the file)

**Next**
- Show the question and options from the JSON on the page, then instant checking
- 5–6 new questions

## 24 Dec 2026 (~4 h)

**Did**
- Drew the layout in Excalidraw: home screen, practice screen, correct/incorrect states, mock test screen (v2)
- Wrote `architecture.md`: file map, who owns what, data format
- Wrote the first question in `math.json`
- Added screens & flow (with the layout images) and the deploy section to architecture.md. The architecture is complete.

**Decisions**
- Filter uses checkboxes, so students can pick Math, CT or both
- Changing the filter starts a new test: new question set, position back to 1, record reset
- Skipped questions stay white in the record grid
- Record grid squares are clickable to jump to a question
- Explanation is shown after every answer, correct or wrong
- Mock test shown on the home screen as "coming soon" (v2)
- Question list is owned by `questions.js`, current position by `location.js`
- Netlify deploys are controlled, not automatic on every push: each production deploy costs 15 credits (300/month free)

**Problems**
- First JSON question was missing fields (topic, explanation, ID, image), so I added them
- Math mixed into normal text: needed a rule, so math is now wrapped in `$...$` (inline) or `$$...$$` (own line)
- IDs would clash when Math and CT are combined, so they now start with M or C (M0001, C0001)
- LaTeX backslashes must be written twice inside JSON (`\\frac`)
- The JSON example in architecture.md rendered as broken math in the preview. Fixed by putting it in a code block, and by using backticks (`), not apostrophes (')

**Learned**
- Writing JSON by hand, and how to structure data that several files depend on
- Writing math in LaTeX
- Why one place should own shared state (the question list and position) 
- Markdown code blocks and image links (paths are relative to the file)
- Netlify's credit system

**Next**
- Start building: `index.html` showing the first question from `math.json`

---

## 23 Dec 2026 (~2 h)

**Did**
- Finished learning Git basics (commit, push/pull, `.gitignore`)
- Created the NUET repo and added the spec, devlog, README and `.gitignore`
- Researched web tech for v1

**Decisions**
- Frontend: HTML, CSS, JavaScript, since I already know some of each
- No backend for v1: all checking runs in the browser, because v1 has no accounts
- Rejected FastAPI + MySQL for now: two new skills to learn before the 4 Jan launch, and Netlify can't run them. Moved to v2, together with accounts
- Questions stored in JSON files: keeps content separate from code and moves easily to a database in v2
- Math: written in LaTeX, displayed with KaTeX
- Hosting: Netlify. Free, connects to GitHub, and a classmate used it successfully

**Problems**
- Commit without a message opened Vim; learned to write the message and exit with Esc → `:wq`
- Push failed with "Missing or invalid credentials": the VS Code sign-in helper wasn't running. Fixed by signing in to GitHub through VS Code

**Learned**
- Commit saves locally; push sends it to GitHub
- Pull = fetch + merge
- Static website vs web app with a backend, and when a backend is actually needed

**Next**
- Plan the architecture before coding