# Insulate a Wall Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an "Insulate a wall" job with wood stud, furring strip and metal stud versions that ends where "Hang drywall" begins and links to the same version of it.

**Architecture:** The guide is one new JSON file using the existing `variants` and `only` features. The only new feature is an optional `next` field that names a follow-on job; `forVariant()` adds the chosen version to it and the verdict page draws the link.

**Tech Stack:** TypeScript, Vite, Vitest with jsdom. No new dependencies.

**Spec:** docs/superpowers/specs/2026-12-23-insulate-wall-design.md

## Global Constraints
- Branch `insulate-wall`. Do not merge or push to `main`.
- Words only. No step pictures, captions or comparisons, and no picture prompts, until the user has read the guide.
- Walls only. No ceilings, attics, floors, crawl spaces, blown-in or spray foam, or removal of old insulation.
- Plain words, each term explained at first use, one action per step with how to tell it was done right. Every check says what to do when it fails.
- Every number comes from the Sources table below, except rough tool prices and the made-up sizes in worked examples. United States units.
- The other four jobs behave as before, except the shared choice-screen heading (Task 2) and the hang-drywall wood label, which becomes "Wood studs (2x4 or 2x6)" (Task 3).

## Review Focus
- The link from one wall type opens the same wall type in Hang drywall, never the choice screen or another type (Task 1).
- Stop and Call a pro results never show the "Next" link, so nobody is sent to cover an unsafe wall (Task 1).
- A misspelled follow-on job or a version the follow-on job lacks fails a test instead of shipping a dead link (Tasks 1 and 3).
- A furring reader is told that foam must be covered and is never told to add a vapor retarder (Task 3).
- A reader with missing strips, side-to-side strips or damp masonry is stopped before buying foam (Task 3).

## Implementation Plan

### Task 1: A follow-on job

**Files:** Modify `src/types.ts`, `src/validateJob.ts`, `src/variants.ts`, `src/ui/verdictPage.ts`, `docs/adding-a-job.md`. Test in `src/validateJob.test.ts`, `src/variants.test.ts`, `src/ui/verdictPage.test.ts`, `src/jobs/jobs.test.ts`.

**Interfaces (produces):**
- `Job.next?: { job: string; label: string }`. In a job file `job` is a job id. `label` is the link text.
- `forVariant` returns `next.job` as `<job id>/<variant id>`, and leaves the input job unchanged.
- `renderVerdict` draws a link with the existing `back` class to `#/job/<next.job>` as the last how-to item, so it appears only on Try it and Practice first.

- [ ] **Step 1:** Write tests.
  - `forVariant` on a job with `next: { job: 'later', label: 'Next: Later' }` and version `a` gives `next.job` of `'later/a'`; a job without `next` gives `next` undefined.
  - Validation: `next` left out is fine; `next: 'later'`, a missing `job` and a missing `label` each give one problem reading `<job id>: 'next' needs a 'job' and a 'label'.`
  - Verdict page: with `next: { job: 'later/a', label: 'Next: Later' }`, Try it and Practice first each have one link with that text and an address ending `#/job/later/a`; Stop and Call a pro have none; a job without `next` has none.
  - `jobs.test.ts`, for every job file with `next`: a job with id `next.job` exists, and every variant id of this job is also a variant id of that job. A follow-on job with variants needs this job to have variants too.
- [ ] **Step 2:** `npm test`. Expected: the new `forVariant`, validation and verdict page tests FAIL. The `jobs.test.ts` check passes until Task 3 because no job has `next` yet.
- [ ] **Step 3:** Implement. Add a `checkNext(job: Obj, name: string): string[]` helper beside `checkComparisons`.
- [ ] **Step 4:** In `docs/adding-a-job.md`, add rows for `variants`, `only` and `next`, and say that a job with variants may have up to 7 questions.
- [ ] **Step 5:** `npm test` and `npm run build`. Expected: both pass.
- [ ] **Step 6:** Commit `feat: a job can link to the next job`.

### Task 2: Choice-screen heading and icon

**Files:** Modify `src/ui/variantPicker.ts`, `src/ui/jobList.ts`, `src/app.test.ts`.

- [ ] **Step 1:** In `src/app.test.ts`, assert that the choice screen's `h1` is `What kind of wall is it?`.
- [ ] **Step 2:** `npm test`. Expected: that test FAILS, showing "What are you fastening it to?".
- [ ] **Step 3:** Change the shared heading to that text. In `JOB_ICONS`, map `'insulate-wall'` to the existing `'wall'` icon.
- [ ] **Step 4:** `npm test`. Expected: pass.
- [ ] **Step 5:** Commit `feat: choice screen asks what kind of wall it is`.

### Task 3: The guide

**Files:** Create `src/jobs/insulate-wall.json`. Modify `src/jobs/jobs.test.ts` and the `wood` label in `src/jobs/drywall-hang.json`.

**Consumes:** `next` from Task 1.

**Job fields**
- `id` `insulate-wall`; `title` `Insulate a wall`; `next` `{ "job": "hang-drywall", "label": "Next: Hang drywall" }`.
- Variants, same ids as hang-drywall: `wood` "Wood studs (2x4 or 2x6)", `furring` "Furring strips", `metal` "Metal studs".
- Seven questions. The six safety questions use the hazards, stop guidance and sign pictures of hang-drywall. Reword only what is wrong before insulation is in: the damp question drops "the insulation". The readiness question is `insulated-before`, "Have you insulated a wall before?"; `no` gives `practice-first`. `defaultVerdict` is `try-it`. `notApplicable` is empty.
- `summary`: "Fill an open, empty wall with insulation, from measuring to the last check. Walls only, and it stops before the drywall."
- `defaultReason`: "The wall passed every safety check and you've done this before."
- `insulated-before` `why`: "Cutting to size and fitting without gaps are both easier after one practice piece." Its rule's `reason`: "Your first piece is the one you're most likely to cut too small or squash. One practice piece fixes that."
- Changed `why` lines. Pipes: "A slow leak behind a closed wall rots it before you see it." Gas: "A damaged gas line inside a closed wall can leak without anyone seeing it." Framing: "Covering damage hides it but doesn't fix it, and the wall may be holding up the house." The other three stay as they are.
- No `image` on steps. A tool gets an `image` only when the picture already exists in `public/tools/` and shows that tool.

**Tools**

Costs are rough US estimates. Write a picture as `tools/<name>.webp`.

| Tool | Cost | Versions | Existing picture |
|---|---|---|---|
| Batts to fit the wall (see the steps before buying) | $0.70-$2 per square foot | wood, metal | none |
| Rigid foam board, no thicker than the strips | $15-$30 a sheet | furring | none |
| Adhesive and sealant, both labeled for foam board | $10-$20 | furring | none |
| Caulk and caulk gun | $8-$20 | all | none |
| Tape measure and pencil | $10-$25 | all | `tape-measure` |
| Utility knife with spare blades, and a straight board to cut against | $8-$15 | wood, metal | `utility-knife` |
| Long serrated insulation knife (for mineral wool) | $10-$20 | wood, metal | none |
| Utility knife, straightedge and small drywall saw | $15-$30 | furring | `utility-knife` |
| Stapler (only for paper-faced batts that won't stay up) | $15-$25 | wood | none |
| Facing repair tape (only for torn paper) | $8-$15 | wood, metal | none |
| Painter's tape, to hold the breakers off | $4-$8 | all | none |
| Non-contact voltage tester | $15-$30 | all | `voltage-tester` |
| Battery work light | $15-$30 | all | `work-light` |
| Sturdy step stool | $20-$40 | all | `step-stool` |
| Cut-resistant gloves, safety glasses, dust mask, long loose sleeves | $15-$30 | all | `safety-gear` |

**Steps, in order.** Each row is one or more steps. "Fails" is the action the step must give when its check fails.

| # | Versions | The step must say | Fails | Source |
|---|---|---|---|---|
| 1 | all | The words: space (the gap between uprights), R-value (higher slows heat more), vapor retarder. Wood and metal add batt, facing and stud. Furring adds strip and foam board | | S1, S2 |
| 2 | furring | This version fills the gaps between strips already fixed up and down to a sound, dry wall. Owens Corning's instructions put a full layer of foam against the wall, behind the framing, so this is a different method | No strips yet, side-to-side strips, or strips you can take down: stop and ask the building department or foam maker about foam behind the strips | S3, S4 |
| 3 | all | Call the building department before buying. Ask: is a permit or inspection needed, what R-value applies, is a vapor retarder needed. Opened walls generally only need their spaces filled. Furring also asks whether foam between strips is accepted and whether to leave a termite inspection gap | No answer yet: don't buy or cover | S5, S6, S7 |
| 4 | all | Gloves, glasses, mask, long loose sleeves; step stool, never a chair. Metal adds that stud edges and cutouts are sharp | | S1 |
| 5 | all | Breakers off and taped; work light; test the tester on something live, hold it at every box and cable, test it again. It can't read through metal conduit or metal-covered cable. Same wording as hang-drywall | It signals, or a cable is in metal: stop and call an electrician | hang-drywall |
| 6 | all | Look for damp at the bottom, the corners and around windows. Masonry: look again after rain. Insulation doesn't stop water | Any damp: stop, fix the cause, let it dry | S3, S6 |
| 7 | all | Clear the spaces of debris. Wiring and pipe work must be finished first | Unfinished: wait | S1 |
| 8 | all | Seal gaps in the outside sheathing and where cables and pipes pass through. Insulation doesn't stop air. Furring seals cracks and holes in the masonry | A hole is too big for the caulk's label, or is around a flue or chimney: stop and ask the building department | S1, S6 |
| 9 | all | Keep insulation 3 inches from light fixtures and other electrical devices that give off heat, unless labeled for contact. Never put it in the space around a metal chimney or flue | Unsure about a light or device: ask an electrician. Unsure about a flue or chimney: ask the building department | S1 |
| 10 | wood | Match thickness to the studs: 3-1/2 inches for 2x4, 5-1/2 inches for 2x6. Squashing a thicker batt in is wrong | Studs are another depth: ask the store for that depth | S1, S2, S8 |
| 11 | metal | Measure stud depth and buy that thickness. Buy batts made for metal framing: the full 16 or 24 inches wide, not the 15 or 23 inches made for wood, because the stud is hollow on one side | Only wood-width batts sold: order the metal width | S2, S8 |
| 12 | wood, metal | Choose the facing before buying. Outside wall above ground: paper-faced. Inside wall, wall below ground, or plastic already in the wall: plain, once the building department agrees. Paper facing is a vapor retarder; it goes toward the room, it burns, and it must be covered by drywall. Use one retarder, never two. Never add plastic. Same Maryland zone wording as hang-drywall | Plastic already there, below ground, or unsure: ask the building department before buying | S2, S9, S10, S12 |
| 13 | furring | Measure strip depth. Foam must be no thicker, so it never sticks out past the strips. No plastic and no added vapor retarder | Foam sticks out: use thinner foam | S3, hang-drywall |
| 14 | all | Measure each space separately: width at top, middle and bottom; height on both sides. Write it down. Count spaces and add one spare: a batt for wood and metal, a board for furring | | S1 |
| 15 | wood, metal | Leave the package closed until you're ready; the batts spring up when opened | | S1 |
| 16 | wood, metal | Cut on a board, pressing the batt flat with a straight board and drawing the knife along it. Where the height or width is not a standard batt size, cut that dimension 1/2 inch bigger than the space. Worked example: a space 13 inches wide and 92-1/2 inches tall needs a batt 13-1/2 by 93 inches | Cut too small: use it in a smaller space, never stretch it | S1, S11 |
| 17 | furring | Score foam and snap it, or saw it. Cut to the measured size and test the fit before gluing. Worked example: a gap 13-1/2 inches wide and 94 inches tall needs a piece 13-1/2 by 94 inches, with no extra, because foam does not squeeze | Too tight: shave the edge. Never force it, and never let it push a strip | S3 |
| 18 | wood, metal | Cable or pipe across a space: split the batt so half goes behind and half in front. Never squash it over the cable | It bulges: take it out and split deeper | S1 |
| 19 | wood, metal | Electrical box: with the power still off, cut the batt to fit around it, off the wall and never against a cable. Put the cut-out piece behind the box | The hole is too big: fill the gap with a scrap of the same batt | S1 |
| 20 | wood | Hold both edges, start tight at the top, work down, push in only until full. Run a hand down each edge to fill the back corners | Gap at top: slide it up. Extra at the bottom: trim so it is 1/2 inch longer than the space, never fold | S1 |
| 21 | wood | Paper-faced batts: if one won't stay, staple the tabs flat, with only enough staples to hold it up | Paper torn: tape it with facing repair tape | S1, S9 |
| 22 | metal | Push one edge into the hollow side of the stud, then set the other edge against the next stud. Then as row 20 | As row 20 | S1 |
| 23 | furring | Boxes, cables and pipes: test the piece dry, mark them, and cut the foam away off the wall. Don't press foam on a cable or move one. Hang drywall, the next guide, fits the steel plates that protect any cable or pipe behind a strip or within 1-1/4 inches beside one | A cable is in the way or loose: stop and call an electrician. A water pipe: a plumber. A gas pipe: always a licensed gas fitter | S4, hang-drywall |
| 24 | furring | Run adhesive in lines 6 to 12 inches apart, following its label, press the foam to the wall, let it cure | It won't hold: check for dust or damp, then follow the label | S3 |
| 25 | furring | Seal the thin gaps where foam meets strips, floor and ceiling | A wide gap: cut a new piece | S3, S4 |
| 26 | all | Look at every space with the work light: full top to bottom, snug at the sides, nothing squashed, torn or bulging past the uprights | Refit or fill with the same material | S1 |
| 27 | all | Get the inspection, if one is required, before covering. Photograph the wall | Not passed: don't cover it | S5 |
| 28 | wood, metal | Paper facing must be covered by drywall. Have the sheets ready before opening the batts, and keep flames and heaters away until the wall is covered | No drywall yet: leave the batts in their packages | S2, S9 |
| 29 | furring | Foam must be covered by drywall at least 1/2 inch thick, over the whole area. Keep flames and heaters away until then | No drywall yet: don't put up any foam | S6 |

`practiceStep`: cut and fit one batt (or one foam piece) in the easiest space, judge it with row 26, then do the rest. `goodEnough`: the row 26 test in one paragraph. Shared mistakes: squashing insulation, leaving gaps, covering damp. Per version: wood, folding extra length; furring, leaving foam bare; metal, buying wood-width batts.

**Sources** (each used one goes in the job's `sources`)

| Id | Source | What it supports |
|---|---|---|
| S1 | Owens Corning 10024604, install instructions: https://www.owenscorning.com/dms/10024604 | Fit, splitting, boxes, 1/2 inch, metal studs, 3 inches, safety gear |
| S2 | Owens Corning 10021569, batts and rolls: https://www.owenscorning.com/dms/10021569 | Widths, thicknesses, kraft can't be left exposed |
| S3 | Owens Corning 10026629, foam on masonry: https://www.owenscorning.com/dms/10026629 | Adhesive lines, score and snap, dry wall first, foam behind framing |
| S4 | PNNL Building America, insulated basements: https://basc.pnnl.gov/resource-guides/air-sealed-insulated-basements | Foam must be covered, sealing, boxes set into foam |
| S5 | PNNL code brief, existing walls: https://basc.pnnl.gov/code-compliance/sealing-and-insulating-existing-exterior-walls-code-compliance-brief | Exposed spaces filled. 2015 numbering |
| S6 | U.S. DOE job aid 12-3: https://www.energy.gov/sites/default/files/2024-07/12-3_insulate-basement-walls-conditioned-space.pdf | 1/2-inch gypsum over foam, water first, termite gap |
| S7 | 2021 IRC chapter 11 for Maryland: https://up.codes/viewer/maryland/irc-2021/chapter/11/re-energy-efficiency | N1111.1.1 exception for exposed spaces. Read as a summary, not word for word |
| S8 | Rockwool Comfortbatt data sheet: https://www.rockwool.com/siteassets/o2-rockwool/documentation/technical-data-sheets/residential/comfortbatt-exterior-wood-and-steel-stud-thermal-batt-insulation-techdata-us.pdf | Wood and steel widths and thicknesses |
| S9 | Knauf EcoBatt install page: https://www.knaufnorthamerica.com/en-us/batts-insulation/ecobatt/install | Facing toward the warm-in-winter side, combustible, cover it, tape tears |
| S10 | Insulation Institute, vapor retarders: https://insulationinstitute.org/im-a-building-or-facility-professional/residential/installation-guidance-2/moisture-management/vapor-retarders/ | Zone 4 plastic not permitted; below-ground walls differ. Quotes the 2024 IRC |
| S11 | Insulation Institute, preparation: https://insulationinstitute.org/im-a-building-or-facility-professional/commercial/installation-guidance/installation-preparation/ | Cut 1/2 inch longer and wider |
| S12 | Copy word for word from `sources` in `drywall-hang.json`: IRC chapter 7 for Maryland, Maryland Department of Labor notices, IAEI on NEC 300.4, EPA on vermiculite, EPA on mold | Maryland vapor retarder zones, plate distances, vermiculite, mold area |

**Not settled, so the guide states no figure:** the R-value required for furring walls, and approval of foam between strips. Rows 2 and 3 send the reader to the building department.

- [ ] **Step 1:** In `jobs.test.ts`, add `const NOT_PICTURED = ['insulate-wall']`. For those jobs skip only the two tests that demand a picture on every step and every tool, but still require any `image` that is present to exist.
- [ ] **Step 2:** Write these `insulate-wall` tests.
  - Each version has steps and tools. `calmAnswers` gives `practice-first`; changing `insulated-before` to `yes` gives `try-it`.
  - Wood and metal step text contains `1/2 inch bigger`, `toward the room` and `never add plastic` (ignore case).
  - Metal tools or steps contain `16 or 24 inches wide`; the wood version doesn't.
  - Furring step text contains `at least 1/2 inch thick`, `6 to 12 inches apart`, `side to side` and `no added vapor retarder`, and doesn't match the whole word `/\bbatts?\b/i`.
  - `next.job` for each version is `hang-drywall/<version>`.
- [ ] **Step 3:** `npm test`. Expected: the new tests FAIL because the job doesn't exist.
- [ ] **Step 4:** Write the JSON from the tables above, with each step and tool on one line and the rest laid out as in `drywall-hang.json`.
- [ ] **Step 5:** `npm test` and `npm run build`. Expected: both pass.
- [ ] **Step 6:** Commit `feat: insulate-a-wall guide, words only`.

### Task 4: Check the wording and the screens

**Files:** Modify `src/jobs/insulate-wall.json`, `src/jobs/jobs.test.ts`. A fault in the app code goes back to the task that owns the file.

- [ ] **Step 1:** Have a fresh reviewer read each version as a first-timer, with the Sources table. They look for a number that doesn't match its source, a check with no failure action, a tool used but not listed, a term not explained, steps in the wrong order, and anything that contradicts `drywall-hang.json`.
- [ ] **Step 2:** Fix what is confirmed, meaning you checked it against the cited source, the plan or the code. A wrong figure gets a test first.
- [ ] **Step 3:** In the browser at 320 and 375 pixels wide, take all three versions to Practice first. Expected: only that version's steps, no sideways scrolling, no broken pictures, and "Next: Hang drywall" opens the same version. Answer yes to the damp question. Expected: Stop, with no steps and no link.
- [ ] **Step 4:** `npm test` and `npm run build`. Expected: both pass. Commit `fix: insulation guide wording after review` if anything changed.
- [ ] **Step 5:** Give the user the local address and ask them to read it. Stop here. Picture prompts, removing `NOT_PICTURED` and going live are later work that needs the user's word.
