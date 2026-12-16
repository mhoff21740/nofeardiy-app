# nofeardiy v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A phone-friendly web app where you pick a home-repair job, answer 3–5 check-in questions, and get one verdict (Try it / Practice first / Call a pro / Stop) with plain-language reasons.

**Architecture:** A static site (no server). Each job is a plain JSON data file. One small, heavily tested pure function (`decide`) turns a job plus answers into a verdict, with safety stops always winning. Three screens (job list, check-in, verdict) are drawn by small TypeScript modules with no UI framework. A GitHub Actions workflow runs the tests and then publishes the site to GitHub Pages.

**Tech Stack:** Vite, TypeScript, Vitest (+ jsdom for screen tests), GitHub Actions, GitHub Pages. Node 24 and npm 11 are already installed, and the GitHub CLI (`gh`) is logged in.

**Spec:** `docs/superpowers/specs/2026-12-14-nofeardiy-v1-design.md`

## Global Constraints

- Verdict names, exactly: **Try it**, **Practice first**, **Call a pro**, **Stop**. Cautiousness order: Try it < Practice first < Call a pro < Stop.
- Six required hazards, exactly: electrical, plumbing, gas, structural, asbestos/lead, moisture/mold. Every job covers all six, either with a safety question tagged with that hazard or a `notApplicable` entry with a one-line reason.
- Safety questions are answered yes / no / not sure. **Yes or not sure always means Stop**, and nothing can override it. Safety questions are worded per job so "yes" always means danger.
- Readiness questions are answered yes / no. Each check-in has 3–5 questions in total, shown one at a time with large tap targets.
- Verdict logic: (1) any safety yes/not sure → Stop; (2) otherwise the most cautious verdict among triggered readiness rules wins; (3) otherwise the job's default verdict.
- Every job lists `sources` (manufacturer instructions, CPSC, EPA). **Never invent a source or URL.** Open the real page and cite what it says.
- Costs are rough US dollars. Verdict page shows one line: general guidance, not professional advice.
- No backend, accounts, saved history, AI, or offline mode in v1. No UI framework.
- Plain language a nervous beginner can read on a phone.
- **Teaching rule (the author is new to coding):** before each task, say in plain words what you're about to do and why; after it, say what happened. After each task, add 2–3 line plain-English entries to `docs/learning-log.md` for every new concept the task introduced (the task's **Teach** line lists them).
- **Git rules:** work on branch `build/v1`, one commit per task, conventional-commit messages (`feat:`, `test:`, `docs:`, `ci:`). Never push, open a PR, or change repo settings without asking first.

## Review Focus

Spec-implied failure modes no task would otherwise test, most likely first:

1. **A safety question left unanswered** (skipped, missing key) must give Stop, never Try it. Pinned in Task 2.
2. **A typo in a job file** (rule pointing at a question id that doesn't exist, duplicate ids, missing field) must produce a plain-English message, not a silently wrong verdict. Pinned in Task 3.
3. **A readiness question with a missing or invalid answer** must fail loudly with the question named, not quietly count as "no". Pinned in Task 2.
4. **Refreshing or pressing Back on the verdict page** must not show a stale or empty verdict; it returns to that job's check-in. Pinned in Task 7.
5. **The deployed site lives under `/nofeardiy/`**, so a wrong `base` path means a blank page, and a refresh on a sub-page must not 404. Pinned in Task 11.

---

### Task 1: Project scaffold and branch

**Teach:** terminal and working folder, git branch, Node/npm, `package.json`, what Vite and Vitest are, what a "test" is.

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.ts`, `src/smoke.test.ts`, `.gitignore`, `docs/learning-log.md`

- [ ] **Step 1:** Make sure the design PR is merged and `main` is current (`git switch main`, `git pull`); if not, stop and tell the author. Create `build/v1` from `main`.
- [ ] **Step 2:** Scaffold with `npm create vite@latest` using the `vanilla-ts` template in the repo root, keeping `README.md` and `docs/` (if asked about a non-empty folder, choose to ignore existing files). Delete the sample counter code, leaving an `index.html` and a `src/main.ts` that puts "nofeardiy" in the page.
- [ ] **Step 3:** `npm install --save-dev vitest jsdom`. In `package.json` set scripts: `"test": "vitest run"`, `"build": "tsc && vite build"`, `"dev": "vite --host"` (`--host` lets a phone on the same wifi open it). In `vite.config.ts` set `base: '/nofeardiy/'` (matches the repo name; if the app is renamed later, change this and the repo together).
- [ ] **Step 4: Write the smoke test** in `src/smoke.test.ts`: `test('test runner works', () => { expect(1 + 1).toBe(2) })`. Run `npm test`; expect 1 passed.
- [ ] **Step 5:** Run `npm run build`; expect it to finish with no errors. Run `npm run dev`, open the printed address, confirm the page shows "nofeardiy", then stop the server.
- [ ] **Step 6:** Create `docs/learning-log.md` with a title and the first entries for this task's Teach list. Ensure `.gitignore` excludes `node_modules` and `dist`.
- [ ] **Step 7: Commit** `chore: scaffold Vite + TypeScript + Vitest app`.

### Task 2: Types and verdict logic (the most important code)

**Teach:** TypeScript types and interfaces, a "pure function", test-first (red → green), why this file is tested hardest.

**Files:**
- Create: `src/types.ts`, `src/verdict.ts`
- Test: `src/verdict.test.ts`

**Interfaces:**
- Produces, in `src/types.ts`:
  - `HAZARDS = ['electrical','plumbing','gas','structural','asbestos-lead','moisture-mold'] as const`, `type Hazard`
  - `type Verdict = 'try-it' | 'practice-first' | 'call-a-pro' | 'stop'`
  - `type Answer = 'yes' | 'no' | 'not-sure'`
  - `interface SafetyQuestion { id: string; kind: 'safety'; text: string; why: string; hazard: Hazard; stopGuidance: string }`
  - `interface ReadinessQuestion { id: string; kind: 'readiness'; text: string; why: string }`
  - `interface Rule { questionId: string; answer: 'yes' | 'no'; verdict: Exclude<Verdict,'stop'>; reason: string }`
  - `interface NotApplicable { hazard: Hazard; reason: string }`
  - `interface Tool { name: string; cost: string; note?: string }` (cost like `"$12–$20"`)
  - `interface Job { id: string; title: string; summary: string; sources: string[]; questions: (SafetyQuestion | ReadinessQuestion)[]; notApplicable: NotApplicable[]; rules: Rule[]; defaultVerdict: Exclude<Verdict,'stop'>; defaultReason: string; tools: Tool[]; practiceStep: string; commonMistakes: string[]; goodEnough: string }`
  - `interface StopNote { question: string; guidance: string }`
  - `interface Decision { verdict: Verdict; reasons: string[]; stopNotes: StopNote[] }`
- Produces, in `src/verdict.ts`: `decide(job: Job, answers: Partial<Record<string, Answer>>): Decision` and `verdictLabel(v: Verdict): string` (returns exactly "Try it", "Practice first", "Call a pro", "Stop").

- [ ] **Step 1: Write failing tests** in `src/verdict.test.ts` using a small in-test sample job (one electrical safety question `wires`, one readiness question `before`, rules `before=yes → try-it`, `before=no → call-a-pro`, default `practice-first`). Test names and assertions:
  - `stops when a safety question is answered yes` → verdict `stop`, `stopNotes` contains that question's guidance
  - `stops when a safety question is answered not-sure`
  - `stop beats every readiness rule` (safety yes + `before=yes` still `stop`)
  - `a missing safety answer counts as not-sure and stops` (Review Focus 1)
  - `uses the most cautious triggered rule` (two rules fire, `try-it` and `call-a-pro` → `call-a-pro`, reasons contain only the winning rule's reason)
  - `falls back to the default verdict and default reason when no rule fires`
  - `lists every safety question that triggered the stop`
  - `throws naming the question when a readiness answer is missing` and `throws when a readiness answer is not-sure` (Review Focus 3)
  - `verdictLabel returns the exact four names`
- [ ] **Step 2:** Run `npm test`; expect FAIL (`decide` not defined).
- [ ] **Step 3:** Create `src/types.ts` exactly as above, then implement `decide` and `verdictLabel` in `src/verdict.ts`. Approach: check safety questions first and return early; otherwise collect triggered rules and take the max by the cautiousness order.
- [ ] **Step 4:** Run `npm test`; expect all PASS.
- [ ] **Step 5: Commit** `feat: verdict logic with safety stops that always win`.

### Task 3: Job validation

**Teach:** JSON, validating data you don't control, why a failing test is a safety net for content.

**Files:**
- Create: `src/validateJob.ts`
- Test: `src/validateJob.test.ts`

**Interfaces:**
- Consumes: `Job`, `HAZARDS` from `src/types.ts`.
- Produces: `validateJob(job: unknown): string[]`. Returns an empty array when valid; otherwise one plain-English message per problem, each starting with the job id or "This job file", e.g. `"drywall-cut-fit: the hazard 'gas' isn't covered. Add a safety question about it, or add a 'notApplicable' entry with a reason."`

- [ ] **Step 1: Write failing tests** with a valid sample job and one mutation per test, each asserting the returned messages contain a distinctive phrase:
  - valid job → `[]`
  - uncovered hazard (remove one) → message names the hazard
  - `notApplicable` entry with an empty reason → message
  - fewer than 3 or more than 5 questions → message with the count
  - duplicate question ids; rule pointing at an unknown question id; rule pointing at a *safety* question (rules are for readiness only) (Review Focus 2)
  - safety question with an empty `stopGuidance`; unknown `hazard` value
  - empty `sources`; missing required field such as `defaultReason`
  - input that isn't an object → one message, no crash
- [ ] **Step 2:** Run `npm test`; expect FAIL.
- [ ] **Step 3:** Implement `validateJob` accepting `unknown` and checking field by field (no validation library).
- [ ] **Step 4:** Run `npm test`; expect PASS.
- [ ] **Step 5: Commit** `feat: plain-English validation for job files`.

### Task 4: Job content, "Cut & fit drywall"

**Teach:** how a job file is laid out and which parts the author can edit. The author reads and approves this content; it's the real test job.

**Files:**
- Create: `src/jobs/drywall-cut-fit.json`
- Test: `src/jobs/jobs.test.ts` (created here; reused by Tasks 5–6)

**Content decisions** (`id: "drywall-cut-fit"`):
- Safety questions (answers yes/no/not-sure; "yes" = danger):
  - electrical: could there be wires, outlets or switches in or directly behind the part of the wall you'd cut or screw into that you can't see?
  - plumbing: could there be water or gas pipes in or behind that area?
  - asbestos-lead: are you cutting or sanding *existing* board, joint compound or paint in a home built before 1980?
  - moisture-mold: do you see water stains, soft spots, or mold on the wall or board?
- Readiness: "Have you cut and fit drywall before?" Rule: `yes → try-it`. Default `practice-first` with a reason that says why (mistakes waste a sheet, but you can check the fit before you screw it in).
- `notApplicable`: **gas** (this job never touches gas lines; the pipes question also stops you if any pipe is nearby), **structural** (new board covers framing you aren't changing; removing studs or a wall is a different job, not covered here).
- Tools with rough cost, practice step (cardboard template, test the fit, then cut scrap), common mistakes, and a "good enough" check (gaps small enough for joint compound to cover; board sits flat against studs). Write from real sources; cite each.

- [ ] **Step 1: Write the failing test** in `src/jobs/jobs.test.ts`: load every `src/jobs/*.json` (via `import.meta.glob('./*.json', { eager: true })`) and assert `validateJob` returns `[]` for each, and that the list is non-empty. Add `it('every safety question yields stop for yes and for not-sure')` that runs `decide` on every job for every safety question (all other safety answers `no`, readiness answered `no`).
- [ ] **Step 2:** Run `npm test`; expect FAIL (no job files yet).
- [ ] **Step 3:** Research the real sources (Gypsum Association or manufacturer install guidance, EPA on asbestos/lead in older homes, CPSC where relevant), then write `drywall-cut-fit.json` to the shape of `Job`.
- [ ] **Step 4:** Run `npm test`; expect PASS. Ask the author to read the file and say if anything sounds wrong or too scary or too casual.
- [ ] **Step 5: Commit** `feat: add drywall cut and fit job`.

### Task 5: Job content, "Patch a small drywall hole"

**Files:** Create `src/jobs/drywall-patch-hole.json` (validated by the Task 4 test).

**Content decisions** (`id: "drywall-patch-hole"`, default `try-it`):
- Safety: electrical (hole near an outlet or switch, or caused by something electrical?), asbestos-lead (patching an old textured surface or old joint compound in a pre-1980 home?), moisture-mold (stain, softness, or mold around the hole?).
- Readiness: "Is the hole bigger than your hand?" (`yes → practice-first`, reason: bigger holes need a backing piece; see the cut-and-fit job); "Have you spread joint compound before?" (`no → practice-first`, reason: practice on cardboard first).
- `notApplicable`: plumbing (a surface patch doesn't reach pipes; a leak shows up under the moisture question), gas, structural.

- [ ] **Step 1:** Run `npm test`; expect PASS (the job list test already exists).
- [ ] **Step 2:** Create the job file from real sources and re-run `npm test`; expect PASS.
- [ ] **Step 3: Commit** `feat: add patch small drywall hole job`.

### Task 6: Job content, "Replace a light switch"

**Files:** Create `src/jobs/light-switch-replace.json`.

**Content decisions** (`id: "light-switch-replace"`, default `practice-first`):
- Safety (all worded so "yes" = danger): electrical, "Can you *not* confirm the power is off at the breaker, using a non-contact voltage tester at the switch?"; electrical, "Do you see scorched, melted, crumbling or cloth-covered wires, or dull silver (possibly aluminum) wires?"; moisture-mold, "Is the box or wall wet, rusty, or moldy?"
- Readiness: "Have you replaced a switch or outlet before?" Rules: `no → call-a-pro` (reason: a first-timer's mistake here is a shock or fire risk, not a wasted board), `yes → try-it`.
- `notApplicable`: plumbing, gas, structural, asbestos-lead (replacing a switch doesn't cut or sand wall material; opening plaster or old board is a different job).
- Note local rules on homeowner electrical work vary; say so in the job `summary`.

- [ ] **Step 1:** Create the job file from real sources (manufacturer instructions, CPSC electrical safety guidance); run `npm test`; expect PASS.
- [ ] **Step 2:** Add to `src/jobs/jobs.test.ts`: `light-switch-replace never reaches try-it when the power can't be confirmed off`.
- [ ] **Step 3:** Run `npm test`; expect PASS. Ask the author to read it.
- [ ] **Step 4: Commit** `feat: add light switch job with wiring stops`.

### Task 7: Job loader, job list screen, hash routing

**Teach:** the DOM (the page as objects), modules/imports, hash routes (`#/job/...`), why refresh needs care.

**Files:**
- Create: `src/jobs/index.ts`, `src/ui/jobList.ts`, `src/router.ts`
- Modify: `src/main.ts`, `index.html`
- Test: `src/router.test.ts`, `src/ui/jobList.test.ts` (both `// @vitest-environment jsdom`)

**Interfaces:**
- Produces: `jobs: Job[]` (sorted by title) from `src/jobs/index.ts`; `renderJobList(root: HTMLElement, jobs: Job[]): void` (each job is a link to `#/job/<id>`); `parseRoute(hash: string): { screen: 'list' } | { screen: 'checkin'; jobId: string } | { screen: 'result'; jobId: string }` from `src/router.ts`.

- [ ] **Step 1: Write failing tests:** `parseRoute('')` and `'#/'` → list; `'#/job/x'` → checkin; `'#/job/x/result'` → result; unknown hash → list. Job list renders one link per job with its title and summary.
- [ ] **Step 2:** Run `npm test`; expect FAIL.
- [ ] **Step 3:** Implement the loader, `parseRoute`, `renderJobList`, and wire `src/main.ts` to render on load and on `hashchange`. Unknown job id in the hash → show the list.
- [ ] **Step 4:** Run `npm test`; expect PASS. Run `npm run dev` and confirm all three jobs appear.
- [ ] **Step 5: Commit** `feat: job list screen and routing`.

### Task 8: Check-in screen

**Files:**
- Create: `src/ui/checkIn.ts`
- Modify: `src/main.ts`
- Test: `src/ui/checkIn.test.ts` (jsdom)

**Interfaces:**
- Consumes: `Job`, `Answer`.
- Produces: `renderCheckIn(root: HTMLElement, job: Job, onDone: (answers: Record<string, Answer>) => void): void`. Shows one question at a time with its "why we ask" line. Safety questions show three large buttons (Yes / No / Not sure); readiness questions show two (Yes / No). Shows progress ("Question 2 of 4") and a Back button to the previous question (first question's Back returns to the list).

- [ ] **Step 1: Write failing tests:** answering every question calls `onDone` once with the exact answer map; readiness questions render no "Not sure" button; Back on question 2 shows question 1 with its earlier answer kept; progress text is correct.
- [ ] **Step 2:** Run `npm test`; expect FAIL.
- [ ] **Step 3:** Implement `renderCheckIn`; in `main.ts` store the answers in memory and navigate to `#/job/<id>/result` when done.
- [ ] **Step 4:** Run `npm test`; expect PASS.
- [ ] **Step 5: Commit** `feat: one-question-at-a-time check-in screen`.

### Task 9: Verdict screen

**Files:**
- Create: `src/ui/verdictPage.ts`
- Modify: `src/main.ts`
- Test: `src/ui/verdictPage.test.ts` (jsdom), `src/router.test.ts` (add the refresh case)

**Interfaces:**
- Consumes: `Job`, `Decision`, `verdictLabel`.
- Produces: `renderVerdict(root: HTMLElement, job: Job, decision: Decision): void`. Always shows: the verdict label, the reasons, and the one-line "general guidance, not professional advice" disclaimer. For **Stop**: each stop note (question + guidance), with no tools or practice sections. For other verdicts: tools with cost, the practice step, common mistakes, the "good enough" check, and a "What we considered" list built from `notApplicable` (hazard + reason). A "Start over" link returns to the list.

- [ ] **Step 1: Write failing tests:** Stop page shows guidance and the disclaimer and no tools list; Practice-first page shows tools, practice step, mistakes, "good enough", and each `notApplicable` reason; the disclaimer appears on every verdict.
- [ ] **Step 2:** Run `npm test`; expect FAIL.
- [ ] **Step 3:** Implement `renderVerdict`; in `main.ts`, the result route calls `decide` with the stored answers. If no stored answers exist (refresh, direct link, Back after leaving), redirect to `#/job/<id>` (Review Focus 4).
- [ ] **Step 4:** Add a test in `src/router.test.ts` or `main`-level helper that a result route without stored answers redirects to the check-in. Run `npm test`; expect PASS.
- [ ] **Step 5:** Run `npm run dev` and walk the drywall job through both a Stop and a Practice-first path.
- [ ] **Step 6: Commit** `feat: verdict screen with stop guidance and disclaimer`.

### Task 10: Phone-first styling

**Teach:** CSS, why "mobile first", what a viewport is.

**Files:** Create `src/style.css`; modify `index.html` (viewport tag), `src/main.ts` (import the stylesheet).

- [ ] **Step 1:** Style for a 375px-wide phone first: readable base font size (≥ 18px), generous spacing, answer buttons at least 48px tall and full width, a clearly distinct color and icon-free text label per verdict (don't rely on color alone), visible focus outlines, and good contrast.
- [ ] **Step 2:** Verify at widths 320px and 375px in the browser's phone-size view, plus on the author's real phone via `npm run dev` (same wifi): no sideways scrolling, text never cut off, buttons easy to hit with a thumb.
- [ ] **Step 3:** Run `npm test` and `npm run build`; expect both pass.
- [ ] **Step 4: Commit** `style: phone-first layout and large tap targets`.

### Task 11: Publish to GitHub Pages

**Teach:** what CI is, GitHub Actions, what "deploy" means, the build folder (`dist`).

**Files:** Create `.github/workflows/deploy.yml`.

- [ ] **Step 1:** Check `gh repo view --json visibility`. Free Pages needs a public repo, and the site becomes reachable by anyone with the address. **Tell the author this and get a yes before continuing**; if not OK, stop and discuss a private-repo host.
- [ ] **Step 2:** Write the workflow: on push to `main`, check out, set up Node 24, `npm ci`, `npm test`, `npm run build`, upload `dist`, deploy to Pages. A failing test must stop the deploy. Look up the current major versions of the official actions (checkout, setup-node, upload-pages-artifact, deploy-pages, configure-pages) rather than guessing.
- [ ] **Step 3:** Walk the author through the one setting they must change on github.com (Settings → Pages → Source: GitHub Actions). With their OK, push `build/v1`, open a PR, and after they merge it, watch the workflow with `gh run watch`.
- [ ] **Step 4:** Open the live address on a phone. Confirm the page isn't blank (Review Focus 5), the drywall check-in works, and a refresh on the result page returns to the check-in.
- [ ] **Step 5: Commit** `ci: test and deploy to GitHub Pages`.

### Task 12: Author guide and the "edit a job yourself" test

**Files:** Modify `README.md`, `docs/learning-log.md`; create `docs/adding-a-job.md`.

- [ ] **Step 1:** Write `docs/adding-a-job.md`: copy an existing job file, which fields to change, what each means, how to run `npm test` to check it, and how plain-English errors read. Update the README status and add "How to run it" (`npm install`, `npm run dev`) and the live address.
- [ ] **Step 2:** Have the author change one sentence in a job file themself: edit, `npm test`, commit, push (with their OK), watch the deploy, and see the change on their phone. This is the v1 done-check from the spec.
- [ ] **Step 3:** Finish the learning log so every concept used in the project has an entry.
- [ ] **Step 4: Commit** `docs: author guide and updated README`.

## Self-review notes

- **Spec coverage:** goals (verdicts, tools/practice/mistakes/good-enough, stop-as-good, phone use) → Tasks 2, 4–10; per-job safety wording and `notApplicable` → Tasks 3–6, 9; three starter jobs → 4–6; teaching and learning log → Global Constraints and every task; hosting and auto-publish → Task 11; verification list (stop test, hazard test, phone check, edit-and-see) → Tasks 3–4, 10–12. The app name stays "nofeardiy" until the author decides; a rename touches `package.json`, `index.html`, `vite.config.ts` `base`, the repo name and the README.
- **Types:** `Job`, `Decision`, `decide`, `validateJob`, `parseRoute`, `renderJobList`, `renderCheckIn`, `renderVerdict` are defined once and used with the same names later.
