- index.html: structure of the web, wrote on one html file
- layout.css: design of the page wrote on one css file
- systems folder:
    - filter.js: regualtes the filter(checkbox, only on or both sections)
    - checking.js: checks the answer, if wrong shows the corrrect one and gives explanation
    - location.js: identifying current question and moving between questions either through "Next" or boxes
    - record.js: changing boxes color according to the answer correctness 
    - questions.js: getting needed amount of questions from json and showing them on the screen, also storing them 
    - if the filters change, new set of questions is selected by "questions" and poistion of "location" is back to 1 and "records" reset, in the other words, new test starts
- question_bank folder: 2 files, 1 for each section with the question bank
    - math.json: math questions
    - ct.json: critical thinking questions
    - use latex for the formulae or other math notations
    
- additions folder:
    - images for questions
- documentation folder: 
    - spec
    - devlog
    - architecture.md
- readme
- .gitignore
- download katex lib: loaded in index.html


question example on json:
[
  {
    "id": "M0001",
    "topic": "Rearranging formulas",
    "given": "In statistics, Spearman’s rank correlation coefficient is given by the formula:",
    "formula": "$$r = 1 - \\frac{6\\sum d^2}{n(n^2-1)}$$",
    "question": "Rearrange the formula to make $\\sum d^2$ the subject.",
    "image": null,
    "options": [
      "$\\sum d^2 = 1-\\frac{r(n^3-n)}{6}$",
      "$\\sum d^2 = \\left(\\frac{(1-r)(n^3-n)}{6}\\right)^2$",
      "$\\sum d^2 = \\frac{(1-r)(n^3-1)}{6}$",
      "$\\sum d^2 = \\frac{(1-r)(n^3-n)}{6}$"
    ],
    "answer": 3,
    "explanation": "Isolate $\\sum d^2$ step by step. Move the fraction: $\\frac{6\\sum d^2}{n(n^2-1)} = 1 - r$. Multiply both sides by $n(n^2-1)$: $6\\sum d^2 = (1-r)\\,n(n^2-1)$. Divide by 6, and note $n(n^2-1) = n^3 - n$: $\\sum d^2 = \\frac{(1-r)(n^3-n)}{6}$."
  }
]




- Questions live in `question_bank/math.json` and `question_bank/ct.json`, as a list of question objects.
- Fields (all lowercase):
  - `id`: unique; starts with M for math, C for critical thinking (M0001, C0001)
  - `topic`: shown after answering
  - `given`: intro text (optional)
  - `formula`: main formula on its own line (optional)
  - `question`: the actual task
  - `image`: path inside `additions/`, or `null` if no image
  - `options`: list of 4–8 answer choices
  - `answer`: index of the correct option, counting from 0
  - `explanation`: worked solution, step by step
- Math rule: wrap math in `$...$` (inside text) or `$$...$$` (on its own line). Everything else is normal text. CT options usually have no math.
- In JSON, every LaTeX backslash is written twice (`\\frac`, `\\sum`).
- Every question must have an explanation that shows the steps, not just the idea.