/* BACKSPIN local playback of the Engine 1.1 catalogue.
   Exact integer hundredths internally. Payouts exposed to the scene in base-bet units. */
(function(root) {
'use strict';
const CFG = typeof module !== 'undefined' && module.exports ? require('./config.js') : root.CFG;
const CAP = Math.round(CFG.maxWinX * 100);                       // 500000 = 5,000x
const LINES = CFG.paylines;                                      // 20 lines, rows zero based
const SYMS = ['h1', 'h2', 'h3', 'h4', 'h5', 'l1', 'l2', 'l3', 'l4', 'l5'];
const PAYS = Object.fromEntries(Object.entries(CFG.pays).map(([id, row]) => [id, row.map(n => Math.round(n * 100))]));
const SCAT = 'scatter', TAPE = 'hidden', WILD = 'wild';

// xoshiro128** seeded through splitmix32, deterministic per seed
function makeRng(seed, state) {
  if (seed == null) seed = (Math.random() * 4294967296) >>> 0;
  let s = seed >>> 0;
  const sm = () => { s = (s + 0x9e3779b9) | 0; let z = s; z = Math.imul(z ^ (z >>> 16), 0x85ebca6b); z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35); return (z ^ (z >>> 16)) >>> 0; };
  let [a,b,c,d] = state || [sm(),sm(),sm(),sm()];
  function next() {
    const x = Math.imul(b, 5), r = Math.imul((x << 7) | (x >>> 25), 9), t = b << 9;
    c ^= a; d ^= b; b ^= c; a ^= d; c ^= t; d = (d << 11) | (d >>> 21);
    return (r >>> 0) / 4294967296;
  }
  next.int = n => Math.floor(next()*n);
  return next;
}
const pick = (rng, n) => Math.floor(rng() * n);
function sampler(ids, weights) {
  let sum = 0; const cum = weights.map(w => (sum += w));
  return rng => { const k = rng() * sum; for (let i = 0; i < cum.length; i++) if (k < cum[i]) return ids[i]; return ids[ids.length - 1]; };
}
const copies = g => g.map(col => col.slice());

function prepare(P) {
  return Object.assign({}, P, {
    plain: sampler(SYMS, P.weights), rec: sampler(SYMS, P.recWeights), drop: sampler(SYMS, P.dropWeights),
    value: sampler(P.tapeValues.map(v => Math.round(v * 100)), P.tapeWeights)
  });
}
function grid(rng, draw, wildRate) {
  const g = [];
  for (let c = 0; c < 5; c++) {
    const col = [draw(rng), draw(rng), draw(rng), draw(rng)];
    if (wildRate && rng() < wildRate) col[pick(rng, 4)] = WILD;
    g.push(col);
  }
  return g;
}
function place(rng, g, id, count) {
  const cols = [0, 1, 2, 3, 4];
  for (let i = 0; i < count; i++) { const c = cols.splice(pick(rng, cols.length), 1)[0]; g[c][pick(rng, 4)] = id; }
}
// Astra's line read: best single combination on the line, Wild substitutes, scatter/tape stop the run.
function match(g, rows, right) {
  let first = WILD, best = 0, count = 0, paidAs;
  for (let k = 0; k < 5; k++) {
    const c = right ? 4 - k : k, s = g[c][rows[c]];
    if (s === TAPE || s === SCAT) break;
    if (s !== WILD) { if (first !== WILD && first !== s) break; first = s; }
    if (k >= 2) { const x = PAYS[first][k - 2]; if (x >= best) { best = x; count = k + 1; paidAs = first; } }
  }
  if (!best) return null;
  const cells = []; for (let k = 0; k < count; k++) { const c = right ? 4 - k : k; cells.push([c, rows[c]]); }
  return { cells, pay: best, symbol: paidAs, count };
}
const sameCells = (a, b) => a.length === b.length && a.every(([c, r]) => b.some(([cc, rr]) => cc === c && rr === r));
// wm: stamped saved Wilds on this board as [reel,row,multiplier] (Final Press only). A win through stamped Wilds
// pays its line value times the SUM of their multipliers (stamps add); a win through none pays x1.
function evaluate(g, route, right, wm) {
  const wins = [];
  for (let k = 0; k < LINES.length; k++) { const w = match(g, LINES[k], false); if (w) { w.line = k + 1; wins.push(w); } }
  if (route) {
    const extra = match(g, route, right);
    if (extra && !wins.some(w => sameCells(w.cells, extra.cells))) { extra.line = 'needle'; extra.dir = right ? 'rtl' : 'ltr'; wins.push(extra); }
  }
  if (wm && wm.length) for (const w of wins) {
    let m = 0; for (const [c, r, x] of wm) if (w.cells.some(([cc, rr]) => cc === c && rr === r)) m += x;
    if (m > 0) { w.base = w.pay; w.mult = m; w.pay = w.base * m; }
  }
  return wins;
}

// Branches: plain (no feature), bonus (3 records), double (4 records), press (5 records, The Final Press), hidden
// (3 tapes), and the explicit cap roads of the buy modes: dropcrown (Soundcheck: a Needle Drop board of crowns),
// flipcrown (Double Drop: the flip board of crowns), vault (Lost Tape: twenty 250x tapes).
const wmOf = step => step.route.map((r, c) => [c, r, step.mults[c]]).filter(x => step.stamps[x[0]] > 0);
function playRound(rng, Q, branch) {
  const steps = []; let paid = 0, capped = false;
  function push(step) {
    if (capped) return false;
    const wins = step.wins || evaluate(step.grid, step.route, step.kind === 'flip', step.mults ? wmOf(step) : null);
    const out = []; let amount = 0;
    for (const w of wins) { const room = CAP - paid - amount; if (room <= 0) break; const x = Math.min(room, w.pay); out.push(x === w.pay ? w : Object.assign({}, w, { pay: x, cut: true })); amount += x; }
    step.wins = out; step.pay = amount; paid += amount; step.total = paid;
    if (paid >= CAP) { capped = true; step.capped = true; }
    steps.push(step); return true;
  }
  let feature = null;
  if (branch === 'press') {
    // THE FINAL PRESS: 5 records. Every reel starts with a saved Wild; each new Wild on a reel during the 8 recording
    // spins adds a x2 stamp to that reel's saved Wild (stamps add: 1 stamp x2, 2 stamps x4, 3 stamps x6...). Then Needle
    // Drop and the mirrored flip board, both with the route through all five saved Wilds.
    feature = 'press';
    const g = grid(rng, Q.plain, Q.baseWild);
    place(rng, g, SCAT, 5);
    const bank = [0, 1, 2, 3, 4].map(() => pick(rng, 4)), stamps = [0, 0, 0, 0, 0];
    push({ kind: 'base', grid: g, records: 5, bank: bank.slice(), stamps: stamps.slice(), left: 8 });
    for (let spin = 1; spin <= 8 && !capped; spin++) {
      const board = grid(rng, Q.rec, Q.pressCapture), stamped = [];
      for (let c = 0; c < 5; c++) { const r = board[c].indexOf(WILD); if (r >= 0) { stamps[c]++; stamped.push([c, r]); } }
      push({ kind: 'record', spin, grid: board, stamped, bank: bank.slice(), stamps: stamps.slice(), left: 8 - spin });
    }
    for (const flip of [false, true]) {
      if (capped) break;
      const before = grid(rng, Q.drop, 0), board = copies(before);
      const route = bank.map((r, c) => { const at = flip ? 3 - r : r; board[c][at] = WILD; return at; });
      push({ kind: flip ? 'flip' : 'drop', before, grid: board, bank: bank.slice(), stamps: stamps.slice(), mults: stamps.map(k => k ? 2 * k : 1), route });
    }
  } else if (branch === 'bonus' || branch === 'double' || branch === 'dropcrown' || branch === 'flipcrown') {
    feature = branch === 'double' || branch === 'flipcrown' ? 'double' : 'bonus';
    const g = grid(rng, Q.plain, Q.baseWild);
    const nScat = feature === 'bonus' ? 3 : 4;   // 5 records now trigger The Final Press
    place(rng, g, SCAT, nScat);
    const bank = [pick(rng, 4), -1, -1, -1, -1];
    push({ kind: 'base', grid: g, records: nScat, bank: bank.slice(), cue: bank[0], left: 8 });
    for (let spin = 1; spin <= 8 && !capped; spin++) {
      const board = grid(rng, Q.rec, Q.capture), saved = [];
      for (let c = 0; c < 5; c++) if (bank[c] < 0) { const r = board[c].indexOf(WILD); if (r >= 0) { bank[c] = r; saved.push([c, r]); } }
      push({ kind: 'record', spin, grid: board, saved, bank: bank.slice(), left: 8 - spin });
    }
    for (const flip of (feature === 'double' ? [false, true] : [false])) {
      if (capped) break;
      const before = branch === 'dropcrown' || (flip && branch === 'flipcrown') ? Array.from({ length: 5 }, () => Array(4).fill('h1')) : grid(rng, Q.drop, 0);
      const board = copies(before);
      const route = bank.map((r, c) => { if (r === -1) return flip ? 2 : 1; const at = flip ? 3 - r : r; board[c][at] = WILD; return at; });
      push({ kind: flip ? 'flip' : 'drop', before, grid: board, bank: bank.slice(), route });
    }
  } else if (branch === 'hidden' || branch === 'vault') {
    // vault: Astra's full-vault road to the cap in the 75x buy. Every tape is a 250x tape and the board fills to
    // 3, 9, 15 and 20 tapes over three respins (each new tape resets the counter, as always).
    feature = 'hidden';
    const vault = branch === 'vault', V = Math.round(Q.tapeValues[Q.tapeValues.length - 1] * 100), tv = () => vault ? V : Q.value(rng);
    const g = grid(rng, Q.plain, Q.baseWild);
    place(rng, g, TAPE, 3);
    const tapes = [], plan = [];
    for (let c = 0; c < 5; c++) for (let r = 0; r < 4; r++) if (g[c][r] === TAPE) tapes.push({ c, r, value: tv() }); else plan.push([c, r]);
    for (let i = plan.length - 1; i > 0; i--) { const j = pick(rng, i + 1); [plan[i], plan[j]] = [plan[j], plan[i]]; }
    const fillTo = [9, 15, 20]; let respin = 0;
    let left = 3;
    push({ kind: 'base', grid: g, tapes: tapes.map(t => [t.c, t.r, t.value]), left });
    let board = g;
    while (left > 0 && !capped) {
      board = copies(board); const start = tapes.length, fresh = [];
      const want = vault ? new Set(plan.slice(0, fillTo[respin++] - 3).map(([c, r]) => c * 4 + r)) : null;
      for (let c = 0; c < 5; c++) for (let r = 0; r < 4; r++) {
        if (board[c][r] === TAPE) continue;
        if (vault ? want.has(c * 4 + r) : rng() < Q.newTape) { board[c][r] = TAPE; const t = { c, r, value: tv() }; tapes.push(t); fresh.push([c, r, t.value]); }
        else board[c][r] = Q.plain(rng);
      }
      left = tapes.length === 20 ? 0 : tapes.length > start ? 3 : left - 1;
      const wins = left ? [] : [{ cells: tapes.map(t => [t.c, t.r]), pay: tapes.reduce((a, t) => a + t.value, 0), symbol: TAPE, line: 'tapes' }];
      push({ kind: 'tape', grid: board, fresh, tapes: tapes.map(t => [t.c, t.r, t.value]), left, wins });
    }
  } else {   // plain: Astra's teasers and the Scratch
    const g = grid(rng, Q.plain, Q.baseWild), base = { kind: 'base', grid: g };
    const mix = rng();
    if (mix < .25) place(rng, g, SCAT, 1); else if (mix < .30) place(rng, g, SCAT, 2);
    else if (mix < .41) place(rng, g, TAPE, 1); else if (mix < .43) place(rng, g, TAPE, 2);
    if (rng() < Q.scratch) {
      const clean = [0, 1, 2, 3, 4].filter(c => !g[c].includes(SCAT) && !g[c].includes(TAPE)), c = clean[pick(rng, clean.length)];
      const before = copies(g); before[c] = [Q.plain(rng), g[c][0], g[c][1], g[c][2]];
      if (before[c].every((s, r) => s === g[c][r])) before[c][0] = g[c][0] === 'l3' ? 'h4' : 'l3';
      base.before = before; base.scratch = c;
    }
    push(base);
  }
  // Floor: a feature round that ends under its floor is topped up by one last step (never past the cap).
  const floor = feature && Q.floors ? Q.floors[feature] || 0 : 0;
  if (floor && !capped && paid < floor) { const gap = floor - paid; paid += gap; steps.push({ kind: 'floor', floor, round: paid - gap, pay: gap, total: paid, wins: [] }); }
  return { total: paid, feature, branch, steps, capped };
}

// Browser presentation. Reuse the original line and tape fields, exposing all money in base units.
function presentWin(w) {
  w.x = w.pay / 100;
  delete w.pay;
  if (w.base != null) w.base /= 100;
  if (w.line === 'needle') w.needle = true;
  return w;
}
function present(result, mode, engineMode, branch, id, cost) {
  let prev;
  for (const s of result.steps) {
    s.total /= 100;
    s.x = s.pay / 100;
    delete s.pay;
    s.wins.forEach(presentWin);
    if (s.tapes) s.tapes = s.tapes.map(([c, r, v]) => ({c, r, value:v/100}));
    if (s.fresh) for (const t of s.fresh) t[2] /= 100;
    if (s.kind === 'drop' || s.kind === 'flip') s.left = 0;
    if (s.kind === 'floor') {
      s.floor /= 100;
      s.round /= 100;
      s.left = 0;
      s.grid = prev.grid;
      if (prev.tapes) s.tapes = prev.tapes;
      if (prev.bank) s.bank = prev.bank;
    }
    prev = s;
  }
  return {...result, total:result.total/100, mode, engineMode, branch, id, cost};
}
const aliases = {base:'BASE', boost:'BOOST', hidden:'LOSTTAPE', buy:'SOUNDCHECK', double:'DOUBLEDROP'};
const {params, catalog} = CFG;
const bytes = typeof atob === 'function'
  ? Uint8Array.from(atob(catalog.states), c => c.charCodeAt(0))
  : Uint8Array.from(Buffer.from(catalog.states, 'base64'));
const states = new DataView(bytes.buffer);
const modes = new Map();
for (const [mode, name] of Object.entries(aliases)) {
  const M = params.modes[name], info = catalog.modes[name];
  const branches = info.branches.map(b => {
    const [play, variant] = b.branch.split(':');
    const Q = prepare({...params.shared, ...params[M.params], ...M.variants?.[variant]});
    return {...b, play, Q};
  });
  modes.set(mode, {...info, name, branches});
}
function lookup(mode) {
  const info = modes.get(mode);
  if (!info) throw new RangeError('Unknown BACKSPIN mode ' + mode);
  return info;
}
// One initial seed per generator job, with the exact stream state indexed every 200 books.
function byId(mode, id) {
  const M = lookup(mode);
  if (!Number.isSafeInteger(id) || id < 1 || id > M.books) throw new RangeError('Bad book id ' + id);
  const b = M.branches.find(item => id < item.firstId + item.books);
  const k = id - b.firstId;
  const offset = 4 * (b.offset + 4 * Math.floor(k / catalog.stride));
  const state = [0,4,8,12].map(n => states.getUint32(offset + n, true));
  const rng = makeRng(0, state);
  let result;
  for (let i = k % catalog.stride; i >= 0; i--) result = playRound(rng, b.Q, b.play);
  return present(result, mode, M.name, b.branch, id, M.cost);
}
// Each equal-weight run is a lossless encoding of consecutive lookup-table rows.
function byTicket(mode, ticket) {
  if (!Number.isSafeInteger(ticket) || ticket < 0 || ticket >= catalog.totalWeight) throw new RangeError('Bad ticket');
  let start = 0;
  for (const r of lookup(mode).runs) {
    if (ticket < r.end) return byId(mode, r.id + Math.floor((ticket - start) / r.weight));
    start = r.end;
  }
  throw new Error('Incomplete lookup table');
}
function drawTicket(rng) {
  // Two 25-bit draws and rejection avoid rounding bias at a trillion-plus ticket count.
  const radix = 33554432;
  for (let i = 0; i < 100; i++) {
    const t = pick(rng, radix) * radix + pick(rng, radix);
    if (t < catalog.totalWeight) return t;
  }
  throw new Error('Invalid random stream');
}
function round(rng, mode = 'base', force) {
  const M = lookup(mode);
  if (!force) return byTicket(mode, drawTicket(rng));
  // Preview only. Even forced rounds are real outcomes of the selected mode.
  const p = M.preview;
  const alias = {max:p.pressmax || p.vault || p.dropcrown || p.flipcrown,
    bigwin:p.big, floor:p.bonusFloor || p.doubleFloor || p.hiddenFloor};
  const id = Object.hasOwn(alias, force) ? alias[force] : p[force];
  if (Number.isSafeInteger(id)) return byId(mode, id);
  throw new RangeError('Preview ' + force + ' unavailable in ' + mode);
}
function credit(step, paid) {
  const actual = [];
  let remaining = CAP-paid, amount = 0;
  for (const win of step.wins) {
    if (!remaining) break;
    const x = Math.min(remaining, Math.round(win.x*100));
    if (x>0) { actual.push({...win,x:x/100}); amount+=x; remaining-=x; }
  }
  step.wins=actual; step.x=amount/100;
  if (!remaining) step.left=0;
  return paid+amount;
}
const M = {makeRng, round, byId, byTicket, credit,
  evaluate:(...args) => evaluate(...args).map(presentWin)};
if (typeof module !== 'undefined' && module.exports) module.exports = M;
else root.MATH = M;
})(typeof window !== 'undefined' ? window : globalThis);



