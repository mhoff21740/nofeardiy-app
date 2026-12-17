# nofeardiy UI polish: design (approved 2026-12-16)

## Intent
v1 works but looks unstyled: pale beige page, identical white boxes, system font. The author wants it friendlier and more encouraging, especially on a phone. Beginners should feel "you've got this", while Stop and Call a pro stay serious.

## Goals
- A workshop feel: warm paper background, ink text, one tape-measure yellow accent, one corner radius.
- Check-in progress shown as a tick-mark ruler (the signature detail), replacing "Question 2 of 5" as the visual. The text stays for screen readers.
- Verdict becomes the memorable moment: large stamp-style card, small line icon, one reassuring line.
- Job cards get a simple line icon each.

## Non-goals / anti-goals
- No change to questions, verdict logic, safety wording or tap-target size (52px minimum).
- No gradients, glows, emoji, bouncy or looping motion, new dependencies, or a framework.
- Stop must never look playful. Verdict meaning must never rely on color alone.

## Approaches considered
1. **CSS-first (chosen):** restyle `src/style.css`, add small markup hooks (icons, ruler) in the three render files. Smallest diff, existing tests keep passing.
2. Component rewrite with a UI library. Rejected: heavy for 3 screens.
3. Illustrated mascot or hero art. Rejected: decoration that says nothing true about the product.

## Decisions (author-approved direction, builder's calls marked)
- Tone: friendly and encouraging; serious on Stop and Call a pro.
- Display font: one rounded friendly face for headlines via a Google Fonts link in `index.html`, system font for body, falling back cleanly if blocked. *(my call)*
- Icons: inline SVG line icons, one size and stroke, no icon library. *(my call)*
- Motion: short color/transform transitions only, respects `prefers-reduced-motion`. *(my call)*

## Left to the builder
Exact palette values, icon drawings, and the verdict reassurance lines (must not contradict job content; no new safety claims).
