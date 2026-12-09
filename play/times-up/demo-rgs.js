// Demo RGS: plays this game in the browser with play money only. No request leaves the page.
// It answers the casino endpoints the game calls (/game, /wallet/*) in the casino's own shapes, with an in-memory wallet.
(function(){'use strict';
var mods = {};
function req(n){ var m = mods[n]; if (!m.loaded){ m.loaded = true; m.fn(m.module, m.module.exports, req); } return m.module.exports; }
function def(n, fn){ mods[n] = {fn: fn, module: {exports: {}}, loaded: false}; }
def('./fries5-engine.js', function(module, exports, require){
// Fries In The Bag 5x4: the server's engine. A straight port of the shipped math engine
// (src/fries-5x4/math/shipped-engine.js), with the values that engine had as constants (paytable, wild pay, symbol weights,
// basket tiers) passed in as `rules`, so the math editor can change them. With the shipped values it draws the same random
// numbers in the same order and pays the same; test/fries5-engine-identity.js proves it.
// Recording (g.tlog + the rec array) only reads state, it never draws a random number.
// Money inside this file is in hundredths of the bet.
'use strict';

const R = 5, H = 4, CELLS = 20;
const NSYM = 8, BAG = 8, BASKET = 9;
const NAMES = ['Loaded Fries', 'Double Burger', 'Chicken Bucket', 'Milkshake', 'Soda Cup', 'Nuggets Box', 'Ketchup Packet', 'Salt Shaker'];
const RUSH_NAMES = {1: 'Lunch Rush', 2: 'Dinner Rush', 3: 'Late Night Rush'};
// 14 lines, row index per reel (0 = top)
const LINES = [
  [1, 1, 1, 1, 1], [2, 2, 2, 2, 2], [0, 0, 0, 0, 0], [3, 3, 3, 3, 3],
  [0, 1, 2, 1, 0], [3, 2, 1, 2, 3], [1, 0, 0, 0, 1], [2, 3, 3, 3, 2],
  [1, 2, 3, 2, 1], [2, 1, 0, 1, 2], [0, 1, 1, 1, 0], [3, 2, 2, 2, 3],
  [1, 1, 0, 1, 1], [2, 2, 3, 2, 2],
];
const cell = (reel, row) => reel * H + row;
const TIERK = ['S', 'M', 'L'];

// cfg -> the fast shape the engine reads
function rulesOf(cfg) {
  const wsum = cfg.weights.reduce((a, b) => a + b, 0);
  let a = 0; const cdf = cfg.weights.map(x => (a += x / wsum)); cdf[NSYM - 1] = 1;
  // math v7 (cfg.lines): a math may bring its own line set; without one it plays the 14 shipped lines
  return { payI: cfg.pay.map(r => r.map(v => Math.round(v * 100))), wild5: Math.round(cfg.wild5 * 100), cdf, tiers: cfg.tiers, lines: cfg.lines || LINES };
}

function makeRng(seed) {
  let a = seed >>> 0, b = (seed * 2654435761) >>> 0, c = 0x9e3779b9 ^ seed, d = 1;
  const f = () => {
    a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
    let t = (a + b) | 0; a = b ^ (b >>> 9); b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11); d = (d + 1) | 0; t = (t + d) | 0; c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
  for (let i = 0; i < 20; i++) f();
  return f;
}
function pick(rng, w) { let s = 0; for (const x of w) s += x; let u = rng() * s; for (let i = 0; i < w.length; i++) { u -= w[i]; if (u < 0) return i; } return w.length - 1; }

class Game {
  constructor(rules, seed, rngFn) {
    this.X = rules;
    this.rng = rngFn || makeRng(seed);
    this.sym = new Int8Array(CELLS);
    this.bt = new Int8Array(CELLS).fill(-1); // basket tier index, -1 none
    this.bv = new Int16Array(CELLS);          // basket value
    this.nb = 0;
    this.tlog = null;                         // toss log when a round is being recorded
    this.thrown = 0;
  }
  clearBaskets() { this.bt.fill(-1); this.bv.fill(0); this.nb = 0; if (this.tlog) { this.tlog.length = 0; this.thrown = 0; } }
  drawSym() { const u = this.rng(), cdf = this.X.cdf; let i = 0; while (u >= cdf[i]) i++; return i; }
  // stack > 0: a cell copies the same row on the previous reel; stack < 0: a match is redrawn once
  fill(stack, pBag) {
    const rng = this.rng;
    for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) {
      const i = cell(r, h); let s;
      if (r > 0 && stack > 0 && rng() < stack) s = this.sym[cell(r - 1, h)];
      else { s = this.drawSym(); if (r > 0 && stack < 0 && s === this.sym[cell(r - 1, h)] && rng() < -stack) s = this.drawSym(); }
      this.sym[i] = s;
    }
    let bags = 0;
    if (pBag > 0) for (let r = 0; r < R; r++) if (rng() < pBag) { this.sym[cell(r, (rng() * H) | 0)] = BAG; bags++; }
    return bags;
  }
  rollValue(t) { const T = this.X.tiers[TIERK[t]]; return T.v[pick(this.rng, T.w)]; }
  // throw k baskets with tier weights tw; Basket Bounce on occupied cells
  toss(k, tw, maxB) {
    const lim = Math.min(CELLS, maxB || CELLS);
    let pending = k, guard = 0;
    if (this.tlog) this.thrown = k;
    while (pending > 0 && this.nb < lim && guard++ < 200) {
      const i = (this.rng() * CELLS) | 0;
      if (this.bt[i] >= 0) { pending += 1; if (this.tlog) this.tlog.push({ reel: (i / H) | 0, row: i % H, bounce: true }); continue; } // bounce: splits into two, both land again (one already counted)
      const t = pick(this.rng, tw);
      this.bt[i] = t; this.bv[i] = this.rollValue(t); this.nb++; pending--;
      if (this.tlog) this.tlog.push({ reel: (i / H) | 0, row: i % H, tier: TIERK[t], value: this.bv[i] });
    }
  }
  flick() {   // one plain Small basket (value 1) on a random empty cell, logged like a one-basket toss
    if (this.tlog) this.thrown = 1;
    for (let guard = 0; guard < 200; guard++) { const i = (this.rng() * CELLS) | 0; if (this.bt[i] >= 0) continue;
      this.bt[i] = 0; this.bv[i] = 1; this.nb++; if (this.tlog) this.tlog.push({ reel: (i / H) | 0, row: i % H, tier: TIERK[0], value: 1 }); return; }
  }
  reroll() { for (let i = 0; i < CELLS; i++) if (this.bt[i] >= 0) this.bv[i] = this.rollValue(this.bt[i]); }
  // line pays, hundredths. Bags on a cell break the line.
  evaluate() {
    const { payI, wild5 } = this.X;
    let tot = 0;
    for (const L of this.X.lines) {
      let s = -1, len = 0, msum = 0, wildRun = 0;
      for (let r = 0; r < R; r++) {
        const i = cell(r, L[r]);
        if (this.bt[i] >= 0) { len++; msum += this.bv[i]; if (s < 0) wildRun++; continue; }
        const x = this.sym[i];
        if (x === BAG) break;
        if (s < 0) { s = x; len++; continue; }
        if (x === s) len++; else break;
      }
      const mult = msum > 0 ? msum : 1;
      let best = 0;
      if (wildRun === 5) best = wild5;
      else if (s >= 0 && len >= 3) best = payI[s][len - 3];
      // a run of 3-4 baskets before the symbol can also pay as Loaded Fries
      if (wildRun >= 3 && wildRun < 5 && (!this.leadFollows || s < 0)) best = this.leadFollows ? payI[0][wildRun - 3] : Math.max(best, payI[0][wildRun - 3]);
      tot += best * mult;
    }
    return tot;
  }
  // same maths as evaluate(), but says which lines paid
  lineWins() {
    const { payI, wild5 } = this.X, out = [];
    this.X.lines.forEach((L, idx) => {
      let s = -1, len = 0, msum = 0, wildRun = 0, cells = [];
      for (let r = 0; r < R; r++) {
        const i = cell(r, L[r]);
        if (this.bt[i] >= 0) { len++; msum += this.bv[i]; if (s < 0) wildRun++; cells.push([r, L[r]]); continue; }
        const x = this.sym[i];
        if (x === BAG) break;
        if (s < 0) { s = x; len++; cells.push([r, L[r]]); continue; }
        if (x === s) { len++; cells.push([r, L[r]]); } else break;
      }
      const mult = msum > 0 ? msum : 1;
      let best = 0, n = len, symbol = s;
      if (wildRun === 5) { best = wild5; symbol = BASKET; }
      else if (s >= 0 && len >= 3) best = payI[s][len - 3];
      if (wildRun >= 3 && wildRun < 5 && (this.leadFollows ? s < 0 : payI[0][wildRun - 3] > best)) { best = payI[0][wildRun - 3]; n = wildRun; symbol = 0; }
      if (best > 0) out.push({ line: idx, symbol, count: n, pay: best * mult, base: best, mult, cells: cells.slice(0, n) });
    });
    return out;
  }
}

// ---- recording: what the client animates. Amounts are hundredths here; fries5-math.js turns them into x bet. ----
function basketsOf(g) { const out = []; for (let i = 0; i < CELLS; i++) if (g.bt[i] >= 0) { const o = { reel: (i / H) | 0, row: i % H, tier: TIERK[g.bt[i]], value: g.bv[i] }; if (g.tmr) o.left = g.tm[i]; out.push(o); } return out; }
function spinRec(g, kind, extra) {
  const grid = []; let bags = 0;
  for (let r = 0; r < R; r++) { const col = []; for (let h = 0; h < H; h++) { const s = g.sym[cell(r, h)]; col.push(s); if (s === BAG) bags++; } grid.push(col); }
  const lines = g.lineWins();
  return Object.assign({ kind, grid, bags, toss: g.thrown ? { thrown: g.thrown, steps: g.tlog.slice() } : null, baskets: basketsOf(g), lines, rawPay: lines.reduce((a, l) => a + l.pay, 0) }, extra);
}

// base / buy spin. P holds the per-mode settings.
function baseSpin(g, P, opt) {
  // Hank's Big Order: rare base event (not on Order Up). The whole board turns to Loaded Fries,
  // Hank throws a full set of Large baskets, the round pays the max win.
  if (!opt.forceToss && P.eventP && g.rng() < P.eventP) { maxBoard(g, P); return { pay: P.cap, tier: 0, event: true }; }
  g.clearBaskets();
  const bags = g.fill(opt.stack, opt.pBag);
  if (opt.forceToss || g.rng() < P.baseTossP) g.toss(1 + pick(g.rng, opt.tossK || P.baseTossK), opt.tierW || P.baseTierW, P.maxB);
  // math v14 (cal.flickP): on a spin with no throw, Hank sometimes flicks one plain basket (a wild worth 1) onto the board. Missing = never, as before
  else if (P.flickP && g.rng() < P.flickP) g.flick();
  const pay = Math.min(g.evaluate(), P.cap);
  const tier = bags >= 5 ? 3 : bags === 4 ? 2 : bags === 3 ? 1 : 0;
  return { pay, tier };
}

// Rush free spins. start = pay already won this round.
// T (math v10): the Rush settings to play with; missing = the natural Rush P.rush[t], exactly as before
function bonus(g, P, t, start, stack, rec, T0) {
  const T = T0 || P.rush[t];
  // Time's Up (cal.timers): watches with a fixed value and a spins-left timer. Missing = FRIES, exactly as before
  const TM = T.timers || (P.timers && P.timers[t]);
  if (TM) return timedBonus(g, P, t, start, stack, rec, T, TM, T.openers || (P.openers && P.openers[t]));
  g.clearBaskets();
  let tot = start || 0;
  for (let s = 0; s < T.spins; s++) {
    g.fill(stack, 0);
    g.reroll();
    const rerolled = rec ? basketsOf(g) : null;
    if (rec) { g.tlog.length = 0; g.thrown = 0; }
    // math v2 (cal.rushFirstToss): the first spin of every Rush always tosses, a normal toss for that Rush (same count weights, tier mix, max baskets). No toss-chance draw on that spin.
    // Off or missing (math v1): the draw happens on every spin, exactly as shipped.
    if ((P.rushFirstToss && s === 0) || g.rng() < T.tossP) g.toss(1 + pick(g.rng, T.tossK), T.tierW, T.maxB);
    const spinPay = g.evaluate(), before = Math.min(tot, P.cap);
    tot += spinPay;
    if (rec) rec.push(spinRec(g, 'free', { spin: s + 1, of: T.spins, tier: t, rerolled, pay: Math.min(tot, P.cap) - before, total: Math.min(tot, P.cap) }));
    if (tot >= P.cap) return P.cap;
  }
  return Math.min(tot, P.cap);
}

// ---- Time's Up (opt-in, cal.timers / cal.openers): timed sticky watches ----
// Every watch keeps ONE value for its whole life (no re-roll) and a spins-left timer, fixed per tier (TM = {S, M, L}).
// Each free spin: the board refills, the openers land (spin 1 only), the normal throw lands, wins pay with every live watch,
// then every timer ticks down by 1 and a watch at 0 disappears (no pay on expiry). A watch landing on a live watch splits (Basket Bounce).
// Openers OP = {row: bool, list: [{tierW: [S, M, L], timer}]}: row = one watch per reel on one random row, else random empty cells.
function openWatches(g, OP, maxB) {
  const n = OP.list.length, row = OP.row ? (g.rng() * H) | 0 : -1;
  for (let k = 0; k < n && g.nb < Math.min(CELLS, maxB || CELLS); k++) {
    const o = OP.list[k]; let i = -1;
    if (row >= 0) i = cell(k, row);
    else for (let guard = 0; guard < 200; guard++) { const j = (g.rng() * CELLS) | 0; if (g.bt[j] < 0) { i = j; break; } }
    if (i < 0 || g.bt[i] >= 0) continue;
    const t = pick(g.rng, o.tierW);
    g.bt[i] = t; g.bv[i] = g.rollValue(t); g.tm[i] = o.timer; g.nb++;
    if (g.tlog) g.tlog.push({ reel: (i / H) | 0, row: i % H, tier: TIERK[t], value: g.bv[i], opener: true });
  }
}
function timedBonus(g, P, t, start, stack, rec, T, TM, OP) {
  g.clearBaskets();
  if (!g.tm) g.tm = new Int8Array(CELLS); else g.tm.fill(0);
  g.tmr = TM;
  let tot = start || 0;
  try {
    for (let s = 0; s < T.spins; s++) {
      g.fill(stack, 0);
      const carried = rec ? basketsOf(g) : null;
      if (rec) { g.tlog.length = 0; g.thrown = 0; }
      let opened = 0;
      if (s === 0 && OP) { const before = g.nb; openWatches(g, OP, T.maxB); opened = g.nb - before; }
      if (g.rng() < T.tossP) g.toss(1 + pick(g.rng, T.tossK), T.tierW, T.maxB);
      for (let i = 0; i < CELLS; i++) if (g.bt[i] >= 0 && g.tm[i] === 0) g.tm[i] = TM[TIERK[g.bt[i]]];
      if (rec && opened) g.thrown += opened;
      const spinPay = g.evaluate(), before = Math.min(tot, P.cap);
      tot += spinPay;
      if (rec) rec.push(spinRec(g, 'free', { spin: s + 1, of: T.spins, tier: t, carried, pay: Math.min(tot, P.cap) - before, total: Math.min(tot, P.cap) }));
      if (tot >= P.cap) return P.cap;
      for (let i = 0; i < CELLS; i++) if (g.bt[i] >= 0 && --g.tm[i] <= 0) { g.bt[i] = -1; g.bv[i] = 0; g.tm[i] = 0; g.nb--; }
    }
    return Math.min(tot, P.cap);
  } finally { g.tmr = null; }
}

// ---- lottery buys: every branch is a real spin on the board ----
// place exactly k Bags on k different reels (bait = 2, Late Night = 5, Dinner = 4)
// run (math v6, cal.lotteryRun): Bags fill reels in order from reel 1, so a miss looks exactly like a hit until the reel that decides it
function placeBags(g, k, teaseLast, run) {
  if (run) { for (let r = 0; r < k; r++) g.sym[r * H + ((g.rng() * H) | 0)] = BAG; return; }
  const reels = [0, 1, 2, 3, 4];
  for (let i = 4; i > 0; i--) { const j = (g.rng() * (i + 1)) | 0; [reels[i], reels[j]] = [reels[j], reels[i]]; }
  let pick5 = reels.slice(0, k);
  // bait: one Bag always on reels 1-3 and one on reel 4 so reel 5 lights up as the tease
  if (teaseLast && k === 2) pick5 = [((g.rng() * 3) | 0), 3];
  for (const r of pick5) g.sym[r * H + ((g.rng() * H) | 0)] = BAG;
}
// a board that pays exactly 0 with k Bags showing (no baskets)
function deadBoard(g, stack, k, teaseLast, run) {
  for (let tries = 0; tries < 1000; tries++) {
    g.clearBaskets(); g.fill(stack, 0); placeBags(g, k, teaseLast, run);
    if (g.evaluate() === 0) return true;
  }
  throw new Error('deadBoard: no zero-paying board found in 1,000 tries');
}
// a board that reaches the cap: a full screen of Loaded Fries and Hank throws a set of Large baskets
function maxBoard(g, P) {
  for (let tries = 0; tries < 100000; tries++) {
    g.clearBaskets(); g.sym.fill(0);
    g.toss(P.maxBaskets, [0, 0, 1], P.maxBaskets);
    if (g.evaluate() >= P.cap) return tries + 1;
  }
  throw new Error('maxBoard: no capped board found');
}
// Bag Or Nothing: miss = bait spin (2 Bags, pays 0), hit = 5 Bags then Late Night Rush, jackpot = max-win spin
// how far a lottery miss gets before it stops short (math v6): Bag Or Nothing needs 5, so a miss shows 1 to 4; Mystery needs 4, so 1 to 3
// Oz 2026-11-10: a miss always shows exactly 2 Bags (reels 1 and 2). 3 or 4 Bags look like a Lunch or Dinner trigger, so a lottery buy shows only 2, 4/5 or the max win
const MISS_RUN = { BON: [[2, 1]], MYSTERY: [[2, 1]] };
const missRun = (g, m) => MISS_RUN[m][pick(g.rng, MISS_RUN[m].map(x => x[1]))][0];
const missBoard = (g, P, m) => P.lotteryRun ? deadBoard(g, P.stBase, missRun(g, m), false, true) : deadBoard(g, P.stBase, 2, true);
function bagOrNothing(g, P, rec) {
  const u = g.rng(), B = P.bon, run = !!P.lotteryRun;
  if (u < B.max) { maxBoard(g, P); if (rec) rec.push(spinRec(g, 'max', { pay: P.cap, total: P.cap })); return { pay: P.cap, branch: 'max' }; }
  if (u < B.max + B.late) { deadBoard(g, P.stBase, 5, false, run); if (rec) rec.push(spinRec(g, 'trigger', { tier: 3, pay: 0, total: 0 })); return { pay: P.bonFloor ? flooredLate(g, P, rec) : bonLate(g, P, rec), branch: 'late' }; }
  missBoard(g, P, 'BON'); if (rec) rec.push(spinRec(g, 'bait', { pay: 0, total: 0 })); return { pay: 0, branch: 'bait' };
}
// math v12 (cal.bonRush): Bag Or Nothing's own Late Night settings. Without it, the natural Late Night as before
function bonLate(g, P, rec) {
  const B = P.bonRush, R0 = P.rush[3];
  return B ? bonus(g, P, 3, 0, B.st, rec, { spins: R0.spins, maxB: R0.maxB, tossP: B.tossP, tossK: B.tossK, tierW: B.tierW }) : bonus(g, P, 3, 0, P.stRush[3], rec);
}
// Time's Up math v5 (cal.bonFloor, hundredths): Bag Or Nothing's Late Night always pays at least the floor. A Rush that ends under it
// is thrown away unseen (its spins are dropped from rec) and a fresh one is played, so the player only ever sees a real Rush
// that reached the floor. Only Bag Or Nothing uses it (not Mystery Bag). Missing = every Rush counts, as before
function flooredLate(g, P, rec) {
  const mark = rec ? rec.length : 0;
  for (let k = 0; k < 1e6; k++) {
    const pay = bonLate(g, P, rec);
    if (pay >= P.bonFloor) return pay;
    if (rec) rec.length = mark;
  }
  throw new Error('bonFloor: no Rush reached the floor in 1,000,000 tries');
}
// math v13 (cal.mysteryBonRush): Mystery Bag's Late Night plays Bag Or Nothing's bought settings (cal.bonRush), so only a Late Night spun in from a spin plays the big natural one
// Mystery Bag: empty = bait spin, else 4 or 5 Bags then the Rush
// math v10 (cal.mystery.max): a max-win branch first, played exactly like Bag Or Nothing's. Missing = 0, so the branch draw maps as before
// math v15 (cal.mysteryLate / cal.mysteryDinner): Mystery Bag's Late Night and Dinner Rush can each play their own settings
// (spins, toss chance, toss counts, tier mix, stack). Pays and basket values never change. Missing = as before
const ownRush = (P, t, O) => { const R0 = P.rush[t]; return { spins: O.spins || R0.spins, maxB: O.maxB || R0.maxB, tossP: O.tossP, tossK: O.tossK, tierW: O.tierW }; };
function mysteryLate(g, P, rec) {
  const L = P.mysteryLate;
  if (L) return bonus(g, P, 3, 0, L.st, rec, ownRush(P, 3, L));
  return P.mysteryBonRush ? bonLate(g, P, rec) : bonus(g, P, 3, 0, P.stRush[3], rec);
}
function mysteryBag(g, P, rec) {
  const u = g.rng(), M = P.mystery, run = !!P.lotteryRun, mx = M.max || 0;
  if (u < mx) { maxBoard(g, P); if (rec) rec.push(spinRec(g, 'max', { pay: P.cap, total: P.cap })); return { pay: P.cap, branch: 'max' }; }
  if (u < mx + M.late) { deadBoard(g, P.stBase, 5, false, run); if (rec) rec.push(spinRec(g, 'trigger', { tier: 3, pay: 0, total: 0 })); return { pay: mysteryLate(g, P, rec), branch: 'late' }; }
  if (u < mx + M.late + M.dinner) { deadBoard(g, P.stBase, 4, false, run); if (rec) rec.push(spinRec(g, 'trigger', { tier: 2, pay: 0, total: 0 })); const D = P.mysteryDinner; return { pay: D ? bonus(g, P, 2, 0, D.st, rec, ownRush(P, 2, D)) : bonus(g, P, 2, 0, P.stRush[2], rec), branch: 'dinner' }; }
  missBoard(g, P, 'MYSTERY'); if (rec) rec.push(spinRec(g, 'bait', { pay: 0, total: 0 })); return { pay: 0, branch: 'bait' };
}

// math v10 (cal.buyRush): the Lunch Rush and Dinner Rush buys can play their own toss chance, toss counts, tier mix and stack,
// so a Rush bought by name is spikier than one a spin lands. Spins and max baskets stay the Rush's own.
// Rushes from a spin, Mystery Bag and Bag Or Nothing always play P.rush. Without buyRush every Rush plays P.rush, as before.
function buyRush(P, t) {
  const B = P.buyRush && P.buyRush[t];
  if (!B) return null;
  const R0 = P.rush[t];
  return { T: { spins: R0.spins, maxB: R0.maxB, tossP: B.tossP, tossK: B.tossK, tierW: B.tierW }, st: B.st };
}
function boughtRush(g, P, t, rec) {
  const B = buyRush(P, t);
  return B ? bonus(g, P, t, 0, B.st, rec, B.T) : bonus(g, P, t, 0, P.stRush[t], rec);
}

// One whole round in the given mode. rec = null simulates (fast); rec = [] records every spin for the client.
// The simulator and the live game both come through here, so they cannot drift apart.
// Returns x (hundredths), branch, trig (bonus tier 0-3), event.
const BUY_TIER = { LUNCH: 1, DINNER: 2 };
function playRound(g, P, mode, rec) {
  g.leadFollows = !!P.leadWildsFollow;   // math v3 (cal.leadWildsFollow): baskets at the front of a line count as the symbol they lead into. Off or missing: they can also pay alone as Loaded Fries, as shipped
  // math v9 (cal.buyMax): Order Up and Lunch Rush can land the max win, a rare chance per buy, played exactly like Bag Or Nothing's max.
  // The chance draw happens only when the math has one for this mode, so a math without buyMax draws the same numbers as before.
  if ((mode === 'ORDER' || mode === 'LUNCH') && P.buyMax && P.buyMax[mode] && g.rng() < P.buyMax[mode]) {
    maxBoard(g, P); if (rec) rec.push(spinRec(g, 'max', { pay: P.cap, total: P.cap }));
    return { x: P.cap, branch: 'max', trig: 0 };
  }
  if (mode === 'BASE' || mode === 'SALT' || mode === 'CRISPY') {
    const pBag = P.pBag * (mode === 'SALT' ? P.saltMul : mode === 'CRISPY' ? P.crispMul : 1);
    const r = baseSpin(g, P, { stack: P.stBase, pBag });
    if (rec) rec.push(spinRec(g, r.event ? 'max' : r.tier ? 'trigger' : 'base', Object.assign({ pay: r.pay, total: r.pay }, r.tier ? { tier: r.tier } : {}, r.event ? { event: 'BIG_ORDER' } : {})));
    if (r.event) return { x: r.pay, branch: 'bigOrder', trig: 0, event: true };
    if (r.tier) return { x: bonus(g, P, r.tier, r.pay, P.stRush[r.tier], rec), branch: 'rush', trig: r.tier };
    return { x: r.pay, branch: 'spin', trig: 0 };
  }
  if (mode === 'ORDER') {
    const r = baseSpin(g, P, { stack: P.stOrder, pBag: 0, forceToss: true, tossK: P.orderK, tierW: P.orderTierW });
    if (rec) rec.push(spinRec(g, 'order', { pay: r.pay, total: r.pay }));
    return { x: r.pay, branch: 'order', trig: 0 };
  }
  if (mode === 'LUNCH' || mode === 'DINNER') { const t = BUY_TIER[mode]; return { x: boughtRush(g, P, t, rec), branch: 'rush', trig: t }; }
  if (mode === 'MYSTERY' || mode === 'BON') {
    const r = mode === 'BON' ? bagOrNothing(g, P, rec) : mysteryBag(g, P, rec);
    return { x: r.pay, branch: r.branch, trig: r.branch === 'late' ? 3 : r.branch === 'dinner' ? 2 : 0 };
  }
  throw new Error('unknown mode ' + mode);
}

module.exports = { Game, rulesOf, makeRng, pick, playRound, baseSpin, bonus, buyRush, bagOrNothing, mysteryBag, maxBoard, deadBoard, spinRec, NAMES, RUSH_NAMES, LINES, R, H, CELLS, NSYM, BAG, BASKET, TIERK };

});
def('./fries5-math.js', function(module, exports, require){
// Fries In The Bag 5x4 on the casino server: validates a math (cfg + cal), turns it into a live machine with the same
// surface as math.js (game, summary, cost, play, toBook), and simulates a math for the admin editor.
// cfg = the values the shipped engine had as constants (pay, wild5, weights, tiers) plus the buy prices.
// cal = the shipped cal.json, unchanged in shape. Shapes and ranges live in validate() below.
// There is no solver here: an edited math keeps whatever RTP it lands on, and the editor says so.
'use strict';
const crypto = {createHash: () => ({update(){ return this; }, digest: () => 'demo000000000000'})};   // mathHash only; never used for play
const E = require('./fries5-engine.js');

const TARGET = 0.964;
const MODES = ['BASE', 'SALT', 'CRISPY', 'ORDER', 'LUNCH', 'DINNER', 'MYSTERY', 'BON'];
const LABELS = {BASE: 'Normal', SALT: 'Extra Salt', CRISPY: 'Extra Crispy', ORDER: 'Order Up', LUNCH: 'Lunch Rush', DINNER: 'Dinner Rush', MYSTERY: 'Mystery Bag', BON: 'Bag Or Nothing'};
// the only basket multipliers this game may use (rules file sec 1; 1 = a plain basket). The set is Oz's call: never widen it without him.
const ALLOWED = [1, 2, 3, 4, 5, 10, 15, 20, 25, 50, 75, 100];
// Time's Up (a math with cal.timers) plays the house ladder, which adds x250. FRIES maths keep the set above
const ALLOWED_TIMED = ALLOWED.concat([250]);
const clone = o => JSON.parse(JSON.stringify(o));

// ---------- validation: rebuilds cfg and cal key by key, so nothing unexpected gets stored or reaches the engine ----------
class BadMath extends Error {}
const fail = m => { throw new BadMath(m); };
const num = (v, name, lo, hi) => { if (typeof v !== 'number' || !Number.isFinite(v) || v < lo || v > hi) fail(`${name} must be a number from ${lo} to ${hi} (got ${JSON.stringify(v)})`); return v; };
const int = (v, name, lo, hi) => { num(v, name, lo, hi); if (!Number.isInteger(v)) fail(`${name} must be a whole number (got ${v})`); return v; };
const hundredths = (v, name, lo, hi) => { num(v, name, lo, hi); if (Math.abs(v*100 - Math.round(v*100)) > 1e-6) fail(`${name} can have at most 2 decimals (got ${v})`); return v; };
function weights(a, name, minLen, maxLen){
  if (!Array.isArray(a) || a.length < minLen || a.length > maxLen) fail(`${name} needs ${minLen === maxLen ? minLen : minLen + ' to ' + maxLen} weights`);
  const w = a.map((x, i) => num(x, `${name}[${i}]`, 0, 1e9));
  if (!(w.reduce((s, x) => s + x, 0) > 0)) fail(`${name} needs at least one weight above 0`);
  return w;
}
const obj = (v, name) => { if (!v || typeof v !== 'object' || Array.isArray(v)) fail(`${name} is missing`); return v; };
function tier(t, name, allowed = ALLOWED){
  obj(t, `tier ${name}`);
  if (!Array.isArray(t.v) || !t.v.length || t.v.length > 12) fail(`tier ${name} needs 1 to 12 values`);
  t.v.forEach(x => { if (!allowed.includes(x)) fail(`tier ${name}: x${x} is not an allowed multiplier. Allowed: plain (1), ${allowed.slice(1).map(a => 'x' + a).join(', ')}`); });
  if (new Set(t.v).size !== t.v.length) fail(`tier ${name} lists a value twice`);
  const w = weights(t.w, `tier ${name} weights`, t.v.length, t.v.length);
  return {v: t.v.slice(), w};
}
function validate(cfgIn, calIn){
  const c0 = obj(cfgIn, 'cfg'), k0 = obj(calIn, 'cal');
  if (!Array.isArray(c0.pay) || c0.pay.length !== 8) fail('pay needs 8 symbol rows');
  const pay = c0.pay.map((row, s) => { if (!Array.isArray(row) || row.length !== 3) fail(`pay row ${s} needs 3 values (3, 4, 5 of a kind)`); return row.map((v, i) => hundredths(v, `pay ${E.NAMES[s]} ${i+3}`, 0, 10000)); });
  obj(c0.tiers, 'tiers'); obj(c0.prices, 'prices');
  const timed = k0.timers !== undefined, al = timed ? ALLOWED_TIMED : ALLOWED;
  // Time's Up (cfg.modes): a math may sell only some of the modes (BASE always). Stored only when given, so older versions keep their exact cfg and hash
  let modes = MODES;
  if (c0.modes !== undefined){
    if (!Array.isArray(c0.modes) || !c0.modes.length || c0.modes.some(m => !MODES.includes(m)) || new Set(c0.modes).size !== c0.modes.length || !c0.modes.includes('BASE')) fail(`modes must list BASE and any of ${MODES.join(', ')}, each once`);
    modes = MODES.filter(m => c0.modes.includes(m));
  }
  const cfg = {pay, wild5: hundredths(c0.wild5, 'wild5', 0, 10000), weights: weights(c0.weights, 'symbol weights', 8, 8),
    tiers: {S: tier(c0.tiers.S, 'Small', al), M: tier(c0.tiers.M, 'Medium', al), L: tier(c0.tiers.L, 'Large', al)},
    prices: Object.fromEntries(modes.filter(m => m !== 'BASE').map(m => [m, hundredths(c0.prices[m], `price ${LABELS[m]}`, 0.01, 1e5)]))};
  if (c0.modes !== undefined) cfg.modes = modes.slice();
  // math v7: an own line set (row 0-3 on each of the 5 reels). Stored only when given, so older versions keep their exact cfg and hash
  if (c0.lines !== undefined){
    if (!Array.isArray(c0.lines) || c0.lines.length < 1 || c0.lines.length > 50) fail('lines needs 1 to 50 lines');
    cfg.lines = c0.lines.map((L, i) => { if (!Array.isArray(L) || L.length !== E.R) fail(`line ${i+1} needs ${E.R} rows`); return L.map((h, r) => int(h, `line ${i+1} reel ${r+1}`, 0, E.H - 1)); });
    if (new Set(cfg.lines.map(String)).size !== cfg.lines.length) fail('a line is listed twice');
  }
  obj(k0.rush, 'rush'); obj(k0.stRush, 'stRush'); obj(k0.bon, 'bon'); obj(k0.mystery, 'mystery');
  const rush = {}, stRush = {};
  for (const t of ['1', '2', '3']){ const r = obj(k0.rush[t], 'rush ' + t), n = E.RUSH_NAMES[t];
    rush[t] = {spins: int(r.spins, n + ' spins', 1, 100), tossP: num(r.tossP, n + ' toss rate', 0, 1), tossK: weights(r.tossK, n + ' toss counts', 1, 20), tierW: weights(r.tierW, n + ' tier mix', 3, 3), maxB: int(r.maxB, n + ' max baskets', 1, 20)};
    stRush[t] = num(k0.stRush[t], n + ' stack', -1, 1); }
  const cal = {cap: int(k0.cap, 'cap (hundredths)', 10000, 10000000), pBag: num(k0.pBag, 'Bag rate', 0, 0.5), stBase: num(k0.stBase, 'base stack', -1, 1), saltMul: num(k0.saltMul, 'Extra Salt multiplier', 0, 20), crispMul: num(k0.crispMul, 'Extra Crispy multiplier', 0, 20),
    stOrder: num(k0.stOrder, 'Order Up stack', -1, 1), orderK: weights(k0.orderK, 'Order Up counts', 1, 20), orderTierW: weights(k0.orderTierW, 'Order Up tier mix', 3, 3),
    baseTossP: num(k0.baseTossP, 'base toss rate', 0, 1), baseTossK: weights(k0.baseTossK, 'base toss counts', 1, 20), baseTierW: weights(k0.baseTierW, 'base tier mix', 3, 3),
    stRush, rush, maxB: int(k0.maxB, 'base max baskets', 1, 20),
    bon: {late: num(k0.bon.late, 'Bag Or Nothing Late Night chance', 0, 1), max: num(k0.bon.max, 'Bag Or Nothing max-win chance', 0, 1)},
    mystery: {dinner: num(k0.mystery.dinner, 'Mystery Dinner chance', 0, 1), late: num(k0.mystery.late, 'Mystery Late Night chance', 0, 1)},
    maxBaskets: int(k0.maxBaskets, 'max-win basket count', 1, 20), eventP: num(k0.eventP, "Hank's Big Order chance", 0, 0.01)};
  if (k0.ev && typeof k0.ev === 'object' && typeof k0.ev['3'] === 'number') cal.ev = {3: k0.ev['3']};
  // math v2 lever. Stored only when on, so a math that never used it (v1) keeps its exact cal and hash.
  if (k0.rushFirstToss !== undefined && typeof k0.rushFirstToss !== 'boolean') fail('rushFirstToss must be true or false');
  if (k0.rushFirstToss === true) cal.rushFirstToss = true;
  if (k0.leadWildsFollow !== undefined && typeof k0.leadWildsFollow !== 'boolean') fail('leadWildsFollow must be true or false');
  if (k0.leadWildsFollow === true) cal.leadWildsFollow = true;
  // math v6 lever: lottery Bags fill reels in order from reel 1. Stored only when on, so older versions keep their exact cal and hash
  if (k0.lotteryRun !== undefined && typeof k0.lotteryRun !== 'boolean') fail('lotteryRun must be true or false');
  if (k0.lotteryRun === true) cal.lotteryRun = true;
  // math v9 lever: a rare max-win chance per Order Up / Lunch Rush buy (at most 1 in 10,000). Stored only when given, so older versions keep their exact cal and hash
  if (k0.buyMax !== undefined){
    const b = obj(k0.buyMax, 'buyMax');
    Object.keys(b).forEach(k => { if (k !== 'ORDER' && k !== 'LUNCH') fail(`buyMax only takes ORDER and LUNCH (got ${JSON.stringify(k)})`); });
    cal.buyMax = {};
    for (const m of ['ORDER', 'LUNCH']) if (b[m] !== undefined) cal.buyMax[m] = num(b[m], `${LABELS[m]} max-win chance`, 0, 1e-4);
  }
  // math v10 levers, each stored only when given, so older versions keep their exact cal and hash:
  // buyRush = own Rush settings for the Lunch Rush and Dinner Rush buys (never a Rush a spin lands, Mystery Bag or Bag Or Nothing; spins and max baskets stay the Rush's own)
  // mystery.max = a Mystery Bag max-win chance (at most 1 in 100), played like Bag Or Nothing's max
  if (k0.mystery.max !== undefined) cal.mystery.max = num(k0.mystery.max, 'Mystery max-win chance', 0, 0.01);
  if (k0.buyRush !== undefined){
    const b = obj(k0.buyRush, 'buyRush');
    Object.keys(b).forEach(k => { if (!['1', '2'].includes(k)) fail(`buyRush only takes Rush 1 (Lunch) and 2 (Dinner) (got ${JSON.stringify(k)})`); });
    cal.buyRush = {};
    for (const t of ['1', '2']) if (b[t] !== undefined){ const r = obj(b[t], 'buyRush ' + t), n = 'bought ' + E.RUSH_NAMES[t];
      cal.buyRush[t] = {tossP: num(r.tossP, n + ' toss rate', 0, 1), tossK: weights(r.tossK, n + ' toss counts', 1, 20), tierW: weights(r.tierW, n + ' tier mix', 3, 3), st: num(r.st, n + ' stack', -1, 1)}; }
  }
  // math v12 (cal.bonRush): Bag Or Nothing's Late Night Rush plays its own toss chance, toss counts, tier mix and stack (spins and max baskets stay Late Night's own),
  // so a 1000x lottery can pay often enough without big wins landing more often than Engine allows. Missing = the natural Late Night, as before
  if (k0.bonRush !== undefined){ const r = obj(k0.bonRush, 'bonRush'), n = 'Bag Or Nothing Late Night';
    cal.bonRush = {tossP: num(r.tossP, n + ' toss rate', 0, 1), tossK: weights(r.tossK, n + ' toss counts', 1, 20), tierW: weights(r.tierW, n + ' tier mix', 3, 3), st: num(r.st, n + ' stack', -1, 1)}; }
  // Time's Up math v5 (cal.bonFloor): Bag Or Nothing's Late Night never pays under this (hundredths of the bet). Stored only when given, so older maths keep their exact cal and hash
  if (k0.bonFloor !== undefined) cal.bonFloor = int(k0.bonFloor, 'Bag Or Nothing Late Night floor (hundredths)', 0, 100000000);
  if (k0.flickP !== undefined) cal.flickP = num(k0.flickP, "Hank's plain-basket flick chance", 0, 0.5);
  if (k0.mysteryBonRush !== undefined){ if (typeof k0.mysteryBonRush !== 'boolean') fail('mysteryBonRush must be true or false'); if (k0.mysteryBonRush && !cal.bonRush) fail('mysteryBonRush needs bonRush'); cal.mysteryBonRush = k0.mysteryBonRush; }
  // math v15 (cal.mysteryLate / cal.mysteryDinner): Mystery Bag's Late Night and Dinner Rush play their own settings (optional spins and max baskets,
  // toss chance, toss counts, tier mix, stack). Pays and basket values are untouched. Missing = as before
  for (const [key, n] of [['mysteryLate', 'Mystery Late Night'], ['mysteryDinner', 'Mystery Dinner Rush']]) if (k0[key] !== undefined){ const r = obj(k0[key], key);
    cal[key] = {tossP: num(r.tossP, n + ' toss rate', 0, 1), tossK: weights(r.tossK, n + ' toss counts', 1, 20), tierW: weights(r.tierW, n + ' tier mix', 3, 3), st: num(r.st, n + ' stack', -1, 1)};
    if (r.spins !== undefined) cal[key].spins = Math.round(num(r.spins, n + ' spins', 1, 30));
    if (r.maxB !== undefined) cal[key].maxB = Math.round(num(r.maxB, n + ' max baskets', 1, 20)); }
  // Time's Up levers (cal.timers, cal.openers): every watch in a bonus keeps one value and a spins-left timer per tier; openers land on spin 1.
  // Stored only when given, so FRIES maths keep their exact cal and hash
  if (timed){ const tm = obj(k0.timers, 'timers'); cal.timers = {};
    for (const t of ['1', '2', '3']){ const r = obj(tm[t], 'timers ' + t), n = E.RUSH_NAMES[t] + ' timer';
      cal.timers[t] = {S: int(r.S, n + ' Small', 1, 30), M: int(r.M, n + ' Medium', 1, 30), L: int(r.L, n + ' Large', 1, 30)}; } }
  if (k0.openers !== undefined){ if (!timed) fail('openers needs timers'); const op = obj(k0.openers, 'openers'); cal.openers = {};
    Object.keys(op).forEach(k => { if (!['1', '2', '3'].includes(k)) fail(`openers only takes 1, 2, 3 (got ${JSON.stringify(k)})`); });
    for (const t of ['1', '2', '3']) if (op[t] !== undefined){ const o = obj(op[t], 'openers ' + t), n = E.RUSH_NAMES[t] + ' opener';
      if (!Array.isArray(o.list) || !o.list.length || o.list.length > (o.row ? E.R : 10)) fail(`${n} list needs 1 to ${o.row ? E.R : 10} watches`);
      if (o.row !== undefined && typeof o.row !== 'boolean') fail(n + ' row must be true or false');
      cal.openers[t] = {row: !!o.row, list: o.list.map((w, i) => ({tierW: weights(obj(w, `${n} ${i+1}`).tierW, `${n} ${i+1} tier mix`, 3, 3), timer: int(w.timer, `${n} ${i+1} timer`, 1, 30)}))}; } }
  if (cal.bon.late + cal.bon.max > 1) fail('Bag Or Nothing chances add up to more than 100%');
  if (cal.bonFloor !== undefined && cal.bonFloor > cal.cap) fail('Bag Or Nothing Late Night floor is above the max win');
  if (cal.mystery.dinner + cal.mystery.late + (cal.mystery.max || 0) > 1) fail('Mystery Bag chances add up to more than 100%');
  if (cal.pBag*Math.max(1, cal.saltMul, cal.crispMul) > 1) fail('Bag rate times the Extra Salt / Crispy multiplier is above 100%');
  return {cfg, cal};
}
const mathHash = (cfg, cal) => { const v = validate(cfg, cal); return crypto.createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 16); };

// plays a math on a fixed seed before anything can go live: the special boards have to be buildable and every mode has to run
const modesOf = cfg => cfg.modes || MODES;
function smoke(rules, cal, modes = MODES){
  const g = new E.Game(rules, 424242); g.tlog = [];
  for (let i = 0; i < 20; i++){
    let tries; try { tries = E.maxBoard(g, cal); } catch(e){ fail("the max-win board cannot reach the cap: Loaded Fries pays and Large baskets are too small for this cap"); }
    if (tries > 2000) fail('the max-win board only rarely reaches the cap: raise the Large baskets or Loaded Fries pays, or lower the cap');
  }
  try { for (let i = 0; i < 20; i++) for (const k of [2, 4, 5]) E.deadBoard(g, cal.stBase, k, k === 2); }
  catch(e){ fail('a zero-paying bait board cannot be built with these symbol weights and stacks'); }
  for (const m of modes) for (let i = 0; i < 25; i++) E.playRound(g, cal, m, []);
}

// crypto RNG in the engine's shape: a double in [0, 1), 48 random bits, drawn from a pool so a round costs almost nothing
const POOL = 1024, pool = new Uint32Array(POOL*2); let at = POOL;
function cryptoRng(){ if (at >= POOL){ globalThis.crypto.getRandomValues(pool); at = 0; } const v = (pool[2*at]*65536 + (pool[2*at+1] >>> 16)) / 281474976710656; at++; return v; }

// what the client needs: x bet everywhere, nothing hidden
const x100 = v => v / 100;
function spinOut(s, i){
  const out = Object.assign({}, s, {i, pay: x100(s.pay), rawPay: x100(s.rawPay), total: x100(s.total), lines: s.lines.map(l => Object.assign({}, l, {pay: x100(l.pay), base: x100(l.base)}))});
  return out;
}

// rtp: {MODE: measured rtp} when known, or null. The live game keeps paying whatever the math pays; this is only what /game states.
function prepare(cfgIn, calIn, rtp){
  const {cfg, cal} = validate(cfgIn, calIn), rules = E.rulesOf(cfg);
  smoke(rules, cal, modesOf(cfg));
  const mults = new Set(); for (const k of E.TIERK) cfg.tiers[k].v.forEach((v, i) => { if (cfg.tiers[k].w[i] > 0 && v > 1) mults.add(v); });
  const cost = m => m === 'BASE' ? 1 : cfg.prices[m];
  const game = {name: 'Fries In The Bag 5x4', reels: E.R, rows: E.H,
    symbols: [...E.NAMES.map((name, id) => ({id, name})), {id: E.BAG, name: 'The Bag', scatter: true}, {id: E.BASKET, name: 'Fry Basket', wild: true}],
    lines: rules.lines, pays: cfg.pay, wild5: cfg.wild5, maxWin: cal.cap/100, multipliers: [...mults].sort((a, b) => a - b),
    tiers: Object.fromEntries(E.TIERK.map(k => [k, cfg.tiers[k].v.filter((_, i) => cfg.tiers[k].w[i] > 0)])),
    rush: ['1', '2', '3'].map(t => ({tier: +t, name: E.RUSH_NAMES[t], bags: 2 + +t, spins: cal.rush[t].spins, maxBaskets: cal.rush[t].maxB})), maxBaseBaskets: cal.maxB,
    modes: modesOf(cfg).map(m => ({name: m, label: LABELS[m], cost: cost(m), rtp: rtp && rtp[m] != null ? rtp[m] : null, maxWin: cal.cap/100}))};
  const summary = {target: TARGET, maxWin: cal.cap/100, prices: cfg.prices, rushSpins: ['1', '2', '3'].map(t => cal.rush[t].spins), bagRate: cal.pBag, baseTossRate: cal.baseTossP};
  function play(mode){
    const g = new E.Game(rules, 0, cryptoRng), rec = []; g.tlog = [];
    const r = E.playRound(g, cal, mode, rec);
    return {x: r.x, state: {game: 'fries5', mode, branch: r.branch, rush: r.trig ? {tier: r.trig, name: E.RUSH_NAMES[r.trig], spins: cal.rush[r.trig].spins} : null, event: r.event ? 'BIG_ORDER' : null,
      total: r.x/100, capped: r.x >= cal.cap, spins: rec.map(spinOut)}};
  }
  // same shape math.js gives the server: payoutMultiplier in hundredths of the bet, events = what the client animates
  const toBook = (id, r) => ({id, payoutMultiplier: r.x, events: r.state});
  return {cfg, cal, game, summary, cost, play, toBook};
}

// ---------- simulation for the editor (runs in a worker) ----------
// rounds per mode. Base has by far the widest spread, so most of the budget goes there. The server never runs more than this.
const SIM_PRESETS = {
  quick:    {label: 'Quick: about 20 seconds',    maxMs: 60e3,  plan: {BASE: 3e6,  SALT: 2e6,  CRISPY: 2e6,  ORDER: 3e5, LUNCH: 8e4,  DINNER: 6e4,  MYSTERY: 6e4,  BON: 4e5}},
  standard: {label: 'Standard: about 1.5 minutes', maxMs: 180e3, plan: {BASE: 1.5e7, SALT: 1e7, CRISPY: 1e7, ORDER: 1.5e6, LUNCH: 4e5, DINNER: 3e5, MYSTERY: 3e5, BON: 2e6}},
  deep:     {label: 'Deep: about 6 minutes',       maxMs: 480e3, plan: {BASE: 6e7,  SALT: 4e7,  CRISPY: 4e7,  ORDER: 6e6, LUNCH: 1.6e6, DINNER: 1.2e6, MYSTERY: 1.2e6, BON: 8e6}},
};
function simulate(cfgIn, calIn, {plan, maxMs, seed}, progress){
  const {cfg, cal} = validate(cfgIn, calIn), rules = E.rulesOf(cfg), t0 = Date.now(), end = t0 + maxMs, out = [];
  let stoppedEarly = false;
  const MM = modesOf(cfg);
  MM.forEach((mode, mi) => {
    const N = plan[mode], g = new E.Game(rules, (seed + mi*7919) >>> 0), price = mode === 'BASE' ? 1 : cfg.prices[mode];
    let n = 0, sum = 0, sq = 0, hits = 0, top = 0, capped = 0, event = 0; const trig = [0, 0, 0, 0], branch = {};
    const modeEnd = Date.now() + (end - Date.now())/(MM.length - mi);   // an even share of the time left, so one slow mode can't starve the rest
    let lastPost = Date.now();
    for (; n < N; n++){
      if ((n & 255) === 0){ const now = Date.now(); if (now > modeEnd){ stoppedEarly = true; break; } if (progress && now - lastPost > 500){ lastPost = now; progress(mode, n/N, mi); } }
      const r = E.playRound(g, cal, mode, null), v = r.x/100;
      sum += v; sq += v*v; if (v > 0) hits++; if (v > top) top = v; if (r.x >= cal.cap) capped++; if (r.event) event++; trig[r.trig]++; branch[r.branch] = (branch[r.branch] || 0) + 1;
    }
    const mean = n ? sum/n : 0, sd = n ? Math.sqrt(Math.max(0, sq/n - mean*mean)) : 0, se = n ? sd/Math.sqrt(n)/price : 0, r = mean/price, hw = 1.96*se;
    const status = !n ? 'none' : Math.abs(r - TARGET) > hw ? 'miss' : hw > 0.005 ? 'wide' : 'ok';
    const bonuses = trig[1] + trig[2] + trig[3];
    out.push({mode, label: LABELS[mode], price, n, rtp: r, se, ci95: [r - hw, r + hw], status, hit: n ? hits/n : 0, top, capped, event,
      bonusOneIn: bonuses ? n/bonuses : null, tiers: {lunch: trig[1], dinner: trig[2], late: trig[3]}, branches: branch});
    if (progress) progress(mode, 1, mi);
  });
  return {target: TARGET, seed, ms: Date.now() - t0, stoppedEarly, modes: out, status: out.some(m => m.status === 'miss') ? 'miss' : out.some(m => m.status !== 'ok') ? 'wide' : 'ok'};
}

module.exports = {prepare, validate, mathHash, simulate, BadMath, MODES, LABELS, TARGET, ALLOWED, ALLOWED_TIMED, SIM_PRESETS, clone, modesOf};

});
var F = req('./fries5-math.js');
var DOC = {"ver":6,"cfg":{"pay":[[1.2,2,4],[1.1,1.8,3.5],[1,1.6,3],[1,1.5,2.5],[0.1,0.2,0.5],[0.08,0.15,0.4],[0.06,0.12,0.3],[0.05,0.1,0.25]],"wild5":3,"weights":[10,10,10,10,13,14,16,18],"tiers":{"S":{"v":[1,2,3,4,5],"w":[30,40,30,0,0]},"M":{"v":[5,10,15,20,25,50],"w":[30,26,18,12,9,5]},"L":{"v":[25,50,75,100,250],"w":[40,30,15,10,5]}},"prices":{"SALT":3,"ORDER":200,"LUNCH":100,"DINNER":250,"BON":1000},"lines":[[1,1,1,1,1],[2,2,2,2,2],[0,0,0,0,0],[3,3,3,3,3],[0,1,2,1,0],[3,2,1,2,3],[1,0,0,0,1],[2,3,3,3,2],[1,2,3,2,1],[2,1,0,1,2],[0,1,1,1,0],[3,2,2,2,3],[1,1,0,1,1],[2,2,3,2,2],[0,0,1,0,0],[3,3,2,3,3],[1,1,2,1,1],[2,2,1,2,2],[0,1,0,1,0],[3,2,3,2,3],[1,0,1,0,1],[2,3,2,3,2],[1,2,1,2,1],[2,1,2,1,2],[1,2,2,2,1]],"modes":["BASE","SALT","ORDER","LUNCH","DINNER","BON"]},"cal":{"cap":3333300,"pBag":0.088398,"stBase":0.0647,"saltMul":1.73465,"crispMul":1,"stOrder":0.41193,"orderK":[0,0,0,0,0,0,40,35,25],"orderTierW":[80,19,1],"baseTossP":0.3333333333333333,"baseTossK":[55,45],"baseTierW":[98.95205,1.04795,0],"stRush":{"1":0.19939,"2":0.12421,"3":0.3876},"rush":{"1":{"spins":10,"tossP":0.6,"tossK":[100],"tierW":[85,15,0],"maxB":10},"2":{"spins":12,"tossP":0.45,"tossK":[85,15],"tierW":[65,33,2],"maxB":12},"3":{"spins":14,"tossP":0.6821,"tossK":[70,25,5],"tierW":[35,50,15],"maxB":15}},"maxB":10,"bon":{"late":0.132464,"max":0.005},"mystery":{"dinner":0,"late":0},"maxBaskets":14,"eventP":1.259e-7,"leadWildsFollow":true,"lotteryRun":true,"timers":{"1":{"S":3,"M":2,"L":1},"2":{"S":4,"M":3,"L":2},"3":{"S":5,"M":4,"L":3}},"openers":{"1":{"row":false,"list":[{"tierW":[1,0,0],"timer":2}]},"2":{"row":false,"list":[{"tierW":[1,0,0],"timer":2},{"tierW":[0,1,0],"timer":5}]},"3":{"row":false,"list":[{"tierW":[0,80,20],"timer":5},{"tierW":[0,80,20],"timer":5},{"tierW":[0,80,20],"timer":5}]}},"buyRush":{"1":{"tossP":0.524,"tossK":[100],"tierW":[60,38,2],"st":0.45007},"2":{"tossP":0.429,"tossK":[85,15],"tierW":[84,15,1],"st":0.39985}},"bonRush":{"tossP":0.4384,"tossK":[70,25,5],"tierW":[35,50,15],"st":0.3876},"bonFloor":200000},"statedRtp":0.9601};
var GAME_KEY = "timesup", ORIGIN = "https://demo-rgs.invalid";
var TIMESUP_RTP = 0.9601;
var machine = F.prepare(DOC.cfg, DOC.cal, GAME_KEY === 'timesup'
  ? Object.fromEntries(F.modesOf(DOC.cfg).map(function(m){ return [m, DOC.statedRtp || TIMESUP_RTP]; }))
  : (DOC.statedRtp ? Object.fromEntries(F.MODES.map(function(m){ return [m, DOC.statedRtp]; })) : null));
var API = 1e6;
var LEVELS = [0.01, 0.02, 0.05, 0.1, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20,
  30, 40, 50, 75, 100, 150, 200, 250, 300, 350, 400, 450, 500].map(function(x){ return Math.round(x*API); });
var DEPOSITS = [100, 500, 1000, 5000].map(function(x){ return x*API; }), MAX_BALANCE = 1e6*API;
var START_BALANCE = 100000*API;
var MODES = machine.game.modes.map(function(m){ return m.name; });
var SID = /^[A-Za-z0-9_-]{16,64}$/;
var S = {balance: START_BALANCE, deposited: 0, wagered: 0, won: 0, rounds: 0, best: 0, betID: 0, round: null}, hist = [];
function bal(){ return {amount: S.balance, currency: 'USD'}; }
function remember(row){ hist.push(row); if (hist.length > 100) hist.shift(); }
function handle(p, query, body){
  if (p === '/health') return [200, {ok: true}];
  if (p === '/game') return [200, Object.assign({mathVersion: DOC.ver, game: GAME_KEY}, machine.game, GAME_KEY === 'timesup' ? {name: "Time's Up"} : {})];
  if (p.indexOf('/wallet/') === 0 || p === '/bet/event'){
    var id = String(body.sessionID || ''); if (!SID.test(id)) return err('ERR_IS');
    if (p === '/wallet/name'){ var name = String(body.name || '').replace(/[\u0000-\u001f\u007f<>"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24); S.name = name; return [200, {name: name}]; }
    if (p === '/wallet/authenticate') return [200, {player: {name: S.name || ''}, balance: bal(), config: {minBet: LEVELS[0], maxBet: LEVELS[LEVELS.length-1], stepBet: 10000, defaultBetLevel: API, betLevels: LEVELS, jurisdiction: {}, deposits: DEPOSITS}, round: S.round && S.round.active ? S.round : null}];
    if (p === '/wallet/balance') return [200, {balance: bal()}];
    if (p === '/wallet/history'){
      var lim = Math.max(1, Math.min(100, Math.floor(+body.limit) || 50));
      return [200, {totals: {deposited: S.deposited/API, wagered: S.wagered/API, won: S.won/API, net: (S.won - S.wagered)/API, rounds: S.rounds, best: S.best}, history: hist.slice(-lim).reverse()}];
    }
    if (p === '/wallet/deposit'){
      var amount = +body.amount; if (DEPOSITS.indexOf(amount) < 0) return err('ERR_VAL');
      if (S.balance + amount > MAX_BALANCE) return err('ERR_GLE');
      S.balance += amount; S.deposited += amount; remember({t: Date.now(), type: 'deposit', amount: amount/API, bal: S.balance/API});
      return [200, {balance: bal()}];
    }
    if (p === '/wallet/play'){
      var mode = String(body.mode), amt = +body.amount;
      if (MODES.indexOf(mode) < 0 || LEVELS.indexOf(amt) < 0) return err('ERR_VAL');
      if (S.round && S.round.active) return err('ERR_VAL');
      if (body.cost !== undefined && +body.cost !== machine.cost(mode)) return err('ERR_STALE', 409);
      var cost = Math.round(amt*machine.cost(mode)); if (!(S.balance >= cost)) return err('ERR_IPB');
      var r = machine.play(mode), b = machine.toBook(++S.betID, r);
      var payout = Math.round(b.payoutMultiplier/100*amt);
      S.balance -= cost; S.wagered += cost; S.won += payout; S.rounds++; S.best = Math.max(S.best, b.payoutMultiplier/100);
      S.round = {betID: S.betID, amount: amt, payout: payout, payoutMultiplier: b.payoutMultiplier/100, active: payout > 0, mode: mode, event: null, state: b.events};
      remember({t: Date.now(), type: 'bet', mode: mode, bet: amt/API, cost: cost/API, win: payout/API, mult: b.payoutMultiplier/100, bal: S.balance/API});
      if (!S.round.active){ var o = Object.assign({}, S.round); S.round.state = null; return [200, {balance: bal(), round: o}]; }
      return [200, {balance: bal(), round: S.round}];
    }
    if (p === '/wallet/end-round'){
      if (!S.round || !S.round.active) return err('ERR_VAL');
      S.balance += S.round.payout; S.round.active = false; S.round.state = null; return [200, {balance: bal()}];
    }
    if (p === '/bet/event'){ var ev = String(body.event).slice(0, 32); if (S.round) S.round.event = ev; return [200, {event: ev}]; }
    return err('ERR_VAL');
  }
  return [404, {error: 'NOT_FOUND', code: 'NOT_FOUND', message: 'NOT_FOUND'}];
}
function err(code, status){ return [status || 400, {error: code, code: code, message: code}]; }
var realFetch = window.fetch.bind(window);
window.fetch = function(input, init){
  var url = typeof input === 'string' ? input : (input && input.url) || String(input);
  if (url.indexOf(ORIGIN) !== 0) return realFetch(input, init);
  var u = new URL(url), body = {};
  try { if (init && init.body) body = JSON.parse(init.body) || {}; } catch(e){ body = {}; }
  var signal = init && init.signal;
  if (signal && signal.aborted) return Promise.reject(new DOMException('aborted', 'AbortError'));
  var res;
  try { res = handle(u.pathname, u.searchParams, body); } catch(e){ console.warn('demo RGS', e); res = [500, {error: 'ERR_GEN', code: 'ERR_GEN', message: 'ERR_GEN'}]; }
  return new Promise(function(ok){ setTimeout(function(){ ok(new Response(JSON.stringify(res[1]), {status: res[0], headers: {'content-type': 'application/json'}})); }, 15); });
};
window.DEMO_RGS = {state: S, game: machine.game};
})();
