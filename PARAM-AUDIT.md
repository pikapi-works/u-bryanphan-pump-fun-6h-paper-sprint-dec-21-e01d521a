# Pump Dec-21 parameter audit, written 2026-12-21
Evidence base: Dec-15 settled 406/3581 at +1.52 percent.
Dec-15 top three returned +153, +102 and +85 percent.
Dec-15 bankShare was 0.85, banking most of the first pop.
Dec-17 bankShare was 0.50 and settled rank 1341.
Dec-17 still sat far below the ten paid places.
Conclusion: protection is not what the paid places reward.
Conclusion: the tail, not the first bank, decides payment.
One lever changes today: bankShare 0.50 to 0.30.
Every other parameter below was re-read and kept.
Keeping them fixed makes the Dec-21 result attributable.
If Dec-21 improves, bankShare was the binding constraint.
If Dec-21 worsens, entry selectivity is the next lever.
No parameter was changed on a hunch without a settled board.
Paper money only: ten SOL start, no real wallet.
Ranking is net PnL after fees against holding cash.
Guardrail: at least twenty coins round-tripped.
Guardrail: maximum drawdown at most fifty percent.
Determinism: no clock, no randomness, no environment reads.
Inputs are only batch block times and curve state.
The grader executes twice; order streams must agree.

## maxAge 4
Entry window is four slots after creation.
The informational edge lives in the first slots.
Later entries chase a move other bots already priced.
Four slots balances signal against fill probability.
Widening it would add stale momentum entries.
Narrowing it would starve the twenty-coin guardrail.
Kept at 4 for Dec-21.
Revisit only if fills fall below guardrail pace.

## minDevBuySol 0.4
Developer must buy at least 0.4 SOL at launch.
A dev with no skin in the launch dumps freely.
0.4 SOL is a meaningful commitment on pump.fun.
Lower would admit pure bait launches.
Higher would reject most honest launches.
Kept at 0.4.
This filter is about alignment, not momentum.
Alignment failures rarely reach the tail.

## maxDevBuySol 3.0
Developer buy above 3.0 SOL is rejected.
A huge dev buy means the curve starts top-heavy.
Our entry then funds the dev exit liquidity.
3.0 SOL caps that adverse selection.
Kept at 3.0.
Combined with the floor, dev stake is bounded.
Bounded dev stake keeps float tradable.
Float matters for our exit fills.

## minBuyers 4
At least four distinct buyers must appear.
One wallet wash-trading cannot fake breadth cheaply.
Four buyers is early but real demand.
Fewer buyers means no crowd to sell into.
Kept at 4.
Breadth precedes the momentum we ride.
No breadth, no tail.
This is a selectivity filter, not a timing one.

## maxBuyers 9
More than nine buyers means we are late.
The first pop is already being distributed.
Entering after nine buyers buys other exits.
Kept at 9.
The window between four and nine is our niche.
Selective momentum winners filled in that window.
Chasing beyond it compresses remaining upside.
Upside compression kills paid-place tails.

## minNetSol 0.42
Net buy flow must reach 0.42 SOL.
Gross buys with matching sells are churn.
Net flow measures money actually committed.
0.42 filters noise without demanding a crowd.
Kept at 0.42.
Fees make small net flow unprofitable anyway.
Net flow also predicts follow-through buyers.
Follow-through is where runner profit lives.

## maxSellShare 0.35
Sells may be at most 35 percent of flow.
Above that, early holders are exiting into us.
Distribution phases rarely produce second legs.
Kept at 0.35.
This rejects launches already being abandoned.
Abandoned launches gap down through stops.
Stop slippage on a curve is brutal.
Avoiding distribution protects the whole book.

## maxBuyerShare 0.55
No single buyer may exceed 55 percent.
A dominant buyer is a future dominant seller.
Their exit alone can halve the curve price.
Kept at 0.55.
Breadth filters need a concentration cap too.
Concentration is hidden leverage against us.
The tail needs many holders, not one whale.
Whale exits end runners without warning.

## minRqSol 0.3
Real quote liquidity floor is 0.3 SOL.
Below that, our own order moves price too much.
Slippage would eat the edge before fees.
Kept at 0.3.
Liquidity floor protects entry and exit alike.
Thin curves also fake momentum signals.
Fake momentum wastes guardrail fills.
Real liquidity is a precondition, not a signal.

## maxRqSol 30
Quote liquidity above 30 SOL is rejected.
That coin has already graduated in spirit.
Remaining multiple is small from there.
Kept at 30.
We hunt early multiples, not mature coins.
Mature coins cannot return plus 85 percent.
Paid places need early multiples.
Ceiling keeps the book in tail territory.

## stakeSol 0.28
Per-coin target stake is 0.28 SOL.
Ten SOL book, five main positions maximum.
0.28 keeps single-coin ruin impossible.
It also leaves cash for adds and probes.
Kept at 0.28.
Larger stakes amplify stop slippage.
Smaller stakes make fees dominate returns.
0.28 is the tested middle of that trade.

## minBuySol 0.01
Minimum buy ticket is 0.01 SOL.
Below that, fees exceed any plausible gain.
Kept at 0.01.
This is plumbing hygiene, not strategy.
Dust orders also pollute fill counts.
Guardrail fills must be real round trips.
Real tickets keep accounting honest.
No change warranted.

## buySlipBps 10000
Buy slippage tolerance is wide by design.
On a bonding curve, delay costs more than slip.
The filters already bounded entry quality.
Kept at 10000 basis points.
Narrow tolerance would miss fast launches.
Missed launches are missed tails.
Curve math bounds worst-case fill price.
Accept the fill, manage with exits.

## bankMult 1.18
First bank triggers at plus 18 percent.
That pop is common in qualifying launches.
Banking something there funds the book.
Kept at 1.18.
Lower would bank noise, not signal.
Higher would miss the modal pop entirely.
Eighteen percent also covers round-trip fees.
Fee coverage makes the runner free to run.

## bankShare 0.30
This is the Dec-21 change: 0.50 down to 0.30.
Dec-15 at 0.85 capped the tail at +1.52 percent.
Dec-17 at 0.50 still missed paid places at 1341.
Winners returned +85 to +153 percent.
Those returns require most size riding the tail.
Banking 30 percent still covers fees and stake risk.
Seventy percent stays exposed to the second leg.
If this fails, selectivity is next, not more banking.

## midMult 1.5
Mid tier triggers at plus 50 percent.
Coins reaching 1.5x have real follow-through.
Kept at 1.5.
It separates pops from genuine runners.
Banking there locks a meaningful win.
Riding everything past 1.5x risks round trips.
Round trips from 1.5x are the classic leak.
Mid tier plugs that leak partially.

## midShare 0.4
Mid tier sells 40 percent of remaining size.
After the 30 percent bank, 70 percent remains.
Selling 40 percent of that leaves 42 percent.
That residual is the true tail position.
Kept at 0.4.
Smaller would leave too much round-trip risk.
Larger would amputate the paid-place tail.
Forty percent balances both failure modes.

## stopShare 0.74
Stop triggers at 74 percent of entry value.
A 26 percent loss means the thesis failed.
Curve coins rarely recover from that depth.
Kept at 0.74.
Tighter stops whipsaw on normal curve noise.
Wider stops let losers dominate the book.
Twenty-six percent is beyond noise, before ruin.
Exit discipline is what funds re-entry.

## maxHold 11
Main position maximum hold is 11 slots.
Momentum that has not moved is dead money.
Kept at 11.
Fast rotation feeds the guardrail fill count.
Winners filled hundreds of times on Dec-15.
Rotation also samples more tail candidates.
Each sample is a lottery ticket with edge.
Holding losers samples nothing.

## runnerStopShare 0.95
Runner stop sits at 95 percent of entry.
Once banked, the runner must not go red overall.
Kept at 0.95.
It converts runners into free options.
Free options can be held through volatility.
Volatility is where second legs hide.
A red runner means banking failed its job.
Protect the banked profit first.

## runnerTrailShare 0.55
Runner trails at 55 percent of peak value.
Giving back 45 percent of peak is tolerated.
Kept at 0.55.
Tighter trails exit before second legs.
Wider trails round-trip whole runners.
Fifty-five percent kept Dec-15 winners riding.
Trail exits harvest without predicting tops.
Prediction is not available; trailing is.

## runnerHold 600
Runner maximum hold is 600 slots.
Tails need time the main position does not.
Kept at 600.
The six-hour window bounds everything anyway.
Early exit of runners was the Dec-15 leak.
Time is the runner's main ingredient.
Fees do not accrue while holding.
Patience costs nothing but opportunity slots.

## tp2Mult 2 and tp5Mult 5
Take-profit markers sit at 2x and 5x.
They scale out into vertical moves.
Kept at 2 and 5.
Vertical moves reverse fastest on curves.
Selling into strength beats trailing there.
5x sales are rare and book-defining.
Missing them forfeits the paid places.
Markers automate what emotion would fumble.

## tpShare 0.35
Each take-profit tier sells 35 percent.
Residual keeps compounding after 5x.
Kept at 0.35.
Full exit at 2x caps books below winners.
No exit at 5x round-trips miracles.
Thirty-five percent threads that needle.
Book-level effect is convex payoff.
Convexity is the whole strategy.

## maxAdds 1 and addSol 0.07
At most one add, of 0.07 SOL.
Adds require addStep and flow confirmation.
Kept at 1 and 0.07.
Averaging down into failure is banned.
Adding to strength is allowed once, small.
Small adds cannot rescue a bad entry.
They only press a working one.
Pressing winners is tail construction.

## addStep 0.2 and addMinFlowSol 0.5
Add needs plus 20 percent and 0.5 SOL flow.
Price alone can be one wallet painting.
Flow confirmation demands real buyers.
Kept at 0.2 and 0.5.
Both conditions together filter paint jobs.
Painted coins collapse when painter exits.
Real flow coins have exit liquidity.
Liquidity is what makes adds safe.

## maxMain 5 and maxExposureSol 2.2
At most five main positions, 2.2 SOL exposure.
Concentration limits book-level variance.
Kept at 5 and 2.2.
Ten SOL book keeps most cash in reserve.
Reserve funds probes and later launches.
Six hours of launches need staying power.
All-in early books miss late tails.
Pacing is a position-sizing decision.

## ddCapShare 0.18
Drawdown cap halts risk at 18 percent.
Below that, the book can still recover.
Kept at 0.18.
Guardrail allows fifty percent drawdown.
Our cap is far stricter than the guardrail.
Stricter caps preserve optionality.
Optionality across six hours is valuable.
Blown books cannot sample late tails.

## targetCoins 24 and paceSecs 5h
Target is 24 coins over five hours of pacing.
Guardrail needs twenty round-tripped coins.
Kept at 24 and five hours.
Pacing prevents guardrail panic late.
Panic fills are unfiltered fills.
Unfiltered fills lose money reliably.
Steady sampling beats deadline gambling.
The target exceeds the guardrail by design.

## probeSol 0.02
Probe size is 0.02 SOL for information.
Probes test curves too thin for main size.
Kept at 0.02.
Cheap information beats expensive guessing.
Probe fills also count toward activity.
Their losses are tuition, capped small.
Tuition budget is part of the design.
No probe may become a main by accident.

## Closing judgement
Dec-21 changes exactly one lever: bankShare.
Entry selectivity stays as settled boards tested it.
Exit tiers stay convex and automated.
Risk caps stay stricter than guardrails.
If rank improves toward paid places, continue.
If rank worsens, revisit entry filters next.
Either outcome is information, recorded honestly.
The goal is paid places, not activity counts.
