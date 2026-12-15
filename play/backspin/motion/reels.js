/* BACKSPIN. Pure presentation, sampled from the caller's clocks.
   The reel strip uses integer position indices. Zero is the previous grid
   and the last four incoming indices are the confirmed result. */
(function (TP) {
  'use strict';
  const tau = Math.PI * 2;
  const clamp = v => Math.max(0, Math.min(1, v));
  const pulse = v => Math.sin(Math.PI * clamp(v));
  const strip = ['l2','h3','l1','h4','l3','h1','l4','h5','l2','h2','l5','h3','l4','h1','l1','h5','l3'];
  const empty = [];
  function mask(cells) {
    let bits = 0;
    for (const [c,r] of cells || empty) bits |= 1 << (4*c + r);
    return bits;
  }

  // Integrate velocity over the acceleration, anticipation and braking
  // intervals. Quantizing total distance keeps the stop pixel-accurate.
  function travel(s, t) {
    if (s.slamPlan) {
      const {at,from,target,slope,blur}=s.slamPlan;
      const q=clamp((t-at)/(s.stop-at)), rest=1-q;
      // Cubic Hermite bridge from the exact sampled velocity to a full stop.
      const offset=(target-from)*q*q*(3-2*q)+slope*q*rest*rest;
      const speed=6*(target-from)*q*rest+slope*rest*(1-3*q);
      const stretch=blur*rest*rest+4*q*rest*(1-.5*blur)*clamp((target-from)/4);
      return [from+offset,target,stretch,speed/(s.stop-at)];
    }
    const d = Math.max(1, s.stop - s.start);
    const ramp = Math.min(150,d*.4), brake = Math.min(85,d*.2);
    const slow = Math.max(ramp, Math.min(d-brake,(s.anticStart ?? s.stop)-s.start));
    const fade = Math.min(220,d-brake-slow);
    const velocity = fade ? (s.tease5?.225:.32) : 1;
    function distance(u) {
      if (u < ramp) return u*u/(2*ramp);
      const w = Math.max(0,u-slow);
      const loss = fade ? (1-velocity)*(w<fade ? w*w/(2*fade) : w-fade/2) : 0;
      const end = Math.max(0,u-d+brake);
      return u-ramp/2-loss-velocity*end*end/(2*brake);
    }
    const u = d*clamp((t-s.start)/d), length = distance(d);
    const steps = Math.max(5, Math.round(length*.03));
    const speed = Math.min(1,u/ramp,(d-u)/brake) *
      (fade ? 1-(1-velocity)*clamp((u-slow)/fade) : 1);
    return [steps*(distance(u)/length),steps,speed,speed*steps/length];
  }

  TP.slam = function (s,t) {
    if (s.slamPlan || t>=s.stop) {
      s.anticStart=null;
      return;
    }
    const [from,total,blur,velocity]=travel(s,t);
    // Visible k starts at -floor(from)-1. The first new result must be
    // strictly above it. Keep the existing target if already entering.
    const target=Math.min(total,Math.floor(from)+5);
    const duration=Math.min(s.stop-t,160);
    const slope=Math.min(velocity*duration,3*(target-from));
    s.slamPlan={at:t,from,target,slope,blur};
    s.start=Math.min(t,s.start);
    s.stop=t+duration;
    s.squash=100;
    s.bounce=100;
    s.anticStart=null;
  };

  function sprite(f,id,x,y,sx,sy,phase,accent,flat){
    const c=f.ctx,key='symbols/'+id;
    const detail=!flat&&id[0]!=='l'&&f.img(key+'_detail');
    c.save(); c.translate(x-sx/2,y-sy/2); c.scale(sx/512,sy/512);
    const render=img=>c.drawImage(img,0,0,512,512);
    const pulse=.5-.5*Math.cos(phase),w=Math.sin(phase);
    function move(x,y,deg,k=1,left=0,right=512){
      c.save();c.translate(x,y);c.rotate(deg*tau/360);c.scale(k,k);c.translate(-x,-y);
      c.drawImage(detail,detail.width*left/512,0,(right-left)*detail.width/512,detail.height,left,0,right-left,512);c.restore();
    }
    if(!detail)render(f.img(key));
    else {
      if(id!=='wild')render(f.img(key+'_body'));
      switch(id){
        case 'h1':move(278,309,0,1+.088*pulse);break;
        case 'h2':move(382,364,0,.973+.062*w);break;
        case 'h3':move(125,333,0,1+.095*pulse,0,228);move(332,320,0,1+.05*(1-Math.cos(phase-.21)),228);break;
        case 'h4':move(216,267,6*w,1+.06*pulse);break;
        case 'h5':move(389,191,6*w);break;
        case 'wild':move(159,246,8*w,1,0,244);move(323,275,-8*w,1,244);render(f.img(key+'_body'));break;
        case 'scatter':move(239,241,22*Math.sin(phase)*pulse);break;
        case 'hidden':move(141,284,-60*pulse,1,0,247);move(345,258,-60*pulse,1,247);break;
      }
    }
    c.restore();
    const lab=id==='wild'?(f.wildLabel||'WILD'):id==='scatter'?'BONUS':id==='hidden'?(f.tapeLabel||'TAPE'):null;
    if(lab)f.text(lab,x,y+.281*sy,sx*.25,sx*.75,{top:'#fff9dc',bottom:id==='wild'?'#FF9921':'#1AE5CE'});
  }

  function spark(f,x,y,size,angle) {
    const ctx=f.ctx, img=f.img('feature/fx/spark');
    if (!img || size<1) return;
    ctx.save();
    ctx.translate(x,y); ctx.rotate(angle);
    ctx.drawImage(img,-size/2,-size/2,size,size);
    ctx.restore();
  }

  function anticipation(f,x,y,u) {
    const ctx=f.ctx, h=4*u, q=f.reduce ? .5 : (f.now%1050)/1050;
    const light=ctx.createLinearGradient(x,y,x+u,y);
    if(f.G?.reels?.[4]?.tease5&&f.G.anticReel===4){
      const pulse=f.reduce?.48:.5-.5*Math.cos(f.t*tau/460);
      ctx.fillStyle='rgba(246,21,98,'+(.18+.31*pulse)+')';ctx.fillRect(x,y,u,h)
    }
    light.addColorStop(0,'rgba(255,184,43,.55)');
    light.addColorStop(.18,'rgba(255,179,33,.12)');
    light.addColorStop(.5,'rgba(255,183,37,.025)');
    light.addColorStop(.82,'rgba(255,179,33,.12)');
    light.addColorStop(1,'rgba(255,184,43,.55)');
    ctx.fillStyle=light; ctx.fillRect(x,y,u,h);
    ctx.fillStyle='#ffce62';
    for (const side of [0,.986]) {
      ctx.fillRect(x+u*side,y,u*.014,h);
      if (!f.reduce) for(let k=0;k<4;k++){
        const a=(q+k*.25+side*.125)%1;
        spark(f,x+u*side,y+h*(1-a),u*.19*pulse(a),a*tau);
      }
    }
  }

  function payline(f,cells,progress) {
    if (!cells.length || progress<=0) return;
    const ctx=f.ctx,{x,y,cell:u}=f.board;
    const limit=(cells.length-1)*progress;
    let px=x+(cells[0][0]+.5)*u, py=y+(cells[0][1]+.5)*u;
    ctx.beginPath(); ctx.moveTo(px,py);
    for(let i=1;i<cells.length && i-1<limit;i++){
      const a=clamp(limit-i+1);
      px+=(x+(cells[i][0]+.5)*u-px)*a;
      py+=(y+(cells[i][1]+.5)*u-py)*a;
      ctx.lineTo(px,py);
    }
    ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.strokeStyle='#291C35'; ctx.lineWidth=.078*u; ctx.stroke();
    ctx.strokeStyle=f.color||'#FFB635'; ctx.lineWidth=.05*u; ctx.stroke();
    ctx.strokeStyle='#fff1be'; ctx.lineWidth=.015*u; ctx.stroke();
    if (!f.reduce && progress<1) spark(f,px,py,.27*u,tau*progress);
  }

  TP.line=payline;
  TP.reels = function (f) {
    const ctx=f.ctx, {x,y,cell:u}=f.board, t=f.t;
    const spin=f.phase==='spin', win=f.phase==='win', trigger=f.phase==='trigger';
    const wins=win ? f.wins || empty : empty;
    const cycle=win && t>=350 && wins.length>1 && !f.reduce;
    const local=cycle ? (t-350)%415 : t;
    const first=cycle ? Math.floor((t-350)/415)%wins.length : 0;
    const last=cycle ? first+1 : wins.length;
    let active=trigger ? mask(f.triggerCells) : win ? mask(f.scatterCells) : f.route?mask(f.route):0;
    for(let i=first;i<last;i++) active |= mask(wins[i].cells);
    const locked=mask(f.sticky), fresh=mask(f.newSticky);
    // Only landed outcomes count. A passing symbol never starts a tease.
    let focus=-1, scatters=0;
    if(spin) for(let c=0;c<5;c++){
      const s=f.reels[c];
      if(t>=s.stop) {
        for(const id of f.grid[c]) if(id==='scatter') scatters++;
      } else if(scatters>=2 && s.anticStart!=null && t>=s.anticStart){
        focus=c; break;
      }
    }
    ctx.save();
    ctx.beginPath(); ctx.rect(x,y,5*u,4*u); ctx.clip();
    if(f.route?.length)payline(f,f.route,f.routeP);
    for(let c=0;c<5;c++){
      const left=x+c*u, cx=left+.5*u, s=spin && f.reels[c];
      const rolling=spin && t>s.start && t<s.stop && !f.reduce;
      const landed=!spin || t>=s.stop;
      const lag=spin && landed && !f.reduce ? t-s.stop : Infinity;
      const squash=pulse(lag/(s.squash || 200));
      const bounce=(s.overshoot ?? .07)*pulse(lag/(s.bounce || 140));
      f.tapeLabel=null;f.wildLabel=null;
      const pins=(locked>>>(4*c))&15;
      if(c===focus) anticipation(f,left,y,u);
      if(f.slide?.col===c){
        ctx.save();ctx.beginPath();ctx.rect(left,y,u,4*u);ctx.clip();
        const so=f.slide;
        for(let i=0;i<5;i++){
          const id=i===4?f.grid[c][3]:f.prev[c][i];
          sprite(f,id,cx,y+(i+.5-so.p)*u,u,u,0,0,true);
        }
        ctx.restore();continue;
      }
      if(rolling){
        const [position,total,speed]=travel(s,t), index=Math.floor(position);
        ctx.save();
        ctx.beginPath();
        for (let r=0;r<4;r++) if (!(pins & (1<<r))) ctx.rect(left,y+r*u,u,u);
        ctx.clip();
        ctx.globalAlpha*=1-.21*speed;
        for(let r=-1;r<5;r++){
          const k=r-index, incoming=k+total;
          const id=k>=0 && k<4 && !(pins & (1<<k)) ? f.prev[c][k] :
             incoming>=0 && incoming<4 ? f.grid[c][incoming] :
             strip[((-k*7+c*5)%strip.length+strip.length)%strip.length];
          const cy=y+(r+.5+position-index)*u;
          sprite(f,id,cx,cy,u*(1-.055*speed),u*(1+.22*speed),0,0,true);
        }
        ctx.restore();
      }
      for(let r=0;r<4;r++){
        const n=4*c+r, bit=1<<n, pinned=!!(locked&bit);
        if (rolling && !pinned) continue;
        const id=landed || pinned ? f.grid[c][r] : f.prev[c][r];
        const highlight=!!(active&bit), cy=y+(r+.5)*u;
        const seed=((n*137.508+41)%360)*tau/360;
        const time=f.now, breathing=f.reduce ? 0 : Math.sin(seed+time*tau/4600);
        const a=highlight && !f.reduce ? (trigger ? t%930 : local) : Infinity;
        const pop=pulse(a/350);
        const k=(id[0]==='l'?.92:1)+.12*pop;
        const press=pinned ? 0 : squash;
        const py=cy+u*(pinned ? 0 : bounce);
        const low=id[0]==='l';
        const phase=seed+(time-100)*tau/(1340+(n%6)*110)+pop*2.4;
        // Apply light only to the sprite's alpha, never to its reel cell.
        const dim=!!active&&!highlight || (f.tapes?.length && id!=='hidden' && !spin && !win);
        if(dim){ctx.save();ctx.globalAlpha*=.39}
        f.tapeLabel=(landed||pinned)&&id==='hidden'&&f.tapes?.find(d=>d.c===c&&d.r===r)?.value;
        f.tapeLabel=f.tapeLabel?f.tapeLabel+'×':null;
        const board=f.G?.step;
        f.wildLabel=id==='wild'&&board?.mults&&board.route[c]===r&&board.mults[c]>1&&!spin&&f.phase!=='return'?'×'+board.mults[c]:null;
        sprite(f,id,cx,py,u*k*(1+.12*press),u*k*(1-.1*press),phase,pulse(a/700),
          f.reduce || (low && !highlight));
        if(dim)ctx.restore();
        if (highlight && !f.reduce) {
          for(let j=0;j<3;j++){
            const q=(time/840+n*.37+j/3)%1, theta=seed+j*2.1+q*.55;
            const radius=u*(.32+.18*q);
            spark(f,cx+radius*Math.cos(theta),cy+radius*Math.sin(theta),u*.19*pulse(q),theta);
          }
        }
      }
      if(focus>=0 && c!==focus && !f.grid[c].includes('scatter')){
        ctx.fillStyle='rgba(12,7,25,.49)'; ctx.fillRect(left,y,u,4*u);
      }
    }
    if(!f.tapes?.length||f.G.step?.kind!=='tape')for(let i=first;i<last;i++)payline(f,wins[i].cells,f.reduce?1:clamp(local/250));
    ctx.restore();
  };
})(window.TP=window.TP || {});
