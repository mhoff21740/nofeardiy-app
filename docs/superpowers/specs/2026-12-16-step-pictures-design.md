# Numbered how-to steps with pictures: design (direction agreed, final sign-off pending)

Status: the author chose to write real numbered steps first, each with a picture. They asked to see the design once more before building; nothing is built yet.

## Why
First-timers can't picture "score through the face paper" from words alone. Today a job only has one `practiceStep` paragraph, tools, common mistakes and a good-enough check. There are no numbered steps.

## What the author sees
On Try it and Practice first results, a numbered "Steps" section above the tools list. Each step is a short instruction plus one picture with alt text. Stop and Call a pro stay plain: no steps, no pictures.

## Plan of record
- Data: optional `steps` on each job file: `{ text, image?, alt? }`. Jobs without steps keep working. `validateJob` rejects an image with no alt text.
- Steps are written from each job's existing `sources` plus a fresh check of manufacturer pages; the author reads them for tone.
- Pictures: one prompt per step plus one shared style paragraph (flat illustration, warm paper background `#f3ece0`, dark ink outlines, tape-yellow `#f2b705` accents, hands but no faces, no words or numbers in the image). Prompts live in `docs/step-image-prompts.md`, each with its target filename.
- Hand-off: Codex saves files straight into `public/steps/<job>/` under the filename in each prompt (author saves them there by hand if Codex can't write into the repo). Pasting images into Claude is a fallback and may not produce files.
- Small and fast: webp, fixed width and height, `loading="lazy"`.
- Pilot job: "Patch a small drywall hole" (about 6 steps), to nail the style before the other two. Light switch goes last because a wrong picture there is a safety problem.

## Non-goals
No lightbox, carousel, animation or image library. No pictures on Stop or Call a pro.

## Anti-goal
A picture that contradicts its step ships worse than no picture. Every image is checked against its step before merge.

## Next session
1. Author confirms or changes this design (pilot job, anything above).
2. Write the short plan, then: schema + validator + render (tests first), steps for the pilot job, `docs/step-image-prompts.md`.
3. Author runs the prompts in Codex; files land in `public/steps/`; check each against its step; wire, test, ship.
