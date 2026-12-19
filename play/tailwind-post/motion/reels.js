/* Tailwind Post. Pure presentation, sampled from the caller's clocks.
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
    const ramp = Math.min(150,d*.4), brake = Math.min(114,d*.2);
    const slow = Math.max(ramp, Math.min(d-brake,(s.anticStart ?? s.stop)-s.start));
    const fade = Math.min(220,d-brake-slow);
    const velocity = fade ? .245 : 1;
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

  const smooth=t=>(t=clamp(t),t*t*(3-2*t));
  const ease=t=>1-(1-clamp(t))**3;
  const rad=Math.PI/180;
  // Cached soft light discs. Built once, drawn as plain images, never a box.
  const discs=Object.create(null);
  function disc(key,inner,mid){
    if(discs[key])return discs[key];
    const c=sheet(128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
    r.addColorStop(0,inner);r.addColorStop(.38,mid);r.addColorStop(1,'rgba(255,170,60,0)');
    g.fillStyle=r;g.fillRect(0,0,128,128);
    return discs[key]=c;
  }
  const STAG=70;
  // Line win (v10 H1): a damped spring to ~1.21x, settling at ~1.16x, then a slow breathe. Staggered along the line by STAG.
  function linePop(age){
    const sp=1-Math.exp(-age/110)*Math.cos(age*.021),hold=clamp((age-420)/160);
    const wave=hold*Math.sin((age-420)*.011);
    return [1+.17*sp+.018*wave,.8*sp-.1+.12*wave];
  }
  // Ticket celebration: bounce, a few degrees of wiggle, held light.
  function ticketPop(age){
    const rise=ease(age/130),fall=smooth((age-130)/260),hold=clamp((age-390)/150);
    return [1+.2*rise-.1*fall+.03*hold*Math.sin(age*.014),
      6*rad*Math.sin(age*.03)*Math.exp(-age/650),rise-.4*fall];
  }
  // Feature trigger: a hard pop with overshoot, then a strong pulse and rock.
  const TRIG=1380,TSTAG=90;
  function trigPop(age){
    if(age<0)return [1,0];
    const a=clamp(age/180),b=1.9,back=1+(b+1)*(a-1)**3+b*(a-1)**2; // easeOutBack
    if(age<180)return [1+.22*back,.07*Math.sin(age*.05)*(1-a)];
    const d=age-180;
    return [1.175+.045*Math.exp(-d/120)+.025*Math.sin(d*.0155),(.045*Math.sin(d*.012))+.02*Math.exp(-d/200)];
  }
  // Brass ray burst and the BONUS! ribbon are drawn once and cached.
  let rayArt=null,tagArt=null;
  function rayBurst(){
    if(rayArt)return rayArt;
    const S=256,c=sheet(S),g=c.getContext('2d'),n=14,h=S/2;
    const r=g.createRadialGradient(0,0,S*.05,0,0,h);   // v13: centred on the burst (the context is translated before the fill)
    r.addColorStop(0,'rgba(255,244,180,.9)');r.addColorStop(.45,'rgba(255,206,96,.5)');r.addColorStop(.8,'rgba(255,170,60,.12)');r.addColorStop(1,'rgba(255,150,40,0)');
    g.fillStyle=r;g.translate(h,h);
    for(let i=0;i<n;i++){
      g.beginPath();g.moveTo(0,0);g.arc(0,0,h,i*tau/n-tau/n*.27,i*tau/n+tau/n*.27);g.closePath();g.fill();
    }
    return rayArt=c;
  }
  function bonusTag(){
    if(tagArt)return tagArt;
    const W=384,H=112,c=sheet(W,H),g=c.getContext('2d');
    g.lineJoin='round';
    g.beginPath();
    g.moveTo(26,14);g.lineTo(W-26,14);g.lineTo(W-4,H/2);g.lineTo(W-26,H-14);g.lineTo(26,H-14);g.lineTo(4,H/2);g.closePath();
    const f=g.createLinearGradient(0,14,0,H-14);
    f.addColorStop(0,'#f2573a');f.addColorStop(.5,'#c9302a');f.addColorStop(1,'#8f1c2c');
    g.fillStyle=f;g.fill();
    g.lineWidth=9;g.strokeStyle='#291c35';g.stroke();
    g.lineWidth=4;g.strokeStyle='#f6bf4e';g.stroke();
    g.font='900 62px "Arial Black",Impact,"Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.lineWidth=9;g.strokeStyle='#291c35';g.strokeText('BONUS!',W/2,H/2+3);
    const t=g.createLinearGradient(0,30,0,H-26);t.addColorStop(0,'#fffbe0');t.addColorStop(1,'#ffcc4e');
    g.fillStyle=t;g.fillText('BONUS!',W/2,H/2+3);
    return tagArt=c;
  }
  function glow(g,key,inner,mid,cx,cy,r,alpha){
    if(alpha<=.005)return;
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=alpha;
    g.drawImage(disc(key,inner,mid),cx-r,cy-r,r*2,r*2);g.restore();
  }
  const parts=Object.create(null), exposures=Object.create(null);
  const ids=['h1','h2','h3','h4','h5','wild','hidden','scatter','l1','l2','l3','l4','l5'];
  // v12 J2: visible width (alpha bounds, fraction of the 512 art) of every symbol. At rest a symbol is at most REST of the
  // column pitch wide, and any pop is capped so its visible width never passes POP of the pitch: no neighbour overlap.
  const VW={l1:.822,l2:.795,l3:.801,l4:.779,l5:.889,h1:.807,h2:.807,h3:.58,h4:.762,h5:.807,wild:.811,scatter:.811,hidden:.715};
  const REST=.86,POP=.975;
  const size=id=>Math.min(id[0]==='l'?1:id==='scatter'?1.125:id==='wild'?1.11:1.095,REST/(VW[id]||.8));
  const fit=(id,k,cap=POP)=>Math.min(k,cap/(VW[id]||.8));
  function sheet(w=512,h=w) {
    const c=document.createElement('canvas');
    c.width=w; c.height=h;
    return c;
  }

  // All cuts are made once in registration space. No getImageData, CSS filters,
  // or CPU pixel loops are needed on a spin, including a local file launch.
  function cut(img,path,reverse=false){
    const c=sheet(),g=c.getContext('2d');
    g.drawImage(img,0,0,512,512);
    g.globalCompositeOperation=reverse?'destination-out':'destination-in';
    g.fill(new Path2D(path));
    return c;
  }
  function split(id,img,path){
    parts[id]={front:cut(img,path),back:cut(img,path,true)};
    return parts[id];
  }

  // The brass ranks are single continuous castings. A short chain runs from
  // a fixed joint to each free terminal. Each column takes the interpolated
  // bone weight. The cut meets the body at zero travel or in clear alpha.
  // One 2048² page, 12 poses per rank. No readback, filters or mesh work
  // during a frame. These bounds are in half-size registration space.
  const rankRig={
    //          left right top bottom hinge    strain  period beat
    l1:[          15, 106, 142, 235, 142,       -.142,  5219,  734], // left foot
    l2:[         117, 231,  22, 123, 123,       -.126,  4349,  625], // upper arm
    l3:[         148, 239, 148, 237, 148,       -.176,  6043,  889], // tail catches upward on impact
    l4:[          18, 128, 107, 232, 227,       -.117,  4871,  801], // hook
    l5:[         105, 244,  22, 229, 211,       -.061,  5641,  688]  // zero's arch
  };
  function bindRanks(src){
    const atlas=sheet(2048), g=atlas.getContext('2d');
    const stamp=sheet(256), ink=stamp.getContext('2d');
    ink.imageSmoothingQuality='high';
    for(const [id,rig] of Object.entries(rankRig)){
      const im=src(id);if(!im)continue;
      const [left,right,top,bottom,hinge,strain]=rig;
      const first=(Number(id[1])-1)*12;
      ink.clearRect(0,0,256,256);ink.drawImage(im,0,0,256,256);
      // Stack the brass lip, face, cast shadow and stud on the same joint.
      // No detached duplicate of a moving edge remains underneath it.
      for(let level=-3;level<=8;level++){
        const k=first+level+3, ox=(k%8)*256, oy=(k>>3)*256;
        g.drawImage(stamp,ox,oy);
        if(!level)continue;
        g.clearRect(ox+left,oy+top,right-left,bottom-top);
        for(let x=left;x<right;x++){
          const a=(x-left)/(right-left-1);
          const w=smooth((id==='l1'||id==='l4'?1-a:a)*1.24);
          const sy=1+strain*w*level/8;
          g.drawImage(stamp,x,top,1,bottom-top,ox+x,oy+hinge+(top-hinge)*sy,1,(bottom-top)*sy);
        }
      }
      parts[id]??={};
      parts[id].bend={atlas,first};
    }
  }

  TP.prepareReels=function(img){
    const src=id=>img('symbols/'+id);
    const rail=img('board/hold-0');
    if(rail){
      const steel=sheet(256,304), g=steel.getContext('2d');
      g.drawImage(rail,0,0,256,304);
      g.globalCompositeOperation='destination-in';
      g.fill(new Path2D('M0 128 L76 51 H212 L235 74 L225 157 L132 183 L103 281 H22 L0 257Z'));
      parts.clamp=steel;
    }
    let a=img('reels/acting');
    if(a){
      const face=sheet(), g=face.getContext('2d');
      g.drawImage(a,0,0,512,512,0,0,512,512);
      parts.prop=a;
      // The left cell contains the new painted closed eyes and laughing muzzle.
      parts.eyes=cut(face,'M137 183 Q159 156 190 187 L207 183 Q250 142 290 204 L284 226 Q254 250 214 246 L194 230 L162 239 L136 230Z');
      parts.smile=cut(face,'M132 191 Q181 154 198 185 Q260 142 291 198 L316 221 L293 276 L256 304 L218 321 L176 318 L145 297 L121 263Z');
    }
    // Stable joints live behind the straps, rim, sleeve and wax seal.
    if(src('h1')) split('h1',src('h1'),'M0 383 L131 367 Q152 316 267 331 Q330 337 359 374 L512 400 V512 H0Z');
    if(src('h2_body')) split('h2',src('h2_body'),'M154 149 L177 160 Q198 176 202 198 L217 209 L232 204 Q301 129 372 193 Q398 219 403 246 L432 242 L455 288 L480 305 L490 74 L154 77Z');
    if(src('h4')){
      const d=split('h4',src('h4'),'M112 61 L142 136 L149 155 Q254 193 370 165 L395 57 L314 16 L198 23Z');
      // Keep the strap above the two envelopes, even as they rise.
      d.lip=cut(src('h4'),'M120 145 Q158 160 207 165 Q218 143 281 160 L299 172 Q348 167 400 153 L373 224 L149 230Z');
    }
    if(src('h5_body')){
      const d=split('h5',src('h5_body'),'M0 210 L58 232 Q160 250 369 247 L459 196 L512 191 V0 H0Z');
      d.seal=cut(src('h5_body'),'M115 281 C115 148 302 151 302 281 C302 415 115 415 115 281Z');
    }
    if(src('l5'))split('l5',src('l5'),'M0 0 H211 L178 286 L198 321 L203 360 L212 512 H0Z');
    bindRanks(src);
    if(src('wild')){
      const d=split('wild',src('wild'),'M0 292 L123 304 L159 329 Q148 354 178 376 L103 424 H0Z M512 283 L404 295 L346 332 Q337 363 311 376 L404 418 H512Z');
      const ear='M344 162 Q371 141 447 136 L450 239 L392 289 L380 269 Q378 221 344 162Z';
      d.ear=cut(d.back,ear);
      d.head=cut(d.back,ear,true);
    }
    // 5 × 3 slots on one power-of-two page, each with 64px vertical headroom.
    // Sum a short and a long exposure in premultiplied colour. The short
    // exposure keeps hard flecks of ink visible through a half-cell smear.
    const atlas=sheet(1024),g=atlas.getContext('2d');
    g.globalCompositeOperation='lighter';
    g.imageSmoothingQuality='high';
    const tmp=sheet(192), ink=tmp.getContext('2d');
    ink.imageSmoothingQuality='high';
    ids.forEach((id,i)=>{
      const im=src(id);
      if(!im)return;
      const x=(i%5)*200+4,y=Math.floor(i/5)*336+8;
      const side=192*size(id);
      ink.clearRect(0,0,192,192);
      ink.drawImage(im,96-side/2,96-side/2,side,side);
      g.globalAlpha=.333;
      g.drawImage(tmp,x,y+64);
      for(let j=-24;j<=24;j++){
        g.globalAlpha=.667*(25-Math.abs(j))/625;
        g.drawImage(tmp,x,y+64+j*2.5);
      }
      exposures[id]={atlas,x,y};
    });
  };

  TP.propeller=function(ctx,x,y,d,angle,aspect=.65){
    if(!parts.prop)return;
    ctx.save();ctx.translate(x,y);ctx.scale(aspect,1);ctx.rotate(angle);
    ctx.drawImage(parts.prop,512,0,512,512,-d*.5,-d*.5,d,d);
    ctx.restore();
  };
  function rollingArt(f,id,cx,cy,u,speed,teasing){
    const exp=exposures[id],g=f.ctx;
    const blur=exp?smooth((speed-.04)/(teasing?.105:.29)):0;
    if(blur<1){
      const s=size(id)*u,original=f.img('symbols/'+id);
      if(original){
        g.save();g.globalAlpha*=1-blur;
        g.drawImage(original,cx-s/2,cy-s/2,s,s);
        if(id==='wild')f.text('WILD',cx,cy+.281*s,s*.19,s*.75,{});
        g.restore();
      }
    }
    if(blur>0){
      g.save();g.globalAlpha*=blur;
      g.drawImage(exp.atlas,exp.x,exp.y,192,320,cx-u*.5,cy-u*5/6,u,u*5/3);
      g.restore();
    }
  }
  function pivot(g,x,y,angle,sx=1,sy=sx){
    g.translate(x,y);g.rotate(angle*rad);g.scale(sx,sy);g.translate(-x,-y);
  }
  function draw(g,im){if(im)g.drawImage(im,0,0,512,512);}
  function part(g,im,x,y,angle,sx=1,sy=sx,dx=0,dy=0){
    g.save();g.translate(dx,dy);pivot(g,x,y,angle,sx,sy);draw(g,im);g.restore();
  }
  function low(g,im,id,age,land,n,now){
    if(!(age>=0&&age<610)){
      const bend=parts[id]?.bend;
      if(!bend){draw(g,im);return;}
      const rig=rankRig[id], rank=Number(id[1]);
      let amount=0;
      if(Number.isFinite(land)){
        // Weight lands first, then the protruding stroke catches up.
        const t=land-((rank*7+n*11)%27);
        if(t>=0&&t<300)amount=8*pulse(t/119)-3*pulse((t-119)/127)+pulse((t-246)/54);
      }else{
        // One quick catch and a softer return with a long still hold. Even
        // neighbours of the same rank have their own phase and duration.
        const period=rig[6]+(n*373)%1277;
        const q=((now+n*2311+rank*829)%period)/(rig[7]+n%3*39);
        if(q<1)amount=5*pulse(q/.54)**2-2*pulse((q-.54)/.32)**2+pulse((q-.86)/.14)**2;
      }
      const level=Math.round(amount);
      if(!level){draw(g,im);return;}
      const k=bend.first+level+3;
      // Match Chromium's filtered WebP draw on canvas-to-canvas downscales.
      // sprite() restores the caller's setting after this one glyph.
      g.imageSmoothingQuality='high';
      g.drawImage(bend.atlas,(k%8)*256,(k>>3)*256,256,256,0,0,512,512);
      return;
    }
    const p=pulse(age/420), kick=pulse(age/165), back=pulse((age-175)/295);
    switch(id){
      case 'l1': part(g,im,256,430,0,1+.08*kick-.03*back,1-.105*kick+.115*back,0,-12*back);break;
      case 'l2': part(g,im,234,314,-10*kick+6*back,1+.076*p,1+.05*p,3*p,-20*p);break;
      case 'l3': part(g,im,257,254,-23*p+10*back,1+.064*p,1+.064*p,0,-16*kick);break;
      case 'l4': part(g,im,314,112,12*kick-9*back,1+.048*p,1+.075*p,0,-22*p);break;
      case 'l5':{
        const a=pulse(age/335),b=pulse((age-90)/335);
        g.imageSmoothingQuality='high';
        part(g,parts.l5.back,310,400,0,1,1+.037*b,0,-15*b);
        part(g,parts.l5.front,120,400,0,1,1+.03*a,0,-15*a);
        break;
      }
    }
  }

  // Separate clocks per device, all positions absolute functions of time.
  // No accumulated angle or latched overlay can leak between rounds.
  function perform(f,id,n,age,land,lit){
    const g=f.ctx,key='symbols/'+id, raw=f.img(key);
    if(!raw)return;
    if(f.reduce||!g.canvas){draw(g,raw);return;}
    if(id[0]==='l'){low(g,raw,id,age,land,n,f.now);return;}
    const seed=((n*137.508+41)%360)/360;
    const clock=(ms,offset=0)=>((f.now+offset)/ms+seed)%1;
    const wave=(ms,offset)=>Math.sin(tau*clock(ms,offset));
    const hit=pulse(land/210), spring=pulse((land-65)/245);
    const pop=pulse(age/510), flare=pulse((age-60)/640), partImg=f.img(key+'_detail'), body=f.img(key+'_body');
    const a=parts[id];
    switch(id){
      case 'h1':{
        if(!a)break;
        const y=4*wave(3620)+8*hit-7*spring-13*pop;
        g.save();g.translate(0,y);pivot(g,222,302,1.2*wave(3620,-70)-2*hit+5*pop);
        draw(g,a.back);
        // The basket pivots under the hull with its own delayed swing.
        part(g,a.front,232,346,1.9*wave(3620,-275)+3*hit-3*flare,1,1,0,-4);
        const spin=clock(1870)*tau+Math.PI*(2*ease(land/275)+5*ease(age/650));
        TP.propeller(g,103,204,208,spin,.57);
        g.restore();return;
      }
      case 'h2':{
        if(!a)break;
        const pull=wave(3170)*.074+.155*hit-.107*spring+.188*flare;
        // Keep both leather ends fixed along the sloping line of the buckles.
        g.save();g.translate(177,163);g.transform(1,-.373*pull,0,1+pull,0,0);
        g.translate(-177,-163);draw(g,a.front);g.restore();
        draw(g,a.back);
        const beam=pulse((clock(4270)-.61)/.17);
        part(g,partImg,179,215,0,1,1,7*beam+4*hit,6*beam+4*hit);
        // Specular is restricted to the two lens faces. No other reel sweeps.
        if(beam>.001||pop>0||spring>0){
          for(let i=0;i<2;i++){
            const q=Math.max(pulse((age-i*75)/310),beam*.57,spring*.59);
            if(!q)continue;
            const x=i?294:124,y=i?259:232;
            g.save();g.beginPath();g.ellipse(x,y,i?78:62,i?60:37,-.77,0,tau);g.clip();
            g.globalAlpha*=q*.6;g.translate(x+134*(q-.5),y);g.rotate(.9);
            g.fillStyle='#fffbea';g.fillRect(-108,-11,216,22);g.fillRect(-108,-28,216,6);
            g.restore();
          }
        }
        return;
      }
      case 'h3':{
        draw(g,body);
        const hunt=wave(2470)*9+3*wave(827),wind=360*smooth(age/420);
        const amount=wind+25*pulse((age-310)/220)-11*pulse((age-495)/170);
        part(g,partImg,255,294,hunt+34*hit-16*spring+amount);return;
      }
      case 'h4':{
        if(!a)break;
        const peek=pulse((clock(3760)-.42)/.39);
        draw(g,a.back);
        // Flap edge returns above the envelopes. The painted letter overlap
        // follows its own peg, with a second, faster peek on a payline hit.
        part(g,a.front,245,169,-2*peek-3*hit+5*flare,1,1+.12*peek-.105*hit+.20*spring+.20*flare,0,2*hit);
        part(g,a.lip,245,180,.35*peek-.8*spring,1,1+hit*.045);
        return;
      }
      case 'h5':{
        if(!a)break;
        const rhythm=clock(2850),beat=pulse((rhythm-.36)/.12)+.61*pulse((rhythm-.49)/.083);
        // Unwrap the upper half around the leading edge of the ribbon.
        part(g,a.front,256,249,0,1,1-.059*hit+.047*spring+.098*pop,0,3);
        draw(g,a.back);draw(g,a.seal);
        part(g,partImg,206,287,-5*spring+9*pop,1+.125*beat+.09*hit+.315*flare,1+.155*beat-.06*hit+.30*flare,0,-19*pop);
        return;
      }
      case 'wild':{
        if(!a)break;
        const flap=2.4*wave(3940)+7*hit-9*spring+9*pop*Math.sin(Number.isFinite(age)?age*.017:0);
        // Split the two wing tips at their covered roots under the knot.
        for(let side=0;side<2;side++){
          g.save();pivot(g,side?332:182,348,side?-flap:flap);
          g.drawImage(a.front,side*256,0,256,512,side*256,0,256,512);g.restore();
        }
        g.save();pivot(g,247,326,1.7*hit-2.9*pop);
        const twitch=pulse((clock(4970)-.38)/.052);
        part(g,a.ear,367,224,-8*twitch+6*hit-6*flare);
        draw(g,a.head);
        const eyeAge=clock(3850)*3850;
        const blink=smooth(eyeAge/48)*(1-smooth((eyeAge-105)/49));
        const laugh=smooth((age-15)/89)*(1-smooth((age-518)/134));
        if(parts.smile&&laugh>0){
          g.save();g.globalAlpha*=laugh;
          part(g,parts.smile,194,220,0,1,.86+.14*laugh,0,-2*pop);
          g.restore();
        }else if(parts.eyes&&blink>0){
          g.save();g.globalAlpha*=blink;
          part(g,parts.eyes,209,221,0,1,1,0,4);
          g.restore();
        }
        g.restore();return;
      }
      case 'scatter':{
        const swoop=wave(2740), pace=lit?8*wave(680):0;
        draw(g,body);
        part(g,partImg,248,244,3*swoop+8*hit-8*spring-8*pop,1+.18*flare,1+.18*flare,
          -6*wave(2740,-450)-18*pop,7*swoop+9*hit-9*spring-19*pop+pace);
        return;
      }
      case 'hidden':{
        draw(g,body);
        const rock=wave(3660)*2.1+15*hit-9*spring;
        part(g,partImg,206,227,rock+15*pop-17*flare,1+.09*pop,1+.09*pop,0,3*hit-17*pop);
        return;
      }
    }
    draw(g,raw);
  }
  function sprite(f,id,n,cx,cy,w,h,age,land,lit,stamped,rot=0){
    const g=f.ctx;
    g.save();g.translate(cx,cy);if(rot)g.rotate(rot);g.translate(-w/2,-h/2);g.scale(w/512,h/512);
    perform(f,id,n,age,land,lit);
    g.restore();
    if(id==='wild'&&!stamped){
      f.text('WILD',cx,cy+h*.284,w*.20,w*.76,{});
    }
  }
  // Menus borrow the actual reel actors, including the registered WILD title.
  TP.idleSymbol=function(f,id,x,y,size,n=0){
    sprite(f,id,n,x,y,size,size,Infinity,Infinity,false,false);
  };
  function spark(f,x,y,s,angle){
    const g=f.ctx,im=f.img('feature/fx/spark');
    if(!im||s<1)return;
    g.save();g.translate(x,y);g.rotate(angle);g.drawImage(im,-s/2,-s/2,s,s);g.restore();
  }
  function anticipation(f,x,y,u,rate){
    const g=f.ctx, h=u*4, now=f.t, beat=f.reduce?1:.82+.18*Math.sin(now*.016);
    g.save();g.beginPath();g.rect(x-u*.04,y,u*1.08,h);g.clip();
    // A warm column of light standing in the teasing reel.
    const light=g.createLinearGradient(x,y,x+u,y);
    light.addColorStop(0,'rgba(255,170,60,0)');
    light.addColorStop(.18,'rgba(255,176,64,.30)');
    light.addColorStop(.5,'rgba(255,226,140,.62)');
    light.addColorStop(.82,'rgba(255,176,64,.30)');
    light.addColorStop(1,'rgba(255,170,60,0)');
    g.globalAlpha*=rate*beat;g.fillStyle=light;g.fillRect(x,y,u,h);
    // Brighter core and a warm foot where the light pools.
    const core=g.createLinearGradient(x+u*.3,y,x+u*.7,y);
    core.addColorStop(0,'rgba(255,244,200,0)');core.addColorStop(.5,'rgba(255,244,200,.34)');core.addColorStop(1,'rgba(255,244,200,0)');
    g.fillStyle=core;g.fillRect(x+u*.3,y,u*.4,h);
    glow(g,'warm','rgba(255,240,190,.9)','rgba(255,190,80,.4)',x+u*.5,y+h,u*.9,.9);
    if(!f.reduce){
      // Rising sparks: a dozen cheap diamonds, no textures.
      for(let i=0;i<12;i++){
        const q=(now/(820+i%4*170)+i*.381)%1;
        const px=x+u*(.14+.72*((i*.618)%1))+u*.03*Math.sin(q*9+i);
        const py=y+h*(1.02-1.06*q), r=u*(.03+.024*(i%3));
        g.save();g.globalAlpha=pulse(q)*.95;g.fillStyle=i%2?'#fff2b0':'#ffc455';
        g.translate(px,py);g.rotate(q*3+i);
        g.beginPath();g.moveTo(0,-r*1.7);g.lineTo(r,0);g.lineTo(0,r*1.7);g.lineTo(-r,0);g.closePath();g.fill();
        g.restore();
      }
    }
    g.restore();
  }

  function trace(f,cells,from,to,colour,width){
    if(to<=from||cells.length<2)return;
    const g=f.ctx,{x,y,cell:u}=f.board;
    const a=from*(cells.length-1),z=to*(cells.length-1);
    function dot(t){
      const i=Math.min(Math.floor(t),cells.length-2),n=t-i;
      return [x+u*(.5+cells[i][0]*(1-n)+cells[i+1][0]*n),y+u*(.5+cells[i][1]*(1-n)+cells[i+1][1]*n)];
    }
    const tip=dot(z);
    g.beginPath();g.moveTo(...dot(a));
    for(let i=Math.floor(a)+1;i<z;i++)g.lineTo(x+u*(cells[i][0]+.5),y+u*(cells[i][1]+.5));
    g.lineTo(...tip);g.strokeStyle=colour;g.lineWidth=width*u;g.stroke();
    return tip;
  }
  function pointAt(f,cells,s){
    const {x,y,cell:u}=f.board,t=clamp(s)*(cells.length-1);
    const i=Math.min(Math.floor(t),cells.length-2),n=t-i;
    return [x+u*(.5+cells[i][0]*(1-n)+cells[i+1][0]*n),y+u*(.5+cells[i][1]*(1-n)+cells[i+1][1]*n)];
  }
  // The line passes through each winner as it springs up (STAG ms apart), then
  // a glint keeps running along it for as long as the win is shown.
  function payline(f,cells,local){
    if(cells.length<2)return;
    const span=STAG*(cells.length-1)+40;
    const head=f.reduce?1:clamp(local/span);
    if(!head)return;
    const g=f.ctx,u=f.board.cell;
    g.save();g.lineCap='round';g.lineJoin='round';
    // v12 J2: heavier line with a dark under-stroke so overlapping lines stay readable
    // with a floor in css pixels so a small screen keeps a followable line
    const cu=Math.max(.01,g.getTransform().a/(window.devicePixelRatio||1))*u,wd=(r,mn)=>Math.max(r,mn/cu);
    trace(f,cells,0,head,'rgba(22,12,36,.82)',wd(.134,9));
    trace(f,cells,0,head,'#d9601a',wd(.098,6.8));
    trace(f,cells,0,head,'#ffb527',wd(.076,5.2));
    trace(f,cells,0,head,'#fff2b8',wd(.052,3.6));
    if(!f.reduce){
      const run=local<span?head:((local-span)/760)%1;
      const lead=Math.max(0,run-.14);
      trace(f,cells,lead,run,'rgba(255,255,236,.95)',.036);
      const tip=pointAt(f,cells,run);
      glow(g,'hot','rgba(255,255,240,1)','rgba(255,214,110,.5)',tip[0],tip[1],u*.34,1);
    }
    g.restore();
  }

  const delay=(i,n)=>i*Math.min(90,800/Math.max(1,n-1));
  function contact(f,i){
    return f.t-450-delay(i,f.stamps.length);
  }
  // Painted fittings from the plate's corners, not an outline around a win.
  function locks(f,cx,cy,u,amount){
    const g=f.ctx,im=parts.clamp;
    if(!im)return;
    const side=u*.191,offset=u*(.459-.041*amount);
    g.save();g.translate(cx,cy);
    for(let k=0;k<4;k++){
      g.drawImage(im,0,51,235,230,-offset,-offset,side,side);
      g.rotate(Math.PI/2);
    }
    g.restore();
  }
  TP.stampValues=function(f,sourceX,sourceY){
    const g=f.ctx,{x,y,cell:u}=f.board,coin=f.img('feature/fx/coin');
    const gain=f.phase==='interest',drop=f.phase==='drop',sup=!!(TP.mood&&TP.mood.sup&&f.mode==='fs');
    for(const [i,d] of f.stamps.entries()){
      const cx=x+(d.col+.5)*u,cy=y+(d.row+.5)*u,tag=cy+.271*u;
      const prev=gain&&f.prior.find(b=>b.col===d.col&&b.row===d.row);
      const lag=f.reduce?9999:gain?contact(f,i):drop?f.t-580-220*i:9999;
      const punch=pulse(lag/265),roll=prev?smooth((lag+36)/204):1;
      if(gain&&!prev&&lag<0){f.text('WILD',cx,cy+.305*u,.213*u,.79*u,{});continue;}
      const w=u*.66,h=u*.31;
      g.save();g.translate(cx,tag);g.scale(1+(sup&&drop?.2:.092)*punch,1+(sup&&drop?.22:.10)*punch);
      f.plate(-w/2,-h/2,w,h,d.mult>=5||sup,1+d.row*5+d.col);
      g.save();g.beginPath();g.rect(-w*.43,-h*.42,w*.86,h*.84);g.clip();
      const number=(v,b)=>f.text(v+'×',0,b,u*.244,u*.49,{outline:.08,top:'#fffce4',bottom:'#ffcc4e'});
      if(prev&&roll<1)number(prev.mult,-roll*.27*u);
      if(roll>0)number(d.mult,(1-roll)*.27*u);
      g.restore();g.restore();
      if(punch&&gain){
        spark(f,cx+u*.286,tag-h*.39,u*.24*punch,lag*.006);
      }
    }
    if(!gain||!coin||f.reduce)return;
    for(const [i,d] of f.stamps.entries()){
      const lag=contact(f,i);
      if(lag<=-450||lag>=115)continue;
      const a=clamp((lag+450)/450),curve=smooth(a);
      const destX=x+(d.col+.5)*u,destY=y+(d.row+.771)*u;
      const px=sourceX+(destX-sourceX)*curve+Math.sin(a*Math.PI)*u*.32*(i%2?-1:1);
      const py=sourceY+(destY-sourceY)*a*a-28*pulse(a);
      const s=u*(.26+.17*pulse(a))*(1-smooth(lag/115));
      g.save();g.translate(px,py);g.rotate(a*tau-.23);g.scale(.3+.7*Math.abs(Math.cos(a*tau)),1);
      g.drawImage(coin,-s/2,-s/2,s,s);g.restore();
    }
  };

  TP.reels=function(f){
    const g=f.ctx,{x,y,cell:u}=f.board,t=f.t;
    const spin=f.phase==='spin',win=f.phase==='win',trigger=f.phase==='trigger';
    const wins=win?f.wins||empty:empty;
    const cycle=win&&t>=830&&wins.length>1&&!f.reduce;
    const local=cycle?(t-830)%970:t;
    const first=cycle?Math.floor((t-830)/970)%wins.length:0,last=cycle?first+1:wins.length;
    const tickets=trigger?mask(f.triggerCells):win?mask(f.scatterCells):0;
    let active=tickets,lineBits=0;
    const arrival=new Float32Array(20).fill(1e6);
    for(let i=first;i<last;i++){
      const cells=wins[i].cells;
      active|=mask(cells);lineBits|=mask(cells);
      cells.forEach(([c,r],j)=>{const n=4*c+r;arrival[n]=Math.min(arrival[n],STAG*j);});
    }
    const top=[],under=[],tags=[];
    // Trigger: board dim, punch-in toward the trigger cells, staggered pops.
    const tOrder=new Int8Array(20).fill(-1);let tCount=0,zx=0,zy=0;
    if(trigger){
      [...f.triggerCells].sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(([c,r],i)=>{tOrder[4*c+r]=i;zx+=c+.5;zy+=r+.5;tCount++;});
      if(tCount){zx=x+zx/tCount*u;zy=y+zy/tCount*u;}
    }
    const rel=trigger?smooth((TRIG-t)/160):1;
    const zoom=trigger&&tCount&&!f.reduce?.04*ease(t/200)*rel:0;
    const tdim=trigger?.55*(f.reduce?1:smooth(t/120))*rel:0;
    const locked=mask(f.sticky),fresh=mask(f.newSticky),stamps=f.stamps||empty;
    let focus=-1,scatters=0;
    if(spin)for(let c=0;c<5;c++){
      const s=f.reels[c];
      if(t>=s.stop){for(const id of f.grid[c])if(id==='scatter')scatters++;}
      else if(scatters>=2&&s.anticStart!=null&&t>=s.anticStart){focus=c;break;}
    }
    const lane=focus>=0?f.reels[focus]:null;
    const strength=lane?smooth((t-lane.anticStart)/145)*smooth((lane.stop-t)/105):0;
    g.save();g.beginPath();
    // Winners spring past the cell edge, so the clip only holds while reels roll.
    const pad=trigger?.3:win?.2:.1;
    if(spin)g.rect(x,y,5*u,4*u);else g.rect(x-pad*u,y-pad*u,(5+2*pad)*u,(4+2*pad)*u);
    g.clip();
    if(zoom){g.translate(zx,zy);g.scale(1+zoom,1+zoom);g.translate(-zx,-zy);}
    const dimLines=lineBits&&!f.reduce?.28*smooth(local/180):0;
    for(let c=0;c<5;c++){
      const left=x+c*u,s=spin&&f.reels[c];
      // The teasing reel trembles slightly while it holds.
      const cx=left+.5*u+(c===focus&&!f.reduce?u*.014*strength*Math.sin(t*.13):0);
      const rolling=spin&&t>s.start&&t<s.stop&&!f.reduce,landed=!spin||t>=s.stop;
      const lag=spin&&landed&&!f.reduce?t-s.stop:Infinity;
      const settle=pulse(lag/(s.squash||200)),bounce=(s.overshoot??.07)*pulse(lag/(s.bounce||140));
      const pins=(locked>>>(4*c))&15;
      if(rolling){
        const [position,total,speed]=travel(s,t),index=Math.floor(position);
        g.save();g.beginPath();
        for(let r=0;r<4;r++)if(!(pins&(1<<r)))g.rect(left,y+r*u,u,u);
        g.clip();
        for(let r=-2;r<5;r++){
          const k=r-index,incoming=k+total;
          const id=k>=0&&k<4&&!(pins&(1<<k))?f.prev[c][k]:
            incoming>=0&&incoming<4?f.grid[c][incoming]:
            strip[((-k*7+c*5)%strip.length+strip.length)%strip.length];
          rollingArt(f,id,cx,y+(r+.5+position-index)*u,u,speed,c===focus);
        }
        g.restore();
      }
      for(let r=0;r<4;r++){
        const n=4*c+r,bit=1<<n,pinned=!!(locked&bit);
        if(rolling&&!pinned)continue;
        const id=landed||pinned?f.grid[c][r]:f.prev[c][r];
        const cy=y+(r+.5)*u,lit=focus>=0&&landed&&id==='scatter';
        const event=trigger?t%930:local;
        const age=active&bit&&!f.reduce?event-(arrival[n]<1e6?arrival[n]:c*41):Infinity;
        const isLine=!!(lineBits&bit)&&!pinned,isTicket=!!(tickets&bit)&&!isLine;
        const tAge=isTicket&&!f.reduce?(trigger?t:local)-c*41:-1;
        const accent=age>=0&&!isLine&&!isTicket?pulse(age/392):0;
        const push=({h1:.042,h2:.066,h3:.071,h4:.039,h5:.048,scatter:.046,wild:.042,hidden:.045})[id]||0;
        let k=size(id)+push*accent+(lit&&!f.reduce?strength*(.020+.022*Math.sin(t*.010)):0);
        let lift=0,rot=0,halo=0,big=false,tg=-1;
        if(trigger&&isTicket){
          big=true;tg=f.reduce?1e5:t-tOrder[n]*TSTAG;
          const p=f.reduce?[1.2,0]:trigPop(tg);k=size(id)*p[0];rot=p[1];
          halo=f.reduce?1:smooth(tg/90)*(.85+.15*Math.sin(tg*.016));
        }
        else if(isLine&&age>=0&&age<1e5){const p=linePop(age);k=size(id)*p[0];lift=p[1];}
        else if(tAge>=0){
          const p=ticketPop(tAge);k=size(id)*p[0];rot=p[1];lift=p[2]*.6;
          halo=smooth(tAge/140)*(.72+.28*Math.sin(tAge*.012));
        }else if(lit&&!f.reduce)halo=strength*(.6+.3*Math.sin(t*.012));
        k=fit(id,k,big?1.05:POP);
        const press=pinned||id[0]==='l'?0:settle;
        const py=cy+(pinned?0:bounce*u)-lift*u*.05;
        const j=stamps.findIndex(d=>d.col===c&&d.row===r);
        const impact=j>=0&&f.phase==='interest'?contact(f,j):Infinity;
        const action=pinned?impact:lag;
        const soften=focus>=0&&landed&&!lit&&!pinned;
        const dim=trigger?(isTicket?0:tdim):dimLines&&!isLine&&!isTicket&&!pinned?dimLines:0;
        // v13: trigger rays and glow are painted before every trigger symbol, so no burst washes over a neighbour
        const rays=()=>{
            if(tg>=0){
              const ra=.62*clamp(tg/120),rr=u*1.35*(.8+.2*ease(tg/200));
              g.save();g.globalAlpha*=ra;g.translate(cx,cy);g.rotate(f.reduce?0:tg*.00055);
              g.drawImage(rayBurst(),-rr,-rr,rr*2,rr*2);g.restore();
            }
            glow(g,'warm','rgba(255,250,214,1)','rgba(255,196,80,.85)',cx,cy,u*(.92+.07*Math.sin(t*.014)),halo*.6);
        };
        const paint=()=>{
          if(!big&&halo>0)glow(g,'warm','rgba(255,244,196,1)','rgba(255,190,70,.72)',cx,cy,u*(.98+.08*Math.sin(t*.011)),halo);
          const fade=(soften?1-.24*strength:1)*(1-dim);
          if(fade<1){g.save();g.globalAlpha*=fade;}
          sprite(f,id,n,cx,py,u*k*(1+.067*press),u*k*(1-.102*press),big&&tg>=0?tg:age,action,lit,j>=0,rot);
          if(fade<1)g.restore();
          if(pinned||(landed&&(fresh&bit)))locks(f,cx,cy,u,pinned?pulse(impact/265):pulse(lag/310));
        };
        if(big){
          under.push(rays);top.push(paint);
          const ta=f.reduce?1e5:tg-110;
          if(ta>=0&&id!=='wild')tags.push(()=>{   // v13: the wild keeps its own WILD lettering clear
            const e=clamp(ta/150),sc=ta>=150?1:1+.6*(1-e)*(1-e)-.12*Math.sin(e*Math.PI)*e; // slam with a little bounce
            const w=u*.92,h=w*112/384;
            g.save();g.globalAlpha*=clamp(ta/60);
            g.translate(cx,cy+u*.52);g.rotate(f.reduce?0:-.05*Math.exp(-ta/260)+.015*Math.sin(ta*.01));g.scale(sc,sc);
            g.drawImage(bonusTag(),-w/2,-h/2,w,h);g.restore();
          });
        }
        else if(isLine||tAge>=0||halo>0)top.push(paint);else paint();
      }
      if(c===focus)anticipation(f,left,y,u,strength);
    }
    for(const paint of under)paint();
    for(const paint of top)paint();
    for(const paint of tags)paint();
    for(let i=first;i<last;i++)payline(f,wins[i].cells,local);
    g.restore();
  };
})(window.TP=window.TP||{});
