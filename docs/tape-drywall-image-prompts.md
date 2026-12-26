# Picture prompts: Tape and mud drywall

42 pictures in 6 batches.

> **STOP after batch 1.** Tell Claude "batch 1 is done" and wait. Those 7 pictures set how everything else looks, so they get checked first. After that, batches 2 to 6 can be run one after another without stopping.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/tape-drywall-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/hang-drywall/finished-wall.webp` and `public/steps/hang-drywall/check-screws.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, tape-measure yellow `#f2b705` for tool handles. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, logos or watermarks anywhere. Buckets, bags and rolls have blank labels. Draw an arrow only where a prompt asks for one.
- Hands have five fingers. No faces. Where a prompt needs a whole person, show them from behind.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Batches 1 to 5: landscape 1200x900 WebP under 150 KB. Batch 6 has its own size.
- Save to the exact path given. Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **Wall:** hung off-white drywall seen from the front, with a gray floor and a plain ceiling. Screw heads are small gray dots in straight upright rows.
- **Mud (joint compound):** a smooth light warm-gray paste, clearly darker than the drywall so it shows. Wet mud is darker gray. Dry mud is pale, almost white-gray.
- **Paper tape:** a narrow flat tan strip with a fine crease line down its middle.
- **Knives:** a gray steel blade with a yellow and black handle, like `public/tools/wide-knife.webp`. The 6-inch blade is narrow, the 8-inch wider, the 10-inch widest.
- **Butt joint:** an upright seam where two sheet ends meet. **Tapered joint:** a level seam across the wall at half height.

## Batch 1: the test batch (7 pictures). STOP when these are done

Save into `public/steps/tape-drywall/`.

1. `words.webp`: A wall with one level seam and one upright seam. On a small table in front: an open bucket of mud, a roll of tan paper tape and a 6-inch knife.
2. `four-days.webp`: Four small views of the same short piece of seam in a row, left to right: tan tape bedded in mud; a wider coat of mud; a still wider coat; a smooth finished surface with a sanding sponge on it.
3. `ready-wall.webp`: A whole wall of hung sheets with every screw row in place and the seams bare. A gloved hand runs along one seam, checking it.
4. `room.webp`: The wall with bare seams, a window open beside it with a few curved air lines coming in, and a wall thermometer with a plain red column and tick marks.
5. `power-off.webp`: Close view of an open electrical box in the drywall with its cover plate off. Strips of blue tape cover the opening. A yellow battery work light stands on the floor, and a hand holds a yellow pen-style voltage tester beside the box with its light off.
6. `torn-paper.webp`: Close view of a patch of torn drywall face showing brown paper underneath. A hand brushes a clear glossy sealer over the brown patch. A utility knife lies nearby.
7. `fill-gap.webp`: Close view of a seam with a wide dark gap. A gloved hand presses white paste into the gap with a 6-inch knife; the lower half is already filled flush. A paper bag with a blank label and a small bucket of water sit nearby.

## Batch 2: the tape coat (8 pictures)

Save into `public/steps/tape-drywall/`.

1. `mix.webp`: An open bucket of mud. One hand spoons a little water in while the other stirs with a knife. A mud pan sits beside it, the bucket lid next to that.
2. `butt-tape.webp`: An upright seam with a band of wet mud over it. Two hands press the end of a strip of tan tape centered into the mud, near the top.
3. `embed.webp`: Close view of the same seam. A hand holds the 6-inch knife tilted at 45 degrees and pulls it down the tape, with extra mud curling up on the blade. Below the knife the tape lies flat.
4. `tapered-tape.webp`: A level seam being taped, where it crosses an already taped upright seam. The level tape clearly lies on top of the upright one.
5. `inside-corner.webp`: An inside corner where two walls meet. Mud on both sides. A hand presses creased tan tape, folded in a V, into the corner.
6. `outside-corner.webp`: An outside corner sticking toward us. A long L-shaped strip of paper-faced corner bead, tan paper on both flanges with a narrow raised metal nose, is being pressed into wet mud. A 6-inch knife draws down one flange. No nails or screws.
7. `screws.webp`: Close view of one row of screws. A hand with the 6-inch knife wipes mud across a screw dimple. Two dimples are already filled flat, two are still empty.
8. `dry.webp`: The wall after the tape coat: pale dry mud over every seam, except one small darker patch. A finger points at the darker patch.

## Batch 3: coats 2 and 3 (8 pictures)

Save into `public/steps/tape-drywall/`.

1. `scrape.webp`: A hand draws a knife flat across a dry pale seam, knocking off a small ridge and a few crumbs.
2. `coat2.webp`: A level seam. A hand with the 8-inch knife spreads a smooth wet band about twice as wide as the tape, the tape hidden under it.
3. `butt2.webp`: An upright seam and a level seam side by side in view. The wet band over the upright seam is clearly much wider than the band over the level one.
4. `inside2.webp`: An inside corner with wet mud on one side only; the other side shows the dry tape coat. A hand holds the 8-inch knife on the wet side.
5. `outside2.webp`: An outside corner. A hand holds a knife with one end of the blade riding on the raised bead nose and spreads mud out onto the wall.
6. `coat3.webp`: A level seam. A hand with the 10-inch knife spreads a thin wide layer. The outer edges fade into the drywall.
7. `check-hump.webp`: Seen from directly above, cut through a butt joint: two sheets with a low hump of mud over the seam. A long straight blade lies across the hump, lifted clear of the wall on one side. A small curved arrow shows it rocking.
8. `corners3.webp`: An inside corner with wet mud on the side that was dry in coat 2, beside a row of screw spots getting a last thin wipe.

## Batch 4: sanding and finishing (6 pictures)

Save into `public/steps/tape-drywall/`.

1. `all-dry.webp`: The whole wall with wide pale dry bands over every seam, corner and screw row. A yellow work light and an empty knife rest on the floor.
2. `sand.webp`: A person seen from behind, wearing a dust mask strap and safety glasses arms, lightly sands a seam with a sanding sponge. The door is closed and the window open.
3. `damp-sponge.webp`: Two hands wring out a sponge over a bucket of water in front of the wall.
4. `light-check.webp`: A hand holds a work light close against the wall so light rakes along it, showing one hump's shadow. The other hand marks it with a pencil circle.
5. `wipe-dust.webp`: A hand wipes pale dust off a finished smooth seam with a damp sponge.
6. `ready-for-primer.webp`: The finished wall, smooth, with only faint pale bands where the seams were, no tape or screws showing. Cover plates are back on the boxes.

## Batch 5: warning sign and good/bad pairs (7 pictures)

1. `public/signs/sagging-sheet.webp`: A wall where one drywall sheet bows outward, its screws pulled through, with a crack along the seam and a corner crumbling.

Save the rest into `public/compare/`. Within a pair, use the same view, size and position.

2. `tape-drywall-bubble-good.webp`: Close view of a taped seam: the tape lies perfectly flat, bedded in mud.
3. `tape-drywall-bubble-bad.webp`: The same seam, with two raised blisters in the tape and one edge lifting.
4. `tape-drywall-butt-good.webp`: Seen from directly above, cut through a butt joint: a very wide, low, gentle layer of mud over the tape.
5. `tape-drywall-butt-bad.webp`: The same view: a narrow, tall hump of mud over the tape.
6. `tape-drywall-ridge-good.webp`: A finished seam under raking light, smooth with no edge to see.
7. `tape-drywall-ridge-bad.webp`: The same seam with sharp ridges and knife lines casting small shadows.

## Batch 6: tools (6 pictures)

Save into `public/tools/`. Match `public/tools/wide-knife.webp`: one object, or the group named, centered on a plain `#f3ece0` background with a little empty margin. No hands. Recognizable at 56 px wide. Square 600x600 WebP under 40 KB.

1. `paper-tape.webp`: one roll of narrow tan paper tape with a short end unrolled, a crease down its middle
2. `setting-compound.webp`: a paper sack with a blank label and a small heap of white powder beside it
3. `corner-bead.webp`: two lengths of L-shaped paper-faced corner bead with a metal nose
4. `taping-knives.webp`: two wide taping knives side by side, one wider than the other
5. `mud-pan.webp`: a long, narrow steel pan holding some mud
6. `torn-paper-sealer.webp`: a can with a blank label and a small brush

## Redo 1: two pictures from batch 1

Overwrite these files in `public/steps/tape-drywall/`. "Rules for every batch" still apply. Mud is always warm gray, never pure white. Paper tape only ever goes on seams and corners, never around an electrical box.

1. `power-off.webp`: Close view of an open rectangular electrical box set flush in plain off-white drywall, cover plate off. There is NO paper tape and NO mud anywhere around the box, just a clean cut edge in the drywall. Strips of blue painter's tape cover the box opening. A hand holds a yellow pen-style voltage tester with its tip touching the edge of the box beside the blue tape, its light off. A yellow battery work light stands on the floor.
2. `fill-gap.webp`: Close view of an upright seam between two sheets with a narrow dark gap, about as wide as a pencil. A gloved hand presses warm-gray paste into the gap with a 6-inch knife. Below the knife the gap is already filled with the same warm-gray paste, scraped flat and level with the drywall. A paper bag with a blank label and a small bucket of water sit nearby.

## Redo 2: five pictures

Overwrite these files. "Rules for every batch" still apply.

1. `public/steps/tape-drywall/outside2.webp`: An outside corner sticking toward us. The corner bead is paper-faced: two smooth tan paper strips and one thin smooth metal nose. It has NO holes, dots, nails or screws. A hand holds a knife with one end of the blade riding on the nose and spreads warm-gray mud out onto the wall.
2. `public/steps/tape-drywall/ready-for-primer.webp`: The finished wall, smooth, with faint but visible pale gray bands where the seams were. Two American electrical outlet cover plates near the floor, each with two sockets one above the other, each socket with two upright slots and a round hole below them.
3. `public/compare/tape-drywall-bubble-bad.webp`: Match `public/compare/tape-drywall-bubble-good.webp` exactly (same warm-gray mud band, same tan tape, same position), but the tape has two large raised blisters, drawn as rounded bumps with a shaded side and a small shadow, and one long edge peeled up off the mud.
4. `public/compare/tape-drywall-ridge-good.webp`: Close view of off-white drywall filling the picture, with one wide pale gray band of dry mud running top to bottom. The band's edges fade softly into the drywall. A work light at the left edge shines across it. No lines or shadows.
5. `public/compare/tape-drywall-ridge-bad.webp`: The same view, light and band, but the band has hard raised edges and several uneven knife ridges, each drawn as a thick wavy lump of mud casting a dark shadow to the right.
