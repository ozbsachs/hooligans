// Lose My Tempura | midnight service. A single stereo clock for the backing
// band, kitchen foley and the five-note call. The replay mix uses the same
// instruments, timing, ducking and mix bus as the gesture-gated live track.
(function(root){
  'use strict';
  // ======================= LEVELS: every gain in the game's audio lives in this one block =======================
  // Linear gains. Each number below multiplies the file's own level (files peak between -0.8 and -9.6 dBFS).
  // Round 1 values are kept in the comments so the before and after can be compared. Raise WINBUS to make every win louder at once.
  const MIX={
    master:.95,        // the whole game (the Sound switch and the volume slider act here)
    music:.78,         // the music bus (before: .78)
    bed:.46,           // the produced bed track on the music bus (round 1: .92, builder: .80). Lowered so wins have room above it
    winBus:2.2,        // every win sound goes through this on top of its own level (round 1: no bus, builder: 1.6)
    duckSmall:.5,      // bed under a Small or Good win, about -6 dB (before: .5 for a tier-1 win, none below)
    duckTier:.32,      // bed under a tier plate, about -10 dB (before: .25 at tier 1, 0 from tier 2)
    duckBells:.5,      // bed under jackpot-bell and coin-shower, about -6 dB, 150 ms down, 400 ms back
    duckIn:.15, duckOut:.4,
    brick:-1.5         // master limiter threshold in dB (before: only a soft -10 dB compressor)
  };
  // Per-file levels (before the win bus). Round 1 in brackets: win-loop .7, count-loop .3, count-end .9, tier-1..5 .8 .8 .85 .85 .9, max .95.
  const LVL={win:.62,ce:.8,t1:1.0,t2:.8,t3:.85,t4:.85,t5:.75,max:.8,
    sw:.72,bh:.75,cr:.72,cs:.55,jb:.65,cc:.8,ah:1.0,cp:.8,tk:.85,   // small-win, bell-hit, cash-register, coin-shower, jackpot-bell, crowd-cheer, air-horn, champagne-pop, tick
    stepBell:.6};     // the quiet bell under each tumble win
  // Service bell uses a dedicated bus. The level is independent of the celebration bells.
  const SERVICE={ring:.92,button:.27,bed:.49,other:.54,attack:.005,hold:.163,release:.22,spacing:.055};
  const PAPER={feed:.30,advance:.24,stamp:.49,knock:.27,cut:.54,drawer:.73,cheer:.63,quick:.36};
  const SHORT=.007, DEBUG=false;
  const LADDER=[1.00,1.12,1.26,1.33,1.50,1.68,1.89,2.00];   // bell-hit pitch ladder
  const hz=n=>440*2**((n-69)/12);
  const call=[74,77,81,79,74], rhythm=[0,2,3,5,8];
  const roots=[38,34,36,33], chords=[[62,65,69,76],[58,65,69,74],[60,64,67,74],[57,64,67,72]];
  // One produced track serves every mode at the original tempo.
  const lift={base:[1,0],rush:[1,1.5],bonus:[1,2.6],meltdown:[1,4]};   // brightness only: the music never changes speed or pitch
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  function fade(param,to,time,duration=.02){
    if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(time);
    else{const v=param.value;param.cancelScheduledValues(time);param.setValueAtTime(v,time);}
    param.linearRampToValueAtTime(to,time+duration);
  }
  function mixer(ac,offline){
    const gain=(out,v=1)=>{const g=ac.createGain();g.gain.value=v;if(out)g.connect(out);return g;};
    const master=gain(ac.destination,offline?MIX.master:0);
    const limiter=ac.createDynamicsCompressor();
    limiter.threshold.value=-10;limiter.ratio.value=8;limiter.knee.value=5;
    limiter.attack.value=.003;limiter.release.value=.13;
    const brick=ac.createDynamicsCompressor();   // hard ceiling so the louder wins never clip
    brick.threshold.value=MIX.brick;brick.ratio.value=20;brick.knee.value=0;brick.attack.value=.001;brick.release.value=.09;
    const safety=ac.createWaveShaper();
    safety.curve=Float32Array.from({length:4097},(_,i)=>{
      const x=i/2048-1,a=Math.abs(x);
      return a<=.72?x:Math.sign(x)*(.72+.24*Math.tanh((a-.72)/.24));
    });
    limiter.connect(brick).connect(safety).connect(master);
    const low=ac.createBiquadFilter();low.type='highpass';low.frequency.value=29;low.Q.value=.55;low.connect(limiter);
    const music=gain(low,MIX.music),bellDip=gain(music),duck=gain(bellDip),fx=gain(low),service=gain(low);
    let effectBus=gain(fx),tension=gain(effectBus),target=duck;
    const voices=new Set(),meters={hits:[]};
    if(DEBUG&&!offline){
      for(const [key,node] of Object.entries({bed:music,bell:service,fx,out:master})){
        const tap=ac.createAnalyser();tap.fftSize=8192;node.connect(tap);meters[key]=tap;
      }
    }
    // Reflections must retire with their spin. A persistent delay line would
    // otherwise keep producing old bell and key tails after a hard stop.
    let room=null;
    function reflections(){
      if(room)return room.send;
      const send=gain(null),out=gain(fx,.13);
      room={send,out};
      for(const [lag,pan,level] of [[.093,-.6,.82],[.173,.6,.56],[.269,-.22,.33]]){
        const delay=ac.createDelay(.4);delay.delayTime.value=lag;
        const filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=3160;
        send.connect(delay).connect(filter);
        const v=gain(out,level);
        if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;filter.connect(p).connect(v);}
        else filter.connect(v);
      }
      return send;
    }
    function priority(t,end){
      for(const [node,level] of [[bellDip,SERVICE.bed],[fx,SERVICE.other]]){
        fade(node.gain,level,t,SERVICE.attack);
        node.gain.setValueAtTime(level,end+SERVICE.hold);
        node.gain.linearRampToValueAtTime(1,end+SERVICE.hold+SERVICE.release);
      }
    }
    const noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
    const raw=noise.getChannelData(0);
    let seed=1271;
    for(let i=0;i<raw.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;raw[i]=seed/2147483648-1;}
    function wave(harmonics){
      const im=Float32Array.from([0,...harmonics]);
      return ac.createPeriodicWave(new Float32Array(im.length),im);
    }
    const pluck=wave([1,.46,.3,.19,.08,.05,.12,.026,.02,.01]);
    const bass=wave([1,.45,.18,.07,.02]);
    const tine=wave([1,.09,.18,.014,.025]);
    const rattler=wave([1,.07,.42,.14,.14,.07,.16]);
    function voice(type,start,end,time,length,level,pan=0,attack=.003,wet=false,hold=0,q=1.15){
      if(!(level>0&&length>0))return;
      let src,out,freq;
      if(type==='noise'){
        src=ac.createBufferSource();src.buffer=noise;src.loop=true;
        out=ac.createBiquadFilter();out.type='bandpass';out.Q.value=q;src.connect(out);
        freq=out.frequency;
      }else{
        src=out=ac.createOscillator();
        if(typeof type==='string')src.type=type;else src.setPeriodicWave(type);
        freq=src.frequency;
      }
      freq.setValueAtTime(start,time);freq.exponentialRampToValueAtTime(end,time+length*.86);
      const v=ac.createGain(),a=v.gain,atk=Math.min(length*.94,Math.max(.0005,attack));
      out.connect(v);a.setValueAtTime(0,time);a.linearRampToValueAtTime(level,time+atk);
      if(hold>0)a.setValueAtTime(level,time+Math.min(length*.95,atk+hold));
      a.exponentialRampToValueAtTime(.00005,time+length);
      if(pan&&ac.createStereoPanner){
        const p=ac.createStereoPanner();p.pan.value=clamp(pan,-1,1);v.connect(p).connect(target);
      }else v.connect(target);
      if(wet)v.connect(reflections());
      if(!offline){
        voices.add(src);
        src.onended=()=>{voices.delete(src);src.disconnect();v.disconnect();};
      }
      if(type==='noise')src.start(time,(time*.711+start*.000124)%1);
      else src.start(time);
      src.stop(time+length+.002);
    }
    function key(n,t,d,v,p=0,strong=false){
      const f=hz(n);
      voice(pluck,f*1.008,f*.999,t,d,v,p,.003,true,.013);
      voice('sine',f*2.012,f*2,t+.004,d*.59,v*.32,p,.002,true);
      if(strong){
        voice('noise',3600,1460,t,.039,v*.38,p,.001);
        voice(tine,f*.998,f,t+.018,d*1.23,v*.36,-p,.008,true);
      }
    }
    function hit(t,level,p=0,d=.28){
      voice('sine',152,49,t,d,level,p,.002);
      voice('triangle',322,86,t,.11,level*.35,p);
      voice('noise',3480,530,t,.074,level*.69,p,.001);
    }
    function wood(t,f,v,p){
      voice(tine,f*1.12,f,t,.084,v,p,.0016);
      voice('noise',f*3.3,f*1.7,t,.053,v*.7,p,.001);
    }
    function bell(t,v=.18,p=0){
      // Five inharmonic modes of the steel dome and its spring-loaded button.
      for(const [m,l,d] of [[1,1,1.12],[1.007,.35,.84],[1.514,.34,.71],[2.63,.31,.48],[4.14,.17,.27]]){
        voice('sine',1174.66*m,1173.1*m,t+.014,d,v*l,p,.0018,true);
      }
      wood(t,545,.083,p);voice('noise',4320,1800,t+.011,.053,.096,p,.001);
    }
    let lastTick=-1,streak=0;
    // The band is no longer made here: the bed is one produced track (see the file layer below). Kept as a no-op so render() still runs.
    function advance(){}
    function hush(time,length,level){
      const p=duck.gain;
      fade(p,level,time,.027);
      p.setValueAtTime(level,time+length);
      p.linearRampToValueAtTime(1,time+length+.175);
    }
    function release(time){
      fade(tension.gain,0,time,.014);
      tension=gain(effectBus);
    }
    function cancel(time){
      fade(effectBus.gain,0,time,SHORT);
      effectBus=gain(fx);tension=gain(effectBus);
      fade(duck.gain,1,time,.065);
      if(room){fade(room.out.gain,0,time,SHORT);room=null;}
      for(const src of voices)try{src.stop(time+SHORT);}catch{}
      voices.clear();lastTick=-1;
    }
    function cut(time){
      cancel(time);
      fade(bellDip.gain,1,time,.029);fade(fx.gain,1,time,.023);
    }
    function motif(t,tier,poster=false,up=0){
      const stepTime=poster?.105:clamp(.108-.007*tier,.068,.1);
      const pwr=poster?.153:.126+.012*tier;
      const melody=(tier===0?[74,81]:tier===1?[74,77,81]:call).map(n=>n+up);
      melody.forEach((n,k)=>{
        const at=t+rhythm[k]*stepTime;
        key(n,at,k===melody.length-1?.74:.43,pwr,k%2?.2:-.2,true);
        if(tier>=3)key(n-12,at+.015,.58,.08,-.12);
      });
      const end=t+(rhythm[melody.length-1]+1)*stepTime;
      if(tier>=2){
        hit(t,.23+.022*tier);hush(t,.75+(tier-2)*.29,.39);
        [50,57,65,74].forEach((n,k)=>key(n,end+.014*k,.88,.084,(k-1.5)*.24));
      }
      if(tier>=3){
        const roll=[74,77,81,84,86,89,93,98].slice(0,tier===3?4:tier===4?6:8);
        roll.forEach((n,i)=>key(n,end+.108+i*.076,.44,.099,(i%2?.44:-.44)));
      }
      if(tier>=4){
        hit(end+.56,.39);voice('noise',6330,1170,end+.56,.72,.13,.27,.018);
        [50,62,69,77,81].forEach((n,i)=>key(n,end+.56+i*.023,1.14,.104,(i-2)*.2,true));
      }
      if(tier===5){
        bell(end+.98,.132,.1);
        [93,89,86,81,77,74,69,62].forEach((n,i)=>key(n,end+1.06+i*.071,.5,.109,.42-i*.12));
        hit(end+1.62,.37);hush(t,2.38,.21);
      }
    }
    function event(name,value=0,t=ac.currentTime){
      if(name==='mode')return;
      if(name==='cancel'){cancel(t);return;}
      const lane=clamp(value|0,0,5),pan=(lane-2.5)*.17;
      target=effectBus;
      switch(name){
        case 'logo':motif(t,2,true);break;
        case 'click':wood(t,934,.078,.04);key(81,t+.012,.112,.055);break;
        case 'spin':
          streak=0;release(t);
          voice('noise',280,3290,t,.364,.156,-.19,.163);
          voice('triangle',73,272,t,.29,.073,.16,.081);
          hit(t,.169);
          for(let j=0;j<7;j++)wood(t+.043*j,481+j*43,.029,-.4+j*.126);
          break;
        case 'stop':
          release(t);
          hit(t,.225,pan,.24);wood(t+.011,488+lane*71,.112,pan);
          key([62,65,67,69,72,74][lane],t+.012,.183,.071,pan);
          break;
        case 'bell':bell(t,.175,pan*.67);break;
        case 'anticipation':{
          release(t);target=tension;
          const last=lane===5,d=last?.935:.643;
          hush(t,d-.035,last?.19:.45);
          voice('noise',410,6860,t,d,.194,pan,d*.85);
          voice('triangle',118+lane*17,374+lane*34,t,d,.068,pan*.7,d*.81);
          voice('sine',220,880,t+.036,d*.86,.046,-.16,d*.74);
          if(last)for(const dt of [.012,.365,.651]){
            voice('sine',123,44,t+dt,.214,.373);
            voice('triangle',173,61,t+dt,.118,.112);
            voice('sine',89,42,t+dt+.089,.151,.258);
          }
          break;
        }
        case 'print':
          for(let i=0;i<11;i++){
            const at=t+.011+i*.041+(i%3)*.004;
            wood(at,i%2?1320:940,.083,-.17+i*.03);
            voice('noise',2350+130*(i%3),1180,at,.043,.134,.079,.001);
            voice(rattler,221+21*(i%3),170,at,.054,.055,0,.001);
          }
          voice('noise',470,1890,t,.475,.07,-.13,.033,false,.35);
          wood(t+.459,602,.14,0);key(86,t+.489,.245,.079,.16);
          break;
        case 'tear':
          for(let j=0;j<17;j++){
            const at=t+.013*j+.028*Math.sin(j*.19),p=-.5+j*.063;
            voice('noise',3200+(j*1281)%2600,940+(j*617)%1200,at,.047,.145+(j%4)*.022,p,.0009,false,.004,.73);
            if(j%2)voice('noise',930,400,at,.056,.11,p,.001);
          }
          voice('noise',710,3870,t,.254,.126,0,.046,false,.113,.7);break;
        case 'slap':
          hit(t,.42,0,.42);
          voice('noise',3120,560,t,.171,.38,0,.001,false,.015,.61);
          voice('sine',107,46,t,.49,.23);
          wood(t+.038,428,.168,.19);break;
        case 'clear':
          for(let j=0;j<10;j++){
            const at=t+j*.016,p=((j*37)%11-5)*.116;
            voice('noise',3400+j*230,1960,at,.078,.108,p,.001);
            if(j%2===0)wood(at,1070+j*118,.051,p);
          }
          voice('noise',1360,4750,t,.23,.141,.13,.031);
          break;
        case 'fall':
          for(let i=0;i<6;i++){const at=t+.026*i;wood(at,683-56*i,.078,i*.16-.4);hit(at,.087,i*.16-.4,.169);}
          break;
        case 'drop':
          release(t);hush(t,.78,.145);hit(t,.42,0,.5);
          voice('sine',135,32,t,.97,.39,0,.006,false,.21);
          voice('noise',6400,750,t,.85,.17,-.15,.009);break;
        case 'bonus':
          release(t);motif(t,3,true);
          for(const [i,n] of [50,53,57,55,50].entries())key(n,t+rhythm[i]*.105,.68,.11,i%2?.26:-.26);
          break;
        case 'win':break;   // every win sound is a file now (see stepWin and the win show)
        case 'tick':
          if(t-lastTick<.051)break;
          lastTick=t;key([81,84,86,89,93,96][lane],t,.104,.047,pan);
          break;
      }
    }
    return {event,advance,master,low,duck,fx,service,priority,cut,voices,meters};
  }
  let ac,live,rec,modeName='base',files=null,volume=1;
  let muted=new URLSearchParams(root.location.search).get('mute')==='1';
  function available(){return !!ac&&!muted&&!document.hidden&&ac.state!=='closed';}
  function gate(){
    if(!live)return;
    const on=available(),now=ac.currentTime;
    fade(live.master.gain,on?MIX.master*volume*volume:0,now,.022);
    if(!on)cut();
  }

  // ---- Produced sound: one music bed, the shared win pack and the bells pack, loaded from files next to index.html (plain relative paths). ----
  const SRC={bed:'sound/lose-my-tempura.mp3',win:'sound/win-loop.mp3',ce:'sound/count-end.mp3',
    t1:'sound/tier-1.mp3',t2:'sound/tier-2.mp3',t3:'sound/tier-3.mp3',t4:'sound/tier-4.mp3',t5:'sound/tier-5.mp3',max:'sound/max-win.mp3',tk:'sound/tick.mp3',
    sw:'sound/bells/small-win.mp3',bh:'sound/bells/bell-hit.mp3',cr:'sound/bells/cash-register.mp3',cs:'sound/bells/coin-shower.mp3',
    jb:'sound/bells/jackpot-bell.mp3',cc:'sound/bells/crowd-cheer.mp3',ah:'sound/bells/air-horn.mp3',cp:'sound/bells/champagne-pop.mp3'};
  const buf={},sndLog=[];
  function filesInit(){
    // Every win sound goes through winBus (louder than the music bus); the bed has its own path through the music bus.
    const out=ac.createGain();out.gain.value=MIX.winBus;out.connect(live.fx);
    const bedGain=ac.createGain(),shelf=ac.createBiquadFilter();
    shelf.type='highshelf';shelf.frequency.value=3200;shelf.gain.value=0;
    shelf.connect(bedGain);bedGain.connect(live.duck);
    files={out,bedGain,shelf,bed:null,sw:null,last:null,loaded:false,ladder:0,jb:null,tick:-1,
      voices:new Set(),serial:0,contact:-1,previous:null,waiting:[]};
    Promise.all(Object.entries(SRC).map(async([k,u])=>{
      try{
        const r=await fetch(u);if(!r.ok)throw Error(r.status);
        buf[k]=await ac.decodeAudioData(await r.arrayBuffer());
        if(k==='bh')for(const hit of files.waiting.splice(0)){
          if(ac.currentTime-hit.start<.35&&available())serviceBell(hit.col);
        }
      }
      catch(e){console.warn('sound file not loaded: '+u);}
    })).then(()=>{files.loaded=true;bedStart();});
  }
  function bedStart(){
    if(!files||files.bed||!buf.bed)return;
    const src=ac.createBufferSource();src.buffer=buf.bed;src.loop=true;   // decoded once, looped as a buffer: no gap, never re-timed
    files.shelf.gain.value=(lift[modeName]||lift.base)[1];
    const g=ac.createGain();g.gain.value=MIX.bed;src.connect(g).connect(files.shelf);
    src.start();files.bed={src,g};sndLog.push(['bed',+ac.currentTime.toFixed(2)]);
  }
  function bedMode(){
    if(!files)return;
    files.shelf.gain.setTargetAtTime((lift[modeName]||lift.base)[1],ac.currentTime,.12);
  }
  function bedLevel(to,time){
    if(!files)return;
    fade(files.bedGain.gain,to,ac.currentTime,Math.max(.01,time));
  }
  // Every recording is stoppable, including delayed cheers and short feed clicks.
  function play(key,o={}){
    if(!files||!buf[key]||!available())return null;
    const src=ac.createBufferSource();src.buffer=buf[key];src.loop=!!o.loop;if(o.rate)src.playbackRate.value=o.rate;
    const g=ac.createGain(),when=ac.currentTime+.003+(o.delay||0),top=o.gain??(LVL[key]*(o.level??1));
    const handle={src,g,key,when,until:Infinity};
    if(o.fadeIn){g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(top,when+o.fadeIn);}else g.gain.value=top;
    if(o.trim){
      const [hold,tail]=o.trim;
      g.gain.setValueAtTime(top,when+hold);
      g.gain.linearRampToValueAtTime(0,when+hold+tail);
      handle.until=when+hold+tail+.001;
    }
    src.connect(g);
    const dest=o.bus||files.out;
    if(o.pan&&ac.createStereoPanner){
      const pan=ac.createStereoPanner();pan.pan.value=o.pan;g.connect(pan).connect(dest);
    }else g.connect(dest);
    files.voices.add(handle);
    src.onended=()=>{files.voices.delete(handle);src.disconnect();g.disconnect();};
    src.start(when,o.offset||0);
    if(Number.isFinite(handle.until))src.stop(handle.until);
    sndLog.push([key,+when.toFixed(3),+(o.rate||1).toFixed(2)]);
    if(sndLog.length>4096)sndLog.splice(0,1024);
    return handle;
  }
  function stop(h,time=.1,at=ac.currentTime){
    if(!h)return;
    try{
      const end=h.when>at?at:at+time;
      if(h.until<=end)return;
      fade(h.g.gain,0,at,end-at);h.src.stop(end);h.until=end;
    }catch(e){}
  }
  function cut(){
    if(!live||!files)return;
    const now=ac.currentTime;
    live.cut(now);
    for(const handle of files.voices)stop(handle,SHORT,now);
    files.voices.clear();files.sw=files.last=files.jb=files.previous=null;
    files.tick=files.contact=-1;files.serial=0;files.waiting.length=0;
    bedLevel(1,.028);
  }
  function quickBank(){play('ce',{gain:PAPER.quick,trim:[.056,.072]});}
  // The transient in bell-hit.mp3 starts 72 ms into the file. Start it on
  // contact. Preserve the pan of the reel and pitch by order of arrival.
  function serviceBell(col){
    if(!files)return;
    const now=ac.currentTime;
    if(!buf.bh){
      if(!files.loaded&&files.waiting.length<6)files.waiting.push({col,start:now});
      return;
    }
    const i=Math.min(files.serial++,5),rate=LADDER[i],pan=(col-2.5)*.102;
    const when=Math.max(now+.003,files.contact+SERVICE.spacing),delay=when-now-.003;
    live.priority(now,when);
    if(files.previous)stop(files.previous,.069,when);
    files.previous=play('bh',{offset:.072,rate,delay,pan,bus:live.service,gain:SERVICE.ring,fadeIn:.002,trim:[.26,.19]});
    play('tk',{rate:.89+.04*i,delay,pan,bus:live.service,gain:SERVICE.button,trim:[.019,.021]});
    files.contact=when;
    if(DEBUG){
      const list=live.meters.hits;
      list.push({t:files.previous?.when??when,rate,col});if(list.length>1024)list.splice(0,256);
    }
  }
  const bell=(n,lvl=1)=>play('bh',{offset:.072,fadeIn:.002,rate:LADDER[Math.min(Math.max(0,n|0),LADDER.length-1)],level:lvl});
  // ---- The win show (BELLS.md section 3). Tiers here: 1 NICE, 2 BIG, 3 MEGA, 4 EPIC, 5 FEAST, 6 BANQUET, 7 MAX. FEAST and BANQUET share tier-5.mp3; MAX plays max-win.mp3. ----
  function stinger(t){
    const sw=files.sw;if(!sw||t<1)return;
    stop(files.last,.04);
    files.last=play(t>=7?'max':'t'+Math.min(5,t),{rate:t===6?1.05:1,offset:t>=7?.075:0,
      level:sw.speed>=2?.66:.86,trim:sw.speed>=2?[.18,.14]:undefined});
  }
  // Under the moving paper, use the short mechanical transient at the
  // start of the recorded tick, followed by its higher return stroke.
  function advancePaper(sw,rate=1){
    const pan=sw.feed++%2?.11:-.11;
    play('tk',{rate:clamp(rate,.75,1.58),level:PAPER.feed,pan,trim:[.02,.009]});
    if(sw.speed===0&&sw.feed%3===0)
      play('tk',{offset:.04,rate:.89,level:PAPER.advance,pan:-pan,delay:.028,trim:[.013,.01]});
  }
  function stamp(sw){
    if(ac.currentTime-sw.stamp<.155)return;
    sw.stamp=ac.currentTime;
    play('cp',{level:PAPER.stamp,trim:[.092,.14]});
    play('ce',{level:PAPER.knock,rate:.78,trim:[.046,.055]});
  }
  function coinOn(){
    const sw=files.sw;if(!sw||sw.coin)return;
    sw.coin=play('cs',{loop:true,fadeIn:.2});
  }
  function loopOn(){
    const sw=files.sw;if(!sw||sw.loop)return;
    bedLevel(0,.3);sw.loop=play('win',{loop:true,fadeIn:.25});
  }
  // band: '' for a tier win, 'tiny' | 'small' | 'good' for a win under the first tier, 'total' for a bonus total with no tier.
  function winStart(t0,tf,speed=0,band=''){
    if(!files||!live)return;
    winStop(true);
    const sw=files.sw={t:t0,tf,speed,landed:false,loop:null,coin:null,band,j:0,feed:0,stamp:-1,jump:-1};
    files.tick=-1;
    if(band==='tiny'){play('sw',{rate:.9});return;}
    if(speed>=2){bedLevel(MIX.duckTier,.15);if(tf>=1)stinger(tf);else play('sw');return;}   // super turbo: one hit, no loops
    if(band==='small'){bedLevel(MIX.duckSmall,MIX.duckIn);play('sw');return;}
    if(band==='good'){bedLevel(MIX.duckSmall,MIX.duckIn);bell(0);return;}
    if(band==='total'&&t0<1){bedLevel(MIX.duckSmall,MIX.duckIn);coinOn();return;}
    if(t0>=2)loopOn();else bedLevel(MIX.duckTier,MIX.duckIn);
    if(t0>=2||band==='total')coinOn();
    stinger(t0);
  }
  // The number jumped to its mark: one bell, a step higher than the last.
  function winJump(){
    const sw=files&&files.sw;if(!sw||sw.speed>=2)return;
    sw.j++;
    if(sw.band==='tiny'||sw.band==='small')return;   // Tiny and Small have their own single sound; the bell comes with the land
    if(ac.currentTime-sw.jump<.08)return;
    sw.jump=ac.currentTime;
    if(sw.band==='good')bell(2);else{
      bell(sw.j,.64);
      play('cr',{offset:.208,rate:1.12,level:PAPER.advance,trim:[.058,.044]});
    }
  }
  function winTick(rate=1){
    const sw=files&&files.sw;if(!sw||sw.speed>=2||sw.band==='tiny'||sw.band==='small')return;
    const now=ac.currentTime;if(now-files.tick<.045)return;files.tick=now;
    advancePaper(sw,rate);
  }
  // The plate slammed down on a new tier: its stinger and the champagne pop.
  function winTier(t){
    const sw=files&&files.sw;if(!sw||sw.landed||sw.speed>=2||t<sw.t)return;
    // NICE is already on screen from zero. Stamp its 5x mark without restarting the lead-in.
    if(t===sw.t){stamp(sw);return;}
    sw.t=t;if(t>=2){loopOn();coinOn();}stinger(t);stamp(sw);
  }
  function winLand(skip=false){
    const sw=files&&files.sw;if(!sw||sw.landed)return;
    sw.landed=true;
    if(skip){cut();quickBank();return;}
    const fast=sw.speed>=2,recentStamp=ac.currentTime-sw.stamp<.35;
    stop(sw.coin,sw.speed?.08:.28);
    if(sw.band==='tiny'){bedLevel(1,.18);return;}
    // Let the tier impact carry the finish when the last count is very short.
    if(recentStamp)play('cr',{offset:.208,rate:1.12,level:PAPER.advance,trim:[.058,.044]});
    else if(sw.band==='small')bell(0);
    else{
      if(!fast&&sw.band!=='good')stamp(sw);
      play('cr',{offset:.103,level:PAPER.drawer,delay:.047,trim:fast?[.10,.085]:[.42,.18]});
      if(sw.band!=='good')play('ce',{level:PAPER.cut,trim:fast?[.09,.075]:undefined});
    }
    if(!fast&&!recentStamp&&(sw.tf>=3||(sw.band==='total'&&sw.tf>=1)))
      play('cc',{offset:.58,level:PAPER.cheer,delay:.12,fadeIn:.04,trim:sw.speed?[.26,.16]:[.7,.37]});
    if(sw.loop)stop(sw.loop,sw.speed?.13:.37);
    bedLevel(1,sw.speed?.25:MIX.duckOut*1.25);
  }
  function winStop(quiet=false){
    const sw=files&&files.sw;if(!sw)return;
    if(!sw.landed){stop(sw.coin,.15);stop(sw.loop,.15);bedLevel(1,.3);}
    stop(files.last,quiet?.15:1);files.sw=null;
  }
  // A quiet bell under each tumble win, a step higher every tumble (S5).
  function stepWin(n){if(files)bell(n,LVL.stepBell/LVL.bh);}
  // A bonus event (print, ticket, retrigger): one bell a step higher than the last this round.
  function ladder(reset){if(!files)return;if(reset){files.ladder=0;return;}bell(files.ladder++);}
  // ---- The bonus trigger as a jackpot (BELLS.md section 4) ----
  function trigStart(){
    if(!files)return;
    stop(files.jb,.05);bedLevel(MIX.duckBells,MIX.duckIn);
    files.jb=play('jb',{loop:true});
  }
  function trigBell(n){if(files)bell(n);}
  function trigSlam(){
    if(!files)return;
    play('ah');play('cc',{delay:.42,fadeIn:.033,trim:[1.15,.48]});
  }
  function trigStop(){
    if(!files)return;
    stop(files.jb,.2);files.jb=null;bedLevel(1,MIX.duckOut);
  }
  // The slider's feedback: one bell at the new level.
  function blip(){if(files&&available())bell(1,.9);}
  function volumeSet(v){
    volume=Math.max(0,Math.min(1,+v||0));gate();
  }
  function unlock(){
    if(muted)return false;
    if(!ac||ac.state==='closed'){
      const Context=root.AudioContext||root.webkitAudioContext;
      if(!Context)return false;
      ac=new Context({latencyHint:'interactive'});
      live=mixer(ac,false);filesInit();gate();
    }
    if(ac.state!=='running')ac.resume().catch(()=>{});
    return true;
  }
  function mute(v){muted=!!v;gate();if(!muted&&ac)unlock();}
  function mode(v){
    if(!Object.hasOwn(lift,v)||v===modeName)return;
    modeName=v;bedMode();
  }
  function cue(name,value=0){
    if(!available())return;
    if(name==='spin'){files.serial=0;files.contact=-1;files.waiting.length=0;}
    if(name==='bell'){serviceBell(value);return;}
    live.event(name,value,ac.currentTime+.003);
  }
  function cancel(){if(live)live.event('cancel',0,ac.currentTime);}


















  document.addEventListener('visibilitychange',gate);
  root.Score={unlock,mute,mode,cue,cancel,cut,quickBank,winStart,winJump,winTick,winTier,winLand,winStop,stepWin,ladder,trigStart,trigBell,trigSlam,trigStop,blip,volume:volumeSet,decoded:()=>Object.keys(buf).length};


})(window);
