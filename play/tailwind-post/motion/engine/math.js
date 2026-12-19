/* Tailwind Post local outcome logic. The two extra demo buys follow the v1.2
   settings in stake/src/modes.js. Live games receive completed RGS books. */
(function (root) {
  const CFG = (typeof module !== 'undefined' && module.exports) ? require('./config.js') : root.CFG;
  const SYMS = CFG.symbols;
  const IDX = {}; SYMS.forEach((s, i) => IDX[s] = i);
  const SC = IDX.scatter, HI = IDX.hidden, WI = IDX.wild, H1 = IDX.h1;
  const NSYM = SYMS.length;

  function makeRng(seed) {
    let a = (seed == null ? (Math.random() * 4294967296) : seed) >>> 0;
    const f = function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    f.int = n => Math.floor(f() * n);
    return f;
  }

  // Reel weight sets. Base with Priority Dispatch on uses its own set (strips.ante).
  function weights(mode, ante, reel) {
    if (mode === 'base' && ante) return CFG.strips.ante[reel];
    return CFG.strips[mode][reel];
  }
  // cumulative tables, cached: noSpecial bit 1 = no scatter, bit 2 = no hidden
  const tcache = {};
  function table(mode, ante, reel, noSpecial) {
    const key = mode + (ante ? 'A' : '') + reel + (noSpecial || 0);
    let t = tcache[key];
    if (t) return t;
    const w = weights(mode, ante, reel).slice();
    if (noSpecial & 1) w[SC] = 0;
    if (noSpecial & 2) w[HI] = 0;
    let tot = 0; const cum = new Float64Array(w.length);
    for (let i = 0; i < w.length; i++) cum[i] = (tot += w[i]);
    return (tcache[key] = { cum, total: tot, w });
  }
  function resetTables() { for (const k in tcache) delete tcache[k]; }
  function draw(rng, t) {
    const r = rng() * t.total; const c = t.cum;
    for (let i = 0; i < c.length; i++) if (r < c[i]) return i;
    return c.length - 1;
  }

  // grid[reel][row] = symbol index. At most one ticket and one hidden parcel per reel.
  function genGrid(rng, mode, ante, sticky) {
    const g = [];
    for (let r = 0; r < 5; r++) {
      const col = []; let ex = 0;
      for (let k = 0; k < 4; k++) {
        const s = draw(rng, table(mode, ante, r, ex));
        if (s === SC) ex |= 1; else if (s === HI) ex |= 2;
        col.push(s);
      }
      g.push(col);
    }
    if (sticky) for (const [r, k] of sticky) g[r][k] = WI;
    if (mode === 'base') visualMode.set(g, !!ante);
    return g;
  }
  // fill grid cells given pre-placed special cells; others drawn with no scatter / hidden
  function fillGrid(rng, mode, ante, placed) {
    const g = [];
    for (let r = 0; r < 5; r++) {
      const col = [];
      for (let k = 0; k < 4; k++) col.push(placed && placed[r] && placed[r][k] != null ? placed[r][k] : draw(rng, table(mode, ante, r, 3)));
      g.push(col);
    }
    if (mode === 'base') visualMode.set(g, !!ante);
    return g;
  }

  function lineBet(bet) { return bet / CFG.lines; }

  // The two off-window stops use the same weighted reel as visible cells,
  // seeded from the visible strip. This stream never consumes outcome RNG.
  const visualMode = new WeakMap();
  function adjacent(g) {
    if (!visualMode.has(g)) return null;
    const ante = visualMode.get(g);
    let hash = 0x3e374f41, count = 0;
    for (const col of g) for (const symbol of col) {
      hash = Math.imul(hash ^ symbol, 16777619);
      if (symbol === SC) count++;
    }
    if (count !== 2) return null;
    const rng = makeRng(hash);
    for (let col = 0; col < 5; col++) {
      let exclusion = (g[col].includes(SC) ? 1 : 0) | (g[col].includes(HI) ? 2 : 0);
      for (const side of ['top', 'bottom']) {
        const symbol = draw(rng, table('base', ante, col, exclusion));
        if (symbol === SC) return { col, side };
        if (symbol === HI) exclusion |= 2;
      }
    }
    return null;
  }

  const round = n => Math.round(n * 1e8) / 1e8;
  // pay table as flat array: PAY[sym*3 + (count-3)] in line bets; wild pays as CFG.wildPaysAs
  const PAY = new Float64Array(NSYM * 3);
  function buildPays() {
    for (let s = 0; s < NSYM; s++) {
      const name = s === WI ? CFG.wildPaysAs : SYMS[s];
      const p = CFG.pays[name];
      for (let j = 0; j < 3; j++) PAY[s * 3 + j] = p ? p[j] : 0;
    }
  }
  buildPays();
  const LINES = CFG.paylines;
  const stampedBuf = new Uint8Array(20);

  // The legacy scalar argument remains for callers that pass 1.
  function evalGrid(g, bet, legacy = 1, stamps = [], priorWinBetX = 0) {
    if (Array.isArray(legacy)) {
      priorWinBetX = typeof stamps === 'number' ? stamps : 0;
      stamps = legacy;
    }
    const stamped = stampedBuf; stamped.fill(0);
    for (let i = 0; i < stamps.length; i++) {
      const s = stamps[i];
      if (g[s.col][s.row] === WI) stamped[4 * s.col + s.row] = s.mult;
    }
    const wins = [], scatterCells = [];
    let airships = 0, w1 = false, w2 = false, w3 = false, h0 = false, h2 = false, h4 = false;
    for (let col = 0; col < 5; col++) {
      const c = g[col];
      for (let row = 0; row < 4; row++) {
        const symbol = c[row];
        if (symbol === SC) scatterCells.push([col, row]);
        else if (symbol === HI) { if (col === 0) h0 = true; else if (col === 2) h2 = true; else if (col === 4) h4 = true; }
        else if (symbol === WI) { if (col === 1) w1 = true; else if (col === 2) w2 = true; else if (col === 3) w3 = true; }
        else if (symbol === H1) airships++;
      }
    }
    const sc = scatterCells.length;
    const rawScatter = sc >= 3 ? round(CFG.scatterPays[Math.min(sc, 5)] * bet) : 0;
    let hiddenTrigger = null;
    if (sc >= 5) hiddenTrigger = 'five';
    else if (w1 && w2 && w3 && sc >= 2) hiddenTrigger = 'wilds';
    else if (h0 && h2 && h4) hiddenTrigger = 'symbol';

    const fullScreen = airships === 20;
    const lb = bet / CFG.lines;
    const ceiling = round(Math.max(0, CFG.maxWinX - priorWinBetX) * bet);
    let lineTotal = 0, rawTotal = rawScatter;
    for (let line = 0; line < LINES.length; line++) {
      const rows = LINES[line];
      const starts = g[0][rows[0]];
      if (starts === SC || starts === HI) continue;
      let sym = WI, n = 0, sum = 0, bestRaw = -1, bestN = 0, bestSym = 0, bestPay = 0, bestMult = 0;
      for (; n < 5; n++) {
        const id = g[n][rows[n]];
        if (id === SC || id === HI) break;
        if (id === WI) sum += stamped[n * 4 + rows[n]];
        else if (sym === WI) sym = id;
        else if (sym !== id) break;
        if (n < 2) continue;
        const pay = fullScreen && n === 4 ? CFG.maxWinX : PAY[sym * 3 + n - 2];
        const mult = sum || 1;
        const raw = round(pay * lb * mult);
        if (raw >= bestRaw) { bestRaw = raw; bestN = n + 1; bestSym = sym; bestPay = pay; bestMult = mult; }
      }
      if (bestRaw < 0) continue;
      rawTotal = round(rawTotal + bestRaw);
      const amount = Math.min(bestRaw, Math.max(0, round(ceiling - lineTotal)));
      if (amount > 0) {
        const cells = [];
        for (let c = 0; c < bestN; c++) cells.push([c, rows[c]]);
        wins.push({ line, sym: SYMS[bestSym], count: bestN, pay: bestPay, mult: bestMult, raw: bestRaw, amount, cells });
        lineTotal = round(lineTotal + amount);
      }
    }
    const scatterWin = Math.min(rawScatter, Math.max(0, round(ceiling - lineTotal)));
    return {
      wins, lineTotal, scatterCount: sc, scatterCells, scatterWin,
      total: round(lineTotal + scatterWin), rawTotal, capped: rawTotal >= ceiling, fullScreen,
      hiddenTrigger, bonus: !hiddenTrigger && sc >= CFG.freeSpins.scattersToTrigger
    };
  }
  // ---- forced / special grids ----
  function scatterGrid(rng, n, ante) {
    for (let tries = 0; tries < 200; tries++) {
      const reels = [0, 1, 2, 3, 4]; const pick = [];
      while (pick.length < n) pick.push(reels.splice(rng.int(reels.length), 1)[0]);
      const placed = [[], [], [], [], []];
      pick.forEach(r => { placed[r][rng.int(4)] = SC; });
      const g = fillGrid(rng, 'base', ante, placed);
      const e = evalGrid(g, 1, 1);
      if (!e.hiddenTrigger && e.scatterCount === n) return g;
    }
    throw new Error('scatterGrid failed');
  }
  function forced(rng, kind, ante) {
    if (kind === 'bonus') return scatterGrid(rng, 3, ante);
    if (kind === 'hidden') {
      const placed = [[], [], [], [], []];
      [0, 2, 4].forEach(r => placed[r][rng.int(4)] = HI);
      return fillGrid(rng, 'base', ante, placed);
    }
    if (kind === 'tease') {
      // Debug fixture only. Use a seeded outcome with a sampled adjacent ticket.
      return forced(makeRng(240), 'anticipation', ante);
    }
    if (kind === 'max') return Array.from({ length: 5 }, () => Array(4).fill(IDX.h1));
    const tiers = { nice: [5, 20], big: [20, 50], mega: [50, 100], epic: [100, 5000], bigwin: [20, 5000] };
    if (Object.hasOwn(tiers, kind)) {
      const [lo, hi] = tiers[kind];
      // Preferred symbol per tier first, then any paying symbol, row count and length that lands in the tier.
      const pref = { nice: IDX.l1, big: IDX.h2, mega: IDX.h3, epic: IDX.h1, bigwin: IDX.h2 }[kind];
      for (let attempt = 0; attempt < 2000; attempt++) {
        const g = fillGrid(rng, 'base', ante, null);
        const sym = attempt < 300 ? pref : rng.int(10);
        const rows = attempt < 300 ? (kind === 'epic' ? 2 : 1) : 1 + rng.int(2);
        const len = attempt < 300 ? 5 : 3 + rng.int(3);
        for (let c = 0; c < len; c++) for (let r = 0; r < rows; r++) g[c][r] = sym;
        const ev = evalGrid(g, 1);
        if (!ev.hiddenTrigger && !ev.bonus && ev.total >= lo && ev.total < hi) return g;
      }
      throw new Error('No fixture for ' + kind);
    }
    if (kind === 'anticipation') {
      for (let t = 0; t < 200; t++) {
        const placed = [[], [], [], [], []];
        placed[0][rng.int(4)] = SC; placed[1][rng.int(4)] = SC;
        const g = fillGrid(rng, 'base', ante, placed);
        const e = evalGrid(g, 1, 1);
        if (!e.hiddenTrigger && !e.bonus) return g;
      }
    }
    return null;
  }
  const buyModes = Object.freeze({ BONUS: CFG.buyCost, SUPER: 300, HOLD: 505 });
  const superDrops = Object.freeze([0, .92, .08]);
  function buyGrid(rng, mode = 'BONUS') {
    if (mode === 'HOLD') {
      // Match the book generator's exact RNG consumption, including retries.
      let grid;
      do { grid = forced(rng, 'hidden', false); } while (evalGrid(grid, 1).total !== 0);
      return grid;
    }
    const n = rng() < CFG.buyFourScatterChance ? 4 : 3;
    return scatterGrid(rng, n, false);
  }

  function start(spins, baseWinBetX, minAwardX) {
    const capped = baseWinBetX >= CFG.maxWinX;
    return {
      left: capped ? 0 : spins, done: 0, total: 0, baseWinBetX, capped,
      collected: 0, level: 0, sticky: [], stamps: [], minAwardX: minAwardX || 0, topUp: 0
    };
  }
  const fsStart = (baseWinBetX = 0) => start(CFG.freeSpins.spins, baseWinBetX, CFG.freeSpins.minAwardX);
  // State-local so a queued, ordinary Night Mail can never inherit SUPER odds.
  function upgradeRoute(st) {
    st.level = 1;
    st.collected = CFG.freeSpins.checkpoints[0];
    st.superRoute = true;
    if (!st.capped) st.left = 10;
    return st;
  }
  const hiddenStart = (baseWinBetX = 0) => start(CFG.hiddenBonus.spins, baseWinBetX, CFG.hiddenBonus.minAwardX);
  function settle(st, bet, grid, beforeDrop, drops, newSticky, retrig) {
    const priorWinBetX = st.baseWinBetX + st.total / bet;
    const stamps = st.stamps;
    const ev = evalGrid(grid, bet, 1, stamps, priorWinBetX);
    st.done++;
    st.total = round(st.total + ev.total);
    st.capped = ev.capped;
    if (st.capped) retrig = 0;
    st.left = st.capped ? 0 : st.left - 1 + retrig;
    // Minimum award: when the feature ends below its floor, the outro total is raised to the floor
    // (never above what remains under the round cap). The per-spin awards are unchanged.
    let topUp = 0;
    if (!st.left && !st.capped && st.minAwardX > 0) {
      const floor = round(Math.min(st.minAwardX, Math.max(0, CFG.maxWinX - st.baseWinBetX)) * bet);
      if (st.total < floor) { topUp = round(floor - st.total); st.total = floor; st.topUp = topUp; }
    }
    return { grid, beforeDrop, drops, newSticky, stamps, retrig, priorWinBetX, ev, topUp };
  }
  function pick(rng, w) {
    let tot = 0; for (let i = 0; i < w.length; i++) tot += w[i];
    let r = rng() * tot;
    for (let i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return i; }
    return w.length - 1;
  }
  function fsStep(st, rng, bet) {
    if (!st.left) throw new RangeError('Night Mail complete');
    const beforeDrop = genGrid(rng, 'fs', false);
    const grid = beforeDrop.map(col => col.slice());
    const cells = Array.from({ length: 20 }, (_, i) => i);
    const { tiers, checkpoints, retrigger, dropCountWeights, tierWeights } = CFG.freeSpins;
    const drops = [], count = 1 + pick(rng, st.superRoute ? superDrops : dropCountWeights);
    for (let i = 0; i < count; i++) {
      const cell = cells.splice(rng.int(cells.length), 1)[0];
      const col = cell >> 2, row = cell % 4;
      const tier = pick(rng, tierWeights);
      const mult = tiers[Math.max(st.level, tier)];
      drops.push({ col, row, mult });
      grid[col][row] = WI;
    }
    st.stamps = drops;
    st.collected = Math.min(checkpoints[checkpoints.length - 1], st.collected + count);
    let retrig = 0;
    if (st.level < checkpoints.length && st.collected >= checkpoints[st.level]) {
      st.level++;
      retrig = retrigger;
    }
    return settle(st, bet, grid, beforeDrop, drops, [], retrig);
  }
  function hiddenStep(st, rng, bet) {
    if (!st.left) throw new RangeError('Locked Hold complete');
    const grid = genGrid(rng, 'hidden', false, st.sticky);
    const newSticky = [];
    const previous = new Set(st.sticky.map(([c, r]) => 4 * c + r));
    st.stamps = st.stamps.map(({ col, row, mult }) => ({ col, row, mult: mult + 1 }));
    for (let col = 0; col < 5; col++) for (let row = 0; row < 4; row++) {
      if (grid[col][row] !== WI || previous.has(col * 4 + row)) continue;
      newSticky.push([col, row]);
      st.stamps.push({ col, row, mult: 1 });
    }
    st.sticky = st.sticky.concat(newSticky);
    return settle(st, bet, grid, grid, [], newSticky, 0);
  }
  function runFS(rng, bet, x = 0, mode) {
    const st = fsStart(x);
    if (mode === 'SUPER') upgradeRoute(st);
    while (st.left) fsStep(st, rng, bet);
    return st.total;
  }
  function runHidden(rng, bet, x = 0) { const st = hiddenStart(x); while (st.left) hiddenStep(st, rng, bet); return st.total; }

  // One complete paid round (base spin or buy, plus any feature) in multiples of bet. Used by the simulators.
  function playRound(rng, mode) {
    const ante = mode === 'ante' || mode === 'ANTE';
    const buy = mode === 'buy' ? 'BONUS' : mode;
    const g = Object.hasOwn(buyModes, buy) ? buyGrid(rng, buy) : genGrid(rng, 'base', ante, null);
    const ev = evalGrid(g, 1, 1);
    let feature = null, fwin = 0;
    if (ev.hiddenTrigger) { feature = 'hidden'; fwin = runHidden(rng, 1, ev.total); }
    else if (ev.bonus) { feature = 'fs'; fwin = runFS(rng, 1, ev.total, buy); }
    return { base: ev.total, line: ev.lineTotal, scatter: ev.scatterWin, feature, fwin, win: round(ev.total + fwin), trigger: ev.hiddenTrigger };
  }

  const M = { makeRng, genGrid, fillGrid, adjacent, evalGrid, forced, buyModes, buyGrid, upgradeRoute, fsStart, fsStep, hiddenStart, hiddenStep, runFS, runHidden, playRound, resetTables, buildPays, table, IDX, lineBet };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.MATH = M;
})(typeof window !== 'undefined' ? window : globalThis);
