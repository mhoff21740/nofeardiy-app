# Design: "Tape and mud drywall" guide

* Author: Marshall Hoffmaster
* Date: 2026-12-26
* Status: reviewed by 7 independent reviewers, revised below

## Context
"Hang drywall" ends at the last screw and calls taping a separate job. This guide takes a first-timer from bare sheets to a wall ready for primer.

## What the reader gets
- A new job, **Tape and mud drywall** (id `tape-drywall`, existing wall icon), with no wall-type question.
- All three "Hang drywall" versions end with **Next: Tape and mud drywall**.
- A check-in, a verdict, then steps, tools with rough prices, mistakes with good/bad pictures, a practice step and "good enough".

## Choices already made by the author
- Ends ready for primer. No priming or painting.
- One guide, one method: paper tape and ready-mixed compound.

## Changes from the review
- **Steps grouped by coat** (prep, tape coat, second coat, third coat, sanding), each ending with "stop until fully dry". Say up front that it takes several days.
- **Teach each coat once**, then only what differs for butt joints, inside corners, outside corners and screws. Aim for about 30 steps.
- **Cover:** drying time, room temperature and airflow, dust mask and light or wet sanding, scraping ridges between coats, safe footing, a work light while breakers are off, keeping mud out of boxes.
- **Wide gaps:** filled first with setting-type (powder) compound, the one exception to ready-mixed. Gap limit and times come from the maker.
- **Outside corners:** paper-faced bead set in compound, so no nails or screws into metal or furring. Confirm with the maker.
- **"Ready for primer"** has a test: low-angle light, a fingertip check, and coat widths. Butt joints are spread wider.
- **Starting conditions stated:** sheets fully screwed; any inspection passed. Loose screws and torn paper become an early repair step, not a Stop.
- **The check-in is lost if the page reloads**; the guide says so.

## Check-in (exactly 5, the limit)
Safety (yes or not sure means Stop): damp or stains; sheets sagging or crumbling; electrical boxes that look damaged or can't be powered off; would you sand, scrape or cut old paint, plaster or texture in a pre-1980 home (your choice: stop only if disturbing it; same rule as the cut-and-fit guide, wording checked against EPA guidance, and the steps say to keep sanding off old surfaces, including an old ceiling).
Readiness: "Have you taped a joint before?" (No means "Practice first").
Plumbing and gas get written "not applicable" reasons.

## Not included
Priming, painting, texture, mesh tape, ceilings (only the wall-to-ceiling corner), taping machines, saving the check-in.

## Approaches weighed
| Approach | Outcome |
|---|---|
| One guide, one method | Picked: simplest to read and picture |
| Choose paper or mesh | Rejected: a beginner can't judge the choice |
| One copy per wall type | Rejected: three near-identical texts |

## Build order (after approval)
1. Save this design as `docs/superpowers/specs/2026-12-26-tape-mud-design.md`, write the build plan, branch `tape-mud-guide`.
2. Code, test first:
   - `src/app.ts`: when the next guide has no versions, link to its plain id. `forVariant` stays unchanged. Test in `src/app.test.ts` that all three hang versions open it.
   - `src/jobs/jobs.test.ts`: allow a next guide with no versions (with versions, they must still match); temporary no-picture exception for `tape-drywall` only, covering steps and tools.
   - `docs/adding-a-job.md`: correct the "same variant ids" line.
3. Research makers' instructions and the 2021 code, then write `src/jobs/drywall-tape.json`; add `next` to `src/jobs/drywall-hang.json` and fix its last step.
4. You read the words.
5. Picture prompts for Codex (reuse existing tool pictures), add pictures, **remove the exception**.
6. Merge only when you say so.

## Verification
`npm test`, `npm run build`, browser walk at phone width: all three links open the guide, each safety "yes" gives Stop, "No" on taped-before gives Practice first, the job list opens it directly, no sideways scroll.
