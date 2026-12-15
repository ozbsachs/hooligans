/* Tailwind Post — draw-only host and environmental motion, in stage coordinates. */
(function (TP) {
  'use strict';
  const tau = Math.PI * 2, degree = Math.PI / 180;
  const wave = (ms, period) => Math.sin(tau * ms / period);
  function ease(x) {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  }
  const parts = ['tail', 'scarf', 'head', 'body'].map(n => 'mascot/mascot_' + n);
  const poses = ['idle', 'grin', 'anticipation', 'win', 'bigwin'];

  // Two hand-traced lids on the registered head. The bridge of the nose
  // stays in front of the far eye. Closing takes 55 ms and release takes 75.
  function blink(c, time) {
    const cycle = (time + 5200) % 9400;
    const phase = cycle < 4200 ? cycle - 1230 : cycle < 6370 ? cycle - 6150 : cycle - 6430;
    if (phase <= 0 || phase >= 150) return;
    const shut = ease(phase / 55) * ease((150 - phase) / 75);
    c.save();
    c.beginPath();
    c.moveTo(315,179);
    c.quadraticCurveTo(326,166,348,184);
    c.lineTo(346,205);
    c.lineTo(318,212);
    c.closePath();
    c.moveTo(392,178);
    c.bezierCurveTo(415,173,439,153,473,175);
    c.bezierCurveTo(469,209,451,217,408,224);
    c.quadraticCurveTo(390,215,392,178);
    c.closePath();
    c.clip();
    c.fillStyle = '#ce4925';
    c.strokeStyle = '#200e20';
    c.lineCap = 'round';
    c.lineWidth = 4.5;
    for (const [x, width, y] of [[314,35,169 + shut*26],[391,82,158 + shut*40]]) {
      const open = 32 * (1 - shut);
      c.beginPath();
      c.moveTo(x,145);
      c.lineTo(x+width,145);
      c.lineTo(x+width,y-4);
      c.quadraticCurveTo(x+width*.48,y+9,x,y);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(x,y+open*2);
      c.quadraticCurveTo(x+width*.48,y+9+open*2,x+width,y-4+open*2);
      c.lineTo(x+width,230);
      c.lineTo(x,230);
      c.fill();
      c.beginPath();
      c.moveTo(x,y);
      c.quadraticCurveTo(x+width*.48,y+9,x+width,y-4);
      c.stroke();
    }
    c.restore();
  }

  // Trace the existing mouth line so the smile stays attached to the muzzle.
  function smile(c, amount, hopeful=false) {
    if (amount<=0) return;
    c.save();
    if (hopeful) {
      c.translate(260,359);
      c.rotate(-.284);
    } else {
      c.translate(339,256);
      c.rotate(-.195);
    }
    const width=hopeful ? 66 : 68, lip=hopeful ? .2 : 8;
    const jaw=lip+amount*(hopeful ? 30 : 60);
    c.beginPath();
    c.moveTo(0,0);
    c.quadraticCurveTo(width*.48,lip*1.15,width,0);
    c.bezierCurveTo(width*.75,jaw*.78,width*.27,jaw*.77,0,0);
    c.closePath();
    c.strokeStyle='#190f1b';
    c.lineJoin='round';
    c.lineWidth=3.7;
    c.fillStyle='#4a1921';
    c.fill(); c.stroke(); c.clip();
    c.fillStyle='#ff836c';
    c.beginPath();
    c.ellipse(width*.52,jaw*.59,width*.25,jaw*.19,-.20,0,tau);
    c.fill();
    c.fillStyle='#fff7da';
    c.beginPath();
    c.moveTo(2,0); c.quadraticCurveTo(width*.50,lip*1.25+1,width-3,0);
    c.lineTo(width-11,lip*.48+8*amount);
    c.quadraticCurveTo(width*.52,lip+12*amount,9,lip*.48+7*amount);
    c.fill();
    c.restore();
  }
  function idle(f, c, t) {
    const age=Math.max(0,f.poseTime??200), grin=f.pose==="grin";
    const joy=grin ? ease(age/75) : 0;
    function pivot(index,x,y,rotation,skew=0) {
      c.save();
      c.translate(x,y);
      c.rotate(rotation*degree);
      c.transform(1,skew,0,1,0,0);
      c.translate(-x,-y);
      f.draw(parts[index],0,0,1024,1024);
      if (index===2) { if (grin) smile(c,joy); else blink(c,t); }
      c.restore();
    }
    pivot(0,609,660,6*wave(t-100,4600));
    pivot(1,552,371,2.8*wave(t-100,1600),.021*wave(t-270,800));
    pivot(2,450,322,2*wave(t-120,4600)+joy*(2.2+1.7*wave(age-40,410)));
    f.draw(parts[3],0,0,1024,1024);
  }

  TP.host = function host(f) {
    if (!f.host || !(f.host.size > 0)) return;
    const {x,y,size} = f.host, c=f.ctx;
    const pose=poses.includes(f.pose) ? f.pose : 'idle';
    const requested='mascot/'+(pose==='grin'?'idle':pose);
    const key=f.img(requested) ? requested : 'mascot/idle';
    const rig=key==='mascot/idle' && parts.every(n=>f.img(n));
    if (!rig && !f.img(key)) return;
    c.save();
    c.translate(x,y);
    c.scale(size/1024,size/1024);
    // The master and every reaction share identical pixels below row 778.
    // Split on a device pixel so the two source rectangles meet cleanly.
    const t=f.now || 0, age=Math.max(0,f.poseTime ?? 1000);
    if (f.reduce) {
      if (f.img(key)) f.draw(key,0,0,1024,1024);
      else for (const n of parts) f.draw(n,0,0,1024,1024);
      if(pose==="grin" || pose==="anticipation") smile(c,1,pose==="anticipation");
      c.restore();
      return;
    }
    const transform=c.getTransform();
    const knee=transform.d>0 ? (Math.ceil(778*transform.d+transform.f)-transform.f)/transform.d : 778;
    const legs=f.img(rig ? parts[3] : key);
    if (knee<1024) c.drawImage(legs,0,knee,1024,1024-knee,0,knee,1024,1024-knee);
    c.beginPath();
    c.rect(-90,-100,1204,knee+100);
    c.clip();
    const anticipation=pose==='anticipation', big=pose==='bigwin';
    // Load into the knees, release into a short overshoot, then settle.
    const recoil=pose==='idle' ? -.014*(1-ease(age/200)) :
      -.058*(1-ease((age-65)/115)) + (big ? .048 : .034)*ease((age-90)/110)*(1-ease((age-200)/190));
    const laugh=(big || pose==='win') ? wave(age-170,big ? 340 : 420)*.015*ease((age-180)/200)*(1-ease((age-720)/620)) : 0;
    const breath=anticipation ? .006*wave(t,1800) : .013*wave(t,4600);
    c.translate(0,knee);
    c.transform(1,0,anticipation ? .055*ease(age/270)+.009*wave(t,1700) : 0,1+breath+recoil+laugh,0,0);
    c.translate(0,-knee);
    if (rig) idle(f,c,t);
    else {
      f.draw(key,0,0,1024,1024);
      if(pose==="grin" || anticipation) smile(c,ease(age/95),anticipation);
    }
    c.restore();
  };

  function light(c,x,y,r,power) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba(255,203,90,'+power+')');
    g.addColorStop(1,'rgba(255,166,49,0)');
    c.fillStyle=g;
    c.fillRect(x-r,y-r,2*r,2*r);
  }

  // Deform narrow painted columns around the windsock. Pin the corners at
  // the pole, and use the exact same cover transform and vignette as drawBg.
  function wind(f,night,vault) {
    const c=f.ctx,m=c.getTransform(),t=f.now||0;
    if (!(m.a>0 && m.d>0)) return;
    const p=f.port;
    const bg=f.img('bg/bg_'+(vault?'hidden_':night?'bonus_':'')+(p?'port':'land'));
    if(!bg) return;
    const zoom=Math.max(c.canvas.width/(m.a*bg.width),c.canvas.height/(m.d*bg.height));
    const bx=(f.W-zoom*bg.width)/2, by=(f.H-zoom*bg.height)/2;
    // Tail tip, tether and mouth centre in source pixels.
    const [left,right,mid]=vault?(p?[1008,1224,1168]:[1869,2092,531]):
      (p?[886,1054,1799]:[1754,1973,526]);
    const extent=p?96:118;
    const x0=bx+zoom*left,x1=bx+zoom*right;
    if (x1<0 || x0>f.W) return;
    c.save();
    const vignette=c.createRadialGradient(f.W/2,f.H/2,f.H*.35,f.W/2,f.H/2,Math.max(f.W,f.H)*.75);
    vignette.addColorStop(0,'rgba(0,0,0,0)');
    vignette.addColorStop(1,'rgba(5,8,20,.45)');
    c.fillStyle=vignette;
    const snap=x=>(Math.round(m.a*x+m.e)-m.e)/m.a;
    const count=26;
    for(let i=0;i<count;i++) {
      const u=(i+.5)/count;
      const x=snap(x0+(x1-x0)*i/count),end=snap(x0+(x1-x0)*(i+1)/count);
      if (end<=x) continue;
      const y=by+(mid+(1-u)*(p?51:63)-extent*.79)*zoom;
      const dy=(1-u)*ease(u*9)*(17*wave(t+u*1110,2090)+8*wave(t+u*560,1130)+8*wave(t,5800));
      const h=extent*1.54*zoom;
      c.drawImage(bg,(x-bx)/zoom,(y-by)/zoom-dy,(end-x)/zoom,h/zoom,x,y,end-x,h);
      c.fillRect(x,y,end-x,h);
    }
    c.restore();
  }

  function sky(f,night) {
    const c=f.ctx,t=f.now||0;
    c.save();
    const opacity=c.globalAlpha;
    // Separate cloud banks, staggered in depth and speed.
    for (let i=0;i<5;i++) {
      const u=(t/(59000+8300*i)+i*.227+.06)%1;
      const x=f.W*(u*1.44-.2);
      const y=f.H*(f.port?.123+i*.020:.19+(i%3)*.063)+9*wave(t+500*i,12700);
      c.save();
      c.translate(x,y);
      const sc=(f.port?.62:.88)*(i%2?.72:1.0);
      c.scale(sc,sc);
      c.globalAlpha=opacity*(night?.17:.27)*ease(u*8)*ease((1-u)*8);
      c.fillStyle=night?'#986180':'#fed096';
      c.beginPath();
      c.moveTo(-167,13);
      c.quadraticCurveTo(-142,7,-97,6);
      c.quadraticCurveTo(-84,-10,-53,-7);
      c.bezierCurveTo(-47,-24,-36,-33,-10,-29);
      c.bezierCurveTo(10,-58,68,-48,78,-14);
      c.quadraticCurveTo(105,-19,115,3);
      c.quadraticCurveTo(141,4,164,11);
      c.lineTo(25,13);c.lineTo(-26,18);c.lineTo(-110,18);
      c.fill(); c.restore();
    }
    // A distant passenger ship. Leave a long gap between crossings.
    const flight=(t+3400)%38500;
    const ship=f.img('symbols/h1');
    if (ship && flight<20400 && f.phase!=='trigger') {
      const u=flight/20400;
      const x=f.W*(1.14-1.28*u), y=f.H*(f.port?.132:.274)-u*91+10*wave(t,5300);
      const d=(f.port?115:155)*(1-.2*u);
      c.globalAlpha=opacity*(night?.56:.73)*ease(u*10)*ease((1-u)*10);
      c.translate(x,y);c.rotate(.02*wave(t,4100));
      c.drawImage(ship,-d/2,-d/2,d,d);
    }
    c.restore();
  }
  TP.ambient = function ambient(f) {
    if (f.reduce) return;
    const c=f.ctx, t=f.now || 0, night=f.mode==='fs', vault=f.mode==='hidden';
    const w=f.W, h=f.H;
    c.save();
    const opacity=c.globalAlpha;
    wind(f,night,vault);
    if (!vault) sky(f,night);
    // Lanterns and window reflections use the same registration as each painting.
    if (night) {
      const lamps=f.port ? [[.82,.698],[.887,.66]] : [[.879,.261],[.936,.205],[.142,.463]];
      const m=c.getTransform();
      const cover=Math.max(c.canvas.width/(m.a*w),c.canvas.height/(m.d*h));
      lamps.forEach(([x,y],i)=>light(c,(.5+(x-.5)*cover)*w,(.5+(y-.5)*cover)*h,f.port ? 90 : 108,
        .29+.13*wave(t+i*700,3250)+.08*wave(t+i*410,1180)+.04*wave(t+i*270,370)));
    } else if (vault) {
      light(c,w*(f.port?.133:.146),h*(f.port?.118:.257),f.port?175:210,.155+.067*wave(t,7300));
      light(c,w*.965,h*.118,120,.14+.055*wave(t,4200));
    }
    if (!vault) {
      // A small formation follows the flank of the cliff, never crossing the board.
      const u=(t%26000)/26000;
      const path=f.port ? .67 : .23;
      c.globalAlpha=opacity*.66*ease(u*8)*ease((1-u)*6);
      c.fillStyle=night ? '#c8b3a6' : '#172635';
      for (let i=0;i<3;i++) {
        const x=(path*u+.01)*w-i*32;
        const y=(f.port ? .24 : .39)*h-u*99+(i===1 ? 19 : i*3)+6*wave(t+i*450,5200);
        const flap=5*wave(t+i*130,760+i*60)-3;
        c.beginPath();
        c.moveTo(x-12,y+flap);
        c.quadraticCurveTo(x-5,y+flap-.7,x,y-1);
        c.quadraticCurveTo(x+5,y+flap-1,x+12,y+flap-2);
        c.quadraticCurveTo(x+4,y+flap+2,x,y+3);
        c.quadraticCurveTo(x-5,y+flap+2,x-12,y+flap);
        c.fill();
      }
    }
    // Warm dust in the window beam, or flecks of paper lifting from the dock.
    // Different drift speeds and sizes separate the near and far planes.
    c.fillStyle=night ? '#ffc35c' : '#ffedbf';
    for (let i=0;i<(vault ? 26 : 14);i++) {
      const near=i%3===0;
      const u=(t/(near ? 8400 : 13700)+i*.618034)%1;
      const v=(i*.3743)%1;
      const r=(near ? 2.4 : 1.3)*(f.port ? 1.2 : 1);
      let x,y;
      if (vault) {
        x=w*((f.port ? .047 : .062)+v*.116+.112*u);
        y=h*((f.port ? .134 : .236)+v*.114+.24*u);
      } else {
        x=w*((f.port ? .48 : .715)+v*.30+.11*u);
        y=h*((f.port ? .863 : .772)-.24*u-.078*v);
      }
      x+=13*wave(t+i*251,3500+i*210);
      y+=6*wave(t+i*775,2700+i*73);
      c.globalAlpha=opacity*ease(u*5)*ease((1-u)*5)*(near ? .54 : .31);
      c.beginPath();
      c.ellipse(x,y,r,r*(.54+.28*wave(t+i*170,1280)),u*6+i,0,tau);
      c.fill();
    }
    c.restore();
  };
})(window.TP = window.TP || {});


