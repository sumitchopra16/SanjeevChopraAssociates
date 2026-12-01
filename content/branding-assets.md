# Branding assets — 30 November 2026

The SC monogram is a new serif composition of the initials SC, with wider open corner framing on all four corners and a muted gold finish. The frame provides equal 16-unit horizontal clearance around the unchanged SC letterforms; vertical spacing and physical letter size are preserved. Letterforms are vector outlines, so the result has no external font dependency. It does not copy the original website logo. The header, footer, disclaimer and hero emblem use the same mark.

`public/images/sc-monogram.svg` is the standalone asset; `app/sc-monogram.tsx` renders the mark in the site’s current color.

## Hero photograph

Final asset: `public/images/legal-chamber-hero.webp` (1122 × 1402, approximately 129 KB). Created with the built-in image generation tool and compressed to WebP. It is illustrative legal imagery, not a photograph of the firm's premises. The page uses responsive Next.js Image optimization and loads the hero with priority.

Final prompt:

> Use case: photorealistic-natural. Asset type: editorial hero photograph for a mature Indian law firm's website, used in a tall right-hand image panel alongside a navy text panel. Create an exceptionally believable premium architectural / still-life photograph of a dignified traditional legal chamber: a beautifully patinated small brass balance scale on a dark walnut desk, a few substantial worn burgundy and dark olive legal volumes, with a wall of dark timber law-library shelves subtly out of focus behind. No people. Composition: portrait 4:5, eye-level, the balanced scale in upper-middle of frame, law books in lower foreground, sufficient breathing room above and below so it can crop to a square on mobile; the subject should occupy the central 65 percent. Soft late afternoon side-window light, warm highlights on brass, deep blue-green shadows, understated contrast, tactile natural grain and subtle lens falloff. Mood: established, thoughtful, calm, credible; real high-end editorial photography, not a 3D render. Correct physically possible balanced scales with two pans, no oversized gavel, no flashy gold, no flags, no courthouse fantasy, no text, no logos, no readable book titles, no watermark. This is illustrative legal imagery, do not represent a particular actual firm's premises.
