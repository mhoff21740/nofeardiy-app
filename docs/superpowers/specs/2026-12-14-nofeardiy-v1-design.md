# nofeardiy: design (v1)

**Status: approved 2026-12-15** (app name still to be decided)

## Context / why

People who don't feel handy worry they'll break more than they fix, so they either pay for jobs they could have done or attempt jobs they shouldn't. Tutorials start *after* someone has decided to DIY. nofeardiy helps with the step before that: **should I try this at all?** The test case is a basement project: marking, cutting, and fitting drywall accurately without wasting a sheet. Learning a practical skill outside IT is part of the point, not just saving money.

**Second goal (just as important):** the author is not a developer. Building this is also how they learn to code. Every step gets explained in plain language as it happens.

## Goals

- Pick a small job, answer a short check-in, and get one verdict: **Try it**, **Practice first**, **Call a pro**, or **Stop**, with plain-language reasons covering tool cost, time, rework risk, and whether you can check your own work.
- For jobs you can try or practice, show: the tools (with rough cost), one practice step, common mistakes, and "how to tell it's good enough."
- Stopping counts as a good outcome. Unknown wiring, gas, structural/load-bearing work, or suspected hazardous materials (asbestos, lead paint) lead to **Stop**, with why and what to find out first. Safety stops always override every other answer.
- Usable on a phone, standing at the job.

## Non-goals (v1)

- AI-generated advice. That comes after v1 is proven to work as intended.
- Accounts, logins, saved history, a backend server, a native app-store app.
- Full step-by-step tutorials. Link out or describe the practice step only.

## Anti-goals (failure even if it "works")

- Ever telling someone "try it" when a safety question was answered "yes" or "not sure."
- Jargon or condescension that makes a nervous beginner feel dumb.
- Having to change code to add or edit a job.
- The author ending up with an app they can't explain or change themself.

## Decisions made together

| Decision | Choice |
|---|---|
| Where advice comes from | Hand-written jobs now; AI later, after v1 is verified |
| Verdict style | Short check-in per job (yes / no / not sure), safety answers override |
| Platform | Phone-friendly web app in TypeScript |
| Teaching | Explain each step in plain language while building, assuming no coding knowledge |
| Audience (v1) | Just the author (and maybe family). One-line disclaimer is enough; can go public later |
| Region | United States: USD prices, US practice and guidance sources |
| Offline | Not needed in v1 (signal is fine); offline support is a later option |

## Calls made by Claude (to check)

- **Content trust:** each job is written from reputable sources (manufacturer instructions, CPSC, EPA for lead/asbestos), listed in the job file under `sources`. Every job must answer a required hazard set: **electrical, plumbing, gas, structural, asbestos/lead, moisture/mold**. A test fails if any job file is missing one, so a missing safety question can't silently become "Try it."
- **Seeing edits:** changes publish to the phone automatically on push (GitHub Actions to GitHub Pages). git commit/push is taught early as the "save and publish" routine.

## Approaches considered (build)

1. **Phone-friendly TypeScript web app** (chosen). Opens on any phone or laptop, hosted free, jobs as data files, verdict rules in one small tested module. Can add an AI call later without a rewrite.
2. Native phone app (React Native/Expo). Rejected for now: app-store setup and device testing are too much before the idea is proven.
3. Single HTML page. Rejected: content, rules, and screens are all tangled together, the safety rules are hard to test, and it would need rewriting before AI.

## How it works

**Three screens:** Job list, Check-in (one question at a time, big tap targets), Verdict page.

**Job file** (one per job, plain data, editable without touching code), roughly:

- title, one-line description
- `questions`: each has text, a "why we ask" line, and a type: `safety` (yes/no/not sure) or `readiness` (yes/no). Safety questions are worded per job so "yes" always means danger, and each is tagged with the hazard it covers
- `notApplicable`: hazards that don't fit this job, each with a one-line reason (shown on the verdict page as "what we considered")
- `rules`: which answers lead to which verdict, plus a reason sentence for each
- `defaultVerdict` when nothing else triggers
- tools (name, rough cost, "borrow/rent?" note), practice step, common mistakes, "good enough" check
- for each safety question: what to do or find out if you stop

**Verdict logic (the most important code):**

1. Any `safety` question answered *yes* or *not sure* gives **Stop** and shows that question's stop guidance. Nothing can override this.
2. Otherwise, apply the job's readiness rules. The most cautious verdict wins (Call a pro > Practice first > Try it).
3. Otherwise, use the job's default verdict.

**Starter jobs (proposal):**

- **Cut & fit drywall** (the basement job, the real test)
- **Patch a small drywall hole** (a "try it" example)
- **Replace a light switch** (shows the wiring safety stop / call-a-pro path)

## Constraints

- Plain language, readable by a nervous beginner, on a phone.
- The safety-stop rule must be covered by automated tests before anything else is called done.
- The content is general guidance, not professional advice; say so in one line on the verdict page.

## How we'll work (teaching)

- Before each step: what we're about to do and why, in plain words. After: what just happened.
- A running `docs/learning-log.md`: each new concept (terminal, git, TypeScript, tests, etc.) gets a 2–3 line plain-English explanation as it comes up.
- Small steps the author can run themself and see the result of.

## Left to the builder

Exact tools (suggested: Vite + TypeScript + Vitest, no UI framework at first), styling, exact job-file format. Free GitHub Pages needs a public repo, and the site is reachable by anyone with the address. If that's not OK, use a free host that works with a private repo (e.g. Netlify or Cloudflare Pages).

## Resolved (2026-12-15)

These came up while drafting and were settled before planning.

1. **Safety questions are worded per job, so "yes" always means danger.** A plain "is there wiring?" would make the light switch job say Stop every time. Instead each job words its own question (for example, for the switch job: "Can you not confirm the power is off at the breaker?"). Each question is still tagged with the hazard it covers.
2. **A hazard that doesn't fit a job can be marked "doesn't apply."** The job file records `notApplicable: { hazard, reason }` with a one-line reason, shown on the verdict page under "what we considered." This keeps check-ins to 3–5 questions while every job still accounts for all six hazards.
3. **App name: deferred to the end.** "nofeardiy" stays the working name. Shortlist so far: Dry Fit, Pilot Hole, Level, Gut Check, Measure Twice, Square One, First Cut. Availability (web address, existing apps) hasn't been checked yet.

## Verification (v1 done when)

- Tests prove: any safety "yes" or "not sure" gives Stop, for every job file.
- Tests prove: every job file covers all six hazards, either with a tagged safety question or a `notApplicable` entry that has a written reason.
- The author can open the app on their phone, run the drywall check-in, and get a sensible verdict.
- The author can edit a job file, commit and push, and see the change live on their phone.
