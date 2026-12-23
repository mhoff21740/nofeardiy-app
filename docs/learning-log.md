# Learning log

Plain-English notes on each new idea, added as the project grows. Newest tasks go at the bottom.

## Task 1: the foundation

**Terminal.** A text window where you type commands instead of clicking. `git`, `npm` and `node` are programs you run from it. "Working folder" is the folder the terminal is currently looking at, here the project folder.

**Git branch.** A separate line of save points (commits). We build on `build/v1` so `main` stays clean until the work is ready to merge.

**Node and npm.** Node runs JavaScript outside a web browser. npm is its app store: `npm install` downloads the tools a project needs into a folder called `node_modules`.

**package.json.** The project's ID card. It lists the tools the project uses and a set of shortcuts called *scripts*: `npm test` runs the tests, `npm run build` makes the finished site, `npm run dev` runs a preview you can open in a browser.

**TypeScript.** JavaScript plus labels that say what kind of thing each value is (text, number, a yes/no). The `tsc` step in the build reads those labels and complains about mismatches before anyone uses the app.

**Vite.** The tool that turns our source files into a website. `npm run dev` serves it live while we work; `npm run build` produces the final files in a folder called `dist`.

**Vitest and tests.** A test is a small program that checks another program does what we expect. Vitest runs them all and says which passed. We first saw the runner complain "No test files found" (red), then added one trivial test and watched it pass (green). That red-then-green habit is how we'll build everything that matters.

**The dev server.** `npm run dev` starts a little web server on your own computer so you can look at the site. We stop it when we're done so it doesn't keep running in the background.

## Task 2: the verdict logic

**Type and interface.** A type is a label for the shape of a value. An `interface` describes a record: "a Job always has an id, a title, and a list of questions." If we forget a field or misspell one, the type checker complains before the app ever runs. All of ours live in `src/types.ts`.

**Pure function.** A function that only looks at what you hand it and hands back an answer, with no side effects. `decide(job, answers)` is pure: same inputs, same verdict, every time. That's why it's easy to test thoroughly, and it's the most important code in the app.

**Test-first (red, then green).** We wrote the tests *before* the code and ran them to see them fail (red). Then we wrote just enough code to pass (green). Watching a test fail first proves the test can actually catch a mistake.

**Fail safe.** If a safety answer is missing, `decide` treats it as "not sure", which means Stop. When something is unclear about safety, the app picks the cautious answer instead of guessing.

## Task 3: checking job files

**JSON.** A plain-text format for structured data: names in quotes, values after a colon, commas between items. Our jobs will be JSON files, so you can edit the wording without touching any program code. JSON is picky: a missing comma breaks the whole file, which is why we built a checker.

**Validation.** Checking that data is shaped correctly before you trust it. `validateJob` reads a job file and returns a list of problems in plain English, such as "the hazard 'gas' isn't covered." No list means the job is fine. Data you write by hand will eventually have typos, and this catches them early.

**A failing test as a safety net.** Later, a test will run `validateJob` on every job file. If you forget a safety question or misspell something, the tests go red and the site won't publish. The rule "every job covers all six hazards" is enforced by the computer, not by memory.

**Small helper functions.** Instead of one giant function, `validateJob` calls little ones (`checkQuestions`, `checkRules`, and so on), each doing one job. They're easier to read and easier to fix.

## Task 4: the first job (drywall)

**A job file.** `src/jobs/drywall-cut-fit.json` is plain data: the questions, the rules, the tools and costs, the practice step. You can change any wording without touching program code. The checker (`validateJob`) and the tests read it exactly like the app will.

**Test that covers every file.** `src/jobs/jobs.test.ts` uses `import.meta.glob('./*.json')`, which means "load every JSON file in this folder." Add a new job file and it's checked automatically, with no test edits. It checks the file with `validateJob`, and it tries every safety question with "yes" and "not sure" to prove each one gives Stop.

**Wording safety questions so "yes" means danger.** "Can you confirm there are no wires here?" would make "yes" the *safe* answer, which is the opposite of what the code expects. So we ask "Is there any spot you *can't* confirm is clear of wires?" Now "yes" and "not sure" both mean "I can't rule out the danger," and the app stops.

**Sources.** Every claim in a job points to a real page (CPSC, EPA, USG, JLC, Lowe's). Rough prices are estimates and may be out of date, which is why they're written as ranges.

## Task 7: the job list and screen switching

**The DOM.** When a browser loads a page, it turns it into a tree of objects (headings, paragraphs, links) that code can create and change. `document.createElement('a')` makes a new link. `root.replaceChildren(...)` swaps everything inside a box for new content. That's how our screens get drawn without a framework.

**Modules and imports.** Each file does one job and shares it with `export`. Another file borrows it with `import`. `router.ts` only reads addresses, `jobList.ts` only draws the list, and `app.ts` ties them together. Small files are easier to understand and test.

**Hash routes.** The part of a web address after `#` (like `#/job/drywall-cut-fit`) can change without reloading the page. Our `parseRoute` reads it and says which screen to show. It also means the Back button and a link you share both work.

**Why `app.ts` exists.** `main.ts` runs the moment it loads, so tests can't safely load it. We put the "which screen?" logic in `app.ts`, which tests *can* load, and kept `main.ts` tiny.

**jsdom.** A pretend browser that runs inside the tests. A line at the top of a test file (`// @vitest-environment jsdom`) switches it on, so we can check what a screen draws without opening a real browser.

## Task 8: the check-in screen

**State and closures.** The check-in has to remember two things: which question you're on (`index`) and what you've answered so far (`answers`). They're plain variables inside the `renderCheckIn` function, and the button handlers inside it can still read and change them. That's called a closure. When you click a button, the handler records your answer, moves `index` along, and redraws.

**Event listeners.** `button.addEventListener('click', ...)` says "when this is clicked, run this code." It's how a web page reacts to you.

**Don't repeat yourself.** Two screens needed the same little helper to build page elements, so we moved it to `src/ui/dom.ts` and both files import it. Fixing it later means changing one place.

**Text, not code.** The helper uses `textContent`, which always treats job text as plain words. That means a stray `<` or `&` in a job file can never break the page or run as code.

**Accessibility.** The selected answer carries `aria-pressed="true"`. It's invisible to most people but tells screen readers which button is chosen, and the tests use it to check that Back keeps your earlier answer.

## Task 9: the verdict screen

**Showing less is safer.** On a Stop verdict the page shows only *why* you're stopping and what to find out. It hides the tools and practice steps on purpose, so a person who should stop isn't handed a shopping list.

**Redirecting on refresh.** Your answers live only in the page's memory, so refreshing the result page loses them. Instead of showing a blank or wrong verdict, the app sends you back to that job's first question. `window.location.replace(...)` changes the address without adding a Back-button entry.

**Testing a screen by its words.** Tests don't need to look at pixels. They draw the screen into a pretend page and check its text: does the Stop page contain the guidance and the disclaimer, and does it leave out the tools? Those are the promises the app makes, so those are what we test.

**`test.each`.** One test, run once for each item in a list. We used it to prove all four verdicts show the disclaimer and a "Start over" link.

## Task 10: phone-first styling

**CSS.** The language that controls how a page looks: colors, spacing, sizes. `src/style.css` is read by the browser and applied to the elements the code creates, matched by their class names (like `.choice` or `.verdict-stop`).

**Mobile first.** We wrote the styles for a narrow phone screen and only added a small `@media (min-width: 40rem)` rule for bigger screens. The viewport tag in `index.html` tells phones to use their real width instead of pretending to be a desktop.

**Tap targets.** Buttons are at least 3.25rem (about 52px) tall so a thumb can hit them. We checked every button and link in the real browser, at a true 320px phone width, and none was under 44px.

**Don't rely on color alone.** Each verdict is also a *word* ("Stop", "Call a pro"), and the chosen answer gets a check mark. Someone who can't tell red from green still gets the message.

**A bug found by looking.** The screenshot showed a "Call a pro" page that also listed tools to buy. That contradicted the design (how-to steps are only for jobs you can try or practice). We wrote a failing test for it, fixed it, and watched it pass. Looking at the real thing caught what the earlier tests didn't think to ask.

## Tasks 5, 6 and 11: more jobs and going live

**Adding data, not code.** The second and third jobs were just new JSON files. The app and the tests picked them up without changes, which is the payoff of keeping content separate from code.

**Stricter where the risk is higher.** The light switch job has tighter stops than the drywall ones, and a first-timer is told to call a pro even when every safety check passes.

**GitHub Pages and Actions.** Pages hosts the site for free. An Action is a script GitHub runs for you: on every push to `main` it installs, tests, builds and publishes. A failing test stops the publish.

**Base path.** The live site sits in a subfolder (`/nofeardiy-app/`), not at the top of a domain. Links to files have to include it, or they work on your computer and break online.

## Later: looks and pictures

**CSS variables.** Colors and corner sizes are named once (like `--tape` for the yellow) and reused, so changing the look means changing one line.

**WebP and lazy loading.** WebP is a small picture format. `loading="lazy"` waits to download a picture until you scroll near it, which saves phone data.

**Alt text.** A written description for people who can't see a picture. A picture that only repeats the words beside it (the tool pictures) gets empty alt text, so screen readers skip it.

**Checking generated pictures.** Image generators get direction and small details wrong. Each picture was looked at before it went in, and weak ones were redone.

**Tests for missing files.** A test lists the picture files and checks that every path in a job points to one, so a typo can't publish a broken picture.
