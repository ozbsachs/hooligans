// BACKSPIN. One stereo music clock, gesture-gated Web Audio and interruptible effects.
(function(TP) {
  'use strict';
  const score = 'audio/BACKSPIN.mp3';
  const lockKeys = [1,2,3,4,5].map(n=>'audio/cues/lock-'+n+'.wav');
  const tune = [66,69,73,71], latches = [66,69,71,73,76];
  const hz = n=>440*2**((n-69)/12);
  const samples = Object.create(null), fx = new Set();
  let ac, master, bus, music, noise, track, loading, waitingLogo=false;
  let muted=false, state='base', lastTick=-1, nextStop=0, started=false;
  let pressAt=null,pressEnds=0,teasingFive=false;
  const available=()=>ac && ac.state!=='closed' && !muted && !document.hidden;
  // File pages cannot use fetch to read adjacent audio. A plain local script supplies
  // the exact same bank that gets inlined before this module in the single-page version.
  function bank(){
    if(window.BACKSPIN_AUDIO) return Promise.resolve(window.BACKSPIN_AUDIO);
    return new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      tag.src='audio/runtime/bank.js';
      tag.onload=()=>{tag.remove();resolve(window.BACKSPIN_AUDIO || {});};
      tag.onerror=()=>{tag.remove();reject(new Error('Missing local audio bank'));};
      document.head.appendChild(tag);
    });
  }
  function decode(uri) {
    const data=atob(uri.slice(uri.indexOf(',')+1)), bytes=new Uint8Array(data.length);
    for(let i=0;i<bytes.length;i++) bytes[i]=data.charCodeAt(i);
    return new Promise((ok,fail)=>ac.decodeAudioData(bytes.buffer,ok,fail));
  }
  function slice(source,a,b,loop) {
    const rate=source.sampleRate, n=Math.round((b-a)*rate), off=Math.round(a*rate);
    const out=ac.createBuffer(source.numberOfChannels,n,rate);
    const ease=Math.round(rate*(loop?.018:.006));
    for(let c=0;c<source.numberOfChannels;c++){
      const src=source.getChannelData(c), dst=out.getChannelData(c);
      dst.set(src.subarray(off,off+n));
      for(let i=0;i<ease;i++){
        const k=(1-Math.cos(Math.PI*i/(ease-1)))*.5;
        // Crossfade the outgoing tail onto the pickup just before beat one.
        // Keep the bar length exact and preserve the first kick.
        if(loop) dst[n-ease+i]=dst[n-ease+i]*(1-k)+src[off-ease+i]*k;
        else {dst[i]*=k;dst[n-i-1]*=k;}
      }
    }
    return out;
  }
  function load() {
    if(loading) return loading;
    loading=bank().then(async map=>{
      const jobs=lockKeys.map(key=>decode(map[key]).then(buf=>samples[key]=buf).catch(()=>{}));
      for(const name of ['scratch','tape']) {
        const uri=map['audio/runtime/'+name+'.wav'];
        if(uri) jobs.push(decode(uri).then(buf=>samples[name]=buf).catch(()=>{}));
      }
      for(const key of ['base','fast','hidden']){
        const uri=map['audio/runtime/'+key+'.mp3'];
        if(uri) jobs.push(decode(uri).then(buf=>{
          if(buf.duration>=16.5) samples[key]=slice(buf,.5,16.5,true);
        }).catch(()=>{}));
      }
      const data=await decode(map[score]);
      if(data.duration<25.99) throw new Error('Incomplete station mix');
      await Promise.all(jobs);
      if(!samples.base) samples.base=slice(data,2,10,true);
      if(!samples.fast) samples.fast=slice(data,14,22,true);
      if(!samples.hidden) samples.hidden=samples.fast;
      samples.logo=slice(data,0,2,false);
      samples.end=slice(data,24,26,false);
      if(!samples.scratch) samples.scratch=slice(data,12.99,13.75,false);
      // Only the mechanical lead-in from each existing ElevenLabs sound.
      samples.lift=slice(samples.scratch,0,.205,false);
      if(samples.tape) samples.die=slice(samples.tape,.124,.265,false);
      if(available()) {
        if(waitingLogo) logo(); else startMusic();
      }
      return true;
    }).catch(()=>{
      if(available() && waitingLogo) fanfare(1);
      waitingLogo=false;
      return false;
    });
    return loading;
  }
  function unlock(){
    if(muted || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return;
    try {
      if(!ac || ac.state==='closed'){
        const Context=window.AudioContext || window.webkitAudioContext;
        if(!Context) return;
        ac=new Context({latencyHint:'interactive'});
        const limiter=ac.createDynamicsCompressor();
        limiter.threshold.value=-8;limiter.ratio.value=8;limiter.knee.value=6;
        limiter.attack.value=.003;limiter.release.value=.12;
        master=ac.createGain();master.gain.value=.80;
        music=ac.createGain();bus=ac.createGain();
        bus.connect(limiter);music.connect(limiter);
        limiter.connect(master).connect(ac.destination);
        noise=ac.createBuffer(1,Math.floor(ac.sampleRate*1.5),ac.sampleRate);
        let s=1271, raw=noise.getChannelData(0);
        for(let i=0;i<raw.length;i++){s=(Math.imul(s,1664525)+1013904223)>>>0;raw[i]=s/2147483648-1;}
        if(!started) document.addEventListener('visibilitychange',gate);
        started=true;
      }
      if(ac.state!=='running') ac.resume().catch(()=>{});
      if(samples.base && !track) startMusic();
      return load();
    } catch (_) { return false; }
  }
  function fade(param,value,time=.024) {
    const t=ac.currentTime;
    if(param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(t);
    else {const v=param.value;param.cancelScheduledValues(t);param.setValueAtTime(v,t);}
    param.linearRampToValueAtTime(value,t+time);
  }
  function stopMusic(duration=.05) {
    if(!track) return;
    const old=track;track=null;
    fade(old.g.gain,0,duration);
    old.source.stop(ac.currentTime+duration+.002);
  }
  function startMusic(delay=0) {
    const key=state==='base'?'base':state==='hidden'?'hidden':'fast';
    if(!available() || !samples[key] || (track && key===track.key && !delay)) return;
    stopMusic(.092);
    const source=ac.createBufferSource(),g=ac.createGain(),now=ac.currentTime+delay;
    source.buffer=samples[key];source.loop=true;source.connect(g).connect(music);
    g.gain.setValueAtTime(0,now);
    g.gain.linearRampToValueAtTime(.48,now+.018);
    source.onended=()=>{source.disconnect();g.disconnect();};
    source.start(now);
    track={source,g,key,now};
  }
  function mode(value) {
    if(!['base','bonus','double','hidden','press'].includes(value))return;
    if(state==='press' && value==='base' && ac && ac.currentTime<pressEnds) cancel();
    state=value;
    if(value!=='base') waitingLogo=false;
    startMusic();
  }
  function gate(){
    if(!ac) return;
    fade(master.gain,available()?.80:0,.012);
    if(!available()) {stopMusic(.022);cancel();}
    else startMusic();
  }
  function mute(value){
    muted=!!value;
    gate();
    if(!muted && started) unlock();
  }
  function effect(source,output,level,pan,time,end,attack,decay) {
    const g=ac.createGain();
    output.connect(g);
    if(pan && ac.createStereoPanner){
      const spread=ac.createStereoPanner();spread.pan.value=pan;
      g.connect(spread).connect(bus);
    } else g.connect(bus);
    g.gain.setValueAtTime(0,time);
    g.gain.linearRampToValueAtTime(level,time+attack);
    if(decay) g.gain.exponentialRampToValueAtTime(.00001,end);
    else {g.gain.setValueAtTime(level,end-.008);g.gain.linearRampToValueAtTime(0,end);}
    const item={source,g};
    fx.add(item);
    source.onended=()=>{fx.delete(item);source.disconnect();g.disconnect();};
    source.start(time);source.stop(end+.001);
  }
  function play(buf,level,pan=0,delay=0,speed=1){
    const source=ac.createBufferSource(),time=(pressAt??ac.currentTime)+delay;
    source.buffer=buf;source.playbackRate.value=speed;
    effect(source,source,level,pan,time,time+buf.duration/speed,.001,false);
  }
  function voice(type,p,q,duration,level,dt=0,pan=0,attack=.004){
    const time=(pressAt??ac.currentTime)+dt;
    let src,out,pitch;
    if(type==='noise'){
      src=ac.createBufferSource();src.buffer=noise;
      src.loop=duration>noise.duration;
      out=ac.createBiquadFilter();out.type='bandpass';out.Q.value=.83;src.connect(out);
      pitch=out.frequency;
    }else{
      src=out=ac.createOscillator();src.type=type;pitch=src.frequency;
    }
    pitch.setValueAtTime(p,time);
    pitch.exponentialRampToValueAtTime(q,time+duration*.86);
    effect(src,out,level,pan,time,time+duration,attack,true);
  }
  function key(n,t,length,level,pan=0){
    const p=hz(n);
    voice('triangle',p*.987,p,length,level,t,pan,.009);
    voice('sine',p*2.007,p*2,length*.65,level*.35,t,pan,.006);
    voice('triangle',p*1.006,p,length*.81,level*.27,t+.028,-pan,.012);
  }
  function impact(level,t=0,pan=0,bassLength=.33) {
    voice('sine',146,43,bassLength,level,t,pan);
    voice('triangle',295,81,.14,level*.35,t,pan);
    voice('noise',3300,530,.075,level*.70,t,pan);
  }
  function duck(dt,level=.37) {
    const p=music.gain,t=ac.currentTime;
    fade(p,level,.03);
    p.setValueAtTime(level,t+dt);
    p.linearRampToValueAtTime(1,t+dt+.19);
  }
  function cancel(){
    waitingLogo=false;pressEnds=0;teasingFive=false;
    if(!ac) return;
    for(const item of fx) {
      fade(item.g.gain,0,.01);
      item.source.stop(ac.currentTime+.012);
    }
    fx.clear();
    fade(music.gain,1,.044);
    if(track && track.now>ac.currentTime+.01) {stopMusic(.01);startMusic();}
  }
  function logo(){
    waitingLogo=false;
    if(!samples.logo) {waitingLogo=true;return;}
    play(samples.logo,.82);startMusic(2);
  }
  function fanfare(tier){
    const notes=tier===0?[66,73]:tune.concat([76,78,81,85].slice(0,tier-1));
    const gap=tier===0?.079:tier>3?.142:.12;
    if(tier>=2) {impact(.26);duck(notes.length*gap+.28,.56);}
    notes.forEach((n,k)=>key(n,k*gap,k===notes.length-1?.62:.29,.115+tier*.012,k%2?.25:-.25));
    if(tier>=3) {
      const at=notes.length*gap;
      if(samples.end)play(samples.end,.70,0,at);
      else [54,57,61,68].forEach(n=>key(n,at,.86,.086));
      if(tier===5) [90,85,81,78,76,73,69,66].forEach((n,i)=>key(n,at+i*.066,.42,.072,i%2?.44:-.44));
    }
  }
  // The Final Press. Use one captured audio-clock origin for each group of
  // hits. Every note goes through the same short release on skip or mute.
  function masterHit(t,power=1) {
    impact(.325*power,t);
    voice('sine',88,46.25,.67,.25*power,t,0,.018);
    voice('triangle',185,92.5,.46,.11*power,t,0,.014);
    voice('noise',5750,560,.39,.122*power,t,-.22,.009);
    if(samples.die)play(samples.die,.42*power,.11,t,.73);
  }
  function pressIntro(){
    // Pluck the needle off, cut to black, then light five consecutive platters.
    const p=music.gain;
    fade(p,.035,.32);
    p.setValueAtTime(.035,pressAt+.86);
    p.linearRampToValueAtTime(.59,pressAt+1.04);
    p.linearRampToValueAtTime(1,pressAt+3.16);
    if(samples.lift)play(samples.lift,.31,-.44,0,.63);
    voice('noise',620,3900,.5,.137,0,-.23,.285);
    voice('triangle',92.5,370,.45,.063,.017,-.2,.245);
    voice('sine',156,41,.365,.16,.068);
    masterHit(.85);
    latches.forEach((n,k)=>{
      const at=1+k*.25, pan=(k-2)*.34;
      if(samples[lockKeys[k]])play(samples[lockKeys[k]],.43,pan,at);
      key(n,at,k===4?.66:.286,.112,pan);
      voice('sine',123,46.25,.188,.17,at,pan*.4);
    });
    [54,61,69,78].forEach((n,k)=>key(n,2.25+.028*k,.80,.076,k%2?.23:-.23));
    return 3.2;
  }
  function stamp(durationMs){
    const length=(durationMs>0?durationMs:1050)/1000;
    const at=.43*length, tail=length-at;
    voice('noise',380,3020,at,.115,0,-.22,at*.82);
    voice('sine',92.5,207,at,.058,0,.15,at*.78);
    // A single die contact shared by all stamped reels on this board.
    impact(.247,at,0,Math.min(.33,tail*.97));
    if(samples.die)play(samples.die,.62,.04,at,1.05);
    voice('triangle',729,385,.108,.098,at);
    key(73,at,tail*.57,.095,-.28);
    key(78,at+tail*.22,tail*.74,.116,.24);
    return length;
  }
  function teaseFive(durationMs){
    const length=Math.max(.24,Math.min(12,(durationMs>0?durationMs:2200)/1000));
    teasingFive=true;
    duck(length-.082,.097);
    voice('noise',167,7590,length*.985,.185,0,0,length*.902);
    voice('triangle',92.5,370,length*.94,.071,0,-.13,length*.79);
    voice('sine',138.59,554.37,length*.84,.044,length*.11,.15,length*.69);
    // Accelerate the two strokes of the heart towards the final reel.
    for(let t=.01;t<length-.214;){
      const z=t/length;
      voice('sine',115,45,.18,.28+.097*z,t);
      voice('triangle',173,62,.105,.089,t,.06);
      voice('sine',89,41,.124,.21,t+.085);
      t+=.471-.242*z;
    }
    return length;
  }
  function pressTotal(){
    duck(3.2,.275);
    masterHit(0,.73);
    tune.forEach((n,i)=>key(n,[0,.375,.625,.845][i],.56,.144,i%2?.27:-.27));
    latches.forEach((n,i)=>key(n,1.14+i*.087,.36,.075,(i-2)*.28));
    if(samples.end)play(samples.end,.71,0,1.59);
    else [54,57,61,68].forEach(n=>key(n,1.59,1.12,.102));
    [78,73,69,66].forEach((n,i)=>key(n,2.02+i*.18,.89,.084,.33-.22*i));
    return 3.6;
  }
  function pressMax(){
    fanfare(5);
    const hit=8*.142;
    masterHit(hit,.70);
    voice('noise',910,6510,hit,.112,0,.15,.93);
    [66,69,73,76,78].forEach((n,k)=>{
      key(n,1.97+k*.088,.42,.079,(k-2)*.275);
    });
    [54,61,69,78].forEach((n,k)=>key(n,2.57,1.22,.083,k%2?.24:-.24));
    duck(3.35,.19);
    return 3.8;
  }
  const pressCues={pressIntro,stamp,tease5:teaseFive,pressTotal,pressMax};
  function cue(name,value=0){
    if(name==='cancel') {cancel();return;}
    if(!available()) return;
    if(Object.prototype.hasOwnProperty.call(pressCues,name)){
      cancel();
      pressAt=ac.currentTime;
      try {pressEnds=pressAt+pressCues[name](value);}
      finally {pressAt=null;}
      return;
    }
    if((name==='stop' && value===4 && teasingFive) || name==='spin') cancel();
    const i=Math.min(4,Math.max(0,value|0)),pan=(i-2)*.21;
    switch(name) {
      case 'logo': logo();break;
      case 'click':key(73,0,.102,.063);break;
      case 'spin':
        nextStop=0;
        voice('noise',280,2700,.24,.113,0,-.16,.075);
        voice('triangle',76,238,.24,.079,0,.18,.06);
        impact(.12);break;
      case 'stop': case 'record': {
        const stamp=name==='record',buf=samples[lockKeys[i]];
        const delay=Math.max(0,nextStop-ac.currentTime);
        nextStop=ac.currentTime+delay+.018;
        impact(stamp?.10:.167,delay,pan);
        if(buf)play(buf,stamp?.47:.345,pan,delay,stamp?1.5:1);
        else key(latches[i]+(stamp?7:0),delay,.33,.15,pan);
        if(stamp)key(latches[i]+12,delay+.084,.34,.085,pan);
        break;
      }
      case 'anticipation':
        duck(.92,.45);
        voice('noise',454,6570,1.15,.18,0,0,.96);
        voice('triangle',110,440,1.06,.068,0,.19,.87);
        [0,.386,.681].forEach(t=>{
          voice('sine',109,47,.23,.31,t);
          voice('sine',95,51,.17,.19,t+.108);
        });break;
      case 'scratch': {
        const seconds=value>=250?value/1000:.85;
        duck(Math.max(.08,seconds-.105),.04);
        if(samples.scratch)play(samples.scratch,.525,0,0,samples.scratch.duration/seconds);
        else {
          voice('noise',528,2800,.18,.21,0,-.2,.04);
          voice('triangle',734,109,.47,.23,.14,.22,.085);
        }
        break;
      }
      case 'flip': {
        const seconds=value>=250?value/1000:1.05;
        duck(seconds-.13,.26);
        if(samples.scratch)play(samples.scratch,.36,.16,0,samples.scratch.duration/seconds);
        [76,73,69,66].forEach((n,k)=>key(n,k*seconds*.18,.195,.123,.24-.16*k));break;
      }
      case 'tape': {
        const seconds=value>=250?value/1000:.61;
        if(samples.tape)play(samples.tape,.69,0,0,samples.tape.duration/seconds);
        else [0,.088].forEach(t=>impact(.16,t));
        key(54,.37*seconds,.35,.117);key(61,.53*seconds,.26,.085);break;
      }
      case 'drop':case 'total':
        duck(.82,.34);
        if(samples.end)play(samples.end,name==='drop'?.85:.69);
        else {impact(.34);[54,57,61,68].forEach(n=>key(n,0,.83,.089));}
        if(name==='total')tune.forEach((n,k)=>key(n,.27+k*.15,.54,.122));
        break;
      case 'bonus':fanfare(2);break;
      case 'win':fanfare(Math.min(5,Math.max(0,value|0)));break;
      case 'tick':
        if(ac.currentTime-lastTick<.056)break;
        lastTick=ac.currentTime;
        key(latches[i]+12,0,.108,.040,pan);break;
    }
  }
  TP.audio={unlock,mute,mode,cue};
})(window.TP=window.TP||{});
