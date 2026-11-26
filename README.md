# AI Slop Detector

A skill for Claude Code, Codex, Cursor and any agent that reads `SKILL.md` files. It finds,
fixes and prevents AI slop: the default patterns that make websites, dashboards, AI chat
and agent interfaces, decks, images and writing look machine-made.

[![skills.sh](https://skills.sh/b/DefiTanjiro/ai-slop-detector)](https://skills.sh/DefiTanjiro/ai-slop-detector)

```bash
npx skills add DefiTanjiro/ai-slop-detector
```

## What it does

Most anti-slop prompts are a list of things to avoid. Remove every tell from a page and put
nothing in its place, and you get a thin page that still looks generated. This skill does
three things:

1. **Sets a direction from the product itself** before any pixel: what it does, its character,
   the world it belongs to, the one moment that gets the richness, one signature detail.
2. **Triages** existing work as heavy, light or no slop, and leaves good work alone.
3. **Fixes in a fixed order** (spacing, color, icons, copy, type, layout, details, visuals,
   motion) with exact values for each pass.
4. **Checks** against 190 numbered patterns, a quality floor for accessibility and states,
   worst-case data, and a scored critique of the render.
5. **Finds what's missing** by checking screens against 138 bundled design checklists
   (pricing, settings, checkout, login, data tables, empty states and more).

It covers landing pages, app screens and dashboards, AI interfaces (chat, agents, approvals,
sources), slide decks, posters, generated images, and writing: posts, cover letters, READMEs,
and product documents like PRDs and release notes. For your own drafts, it makes the minimum
edit that removes the tells and keeps your voice.

## Use it

Ask in your own words:

```
Audit this landing page for AI slop
Unslop the dashboard in src/app/billing
Write a LinkedIn post about our launch
Review this PRD for generated-sounding writing
What's missing from this checkout page?
This dashboard feels too loud, calm it down
Make this post sound less like AI, keep my voice
```

While building anything visual or persuasive, the agent applies it on its own.

Audits come back as a table of pattern numbers, locations and fixes:

```
Verdict: heavy. Purple gradients, emoji icons and invented stats carry most of it.

| #   | Pattern                        | Where             | Fix                                  |
| 9   | Purple-to-blue gradient hero   | Hero background   | Flat ground from the direction       |
| 115 | Sparklines in stat cards       | KPI row           | Label, figure, change vs last month  |
| 41  | "10,000+ teams"                | Hero subhead      | Real sourced number, or remove       |
```

## The scanner

A static first pass over code and copy, no dependencies, Node 18+:

```bash
node scripts/scan.mjs src/          # HTML, CSS, JSX, TSX, Vue, Svelte, Astro, Markdown
node scripts/scan.mjs README.md --min M
node tests/run.mjs                  # fixture tests
```

It runs 70 rules with pattern numbers: code tells (gradient text, `transition-all`, emoji in
markup, side-stripe cards, hard offset shadows, `h-screen`), AI-interface tells (bare
"Thinking...", invented confidence scores, robot avatars) and copy tells (`not just X`
inversions, hype words, chatbot artifacts, unsourced stats). For Markdown it also measures the
shape of the prose: metronomic sentence rhythm and paragraphs that all come out the same size.
Its hits are candidates; the agent reads each in context before changing anything.

## What's inside

| File | Holds |
| --- | --- |
| `SKILL.md` | Modes, triage, direction, pass order, conflict rules, report format |
| `references/patterns.md` | 190 numbered patterns with severity, fix and detect notes |
| `references/direction.md` | Reading the brand, five lines, thin briefs, generic and competitor tests |
| `references/tokens.md` | Spacing, ramps, type scale, radius, depth, motion and craft values |
| `references/app-screens.md` | Shell, routing, KPIs, deltas, charts, tables, states |
| `references/ai-interfaces.md` | Thinking states, sources, approvals, tool permissions, agent plans |
| `references/components.md` | Slop components and replacements, functional patterns, fintech and Web3 blocks |
| `references/motion.md` | When to animate, timing, easing, performance, reduced motion |
| `references/copy.md` | Interface copy, page argument, long-form, product docs, editing a draft |
| `references/refine.md` | Quieter, distill and polish |
| `references/completeness.md` | Auditing a screen against the bundled checklists |
| `references/checklists/` | 138 checklists from Checklist Design (MIT) |
| `references/stress-test.md` | Worst-case data catalogue |
| `references/quality-floor.md` | Accessibility, focus, forms, browser surfaces, metadata |
| `references/critique.md` | Look passes, finding discipline, scoring, round budget |
| `scripts/scan.mjs` | Static scanner |
| `evals/prompts.md` | Six before-and-after test prompts |

## Credits

Damir Sokolovsky's [unslop](https://github.com/heydamir/unslop), Leon Lin's
[taste-skill](https://github.com/Leonxlnx/taste-skill), [Checklist Design](https://www.checklist.design),
Peter Yang's [no-ai-slop](https://github.com/petergyang/no-ai-slop), aashaexo's
[soundshuman](https://github.com/aashaexo/soundshuman), Paul Bakaus's
[impeccable](https://github.com/pbakaus/impeccable), Anthropic's frontend-design skill,
Vercel's Web Interface Guidelines, Emil Kowalski, ibelick, Jakub Krehel, Raphael Salaja,
Matt Pocock, kubre, Beautiful UI, beUI and EasyUI. Details and licences in
[CREDITS.md](CREDITS.md).

## License

MIT, except `references/tokens.md`, which adapts CC BY 4.0 material and stays under CC BY 4.0.
The bundled checklists keep Checklist Design's MIT notice in `references/checklists/LICENSE`.
