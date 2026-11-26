# Refine

Not every request is "fix the slop". Often the user names a feeling: too loud, too busy, almost
there. These are three different jobs, and doing the wrong one makes things worse. Pick the
job from the user's words, then run the passes with that job's bias.

| User says | Job |
| --- | --- |
| "Too loud", "too much", "calm it down", "overwhelming" | Quieter |
| "Cluttered", "too complex", "simplify", "what can we cut" | Distill |
| "Almost there", "final pass", "polish", "before we ship" | Polish |

Ideas adapted from Paul Bakaus's impeccable (Apache 2.0), rewritten.

## Quieter

Reduce intensity without losing the point of view. Quiet without intent collapses into the
generic: grey text on white, one sans at one weight, a grid of identical cards (#136).

- **Find the sources of noise:** saturation, extreme contrast in too many places, too many heavy
  elements competing, too much motion, too many decorative elements, everything large.
- **Color:** lower saturation, fewer hues, neutrals carry more of the surface, the accent on
  very few things. On a colored surface, secondary text is a darker shade of that color,
  never grey (#149).
- **Weight:** step weights down (700 to 500), shrink what does not lead, let space and size
  carry the hierarchy.
- **Lines and depth:** thinner, lighter or fewer borders; flatter cards.
- **Motion:** remove loops and entrances; keep feedback.
- **Keep:** the one moment from the direction. It stays bold; everything around it gets quieter.

## Distill

Remove what does not earn its place. Simplicity removes obstacles, not features.

- **Name the one job** of the screen. Everything else is secondary or hidden.
- **Information:** cut repeated information, merge similar actions, move rare options behind
  progressive disclosure, one primary action.
- **Visual:** one or two brand colors plus neutrals (semantic colors stay, each with a non-color
  cue), one family, three or four sizes, two or three weights, no decoration that carries
  nothing.
- **Structure:** flatten containers, remove cards used only as layout, never cards in cards (#5).
- **Layout:** one alignment, one spacing scale, a simple vertical flow where a complex grid adds
  nothing.

## Polish

Refinement, never a redesign in disguise. Keep the existing visual world, content and
behavior. If the concept itself is wrong, say so and propose a redesign instead of smuggling
one in.

**Classify each drift before fixing it:**

- **Missing token:** the system needs a reusable value that does not exist yet.
- **One-off:** a shared component or pattern exists and should replace a local copy.
- **Conceptual mismatch:** the flow or hierarchy differs from comparable parts of the product.
- **Local defect:** simply incomplete or inconsistent.

Fix the cause at the narrowest correct level.

**Fix in this order:**

1. Broken or blocked tasks, data loss, misleading state, inaccessible paths.
2. Missing states: loading, empty, error, success, disabled, permission (#139).
3. Flow, hierarchy, responsive and design-system drift.
4. Visual and motion inconsistencies.
5. Code and asset cleanup.

Do not perfect one corner while the rest sits below the same bar. Check every supported width,
both themes, real content lengths (stress-test.md) and keyboard use.

**Craft details that separate built from assembled** (values in tokens.md):

- Nested radius: outer equals inner plus padding (#147).
- Optical alignment for icons in buttons, play triangles and asymmetric glyphs.
- Icon stroke matched to text weight; one icon set; outline by default, filled for the active
  state (#148).
- Browser surfaces themed from the palette: text selection, caret, scrollbars, focus ring,
  underline offset, tabular numerals (#150).
- A 1px low-opacity outline on images so they hold their edge on any background.
- Hit areas of at least 44px on touch, 40px in dense desktop UI, extended with a pseudo-element
  when the visible control is smaller.
