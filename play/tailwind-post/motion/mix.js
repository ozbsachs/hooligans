// Tailwind Post. Produced sound: the music bed (one Suno track, looped gaplessly) and the shared Hooligans win pack.
// sound.js keeps only small code-made cues (clicks, reel thuds, whirs, tease pulses, trigger and stamp hits, meter calls).
// This file owns everything else: bed, mood shifts, tension, win loop, count loop, tier stingers, max win, count end.
// All files load by plain relative path from assets/sound/ and are decoded into Web Audio buffers. Nothing is fetched cross-origin.
(function(TP) {
  'use strict';
  const BASE = 'assets/sound/';
  const FILES = {
    bed: 'tailwind-post.mp3', winLoop: 'win-loop.mp3', countLoop: 'count-loop.mp3', countEnd: 'count-end.mp3',
    smallWin: 'bells/small-win.mp3', bell: 'bells/bell-hit.mp3', cash: 'bells/cash-register.mp3', coin: 'bells/coin-shower.mp3',
    tick: 'tick.mp3', jackpot: 'bells/jackpot-bell.mp3', cheer: 'bells/crowd-cheer.mp3', depot: 'bells/depot-bell.mp3', chest: 'bells/chest-lock.mp3', champagne: 'bells/champagne-pop.mp3',
    max: 'max-win.mp3', t1: 'tier-1.mp3', t2: 'tier-2.mp3', t3: 'tier-3.mp3', t4: 'tier-4.mp3', t5: 'tier-5.mp3'
  };
  // Levels sit with the bed: stingers a little above it, the win loop about level with it, the count loop under both.
  // bells and whistles (BELLS.md): one gain per file, change levels here
  const BELL = { tick: .5, smallWin: .8, bell: .85, cash: .9, coin: .55, jackpot: .6, cheer: .8, depot: .90, chest: 1.03, champagne: .8 };   // round 3: wins clearly above the bed
  const LADDER = [1, 1.12, 1.26, 1.33, 1.5, 1.68, 1.89, 2];
  const LEVEL = { bed: .5, winLoop: .57, countLoop: .31, countEnd: .7, max: .81, tier: .68 };   // bed unchanged; win bus raised
  const BUS = { win: 1.0, bed: 1.0 };   // BELL, LEVEL and BUS are the whole gain table: per-file gain, per-sound level, then one bus each for wins and the bed
  const qs = new URLSearchParams(location.search);
  const off = qs.get('capture') === '1' || qs.get('mute') === '1';
  let ac, master, winBus, buffers = {}, started = false, muted = false;
  let bed = null, lp = null, landingGain = null, bedGain = null, bedRate = 1, bedKey = '';
  let show = null, sting = null, lastRank = 0;
  const cuts = () => TP.tierCuts || [0, 0, 380, 790, 1210, 1640, 2070, 2500];
  const TARGET = { nice: 1, big: 2, mega: 3, epic: 4, special: 5, stamp: 6, max: 7 };

  function attach(context) {
    if (off || ac === context) return;
    ac = context;
    master = ac.createGain();
    master.gain.value = muted ? 0 : (TP.vol == null ? 1 : TP.vol);
    const lim = ac.createDynamicsCompressor();   // limiter so the louder wins never clip
    lim.threshold.value = -6; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = .003; lim.release.value = .15;
    master.connect(lim).connect(ac.destination);
    winBus = ac.createGain(); winBus.gain.value = BUS.win; winBus.connect(master);   // every win sound goes through this bus; the bed has its own path
    if (!started) { started = true; load(); }
  }
  function load() {
    for (const k in FILES) {
      fetch(BASE + FILES[k]).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
        .then(b => new Promise((res, rej) => ac.decodeAudioData(b, res, rej)))
        .then(buf => { buffers[k] = buf; }).catch(() => { /* a missing file leaves that sound silent, never stalls the game */ });
    }
  }
  function mute(v) {
    muted = !!v;
    if (master && ac) master.gain.setTargetAtTime(muted ? 0 : (TP.vol == null ? 1 : TP.vol), ac.currentTime, .006);
  }
  function volume() { if (master && ac && !muted) master.gain.setTargetAtTime(TP.vol, ac.currentTime, .02); }
  const spinVoices = new Set();
  function trackSpinVoice(src, g, start) {
    const voice = {src, g, start};
    spinVoices.add(voice);
    src.onended = () => spinVoices.delete(voice);
    return voice;
  }
  function holdGain(p, t) {
    if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t);
    else {
      const current = p.value;
      p.cancelScheduledValues(t);
      p.setValueAtTime(current, t);
    }
  }
  function cutSpin() {
    // A skipped show is discarded silently. Calling showLand would play
    // countEnd again on the first frame of the next spin.
    show = null;
    sting = null;
    for (const k in voices) delete voices[k];
    for (const k in loops) delete loops[k];
    tickEnds.length = 0;
    duck = tDuck = bellDuck = 1;
    duckTau = .075;
    if (!ac) return;
    const t = ac.currentTime;
    for (const {src, g, start} of spinVoices) {
      const p = g.gain;
      if (start >= t) {
        // A gain defaults to unity before the first scheduled envelope.
        // Never fade a queued note from that default.
        p.cancelScheduledValues(t);
        p.setValueAtTime(0, t);
      } else {
        holdGain(p, t);
        p.linearRampToValueAtTime(0, t + .007);
      }
      // A source might have ended before its onended task was delivered.
      try { src.stop(start >= t ? t : t + .007); } catch (_) {}
    }
    spinVoices.clear();
    if (landingGain) {
      holdGain(landingGain.gain, t);
      landingGain.gain.linearRampToValueAtTime(1, t + .06);
    }
    if (bedGain) {
      holdGain(bedGain.gain, t);
      bedGain.gain.setTargetAtTime(LEVEL.bed * BUS.bed, t, .075);
    }
  }
  function node(buf, o) {
    const src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = buf; src.loop = !!o.loop; if (o.rate) src.playbackRate.value = o.rate;
    g.gain.setValueAtTime(0, o.t);
    g.gain.linearRampToValueAtTime(o.gain, o.t + (o.fade || .004));
    src.connect(g).connect(o.dest || winBus);
    src.start(o.t);
    return trackSpinVoice(src, g, o.t);
  }
  function stop(h, t, fade) {
    if (!h) return;
    h.g.gain.cancelScheduledValues(t);
    h.g.gain.setValueAtTime(h.g.gain.value, t);
    h.g.gain.linearRampToValueAtTime(0, t + fade);
    try { h.src.stop(t + fade + .02); } catch (_) {}
  }

  // ---------- the bed -------------------------------------------------------
  function startBed(t) {
    if (bed || !buffers.bed) return;
    lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 19000; lp.Q.value = .5;
    bedGain = ac.createGain(); bedGain.gain.setValueAtTime(0, t);
    landingGain = ac.createGain(); lp.connect(landingGain).connect(bedGain).connect(master);
    const src = ac.createBufferSource();
    src.buffer = buffers.bed; src.loop = true;          // decoded buffer, looped on the audio clock: gapless
    src.connect(lp); src.start(t);
    bed = { src };
    bedGain.gain.linearRampToValueAtTime(LEVEL.bed * BUS.bed, t + 1.2);
  }
  // One track, three moods by filter and level only: the music never changes speed or pitch (owner's rule). Locked Hold is darker, Night Mail brighter,
  // Super Night Mail brighter still. The last three Night Mail spins open the filter (tension).
  function moodOf(f) {
    const m = TP.mood || {};
    const tens = f.mode === 'fs' ? (m.tens || 0) : 0;
    if (f.mode === 'hidden') return { key: 'hold', rate: 1, cut: 5200, tens: 0 };
    if (f.mode === 'fs') return { key: (m.sup ? 'super' : 'night') + tens, rate: 1, cut: [9000, 12500, 16500, 20000][tens], tens };
    return { key: 'base', rate: 1, cut: 19000, tens: 0 };
  }
  function bedTarget(f) {
    // where the bed sits unless a win show is ducking it
    const p = f.phase;
    let g = LEVEL.bed;
    if (f.splash) g *= .75;
    else if (p === 'trigger' || p === 'reveal') g *= .5;
    else if (p === 'wipe') g *= .8;
    if (f.mode === 'fs' && TP.mood) g *= 1 + .05 * (TP.mood.tens || 0);
    return g;
  }
  let duck = 1, duckTau = .1, bedAt = 0, bellDuck = 1, tDuck = 1;
  function trigDuck(v, tau) { tDuck = v; if (tau) duckTau = tau; }
  // ---------- bells: one voice per file (a repeat restarts it), plus two looping sounds with a crossfade ------------
  const voices = {}, loops = {};
  function cue(name, rate, gainMul) {
    if (off || !ac || !buffers[name]) return;
    const t = ac.currentTime + .01;
    if (voices[name]) stop(voices[name], t, .03);
    voices[name] = node(buffers[name], { t, gain: (BELL[name] || .5) * (gainMul || 1), rate: rate || 1 });
  }
  // count tick (BELLS.md s3): a short one-shot that may overlap itself, at most 4 live voices; game.js picks the moments and the rate
  const tickEnds = [];
  function tick(rate) {
    if (off || !ac || !buffers.tick) return;
    const t = ac.currentTime + .005;
    for (let i = tickEnds.length - 1; i >= 0; i--) if (tickEnds[i] <= t) tickEnds.splice(i, 1);
    if (tickEnds.length >= 4) return;
    tickEnds.push(t + buffers.tick.duration / (rate || 1));
    node(buffers.tick, { t, gain: BELL.tick, rate: rate || 1, fade: .002 });
  }
  // silent-test meter: taps the win bus and the bed with analysers (side taps, nothing is heard from them)
  let anW = null, anB = null, bufW = null, bufB = null;
  function dbOf(an, buf) {
    an.getFloatTimeDomainData(buf);
    let s = 0, pk = 0;
    for (let i = 0; i < buf.length; i++) { const v = buf[i], a = Math.abs(v); s += v * v; if (a > pk) pk = a; }
    const db = x => x > 1e-6 ? 20 * Math.log10(x) : -120;
    return { rms: db(Math.sqrt(s / buf.length)), peak: db(pk) };
  }
  function meter() {
    if (!ac || !winBus) return null;
    if (!anW) { anW = ac.createAnalyser(); anW.fftSize = 2048; bufW = new Float32Array(2048); winBus.connect(anW); }
    if (!anB && bedGain) { anB = ac.createAnalyser(); anB.fftSize = 2048; bufB = new Float32Array(2048); bedGain.connect(anB); }
    const z = { rms: -120, peak: -120 };
    return { win: dbOf(anW, bufW), bed: anB ? dbOf(anB, bufB) : z };
  }
  const ladder = i => LADDER[Math.max(0, Math.min(LADDER.length - 1, i))];
  function loop(name, on) {
    if (off || !ac) return;
    if (!on) { const l = loops[name]; if (l) { stop(l.cur, ac.currentTime, .25); stop(l.prev, ac.currentTime, .25); delete loops[name]; bellDuckUpdate(); } return; }
    if (loops[name] || !buffers[name]) return;
    const t = ac.currentTime + .01, d = buffers[name].duration;
    loops[name] = { cur: node(buffers[name], { t, gain: BELL[name], fade: .02 }), prev: null, next: t + d - .35, d };
    bellDuckUpdate();
  }
  function loopsFrame(t) {
    for (const k in loops) {
      const l = loops[k];
      if (t >= l.next) {   // two overlapped voices: the old one fades out under the new one
        stop(l.prev, t, .05);
        l.prev = l.cur; stop(l.prev, t, .33);
        l.cur = node(buffers[k], { t, gain: BELL[k], fade: .3 });
        l.next = t + l.d - .35;
      }
    }
  }
  function bellDuckUpdate() {
    const on = !!(loops.jackpot || loops.coin);
    bellDuck = on ? .5 : 1;   // about -6 dB while a jackpot bell or coin shower runs
    duckTau = on ? .15 : .4;
  }
  // Use the audio clock so a skipped reel or a delayed display frame cannot leave the track down.
  function landingDuck(target) {
    if(off || muted || !ac || !landingGain || !buffers.bell) return;
    const t = ac.currentTime, g = landingGain.gain;
    // A full flight already lowers the music. Only add the reduction still needed.
    const floor = Math.min(1, target / Math.max(.01, duck * tDuck * bellDuck));
    if (floor >= 1) return;
    const held = g.value;
    if(g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(t);
    else { g.cancelScheduledValues(t); g.setValueAtTime(held,t); }
    g.linearRampToValueAtTime(floor, t + .014);
    g.setValueAtTime(floor, t + .235);
    g.linearRampToValueAtTime(1, t + .545);
  }
  function bedFrame(f, t) {
    if (!bed) return;
    const m = moodOf(f);
    if (m.key !== bedKey) {
      bedKey = m.key;
      lp.frequency.setTargetAtTime(m.cut, t, .6);
    }
    bedGain.gain.setTargetAtTime(BUS.bed * bedTarget(f) * duck * bellDuck * tDuck, t, duckTau);
  }

  // ---------- the win show (README in win-pack) ------------------------------
  function stinger(r, t, quick) {
    const rank = Math.min(r, 7);
    const buf = rank >= 7 ? buffers.max : buffers['t' + Math.min(5, rank)];
    if (!buf) return;
    if (sting) stop(sting, t, .06);                       // one voice: a new stinger cuts the one before
    sting = node(buf, { t, gain: rank >= 7 ? LEVEL.max : LEVEL.tier * (quick ? .9 : 1), rate: rank === 6 ? 1.05 : 1 });
  }
  function beginShow(f, t, kind) {
    const s = { kind, target: kind === 'win' ? (TARGET[f.tier] || 0) : kind === 'total' ? (f.totalRank || 0) : 0, lead: kind === 'win' ? (f.lead == null ? 400 : f.lead) : 0,
      super: f.rate >= 3.5, started: false, landed: false, rank: 0, loops: {} };
    show = s;
  }
  function showStart(f, t) {
    const s = show;
    s.started = true;
    const hi = s.target >= 2 || s.kind === 'total';
    if (s.super) { duck = hi ? .3 : .45; duckTau = .08; return; }
    if (hi && s.target >= 2) { duck = 0; duckTau = .1; s.loops.win = buffers.winLoop ? node(buffers.winLoop, { t: t + .02, gain: LEVEL.winLoop, loop: true, fade: .25 }) : null; }
    else { duck = .25; duckTau = .07; }                   // a tier 1 win (or a plain total): the bed ducks to 25% over 200 ms
    if (buffers.countLoop) s.loops.count = node(buffers.countLoop, { t, gain: LEVEL.countLoop, loop: true, fade: .08 });
  }
  function showLand(f, t, skipped) {
    const s = show;
    if (!s || s.landed) return;
    s.landed = true;
    const fade = skipped ? .15 : null;
    if (s.loops.count) stop(s.loops.count, t, skipped ? .15 : .06);
    if (s.loops.win) stop(s.loops.win, t, fade || .6);
    if (sting && s.super) { /* super turbo: top stinger already played */ }
    if (buffers.countEnd) node(buffers.countEnd, { t, gain: LEVEL.countEnd });
    duck = 1; duckTau = skipped ? .06 : .27;               // the bed comes back over about 800 ms
  }
  function showFrame(f, t) {
    const s = show;
    if (!s) return;
    if(!s.started && f.t>=(f.cstart||0))showStart(f,t);
    if(!s.started||s.landed)return;
    const r=f.postRank||0;
    if(r>s.rank){
      s.rank=r;
      if(!s.super||r===s.target)stinger(r,t,!!f.skipped||f.rate>=2);
    }
    if(f.t>=f.end||f.skipped)showLand(f,t,!!f.skipped);
  }
  // A scene boundary: anything unfinished is wrapped up the way a skip would.
  function sceneStart(f, t) {
    if (show && !show.landed && show.started) showLand(null, t, true);
    if (show && show.landed && show.loops.win) show.loops.win = null;
    show = null;
    if (!ac) return;
    if (f.phase === 'win' && TARGET[f.tier]) beginShow(f, t, 'win');
    else if (f.phase === 'outro' && f.amount > 0 && !f.noCount && !f.calm) beginShow(f, t, 'total');
    if (!show) { duck = 1; duckTau = .2; }
  }
  function frame(f, t) {
    if (off || !ac) return;
    if (!bed && buffers.bed && f.sound !== false) startBed(t);
    showFrame(f, t);
    loopsFrame(t);
    bedFrame(f, t);
  }
  TP.mix = { cutSpin, trackSpinVoice, volume, trigDuck, landingDuck, cue, tick, meter, loop, ladder, attach, mute, frame, sceneStart, ready: () => !!buffers.bed, buffers: () => Object.keys(buffers), master: () => master ? master.gain.value : null };
})(window.TP = window.TP || {});
