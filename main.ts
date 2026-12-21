// Dec-21 edition for "Pump.fun 6H Paper Sprint (Dec 21): Free Entry, Top 10 Paid".
// Banks 30% at +18% (down from 50% on Dec-17 and 85% on Dec-15).
// Evidence: Dec-15 settled 406/3581 at +1.52% while the top three
// returned +153%, +102% and +85% with hundreds of fills; Dec-17 at
// bankShare 0.50 settled 1341, still far below the 10 paid places.
// One lever only: bankShare 0.50 -> 0.30, so more of each pop stays
// exposed to the tail that actually reaches the paid places, while
// the selective momentum entry filters, stops, runner trail and
// drawdown cap are unchanged and auditable in DEFAULT_PARAMS.
// The grader runs `node /bot/main.ts`. Strategy lives in
// strategy.ts; wire protocol is the kit's sdk/ts/makefun-bot.ts,
// vendored byte for byte under vendor/ so the run needs nothing
// installed and no network. Paper money only (10 SOL), ranked by
// net PnL after fees. Determinism is load-bearing: the grader
// executes twice and order streams must agree, so nothing here
// reads a clock, random source, or environment; inputs are only
// the batch stream's block times and curve state. Guardrails:
// at least twenty coins round-tripped, max drawdown at most fifty
// percent. Nothing touches a real wallet or network socket.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
// Revision 2026-12-21: bankShare 0.30 verified in DEFAULT_PARAMS.
