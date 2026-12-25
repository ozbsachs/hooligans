// Tailwind Post. Small code-made cues only: reel start and thuds, whirs, tease pulses, trigger and stamp hits, meter calls,
// the small-win chime. The music bed and the whole win show (win loop, count, tier stingers, max win) are files, see mix.js.
// Live and movie playback dispatch the same score, using seconds on the audio clock.
(function(TP) {
  'use strict';
  const qs = new URLSearchParams(location.search);
  const capture = qs.get('capture') === '1', silent = qs.get('mute') === '1';
  const hook = [62,66,69,71,69], steps = [0,1,2,3.5,5], beat = 60/144;
  const tiers = ['small','nice','big','mega','epic','max'];
  const hz = n => 440 * Math.pow(2,(n-69)/12);
  const score = [];
  let context, instrument, muted = false, launched = false, origin, lastTime=0;
  let phase, previous=-1, played, nextTick, count, chime;
  let synthMaster;
  function volume(){ if(synthMaster&&context&&!muted) synthMaster.gain.setTargetAtTime(.82*TP.vol,context.currentTime,.02); if(TP.mix) TP.mix.volume(); }
  let whir, pulse, heartbeat, seenReels, lastSound=true, resumePending=false;

  // Every source has its own attack, release and stop. No perpetual sources or timers.
  function synth(ac) {
    const bus=ac.createGain(), limiter=ac.createDynamicsCompressor(), master=ac.createGain();
    limiter.threshold.value=-12;
    limiter.knee.value=8;
    limiter.ratio.value=8;
    limiter.attack.value=.003;
    limiter.release.value=.12;
    master.gain.value=.82*(TP.vol==null?1:TP.vol);
    synthMaster=master;
    bus.connect(limiter).connect(master).connect(ac.destination);
    const noise=ac.createBuffer(1, 2*ac.sampleRate, ac.sampleRate);
    const data=noise.getChannelData(0);
    let seed=7927;
    for (let i=0;i<data.length;i++) {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      data[i]=seed/2147483648-1;
    }
    return function voice(t,type,freq,end,duration,level,pan,attack) {
      if(type==='mute') {
        master.gain.setTargetAtTime(freq?0:.82*(TP.vol==null?1:TP.vol),t,.006);
        return;
      }
      const gain=ac.createGain();
      let source, pitch;
      if(type==='noise'){
        source=ac.createBufferSource();
        source.buffer=noise;
        const band=ac.createBiquadFilter();
        band.type='bandpass';
        band.Q.value=.88;
        pitch=band.frequency;
        source.connect(band).connect(gain);
      } else {
        source=ac.createOscillator();
        source.type=type;
        pitch=source.frequency;
        source.connect(gain);
      }
      pitch.setValueAtTime(freq,t);
      if(end!==freq) pitch.exponentialRampToValueAtTime(end,t+duration*.83);
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(level,t+attack);
      gain.gain.exponentialRampToValueAtTime(.00005,t+duration);
      if(pan && ac.createStereoPanner){
        const stereo=ac.createStereoPanner();
        stereo.pan.value=Math.max(-1,Math.min(1,pan));
        gain.connect(stereo).connect(bus);
      } else gain.connect(bus);
      if(type==='noise') source.start(t,(t*17%1)*Math.max(0,source.buffer.duration-duration));
      else source.start(t);
      source.stop(t+duration+.002);
      if (!capture) TP.mix?.trackSpinVoice?.(source, gain, t);
    };
  }
  function send(...event) {
    if(capture) score.push(event);
    else if(instrument) instrument(...event);
  }
  function voice(t,type,freq,end,length,amp,pan=0,attack=.004) {
    send(t,type,freq,end,length,amp,pan,attack);
  }
  function brass(t,n,vol=.094,len=.39,pan=0) {
    const p=hz(n);
    voice(t,'triangle',p,p,len,vol,pan,.009);
    voice(t,'sine',p*2.006,p*2,len*.62,vol*.33,pan,.006);
    voice(t+.065,'sine',p,p,len*.95,vol*.19,-pan);
  }
  function tick(t,n,vol=.039,pan=0) {
    const p=hz(n);
    voice(t,'sine',p,p,.123,vol,pan,.002);
    voice(t,'sine',p*2.45,p*2.45,.057,vol*.36,pan,.0015);
  }
  function thud(t,amp,pan=0) {
    voice(t,'sine',165,49,.23,amp,pan);
    voice(t,'triangle',350,104,.102,amp*.49,pan);
    voice(t,'noise',2300,420,.068,amp*.74,pan,.0015);
  }
  function drop(t) {
    voice(t,'sine',158,38,.84,.235,0,.012);
    voice(t,'triangle',296,79,.44,.076,0);
    voice(t,'noise',3600,440,.53,.064,-.15,.026);
  }
  // v9 F3: Night Mail build. The mood is written by game.js each frame: sup (Super Night Mail),
  // tens (0-3, rises over the last 3 free spins), beat/sting counters fire one-shot cues.
  const mood=()=>TP.mood||(TP.mood={sup:false,tens:0,beat:0,beatTier:0,sting:0});
  let seenBeat=0, seenSting=0, seenTens=0;
  function stampHit(t,i,sup,pan,n) {
    // a stamp thud of its own: wooden knock + paper slap, pitch climbing with the stamp count
    const up=Math.pow(2,Math.min(8,n)/24);
    voice(t,'sine',118*up,41,.3,.2,pan,.003);
    voice(t,'triangle',230*up,70,.12,.082,pan,.002);
    voice(t,'noise',1500,260,.085,.08,pan,.001);
    voice(t+.018,'sine',hz(79+i*2+(n%3)*2),hz(79+i*2+(n%3)*2),.15,.026,-pan,.002);
    if(sup) {
      // Super: a crack of thunder under every stamp
      voice(t,'noise',5200,140,.5,.075,0,.002);
      voice(t,'sawtooth',hz(38),hz(33),.34,.036,0,.004);
      voice(t+.03,'sine',70,32,.55,.13,0,.01);
    }
  }
  function tierRise(t,tier,sup) {
    // the meter reached 3 / 6 / 9: a short climbing call, bigger every tier
    const base=sup?64:62, ns=[0,4,7,12,16].slice(0,2+tier);
    ns.forEach((n,i)=>brass(t+i*.055,base+n+12,.058+tier*.008,i===ns.length-1?.5:.2,(i%2?.2:-.2)));
    thud(t,.1+tier*.02);
  }
  function superSting(t) {
    // Super Night Mail opens with its own sting: a falling storm drone and a rising minor stab
    voice(t,'noise',200,6000,.9,.07,0,.4);
    voice(t,'sawtooth',hz(26),hz(31),1.1,.05,0,.3);
    [50,53,57,62].forEach((n,i)=>brass(t+.5+i*.07,n+12,.07,.9,(i-1.5)*.2));
    thud(t+.5,.17);
    voice(t+.5,'noise',4800,200,.7,.09,0,.002);
  }
  function unlock() {
    if(silent || capture) return;
    try {
      if(!context || context.state==='closed'){
        const AC=window.AudioContext||window.webkitAudioContext;
        if(!AC) return;
        context=new AC({latencyHint:'interactive'});
        instrument=synth(context);
        if(TP.mix) TP.mix.attach(context);
      }
      if(context.state!=='running' && !resumePending){
        resumePending=true;
        context.resume().catch(()=>{}).finally(()=>{resumePending=false;});
      }
    } catch (_) { /* A blocked device should never stall the game. */ }
  }
  function mute(value) {
    const next=!!value;
    if(muted===next || silent) return;
    muted=next;
    if(capture || context) send(capture?lastTime:context.currentTime,'mute',next);
    if(TP.mix) TP.mix.mute(next);
    if(!next && !capture) unlock();
  }

  function start(f,t) {
    const p=f.phase;
    played=new Set(); previous=-1; nextTick=-1; count=0; chime=0;
    whir=pulse=heartbeat=t;
    seenReels=f.reels;
    if(p==='spin') {
      voice(t,'noise',300,2400,.185,.065,-.35,.06);
      voice(t,'triangle',96,324,.19,.046,0,.07);
    } else if(p==='trigger' || p==='reveal') {
      drop(t);
      voice(t,'noise',470,5200,.54,.089,.33,.36);
    } else if(p==='drop') {
      voice(t,'noise',1480,220,.44,.068,.25,.12);
      voice(t,'sine',1120,255,.43,.031,.2,.085);
    } else if(p==='interest') {
      tick(t,88,.062,-.25);
      tick(t+.07,95,.052,.25);
    } else if(p==='intro') {
      brass(t,74,.083,.55,-.12);
      brass(t+.09,81,.073,.64,.12);
    } else if(p==='retrigger') {
      thud(t,.13);
    } else if(p==='wipe') {
      voice(t,'noise',470,3200,.36,.084,-.26,.2);
    }
  }
  function spin(f,t,rate) {
    const reels=f.reels||[];
    let moving=0,anticipating=-1,progress=0,pile=0;
    for(let i=0;i<reels.length;i++){
      const r=reels[i], pan=(i-2)*.225;
      if(f.t>=r.stop){
        if(!played.has(i)){
          played.add(i);
          const at=t+pile*.012;
          thud(at,(rate===4?.076:.139)/(1+.26*pile++),pan);
          voice(at,'triangle',740+i*110,475+i*65,.075,.029,pan);
        }
      } else if(f.t>=r.start){
        moving++;
        if(r.anticStart!=null && f.t>=r.anticStart){
          anticipating=i;
          progress=(f.t-r.anticStart)/Math.max(1,r.stop-r.anticStart);
        }
      }
    }
    if(moving && t>=whir){
      const lift=(5-moving)*64;
      voice(t,'noise',640+lift,1090+lift,.152,.046,Math.sin(t*19)*.23,.034);
      voice(t,'triangle',80+lift*.12,111+lift*.14,.113,.019);
      whir=t+.046;
    }
    if(anticipating>=0){
      if(t>=pulse){
        const p=hz(52+anticipating*2+progress*17);
        voice(t,'sine',p,p*1.11,.19,.026+progress*.039,.28,.032);
        voice(t,'noise',p*2,p*4,.18,.049,.22,.052);
        pulse=t+.049;
      }
      if(anticipating===reels.length-1 && t>=heartbeat){
        voice(t,'sine',110,45,.205,.154);
        voice(t+.119,'sine',95,49,.145,.096);
        heartbeat=t+.465-progress*.14;
      }
    }
  }
  function award(f,t,rate) {
    // Tiered wins and the bonus total are the shared win pack (mix.js). Only small wins, triggers and retriggers are code cues.
    if(f.phase==='win'||f.phase==='outro'||(f.phase==='trigger'&&f.duration>2000)){count=f.count||0;return;}   // seller pass: win sounds are files (mix.js + the bells director in game.js)
    const tier=Math.max(0, tiers.indexOf(f.tier));
    const level=f.phase==='outro'?3:f.phase==='trigger'?2:f.phase==='retrigger'?1:tier;
    const notes=level===0?[69,74]:level===1?[62,66,69,74]:
      hook.concat([74,78,81,86].slice(0,level-1));
    const gap=f.phase==='trigger'?121:f.phase==='retrigger'?139:level>=3?161:130;
    const offset=f.phase==='win' && level>=1?395:0;
    // Respect normalized time and collapse a skipped run to its final note.
    if(f.t>=offset){
      let hit=-1;
      for(let i=0;i<notes.length;i++){
        const at=offset+gap*(steps[i]??(i+1));
        if(previous<at && at<=f.t) hit=i;
      }
      if(hit>=0){
        const final=hit===notes.length-1, n=notes[hit];
        const amp=(.071+level*.009)/Math.sqrt(rate);
        brass(t,n,amp,final?.71:.32,(hit%3-1)*.22);
        if(level>=2){
          if(hit===0) thud(t,.139);
          brass(t+.014,n+12,amp*.55,.31,.22);
          if(final){
            if(level>=3) drop(t);
            brass(t,n-12,.075,.79,-.3);
            tick(t,98,.056,.38);
          }
        }
      }
    }
    if(f.count>count && t>=nextTick){
      tick(t,[86,90,93,95,98][chime++%5],.031,chime%2?.21:-.21);
      nextTick=t+.066;
    }
    count=f.count||0;
  }
  function cutSpin() {
    TP.mix?.cutSpin?.();
    phase = seenReels = undefined;
    previous = -1;
    played = new Set();
    nextTick = -1;
    count = chime = 0;
    // Discard any unrendered meter event from the just-completed turn.
    const m = mood();
    seenBeat = m.beat;
    seenTens = m.tens || 0;
    seenSting = m.sting;
  }
  function frame(f) {
    if(silent || f.silentSettle) return;
    if(origin===undefined) origin=f.now;
    const t=capture?Math.max(0,(f.now-origin)/1000):context?context.currentTime+.009:0;
    lastTime=t;
    if(typeof f.sound==='boolean' && lastSound!==f.sound) {
      lastSound=f.sound;
      mute(!lastSound);
    }
    if(muted || (!capture && (!context || context.state!=='running'))) return;
    const rate=Math.max(1,f.rate||1);
    {
      const m=mood();
      if(m.sting!==seenSting){seenSting=m.sting;if(m.sting&&m.sup)superSting(t);}
      if((m.tens||0)!==seenTens){
        // the last three Night Mail spins: a code-made riser under the bed (the bed itself opens its filter and leans forward in mix.js)
        if((m.tens||0)>seenTens){
          voice(t,'noise',300,6500,1.3,.07,0,.95);
          voice(t,'sawtooth',hz(50+4*m.tens),hz(62+4*m.tens),1.3,.022,0,.9);
        }
        seenTens=m.tens||0;
      }
      if(m.beat!==seenBeat){seenBeat=m.beat;if(m.beat&&m.beatTier)tierRise(t+.2,m.beatTier-1,m.sup);}
    }
    if(f.phase!==phase || f.t<previous || (phase==='spin'&&f.reels!==seenReels)){
      phase=f.phase;
      start(f,t);
      if(TP.mix) TP.mix.sceneStart(f,t);
    }
    if(TP.mix) TP.mix.frame(f,t);
    switch(phase){
      case 'spin': spin(f,t,rate);break;
      case 'trigger':case 'win':case 'outro':case 'retrigger':award(f,t,rate);break;
      case 'drop':
        (f.drops||[]).forEach((_,i)=>{
          if(f.t>=((f.land&&f.land[i]!=null)?f.land[i]:580+i*220) && !played.has(i)){
            played.add(i);
            const pan=(i-1)*.27;
            stampHit(t,i,mood().sup,pan,(mood().chips||0)+i);
          }
        });
        break;
      case 'reveal':
        if(previous<490&&f.t>=490){thud(t,.174);brass(t,59,.106,.8);brass(t,66,.082,.71);}
        break;
      case 'wipe':
        if(previous<350&&f.t>=350)voice(t,'noise',2500,490,.32,.086,.26,.075);
        break;
    }
    previous=f.t;
  }

  // Render only the requested range. The film exporter receives raw PCM16 RIFF as base64.
  async function render(seconds=lastTime+1/30) {
    if(!capture) throw Error('Offline export requires ?capture=1');
    if(!Number.isFinite(seconds)||seconds<=0||seconds>240) throw RangeError('Expected 0–240 seconds');
    const sampleRate=44100, frames=Math.round(seconds*sampleRate);
    const ac=new OfflineAudioContext(2,frames,sampleRate);
    const emit=synth(ac);
    // Short scheduling windows prevent future synth nodes from being processed
    // for thousands of silent quanta before their note-on times.
    const events=score.filter(e=>e[0]<seconds).sort((a,b)=>a[0]-b[0]);
    let i=0, rendered;
    for(let from=0;from<seconds;from+=1){
      const until=from+1;
      const pause=until+0.01<seconds ? ac.suspend(until) : null;
      while(i<events.length && (!pause || events[i][0]<until)) emit(...events[i++]);
      if(!rendered) rendered=ac.startRendering();
      else await ac.resume();
      if(!pause) break;
      await pause;
    }
    const audio=await rendered;
    const bytes=new Uint8Array(44+frames*4), dv=new DataView(bytes.buffer);
    const label=(i,s)=>{for(let k=0;k<s.length;k++)bytes[i+k]=s.charCodeAt(k);};
    const word=(i,v)=>dv.setUint16(i,v,true);
    const dword=(i,v)=>dv.setUint32(i,v,true);
    label(0,'RIFF');dword(4,bytes.length-8);label(8,'WAVEfmt ');dword(16,16);
    word(20,1);word(22,2);dword(24,sampleRate);dword(28,sampleRate*4);
    word(32,4);word(34,16);label(36,'data');dword(40,bytes.length-44);
    for(let c=0;c<2;c++){
      const samples=audio.getChannelData(c);
      for(let i=0;i<frames;i++){
        const fade=Math.min(1,(frames-i)/1323);
        dv.setInt16(44+i*4+c*2,Math.round(Math.max(-1,Math.min(1,samples[i]*fade))*32767),true);
      }
    }
    const chunks=[];
    for(let i=0;i<bytes.length;i+=24576)
      chunks.push(btoa(String.fromCharCode(...bytes.subarray(i,i+24576))));
    return chunks.join('');
  }
  TP.audio={unlock,mute,volume,frame,cutSpin,export:render};
})(window.TP=window.TP||{});
