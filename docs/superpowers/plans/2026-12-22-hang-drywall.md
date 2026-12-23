# Hang Drywall Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a "Hang drywall" job where the person picks wood studs, furring strips or metal studs and gets a detailed beginner guide for that framing.

**Architecture:** A job may list `variants`. Shared steps and tools are written once; an item tagged `only` shows just for those variants. `forVariant()` turns a job and a choice into an ordinary `Job`, so the check-in and verdict screens don't change.

**Tech Stack:** TypeScript, Vite, Vitest with jsdom. No new dependencies.

**Spec:** docs/superpowers/specs/2026-12-22-hang-drywall-design.md

## Global Constraints
- Branch `hang-drywall`. Do not merge or push to `main`.
- No pictures, captions or comparisons yet.
- Walls only. No ceilings, insulation installation or finishing.
- Plain words, each term explained at first use, one action per step with how to tell it was done right.
- Every number comes from a source listed in the job. United States units.
- The other three jobs behave exactly as before.

## Review Focus
- A result address for an unknown or missing framing choice shows the choice screen, never a guide.
- A mistyped `only` value is reported by validation instead of silently hiding a step.
- Answers given for one framing are not reused for another.
- Refreshing a result page returns to that framing's first question.
- A beginner with damp masonry behind furring strips is stopped by the moisture question's wording.

---

### Task 1: Variants in the job data

**Files:** Modify `src/types.ts`, `src/validateJob.ts`, `src/validateJob.test.ts`. Create `src/variants.ts`, `src/variants.test.ts`.

**Interfaces (produces):**
- `interface Variant { id: string; label: string; commonMistakes?: string[] }`
- `Job.variants?: Variant[]`, `Step.only?: string[]`, `Tool.only?: string[]`
- `forVariant(job: Job, variantId: string): Job | undefined`: `undefined` for an unknown id. Keeps untagged and matching steps and tools in file order, appends the variant's mistakes, sets `title` to `` `${job.title}: ${variant.label}` `` and removes `variants`.

- [ ] **Step 1:** Write tests.
  - `forVariant` keeps shared and matching items in order, drops others, appends mistakes, sets the title, returns `undefined` for `'nope'`, and leaves the input job unchanged.
  - Validation reports: a variant without `id` or `label`; two variants with one id; the id `result`; an `only` naming an unknown variant; a variant left with no steps or no tools.
  - A job with variants accepts 7 questions and rejects 8. A job without them still rejects 6.
- [ ] **Step 2:** `npm test` — the new tests FAIL.
- [ ] **Step 3:** Implement. Add a `checkVariants` helper beside `checkSteps`.
- [ ] **Step 4:** `npm test` — PASS.
- [ ] **Step 5:** Commit `feat: job variants`.

### Task 2: Choosing the framing

**Files:** Modify `src/router.ts`, `src/app.ts`, `src/router.test.ts`, `src/app.test.ts`, `src/ui/jobList.ts`. Create `src/ui/variantPicker.ts`.

**Interfaces:**
- Consumes: `forVariant`.
- `Route` check-in and result gain `variantId?: string`. Addresses: `#/job/<id>`, `#/job/<id>/<variant>`, `#/job/<id>/<variant>/result`; `#/job/<id>/result` still works.
- `renderVariantPicker(root: HTMLElement, job: Job): void`: heading "What are you fastening it to?", one link per variant to `#/job/<id>/<variant>`, and a "Back to jobs" link.
- Answers are stored under `id` or `id/variant`.

- [ ] **Step 1:** Write tests, using a small fixture job with two variants.
  - `parseRoute` for the four address shapes.
  - `#/job/<id>` on a variant job shows the picker; `#/job/<id>/<variant>` shows question 1.
  - An unknown variant, or a result address with no variant, shows the picker.
  - A result with saved answers shows the variant's title; answers saved for variant A don't open variant B's result (address changes to `#/job/<id>/b`).
- [ ] **Step 2:** `npm test` — FAIL.
- [ ] **Step 3:** Implement. Give `hang-drywall` the `wall` icon in `JOB_ICONS`.
- [ ] **Step 4:** `npm test` and `npm run build` — PASS.
- [ ] **Step 5:** Commit `feat: choose a framing before the check-in`.

### Task 3: Write the guide

**Files:** Create `src/jobs/drywall-hang.json` with `id` `hang-drywall`. Modify `src/jobs/jobs.test.ts`.

**Content:**
- Variants: `wood` "Wood studs (2x4)", `furring` "Furring strips", `metal` "Metal studs".
- Six safety questions, worded so "yes" means danger: electrical (exposed or damaged wiring), plumbing (unprotected pipes), gas (unprotected gas lines), moisture-mold (wet or moldy framing, insulation or masonry), asbestos-lead (loose pebble-like vermiculite insulation), structural (rotted, cracked or cut framing).
- One readiness question, `hung-before`; "no" gives `practice-first`. `defaultVerdict` `try-it`.
- Steps follow the spec's eight sections in order. Include a worked measuring example for an outlet box, and exact actions for framing that is out of plumb, level or flat.
- Tools and mistakes tagged `only` where they differ.

**Sources:** fetch and read before writing, and list each one used: USG Gypsum Construction Handbook; Gypsum Association GA-216 guidance; EPA vermiculite insulation page; a manufacturer or trade guide for furring strips and one for steel studs. If a number can't be sourced, leave it out and tell the user.

- [ ] **Step 1:** Add tests: the two picture tests skip `hang-drywall` with a comment saying why; for each variant, `forVariant` passes `validateJob`; a first-timer who passes safety gets `practice-first`. Run `npm test` — FAIL.
- [ ] **Step 2:** Read the sources.
- [ ] **Step 3:** Write the job file.
- [ ] **Step 4:** `npm test` and `npm run build` — PASS.
- [ ] **Step 5:** Commit `feat: hang drywall guide`.

### Task 4: Try it in the browser

- [ ] **Step 1:** `npm run dev`. At 320px, run all three framings to the guide: each shows its own title, steps and tools; nothing scrolls sideways; a "yes" to a safety question shows Stop.
- [ ] **Step 2:** Stop the server. Report to the user and give them the guide to read through.
