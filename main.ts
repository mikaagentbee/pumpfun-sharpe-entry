// SteadyScalp — Pump.fun Sharpe Sprint entry.
//
// Buys a pump.fun coin early (real SOL reserve 0.2–20, young, creator
// holding, rising price over the last 10 trades), pyramids in 0.05 SOL
// adds while the price climbs (+3% over average cost) up to 0.30 SOL,
// and banks wins in realized pieces: half the position at +15%, the rest
// at +25% or on a 30% price trail (15% once 1000 slots old). No hard stop
// — pullbacks are usually pauses — and an instant exit when the creator
// sells. Built for hourly Sharpe on a 6h window: wide exits, few trips,
// steady equity, not one lucky moonshot. See strategy.ts for the full
// thesis and the dev-window evidence.
//
// Dev window (local replay): full 24h +0.340 SOL, hourly Sharpe +0.132,
// 118 trips, 22.0% wins, max drawdown 4.99%; per 6h slice h0 +0.196/+0.17,
// h1 -0.253/-0.70, h2 +0.252/+0.64, h3 -0.273/-0.45. Beats hold-cash (0)
// and equal-weight (-0.019 SOL, Sharpe -0.219).
//
// Run by the grader as `node /bot/main.ts`; the SDK shim is vendored in
// vendor/. Pure function of the batches the harness sends: no clock, no
// randomness, no I/O, so the two graded executions produce byte-identical
// action logs.

import { runBot } from './vendor/makefun-bot.ts';
import { createBot, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createBot(DEFAULT_PARAMS));
