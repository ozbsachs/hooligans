/* Tailwind Post · math v2 display rules, labels and animation timing. */
(function (root) {
  const CFG = {
    names: {
      game: 'TAILWIND POST',
      bonus: 'NIGHT MAIL',
      ante: 'PRIORITY DISPATCH',
      hidden: 'LOCKED HOLD',
      studio: 'HOOLIGANS STUDIOS',
      bigWin: 'BIG WIN',
      megaWin: 'MEGA WIN',
      scatter: 'AIRSHIP TICKET',
      wild: 'WILD COURIER'
    },
    // Lettering: Lilita One, bundled (motion/LilitaOne-latin.woff2, OFL).
    font: { family: "'Lilita One', 'Arial Black', Impact, sans-serif" },   // Stake build: bundled motion/LilitaOne-latin.woff2 only
    palette: {
      textTop: '#fff6d6', textBottom: '#ffc83a', outline: '#2a1b35', shadow: 'rgba(20,10,30,0.65)',
      gold: '#ffc23a', goldDark: '#c9701f', cream: '#fff2c4', teal: '#1f8f95', tealDark: '#124a57',
      labelBalance: '#5fe3d6', labelBet: '#ffd25a', labelWin: '#ff8a4a', white: '#ffffff', red: '#e5503a',
      dim: 'rgba(8,12,24,0.72)'
    },
    stage: { land: [1920, 1080], port: [1080, 1920] },

    bets: [],


    lines: 20,
    anteCost: 3,             // ante on: bet costs 3x; Night Mail about 1 in 100, richer reels, more Locked Hold
    buyCost: 100,            // bonus buy price in x bet (disabled while ante is on)

    bigWinX: 20, megaWinX: 50, popWinX: 5, epicWinX: 100, maxWinX: 5000, specialWinX: 250, stampWinX: 1000,

    // 20 fixed paylines, row index (0 = top) for reels 1..5
    paylines: [
      [0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[3,3,3,3,3],
      [0,1,2,1,0],[3,2,1,2,3],[1,0,0,0,1],[2,3,3,3,2],
      [0,1,1,1,0],[3,2,2,2,3],[1,2,2,2,1],[2,1,1,1,2],
      [0,1,0,1,0],[3,2,3,2,3],[1,0,1,0,1],[2,3,2,3,2],
      [1,2,3,2,1],[2,1,0,1,2],[0,1,2,3,3],[3,2,1,0,0]
    ],

    symbols: ['h1','h2','h3','h4','h5','l1','l2','l3','l4','l5','wild','scatter','hidden'],
    symbolLabels: { h1:'AIRSHIP', h2:'GOGGLES', h3:'COMPASS', h4:'SATCHEL', h5:'PARCEL', l1:'A', l2:'K', l3:'Q', l4:'J', l5:'10', wild:'WILD', scatter:'SCATTER', hidden:'LOCKED PARCEL' },
    // pays for 3 / 4 / 5 of a kind, in multiples of the LINE bet (total bet / 20)
    pays: {
      h1: [65, 260, 4000], h2: [52, 195, 780], h3: [39, 130, 520], h4: [26, 104, 390], h5: [26, 78, 325],
      l1: [15, 40, 100], l2: [14, 36, 90], l3: [12, 32, 80], l4: [10, 28, 70], l5: [10, 28, 70]
    },
    wildPaysAs: 'h1',
    scatterPays: { 3: 2, 4: 10, 5: 50 },   // x TOTAL bet, anywhere

    freeSpins: { spins: 10, retrigger: 2, scattersToTrigger: 3,
      tiers: [2,3,5,10], checkpoints: [3,6,9],


      minAwardX: 0,
      rule: 'Each spin drops 1–3 wilds. Stamps add on each winning line. At 3, 6 and 9 stamps, raise the minimum stamp and gain two spins.' },
    hiddenBonus: { spins: 8, minAwardX: 30,       // Locked Hold always pays at least 30x bet
      rule: 'Wilds lock at x1 and gain +1 each following spin. Their values add on each winning line. Pays at least 30x.' },






































    // All timings in ms; speed in reel cells per second. turbo = half, super = reels stop together.
    timings: {
      normal: { startGap: 80, stopGap: 180, minSpin: 600, speed: 30, bounce: 140, squash: 200, overshoot: 0.07, antic: 900, anticSlow: 0.55,
                sweep: 300, pop: 350, hold: 1100, rollMin: 600, rollPerX: 70, rollMax: 4200, gapFS: 700, gapAuto: 600, slamStop: 30 },
      turbo:  { startGap: 40, stopGap: 90, minSpin: 300, speed: 52, bounce: 70, squash: 100, overshoot: 0.07, antic: 450, anticSlow: 0.6,
                sweep: 150, pop: 175, hold: 550, rollMin: 300, rollPerX: 35, rollMax: 2100, gapFS: 350, gapAuto: 300, slamStop: 15 },
      super:  { startGap: 0, stopGap: 0, minSpin: 130, speed: 80, bounce: 60, squash: 80, overshoot: 0.06, antic: 0, anticSlow: 1,
                sweep: 90, pop: 120, hold: 250, rollMin: 150, rollPerX: 12, rollMax: 900, gapFS: 150, gapAuto: 150, slamStop: 0 }
    },
    autoplayCounts: [10, 25, 50, 100],

    // idle detail motion for symbols (detail layer): rot = degrees swing about pivot, bob = px, pulse = scale, fade = alpha
    detailAnim: {
      h1: { type: 'rot', amp: 7, period: 1.6, pivot: 'center' },
      h2: { type: 'fade', amp: 0.45, period: 1.8, bob: 2 },
      h3: { type: 'rot', amp: 14, period: 1.2, pivot: 'center' },
      h4: { type: 'bob', amp: 3, period: 1.5 },
      h5: { type: 'pulse', amp: 0.12, period: 1.3, pivot: 'center' },
      wild: { type: 'fade', amp: 0.5, period: 1.4, bob: 2 },
      scatter: { type: 'bob', amp: 4, period: 1.7, rot: 3 },
      hidden: { type: 'rot', amp: 9, period: 2.0, pivot: 'top' }
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = CFG; else root.CFG = CFG;
})(typeof window !== 'undefined' ? window : globalThis);



