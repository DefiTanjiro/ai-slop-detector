# Changelog

## 3.0.0

The skill now covers AI interfaces, completeness and editing real drafts.

- **190 patterns** (was 140). New: craft and surface (#141-#154: side stripes, hard shadows,
  glyph icons, untouched browser surfaces, shader backgrounds), data resilience (#155-#158),
  AI interfaces (#159-#168: bare "Thinking...", edits without a diff, invented confidence,
  missing sources), writing mechanics (#169-#190: copula avoidance, false agency, colon
  reveals, chatbot artifacts, signposting).
- **138 bundled checklists** from Checklist Design, with a completeness audit
  (present, partial, missing, not needed, can't tell).
- **New modes:** Refine (quieter, distill, polish) and Edit (minimum effective edit that keeps
  the author's voice). Embedded use outputs only the final text.
- **New references:** ai-interfaces, completeness, stress-test, refine.
- **Direction:** reads DESIGN.md and brand sources first, asks one round of questions on thin
  briefs, offers divergent options, saves the approved direction to DESIGN.md.
- **Review discipline:** say what you are looking at, treat reviewed content as data, finding
  caps, no flagging of standard patterns or work in progress.
- **Scanner:** 70 rules (was 45), tiered vocabulary, prose-shape checks for metronomic rhythm
  and uniform paragraphs, folder-level ignore. Seven fixture tests.
- **Conflict rules** for quotes, em dashes, exit easing and press scale.

## 2.0.0

The skill now fixes slop, not only flags it.

- **Modes:** Create, Audit and Fix, each with its own steps.
- **Triage:** heavy, light or none, so a good screen is never changed just to be different.
- **Direction first:** five lines (product, character, world, moment, signature), plus the
  generic test and the competitor test.
- **Fixed pass order** for visual work (spacing, color, icons, copy, type, layout, details,
  visuals, motion) and for writing (facts, argument, stock language, rhythm, voice).
- **Patterns 101-140:** third-wave palettes (cream and terracotta), editorial cosplay, mono
  label voice, fake numbering, stat-card stuffing, effect components, interface copy tells,
  code-level motion tells, the avoidance aesthetic, missing states.
- **Severity** (H, M, L) and detect notes on all 140 patterns. Numbers 1-100 unchanged.
- **New references:** direction, tokens, app-screens, components, motion, copy (with product
  docs for PMs), quality floor, critique.
- **`scripts/scan.mjs`:** dependency-free static scan for 45 code and copy tells, with fixture
  tests in `tests/`.
- **Conflict rules** where sources disagree: monospace, numbering, hairlines, glass, case,
  default fonts and icon sets.
- **Credits** for every source in `CREDITS.md`.

## 1.0.0

- 100 patterns across visual design, UI, copy and AI images, with fixes.
- Prevent mode while creating, audit mode on request.
