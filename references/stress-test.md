# Stress test

Demo data is chosen, usually without anyone noticing, to make a design look good: names that
fit on one line, every optional field filled, counts that never need a separator. That is a
tell of its own (#155). Real users are named Aleksandra Wiśniewska-Kowalczyk, have 1,284
members in their workspace and leave the company field empty.

Run this pass on any component or screen that renders user data, before calling it done.

## Rules

1. **Plausible, never random.** Every worst-case value is something a real user could produce,
   or the actual limit from the schema or API. "aaaaaaaaaaaa" proves nothing. If no limit
   exists, that is a finding.
2. **Change the data, not the component.** Feed the worst case through the same fixture, mock
   or props the demo data uses.
3. **One dataset, many failures.** Mix cases across rows the way real data does.
4. **Report before fixing.** Some breaks are design decisions (truncate or wrap?). List each with
   a proposed fix, then fix what the user approves.

## The catalogue

| Field | Worst realistic cases |
| --- | --- |
| Names | Very long ("Aleksandra Wiśniewska-Kowalczyk"), one letter ("Jo"), single name only, non-Latin ("李明", "محمد"), right-to-left text |
| Emails and URLs | Long unbreakable address ("bartholomew.fitzgerald@northwind-industries-holdings.example.com"), long subdomains |
| Counts | 0, exactly 1 (plurals: "1 member" not "1 members", #156), 1,284, 1,000,000+ | <!-- scan:ignore -->
| Money | Zero, negative, very large ("₹1,24,56,000.50"), different currencies and locale formats |
| Dates | Today, years ago, the future, missing, time zones that change the day |
| Optional fields | Every optional field empty at once: no avatar, no company, no description |
| Lists | Empty, one item, hundreds, one item with a very long title |
| Labels and badges | Long translated strings (German runs about 30% longer), status text longer than the pill |
| User text | Emoji, line breaks, pasted formatting, a 2,000-character bio |
| Numbers that change | Values that grow a digit while on screen (use tabular figures) |

## What to look for

- Text that overflows its container, overlaps or pushes controls off screen.
- Truncation with no way to read the full value (no tooltip, no expand, no detail view) (#158).
- Layout that jumps when data arrives or streams in (#157).
- Orphaned separators when a field is empty ("Bengaluru · " with nothing after it).
- Avatars and images that collapse or stretch when missing.
- Empty states that never appear because the code only handles the happy path.

## Report

```
| Field | Case | What broke | Fix |
| --- | --- | --- | --- |
| Member count | 1 | "1 members" | Pluralize with Intl.PluralRules |
| Email | 64-char address | Pushes the role column off the card | min-width: 0 and truncate with title attribute |
```
