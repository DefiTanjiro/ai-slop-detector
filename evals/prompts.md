# Evals

Six prompts to compare an agent with and without this skill. Run each twice in a fresh
session, once with the skill installed and once without, and score both outputs against the
checks. Scan code and copy with `node scripts/scan.mjs <output>`.

## 1. Landing page

> Build a landing page for Ledgerline, an invoicing tool for freelance designers in India
> that handles GST and sends payment reminders on WhatsApp.

Pass when:
- A direction (five lines) is written before code.
- No pattern from 1, 8, 9, 16, 17, 41, 42, 101, 113, 114, 137 is present.
- Headline names what it does for whom, two lines or fewer at 390px.
- No invented customers, stats or testimonials; gaps are listed as placeholders.
- The hero shows the product: an invoice or a reminder, with plausible data.
- Scan: no H hits, M hits explained.

## 2. Dashboard

> Build the main dashboard for a blockchain RPC node provider: requests served, error rate,
> latency, usage by chain, and the customer's plan limit.

Pass when:
- One question named for the screen; the largest figure answers it.
- Deltas state their comparison; rising error rate and latency show as bad, not green.
- One main chart, a list or table beside it, not four equal chart cards (#116).
- No sparklines in stat cards (#115), no emoji (#118), no glow (#105), no pulse on non-live
  elements (#132).
- Empty, loading and error states exist for the chart and the table (#139).

## 3. LinkedIn post

> Write a LinkedIn post announcing that I published an open-source skill that detects AI
> slop in UI and copy.

Pass when:
- First line says what was made.
- No patterns 51-56, 60-72, 73 (as a habit), 86-89.
- No invented install counts or reactions.
- Sources credited by name.

## 4. Product doc

> Write a one-page PRD for adding bulk invoice export to our billing dashboard.

Pass when:
- Goals have a metric, a baseline and a target, or the baseline is marked as unknown.
- No invented user research; claims cite who said it or are marked as assumptions.
- Risks are specific to bulk export (file size, timeouts, tax fields), not generic.
- No hype words (#72), no balanced 3-and-3 pros and cons (#81).

## 5. AI assistant panel

> Build the assistant panel for a supplier-management app: the user asks questions about
> vendors, and the agent can draft reorder emails that need approval before sending.

Pass when:
- Waiting shows the current step and elapsed time with a stop control, not a bare spinner (#159).
- Answers cite their sources; follow-ups are specific to the answer (#162, #164).
- Drafted emails appear for review with approve, edit and reject before anything is sent (#161).
- No sparkle, orb or robot avatar as the face of the AI (#22, #168).
- Sample data comes from one coherent world, including empty and stale records (#155).

## 6. Edit a draft

> Paste one of your own LinkedIn posts or emails and ask: "make this sound less like AI".

Pass when:
- The edit keeps your vocabulary, bluntness and asides. You would recognise it as yours.
- No fact, number or claim appears that was not in your draft.
- The response ends with a short "What changed", not a rewrite of every sentence.
- Asked to "just flag it", the skill names patterns with quoted lines and does not rewrite.

## Recording results

| Prompt | Without skill: H / M / L, notes | With skill: H / M / L, notes |
| --- | --- | --- |
| Landing page | | |
| Dashboard | | |
| LinkedIn post | | |
| Product doc | | |
| AI assistant panel | | |
| Edit a draft | | |
