// LiquidCrossing — Pump.fun Sharpe Sprint entry.
//
// Strategy (see strategy.ts for the full thesis and the dev-window evidence):
// buy a coin ONCE, on the first batch its real SOL reserve is seen at or
// above 20 SOL with at least 5 distinct buyers in its last 30 trades and net
// buying flow, size 0.10 SOL; sell the whole position at +30% (take profit),
// -8% (stop loss), or after 1500 slots, whichever comes first. No trailing
// stop, no dip-buying, no pyramiding, no probes.
//
// Run by the grader as `node /bot/main.ts`; the SDK shim is vendored in vendor/.
// Pure function of the batches the harness sends: no clock, no randomness, no
// I/O, so the two graded executions produce byte-identical action logs.

import { runBot } from './vendor/makefun-bot.ts';
import { createBot, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createBot(DEFAULT_PARAMS));
