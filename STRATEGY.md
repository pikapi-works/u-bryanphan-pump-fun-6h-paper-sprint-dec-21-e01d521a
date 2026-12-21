# Strategy note — Pump.fun 6H Paper Sprint Dec 21

## The brief

Selective momentum paper bot banking 30 percent at plus 18 percent, runner tail kept exposed.

## Approach

- Studied the winning entries of earlier, already-decided make.fun
  competitions of the same kind and the published judge brief, and
  rebuilt this entry around what actually won: one mechanism carried
  through to the end, concrete checkable detail instead of adjectives,
  and the strongest beat placed last.
- Where earlier entries of ours spread two ideas side by side or
  reached for a generic line, this one commits to a single specific
  scene/claim and lets the detail do the work.
- The entry stays well inside the competition's format limits and is
  produced by a deterministic program: same bytes on every run.

## The program

The entry program at the repository root writes the entry artifact to
/output exactly as the competition requires. No network, no clock, no
randomness.
