# Adding or editing a job

A job is one file of plain text in `src/jobs/`. The app finds every file there by itself, so you never touch program code.

## Change some wording

1. Open a file such as `src/jobs/drywall-patch-hole.json`.
2. Change the words **inside** the quotes. Leave the quotes, commas and brackets alone.
3. Save, then run `npm test`.
4. When it passes, commit and push to `main`. The live site updates a minute or two later. If a test fails, nothing is published.

## Add a new job

Copy an existing job file, rename it (for example `toilet-flapper.json`), and change these fields.

| Field | What it is |
|---|---|
| `id` | Short name used in the web address. Lowercase with dashes, different from every other job |
| `title`, `summary` | What the job list shows |
| `sources` | Real pages or manuals the advice comes from. At least one |
| `questions` | 3 to 5 questions (up to 7 for a job with `variants`), including at least one safety question |
| `notApplicable` | Dangers this job doesn't involve, each with a reason |
| `rules` | What a readiness answer does to the verdict |
| `defaultVerdict`, `defaultReason` | The result when no rule applies: `try-it`, `practice-first` or `call-a-pro` |
| `steps` | Numbered how-to. Each has `text`, `image`, `alt`, and an optional `caption` |
| `tools` | Each has `name`, `cost`, `image`, and an optional `note` |
| `practiceStep`, `commonMistakes`, `goodEnough` | The practice advice, the mistakes to avoid, and how to tell the result is fine |
| `comparisons` | Optional. A good picture next to a bad one: `caption`, `good`, `goodAlt`, `bad`, `badAlt`, and `only` to limit it to some variants |
| `variants` | Optional. Versions of the job, picked before the check-in: `id`, `label`, and optional extra `commonMistakes` |
| `only` | Optional, on a step or tool. The variant ids it's for, like `["wood"]`. Leave it out to show it for every version |
| `next` | Optional. The job that follows this one: `job` (its `id`) and `label` (the link text). If the next job has variants, they need the same ids as this job's; if it has none, the link goes straight to it |

### Questions

- A **safety** question has `"kind": "safety"`, a `hazard` and `stopGuidance`. Answering yes or "not sure" means **Stop**, so word it so that "yes" means danger.
- A **readiness** question has `"kind": "readiness"` and is answered yes or no.
- The six hazards are `electrical`, `plumbing`, `gas`, `structural`, `asbestos-lead` and `moisture-mold`. Every job must cover all six, with either a safety question or a `notApplicable` entry.

### Pictures

Every step and every tool needs a picture, or the tests fail. Save them as `.webp` files under `public/` (`steps/<job id>/`, `tools/`, `signs/`, `compare/`) and write the path without `public/`, like `tools/dust-mask.webp`. The prompts used so far are in [step-image-prompts.md](step-image-prompts.md). Check each generated picture by eye: a backwards one teaches the mistake.

## Reading errors

Run `npm test`. Problems with a job are written in plain English and name the job, for example:

> toilet-flapper: the hazard 'gas' isn't covered. Add a safety question about it, or add a 'notApplicable' entry with a reason.

An error mentioning `JSON` or `Unexpected token` usually means a missing comma or quote near the line it points to.
