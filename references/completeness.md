# Completeness

A screen can be free of every tell and still be missing half of what users need: a login with
no password reset, a checkout with no order summary, a dashboard with no empty state. Missing
pieces are a quieter kind of template work: the parts a demo never needed.

This skill bundles the 138 checklists from Checklist Design (https://www.checklist.design),
MIT licensed, in `references/checklists/`. They cover websites, web apps, mobile apps, design
system components and user flows.

## When to run it

- In **Audit** mode, when the screen matches a checklist. Run it after the slop triage.
- In **Create** mode, before building a known screen type (pricing, settings, sign-up,
  checkout, empty state, data table). Read the checklist first and build every item that
  applies. This is the cheapest way to avoid shipping the demo version of a screen.
- Skip it when the user asked for something quick or narrow ("just the colors").

## Find the checklist

1. Read `references/checklists/index.md`. It lists every checklist by category with its file name.
2. Match what you are looking at. The same name can exist in several categories (Login for
   website, web app and mobile app have different items): pick the category that fits.
3. Read `references/checklists/<file>.md`. Each file carries the items and its source URL.
4. More than one may apply (a settings page with a billing section). Audit against each,
   kept separate.

Never fetch checklist content from the web; it is bundled.

## Judge each item

Every item gets one status. Getting these right is most of the work.

| Status | Meaning |
| --- | --- |
| Present | There, doing what the item describes |
| Partial | There but incomplete. Say which part is missing. Usually the most useful finding |
| Missing | Not there, and it should be. Say what it costs the user |
| Not needed | Not there, and that is fine. Needs a real reason: another item covers it, or it does not apply to this product |
| Can't tell | The input does not show enough. Say whether a screenshot would settle it, or whether the state simply is not visible here |

- Source shows what is on the page (better than one screenshot, since it includes everything
  below the fold). A picture shows how it looks and behaves. If many items are about looks and
  you only have source, say so up front and ask for a screenshot.
- Never call something missing only because it is out of view. Never confirm presence you
  cannot see.
- Keep item names and descriptions as the checklist writes them. One row per item, in order.
- No score, count or percentage. "4 of 7" turns "Not needed" rows into failures.
- If the product takes a different approach to the whole category (passwordless against a
  password checklist), say so in one line so the "Not needed" rows read as choices.

## Report

```
Checked against: Settings (web app), https://www.checklist.design/web-app/settings

| Status | Item | Why |
| --- | --- | --- |
| Partial | Save feedback: confirms changes were saved | A toast appears, but failed saves show nothing |
| Missing | Danger zone: destructive actions separated | Delete account sits beside the email field |
```

Then one line on anything marked "Can't tell" and what would settle it. Add at most one or two
observations of your own beyond the checklist, labelled as yours.
