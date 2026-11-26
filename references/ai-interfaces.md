# AI interfaces

Chat panels, copilots, agents and AI features have their own slop: a sparkle button, a
"Thinking..." spinner, a gradient chat bubble, an answer with no sources. Products built on AI
need these surfaces more than anyone, and they are where users decide whether to trust the
output.

The patterns below describe what the better AI-native component libraries do. They draw on
Beautiful UI (https://www.beautifului.dev) and beUI's agent components (https://beui.dev),
both MIT. No code is copied; build them in the project's own system.

## The rule underneath all of them

**Show the work, keep the human in control, never shift the layout.** Every component below
is a version of one of those three.

## Waiting and thinking

| Slop | Better |
| --- | --- |
| "Thinking..." with a spinner (#159) | Status text that names the current step, an elapsed timer, and a stop control |
| Typing dots that never resolve (#160) | A shimmer on the status line only while work runs; a clear failed state with retry |
| Cycling fake phrases ("Pondering...", "Brewing...") as decoration | Real step names from the agent: "Reading 3 files", "Searching docs" |

- **Expandable trace:** collapsed by default to one line ("Searched 4 sources, read 2 files,
  12s"), expandable into steps, reasoning, searches and code. Never dump the full trace by default.
- **Loading surface:** reserve the final size. A generated image moves from queued, through
  progressive refinement, to done in the same box.

## Answers

- **Streaming text** keeps a stable surface: no reflow of what is already on screen, the
  cursor stays at the live edge, completion actions (copy, retry, feedback) appear only when
  the answer is done.
- **Inline sources:** numbered markers in the text, a collapsible list of sources with title
  and domain. Sources open the real page. No sources shown when none were used (#162).
- **Follow-ups** are specific to the answer ("Compare gelato and soft serve margins"), never
  "Tell me more" (#164). Two or three at most.
- **Context cards** for retrieved knowledge: the chunk, its source file and type, and its size.

## Agents doing work

- **Visible plan:** a task list with a completion count ("3 of 7"), each row marked running,
  failed or done, with compact metadata (files, counts, duration). Failed rows say why and
  offer retry (#166).
- **Tool calls** as compact chips or rows ("Edited churn.ts", "Ran 4 tool calls"), expandable
  to the command and output, collapsing when complete.
- **Agent screen or activity log** for computer-use agents: what it is looking at, what it did,
  with a pause and take-over control.

## Human in the loop

- **Approval card:** the question, the options, a free-text answer, and a step count for
  multi-question flows ("1 of 3"). Skip and continue are both available.
- **Tool permission:** what the tool will do, on what, with scope choices: allow once, always
  allow for this resource, deny (#165). Show the exact command or request for risky actions.
- **Recommendation card:** the suggested action in plain words, the reasoning in one line,
  alternatives listed with their status ("needs review"), and accept or dismiss. Confidence
  as a word tied to evidence ("High: matched 12 of 12 records"), never an invented
  percentage (#163).
- **Proposed edits as a diff:** AI changes to text, code or table rows appear as a reviewable
  diff with accept and reject per change, before anything is written (#161). After applying,
  undo is one action away.
- **Selection actions:** highlight text and hand it to the model with named actions (explain,
  improve, shorten, change tone), not a single "Ask AI".

## Composer

- Auto-growing input, `@` to add sources or files, `/` for commands, a model picker when the
  user has a real choice, attachments, dictation if supported.
- Send becomes stop while generating. Enter sends, Shift+Enter adds a line, and the hint says so.
- The placeholder names a real example of what to ask.

## Conversation view

- **Reader-aware scrolling:** follow new output at the live edge, release when the reader
  scrolls up, offer "jump to latest" (#167).
- Messages grouped by sender, timestamps quiet, user and model messages told apart by
  alignment and surface, not gradients or robot avatars (#168).
- Tabs or threads for parallel conversations, with titles derived from the content.

## Data the AI touches

- **Records tables** with real relationship and recency fields ("4 days ago", "No contact"),
  tags with overflow counts ("+3"), and a footer row of aggregates (count, average).
- **Filter chips** with counts that update ("To do 2").
- **Insight cards** that state a specific finding with the number and its change, a chart
  scrubbed to the period, and one next action phrased as a question the agent can act on.

## Demo data

Build every AI surface against one coherent, realistic sample world: one company, its
suppliers, its products, plausible names and amounts, some records stale or empty. A creamery
whose vendors have names, cities and last-contact dates teaches the user more about the
product than "Item 1, Item 2" ever will (see stress-test.md for the worst case).

## Watchlist

These AI-flavoured effects are #123 unless earned: a breathing voice orb on a product with no
voice, sparkle particles on every AI action, a rainbow border on the composer, a glowing
"AI" badge. A voice orb is fine on a voice product; it should still pause off screen and
respect reduced motion.
