# Hollowborn Arcanist

Story rules are in [NOTES.md](NOTES.md). Volume 1 was drawn on Leonardo. The PDF is dated 19 Dec 2025. The pictures are the prompts in [volume-1-prompts.md](volume-1-prompts.md). New pages are assembled as SVG and exported with `rsvg-convert`.

The library collection is [Hollowborn Arcanist](https://app.leonardo.ai/library/collections/c8496a35-e020-4d47-b866-0b2c26def49c). It was created 7 Jan 2026 and holds one image: Adam waving goodbye from the tavern, still on GPT Image-1.5. The Volume 1 panels are not in that collection. Put new pages there.

## Model

Leonardo **GPT Image-1.5**.

| Field | Value |
| --- | --- |
| Model id | `99ecc726-3404-412c-9dc1-24d4cdef2299` |
| Style preset | None |
| Wide panel | 1536 × 1024 |
| Portrait panel | 1024 × 1536 |
| Inset | 1024 × 1024 |

Earlier passes on 15–16 Dec used GPT Image-1 (`f75b1998-e5cb-4fdf-9eef-98e8186c2c2f`). The pages in the book match the GPT Image-1.5 generations from 17–19 Dec. New pages stay on GPT Image-1.5. Do not use GPT Image 2.5 Flare, Lucid Realism, or the forge building setup.

If the open Leonardo tab does not show the label GPT Image-1.5, stop. Do not pick another model.

Nano Banana Pro is only for a later pass on a face or a costume, and only with a precise description. It does not draw the panel.

## How to draw the next page

One panel at a time. Fill the slots in order. The story notes in [NOTES.md](NOTES.md) carry the same template.

```
High-gloss digital manga illustration of [CHARACTER DESCRIPTION], [POSE/ACTION], [CLOTHING/ACCESSORIES], [EXPRESSION/EMOTION], [HAIR DETAIL], [HAND/GESTURE DETAILS], [SPECIAL EFFECTS/AURA], [ENVIRONMENT/BACKGROUND ELEMENTS], ultra-clean linework, smooth gradients, dramatic controlled lighting with deep shadows, subtle texture and reflections, ominous/supernatural mood, high-end digital fantasy finish.
```

The character slot uses the locks below. Backgrounds stay suggestive and slightly out of focus. Aura is a subtle flicker. Posture carries the feeling: kneeling, slumped, leaning forward. The character holds the foreground.

Gloomwick sits just beyond the Covenant wall. The full town and tavern descriptions are in [NOTES.md](NOTES.md). Keep the town crooked: leaning walls, black resin, rose carvings, melting statues, Dalí-like lanterns, lifeless townsfolk when a crowd is in frame. Night exteriors use rain, storm light, and a restrained violet arcane glow. The tavern interior uses crooked rose-and-saint beams, resin-dark wood, warped amber-green lantern light, and melting statues in shadow.

## How a page goes together

The printed comic is `public/HollowbornArcanistVol1.pdf`. The site page embeds that file. Volume 1 was assembled in Canva; that file is not in the repo, and new pages do not go back there. A new page is one SVG in `comic/hollowborn-arcanist/pages/`, canvas `0 0 1410 2250`, which is the PDF page of 1057.5 × 1687.5 pt. Multi-panel pages are black. The black is the gutter. Pictures have no drawn border.

A page is one feeling. Write the beats and the spoken lines first. The spoken lines stay out of the image prompt. Lettering is in the SVG: a white rounded balloon, black capitals in Cinzel Regular (the same face as the site and the printed pages), and a tail toward the speaker. The font file is `fonts/Cinzel-Regular.ttf`. The chapter lockup, the credit ribbon, the volume seal, and the broken-wing emblem are drawn in the same file.

Pick one of the three layouts the book already uses.

1. Full-bleed portrait, 1024 × 1536. Cover, the alley run, and the chapter card.
2. Full-bleed with one inset on top. The sermon page. The inset gets a thin white stroke.
3. Black stack. A wide 1536 × 1024, then two squares side by side, then another wide. The flashback and both tavern pages. A square may be cropped, and a small inset may sit on a wide panel, as Aurel does on the last page.

Generate one panel at a time on GPT Image-1.5, style None, and put the new image in the Hollowborn Arcanist collection. Place and crop the pictures in the SVG. Export with `rsvg-convert -f pdf`.

The printed pages, in order: cover; the rainy woods in three tiers; the alley, full bleed and silent; the chapter card; the street sermon with the loudspeaker inset; the tavern exterior and the counter; the counter again, then the townsfolk; page 8, Father Azren entering the tavern; page 9, Mara asking him for her mother; page 10, the wrong mother. The next page is unwritten.

## Locks

Character writeups are in [NOTES.md](NOTES.md). These are the faces and clothes to draw.

**Adam Brightfall.** Mid teens, male, lean and wiry. Narrow angular face, still soft with youth and sharpened by stress. Wide pale blue eyes. Short platinum blond hair tied into a small messy tail. Outfit 1 is a thick black jacket with leather belts in an X over his chest. The printed chapter shows him in dark travel-worn clothing.

**Aurel Brightfall, post-misfiguration.** Adam's younger sister. The present form. Early teens, small slight build, crimson skin, elf-like ears, glowing purple eyes. Extremely thin, proportionally long fingers with short sharp charcoal claws. The printed chapter hides her long platinum blond hair under a hood and puts her in layered hooded robes.

**Aurel Brightfall, pre-misfiguration.** Pale white skin, large green eyes, petite ears, round face, small straight nose. Long platinum blond hair in a thin braid down the center of the back. This is the face from before the change.

The sheet also describes a crimson Aurel with a loose side braid and large almond-shaped green eyes, youthful and delicate. That description stays on the sheet beside the purple-eyed post-misfiguration.

**Miles.** Middle-aged Gloomwick shopkeep. Thick moustache, grey eyes, swept-back greying dark hair, worn face. Outfit 1 is a grey shirt and a brown worn apron.

**Father Azren.** Gaunt, in his fifties. Receding dark hair, a short close beard, hollow cheeks, calm pale eyes. A worn black high-collared coat over a pale shirt, and a simple dark cord at the throat. No ornament. Hands open. He looks kind, and the kindness does not reach his eyes. In the room his lines are short and plain. The sermon voice stays on the loudspeaker. Who he is in the story is in [NOTES.md](NOTES.md).
