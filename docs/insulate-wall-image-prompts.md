# Picture prompts: Insulate a wall

58 pictures in 6 batches.

> **STOP after batch 1.** Tell Claude "batch 1 is done" and wait. Those 7 pictures set how everything else looks, so they get checked first. After that, batches 2 to 6 can be run one after another without stopping.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/insulate-wall-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/drywall-cut-fit/3.webp` first and match its style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, tape-measure yellow `#f2b705` for tool handles. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, logos or watermarks anywhere. Tape measures have plain tick marks only. Packages and tubes have blank labels. Draw an arrow only where a prompt asks for one.
- Hands have five fingers. No faces. Where a prompt needs a whole person, show them from behind.
- Anyone touching insulation wears yellow work gloves and long sleeves.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Batches 1 to 5: landscape 1200x900 WebP under 150 KB. Batch 6 has its own size.
- Save to the exact path given. Don't change any other file. When done, list the files saved and their sizes.

**The same walls and materials appear throughout. Draw them the same way every time:**
- **Bare wood wall:** an open wall of upright light-brown 2x4 studs, evenly spaced, with a gray floor and a plain ceiling. The spaces between the studs are EMPTY, so flat pale-brown wood sheets show at the back. No insulation unless the prompt asks for it.
- **Bare furring wall:** a gray concrete block wall with thin, flat, light-brown wood strips fixed to it running straight up and down, evenly spaced. The gaps between the strips are EMPTY, so the blocks show. No foam unless the prompt asks for it.
- **Bare metal wall:** upright light-gray steel studs, each a C-shaped channel with one open, hollow side, standing in a steel track at the floor and ceiling. Every hollow side faces the same way. The spaces are EMPTY, with flat pale-brown wood sheets at the back.
- **Batt:** a thick, soft, rectangular blanket of pale-yellow fluffy fiberglass. One large face is covered with flat tan paper. In a wall, the paper always faces the room and the fluff faces the back.
- **Foam board:** a stiff, flat, pale-blue sheet with crisp edges, as thick as the wood strips.

## Batch 1: the test batch (7 pictures). STOP when these are done

Save into `public/steps/insulate-wall/`.

1. `words.webp`: Bare wood wall from the front, five studs wide. One space in the middle is filled from top to bottom with a batt, tan paper toward us. All the other spaces are empty. A second batt leans against the wall, turned so both its tan paper face and its thick pale-yellow fluffy side show.
2. `furring-words.webp`: Bare furring wall from the front, five strips wide. One gap in the middle is filled from top to bottom with pale-blue foam board. All the other gaps show bare gray block. A second foam board leans against the wall.
3. `cut-size.webp`: Seen straight from the front: on the left, one empty space between two wood studs. On the right, a batt stands beside it, slightly wider and slightly taller than the space. The small extra along the batt's right side and top edge is filled with solid tape-measure yellow, so the difference is obvious.
4. `split-batt.webp`: Seen from directly above, cut through the wall: two wood studs with a wood sheet across the back. A white cable runs straight from one stud to the other, halfway between the back and the front. The batt between the studs is split into two layers: one fluffy layer fills the space behind the cable, the other fills the space in front of it, with tan paper on the room side. The space is full, nothing is squashed, and the cable is clearly sandwiched between the two layers.
5. `wood-place.webp`: Bare wood wall. Two gloved hands hold a batt by its two long edges and press it into the space between two studs, tan paper toward us. Its top edge is already tight against the top of the space. Its lower half still leans out toward us.
6. `metal-measure.webp`: Seen from directly above, cut through the wall: two C-shaped steel studs, each with its hollow side facing right. A yellow tape measure runs from the inside back of the left stud's hollow side, across the empty space, to the flat side of the right stud. The end of the tape clearly reaches all the way into the hollow.
7. `furring-foam-thickness.webp`: Seen from directly above, cut through the wall: gray block at the back, two wood strips fixed to it, and a pale-blue foam board between them. The front of the foam is exactly level with the front of the strips. A gloved hand rests a short straight ruler across both strips and the foam, and it touches all three.

## Batch 2: getting ready (13 pictures)

Save into `public/steps/insulate-wall/`. Bare wood wall, unless a prompt says otherwise.

1. `call-office.webp`: On a table, one hand holds a phone and the other writes on a notepad with a pencil. The notepad has a few short plain wavy lines, not writing. The bare wood wall is behind.
2. `safety-gear.webp`: Safety glasses, yellow work gloves, a disposable dust mask and a folded long-sleeved shirt laid out on a sturdy two-step step stool. Bare wood wall behind.
3. `breakers-off.webp`: Close view of an open gray electrical panel with two columns of black breaker switches. Two switches point the opposite way from all the others and have a strip of blue tape across them. A hand presses down the end of one strip of tape.
4. `test-power.webp`: A hand holds a yellow pen-style voltage tester with its tip beside a white cable where it enters an open metal outlet box on a stud. The fingers touch only the tester. The tester light is off. The spaces are empty.
5. `check-damp.webp`: Low view of a bottom corner of the bare wood wall, beside a window. A hand shines a yellow flashlight on the bottom of the wall, where the wood sheet at the back shows a dark water stain.
6. `clear-and-photograph.webp`: Two hands hold a phone up to photograph the bare wood wall. A yellow tape measure is stretched across the studs, and a white cable and a copper pipe are visible in the wall. The phone screen shows the same view. The floor is clean, with a broom leaning at one side.
7. `seal-leaks.webp`: Close view into one empty space. A gloved hand uses a yellow caulk gun to run a line of white caulk around a white cable where it passes through a small hole in the wood sheet at the back.
8. `heat-clearance.webp`: One space between two studs, from the front. A round metal light fixture sits in the middle of the space. Batts fill the space above and below it but stop well short of it, leaving a clear, empty band all the way around the light. The empty band is outlined with a thin yellow line.
9. `facing.webp`: Two batts lie side by side at an angle, both the same size. On the left one, a corner of the tan paper is turned up to show the pale-yellow fluff under it. The right one has no paper: every side is plain pale-yellow fluff.
10. `moisture-layers.webp`: Side view, cut through a finished outside wall, with four layers clearly pulled a little apart from left to right: pale-brown wood sheet, thick pale-yellow fluff, thin tan paper, off-white drywall. No plastic sheet.
11. `buy-batts.webp`: Three plastic-wrapped packages of batts stacked on the floor beside a neat flat stack of off-white drywall sheets, in front of the bare wood wall. All packages have blank labels.
12. `keep-packed.webp`: Two things side by side on the floor. Left: a small, tightly packed, plastic-wrapped package of batts. Right: one batt just out of its package, puffed up several times thicker.
13. `inspection.webp`: A person in a yellow hard hat, seen from behind, holds a clipboard and looks at a wood wall with batts in every space, tan paper toward us. No drywall. The clipboard page is blank.

## Batch 3: fitting batts (10 pictures)

Save into `public/steps/insulate-wall/`. Bare wood wall, unless a prompt says otherwise.

1. `wood-depth.webp`: Close view of the side of one stud. Two hands hold a yellow tape measure from the stud's front edge straight back to the wood sheet behind it, measuring how deep the stud is.
2. `wood-measure.webp`: One empty space between two studs, from the front. Three yellow tape measures lie across its width: near the top, in the middle, near the bottom. Two more run from top to bottom, one along each side. A small piece of blue tape is stuck on the floor in front of the space.
3. `cut-batt.webp`: A batt lies flat on a scrap board on the floor, fluffy side up, paper side down. One gloved hand presses a long straight board down hard across it, squashing it flat along the line. The other gloved hand draws a yellow utility knife along the board. The fingers holding the board are well clear of the blade's path.
4. `cut-around-box.webp`: A batt fills one space, tan paper toward us, with a neat rectangular cutout that fits snugly around a metal electrical box on a stud. No gap shows around the box. Two gloved hands press the batt's edges flat beside it.
5. `wood-staple.webp`: Close view of the edge of a paper-faced batt in the wall. Its thin tan paper tab lies flat on the front edge of the stud. A gloved hand holds a yellow staple gun against the tab. Two staples are already in, spaced well apart. No cable nearby.
6. `wood-slipped.webp`: Two neighboring spaces from the front. In the left one, a batt with no paper is too narrow: it has slid down, with an empty strip along one side and an empty space above it. In the right one, a batt of the same kind fills its space completely.
7. `repair-tape.webp`: Close view of the tan paper face of a batt in the wall. A gloved hand smooths a wide strip of silver-gray tape over a tear in the paper. A little of the tear still shows at the end of the tape.
8. `check-every-space.webp`: A gloved hand holds up a battery work light in front of a wood wall with batts in every space, tan paper toward us. The light falls on one top corner, where a small empty gap shows.
9. `cover-wall.webp`: Two people seen from behind hold a large off-white drywall sheet, long side horizontal, against the top of a wood wall with batts in every space, tan paper toward us.
10. `old-wiring.webp`: Save this one into `public/signs/`, not the steps folder. Two separate pictures side by side with a plain gap between them, both on a bare wood wall. Left: a white cable with its covering split and melted, copper showing. Right: one old black wire held on a round white china knob on a stud, and passing through a white china tube in the next stud. No hands.

## Batch 4: furring strips (10 pictures)

Save into `public/steps/insulate-wall/`. Bare furring wall.

1. `furring-fits.webp`: Two separate walls side by side with a plain gap between them. Left: a gray block wall with wood strips running straight up and down. Right: the same block wall with wood strips running sideways, level with the floor. No foam on either.
2. `furring-strip-checks.webp`: The wall at an angle. One hand grips a strip and tests whether it moves. The other holds a long yellow level upright against the front of the same strip. The gaps show bare block.
3. `furring-seal-leaks.webp`: Close view of bare gray block between two strips. A gloved hand uses a yellow caulk gun to run a line of white caulk around a white cable where it comes through a small hole in the block. A thin crack beside it has already been filled with white caulk.
4. `furring-measure.webp`: One empty gap between two strips, from the front. Three yellow tape measures lie across its width: near the top, in the middle, near the bottom. Two more run from top to bottom, one along each side. A small piece of blue tape is stuck on the floor in front of the gap.
5. `furring-cut-foam.webp`: A pale-blue foam board lies on a worktable. One gloved hand presses a metal straightedge on it. The other gloved hand draws a yellow utility knife along the straightedge. The fingers holding the straightedge are well clear of the blade's path.
6. `furring-box-cutout.webp`: A pale-blue foam board lies on a worktable, away from the wall, with a pencil rectangle drawn on it. A gloved hand cuts along the rectangle with a yellow-handled jab saw. On the wall behind, a metal electrical box sits in an empty gap.
7. `furring-drywall-ready.webp`: On the floor in front of the bare furring wall, a neat flat stack of off-white drywall sheets lies beside a stack of pale-blue foam boards. No foam on the wall.
8. `furring-glue.webp`: A pale-blue foam board lies on a worktable. A gloved hand uses a yellow caulk gun to run a straight line of tan adhesive along its length. Two finished lines lie beside it, evenly spaced and parallel.
9. `furring-sealant.webp`: Close view of the thin gap where a foam board meets a wood strip. A gloved hand uses a yellow caulk gun to run a neat line of white sealant along it. The part above is already sealed.
10. `furring-cover.webp`: Two people seen from behind hold a large off-white drywall sheet, long side horizontal, against the top of the furring wall, which has pale-blue foam in every gap.

## Batch 5: metal studs, and good next to bad (9 pictures)

Save 1 to 5 into `public/steps/insulate-wall/`. Bare metal wall.

1. `metal-gloves.webp`: Close view of a sharp steel edge of one metal stud with a punched hole in its side. A hand in a thick gray cut-resistant glove with a yellow cuff holds the stud.
2. `metal-size.webp`: Two batts with no paper stand side by side in front of the wall, the same height and thickness. The right one is slightly wider than the left one. The extra width is filled with solid tape-measure yellow.
3. `metal-spacing.webp`: Two hands stretch a yellow tape measure level from the left edge of one steel stud to the left edge of the next steel stud.
4. `metal-place.webp`: Seen from directly above, cut through the wall: two C-shaped steel studs, each with its hollow side facing right. A batt fills the whole space between them. Its left edge goes all the way inside the left stud's hollow and its right edge touches the flat side of the right stud. Its tan paper is on the room side, at the bottom of the picture.
5. `metal-slipped.webp`: Two neighboring spaces from the front. In the left one, a batt with no paper is too narrow: it has slid down, with an empty strip along one side and an empty space above it. In the right one, a batt of the same kind fills its space completely.

Save 6 to 9 into `public/compare/`. Each pair must use the same viewpoint, scale and framing, so only the difference stands out.

6. `insulate-wall-cable-good.webp`: Seen from directly above, cut through the wall: two wood studs, a wood sheet at the back and a white cable running from one stud to the other. A split batt fills the space completely, one layer behind the cable and one in front.
7. `insulate-wall-cable-bad.webp`: The same view. The batt is in one piece, squashed flat behind the cable in the middle, with an empty hollow in front of it on the room side.
8. `insulate-wall-gap-good.webp`: One space between two wood studs, from the front. A batt fills it edge to edge, tan paper toward us, tight at the top corners.
9. `insulate-wall-gap-bad.webp`: The same view. The batt is a little too short and too narrow, leaving an empty strip across the top and down one side, with the wood sheet behind showing.

## Batch 6: tools (9 pictures)

Save into `public/tools/`. Match `public/tools/jab-saw.webp`: one object, or the group named, centered on a plain `#f3ece0` background with a little empty margin. No hands. Recognizable at 56 px wide. Square 600x600 WebP under 40 KB.

1. `batts.webp`: two thick pale-yellow insulation batts with tan paper on one face, stacked at an angle
2. `foam-board.webp`: two stiff pale-blue foam boards, stacked at an angle
3. `foam-adhesive.webp`: two caulk-style tubes with blank labels, one tan and one white
4. `caulk-gun.webp`: a yellow caulk gun loaded with a white tube
5. `scrap-board.webp`: one flat square of plain wood board with a few knife marks on it
6. `insulation-knife.webp`: a long serrated knife with a yellow handle
7. `stapler.webp`: a yellow staple gun, drawn the same as the one in `public/tools/shims-stapler-plane.webp`
8. `facing-tape.webp`: one wide roll of silver-gray tape
9. `painters-tape.webp`: one roll of blue tape

## Redo 1: two pictures from batch 1

Overwrite these files in `public/steps/insulate-wall/`. "Rules for every batch" still apply.

1. `cut-size.webp`: Seen straight from the front. On the left, one empty space between two wood studs. On the right, standing clearly apart from the studs with a plain gap between them, one batt: its tan paper face toward us, with thick, bumpy pale-yellow fluff showing down one side so it cannot be mistaken for a wall. The batt is slightly wider and taller than the space. A dashed outline on the batt shows the size of the space, and the extra strip outside the dashed line, along the top and one side, is solid tape-measure yellow.
2. `split-batt.webp`: Seen from directly above, cut through the wall, filling the whole picture: two wood studs with a wood sheet across the back. A white cable, thick and round with a bold ink outline and a visible copper-colored dot inside each cut end, runs from one stud into the other, halfway between back and front. It passes into a hole in each stud. One thick fluffy yellow layer fills the space behind the cable and another fills the space in front of it. The layers touch the cable and each other, with no white gap between them. A thick tan paper line covers the front face of the front layer, at the bottom of the picture.

## Redo 2: six pictures

Overwrite these files. "Rules for every batch" still apply.

1. `public/steps/insulate-wall/furring-measure.webp`: The bare furring wall from the front. The gap being measured, like every other gap, shows gray concrete blocks. Three yellow tape measures lie across that one gap: near the top, in the middle, near the bottom. Two more run from top to bottom, one along each side. A small piece of blue tape is on the floor in front of the gap.
2. `public/steps/insulate-wall/moisture-layers.webp`: Seen from directly above, cut through a finished outside wall, filling the picture. Four horizontal layers pulled slightly apart, from top (outdoors) to bottom (room): a pale-brown wood sheet; a thick pale-yellow fluffy batt between the cut ends of two light-brown studs; a thin tan paper layer against the room side of the fluff; a thick off-white drywall sheet. No hands, no plastic.
3. `public/compare/insulate-wall-cable-good.webp`: Seen from directly above, cut through the wall, filling the picture: two wood studs and a wood sheet across the back. A thick round white cable with a bold outline runs from one stud into the other, halfway between back and front, with a copper dot in a circle at each end. One fluffy yellow layer fills all the space behind the cable and another fills all the space in front. No empty space.
4. `public/compare/insulate-wall-cable-bad.webp`: The same studs, sheet and cable at the same size and position. One single batt is squashed thin and flat behind the cable, pushing it forward in a bend. Everything in front of the cable is empty.
5. `public/compare/insulate-wall-gap-good.webp`: One empty wood-stud space filling the picture, seen from the front, with a batt that fills it completely, tan paper toward us, touching both studs, the top and the bottom. No hands.
6. `public/compare/insulate-wall-gap-bad.webp`: The same view and size. The batt is clearly too small, leaving a wide gap across the top and down the right side, each about as wide as a stud, with the dark inside of the wall showing in those gaps. No hands.

## Redo 3: one extra picture

"Rules for every batch" still apply.

1. `public/steps/insulate-wall/furring-check.webp` (1200x900): A gloved hand holds up a battery work light in front of the furring wall, with pale-blue foam board filling every gap between the wood strips. The light falls on the top corner of one gap, where a small piece of foam is missing and bare gray block shows.
