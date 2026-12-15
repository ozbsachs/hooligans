// Tailwind Post — all clocks are local to the current phase, including particles.
(function (tp) {
  'use strict';
  const ink = '#291C35', cream = '#FFF0C2', gold = '#FFB635', teal = '#12606A';
  const tau = 2 * Math.PI;
  const sat = x => Math.max(0, Math.min(1, x));
  const ease = x => 1 - Math.pow(1 - sat(x), 3);
  function spring(x) {
    x = sat(x) - 1;
    return 1 + x * x * (2.55 * x + 1.55);
  }
  function gradient(c, y, h, colors) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function finish(c, fill, width) {
    c.fillStyle = fill;
    c.fill();
    if (width) {
      c.strokeStyle = ink;
      c.lineWidth = width;
      c.stroke();
    }
  }
  function disc(c, x, y, r, fill, width) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    finish(c, fill, width);
  }
  function plaque(c, w, h, notch, fill, line) {
    c.beginPath();
    c.moveTo(-w + notch, -h);
    c.lineTo(w - notch, -h);
    c.quadraticCurveTo(w - notch, -h + notch, w, -h + notch);
    c.lineTo(w, h - notch);
    c.quadraticCurveTo(w - notch, h - notch, w - notch, h);
    c.lineTo(-w + notch, h);
    c.quadraticCurveTo(-w + notch, h - notch, -w, h - notch);
    c.lineTo(-w, -h + notch);
    c.quadraticCurveTo(-w + notch, -h + notch, -w + notch, -h);
    c.closePath();
    finish(c, fill, line);
  }

  // Each wing folds on its inner hinge. The three milled feathers trail the hinge.
  function crest(f, t, grand, mega) {
    const c = f.ctx;
    const metal = gradient(c, -115, 240, [cream, gold, '#E67423', '#924428']);
    const face = gradient(c, -98, 196, mega ?
      ['#B93232', '#852337', '#421E3A'] : [teal, '#104653', '#12283F']);
    const width = grand ? 345 : 298;
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      c.translate(width - 36, -20);
      for (let j = 2; j >= 0; --j) {
        c.save();
        const open = f.reduce ? 1 : spring((t - 40 * j) / 360);
        c.translate(-10, j * 51);
        c.rotate((1 - open) * 1.22 + (f.reduce ? 0 : .035 * Math.sin(t / 275 - j * .38)));
        const r = (grand ? 218 : 164) - 26 * j;
        c.beginPath();
        c.moveTo(0, -42);
        c.quadraticCurveTo(r * .58, -56, r, -104);
        c.quadraticCurveTo(r - 16, -10, r * .52, 5);
        c.lineTo(0, 32);
        c.closePath();
        finish(c, gradient(c, -104, 125, [cream, '#FFDC68', gold, '#D76521']), 10);
        c.beginPath();
        c.moveTo(0, -35);
        c.quadraticCurveTo(r * .6, -51, r - 8, -95);
        c.quadraticCurveTo(r * .60, -33, 0, -15);
        finish(c, cream);
        c.restore();
      }
      c.restore();
    }
    c.save();
    c.translate(0, 12);
    plaque(c, width, 110, 46, '#824128', 13);
    c.restore();
    plaque(c, width, 110, 46, metal, 11);
    plaque(c, width - 15, 94, 42, face, 7);
    for (const side of [-1, 1]) {
      const x = side * (width - 36);
      disc(c, x, 0, 13, '#A15526', 4);
      disc(c, x, -3, 10, gold);
      disc(c, x - 3, -6, 4, cream);
    }
    if (!grand) return;
    c.save();
    c.translate(0, -113);
    disc(c, 0, 0, 62, metal, 9);
    disc(c, 0, 0, 46, mega ? '#903442' : teal, 6);
    c.rotate(f.reduce ? 0 : .09 * Math.sin(t / 205));
    f.draw('feature/fx/star', -41, -42, 82, 82);
    c.restore();
  }

  function rays(c, t, radius, intensity, warm) {
    c.save();
    c.globalAlpha *= intensity;
    c.rotate(t * .00018);
    const g = c.createRadialGradient(0, 0, 60, 0, 0, radius);
    g.addColorStop(0, cream);
    g.addColorStop(.44, warm ? gold : '#65D4CF');
    g.addColorStop(1, 'rgba(255,182,53,0)');
    c.beginPath();
    for (let i = 0; i < 20; i++) {
      const a = i * tau / 20, span = i % 2 ? .075 : .15;
      c.moveTo(0, 0);
      c.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
      c.lineTo(Math.cos(a + span) * radius, Math.sin(a + span) * radius);
    }
    finish(c, g);
    c.restore();
  }

  // Deterministic launch parameters keep skips, slow frames and turbo in sync.
  const particles = Array.from({length: 80}, (_, i) => {
    const n = k => ((i + k) * 2719 % (173 + k)) / (173 + k);
    return {
      key: 'feature/fx/' + ['coin', 'paper_scrap', 'coin', 'star', 'spark'][i % 5],
      side: i % 2 ? 1 : -1, delay: n(41), vx: 190 + 580 * n(12),
      vy: 545 + 760 * n(4), size: 41 + 58 * n(9), rotation: 3 + 7 * n(23)
    };
  });
  function burst(f, t, amount, spread, launch, wide) {
    if (f.reduce || t < 0 || t > spread + 2240) return;
    const c = f.ctx;
    for (let i = 0; i < amount; i++) {
      const p = particles[i], age = (t - p.delay * spread) / 1000;
      if (age < 0 || age > 2.24) continue;
      const x = p.side * (launch + age * p.vx * wide);
      const y = 120 - p.vy * age + 670 * age * age;
      const size = p.size * ease(age * 9);
      if (Math.abs(x) > f.W * .55 + 120 || y > f.H * .6) continue;
      c.save();
      c.globalAlpha *= sat((2.24 - age) * 3.5);
      c.translate(x, y);
      c.rotate(p.side * (age * p.rotation + i));
      c.scale(.16 + .84 * Math.abs(Math.cos(age * p.rotation * 1.5)), 1);
      f.draw(p.key, -size / 2, -size / 2, size, size);
      c.restore();
    }
  }

  function sparkles(f, t, w, h) {
    if (f.reduce) return;
    const c = f.ctx;
    for (let i = 0; i < 8; i++) {
      const a = (t + i * 457) % 1430 / 520;
      if (a >= 1) continue;
      const size = 72 * Math.sin(a * Math.PI);
      c.save();
      c.translate((i % 2 ? 1 : -1) * w * (.49 + (i * 3 % 4) * .17),
        (i % 4 < 2 ? -1 : 1) * h - a * 26);
      c.rotate(a * .6 - .3);
      f.draw('feature/fx/spark', -size / 2, -size / 2, size, size);
      c.restore();
    }
  }

  function amount(f, y, size, width, end) {
    const c = f.ctx, u = sat((f.t - end) / 300);
    const pulse = f.reduce ? 1 : 1 + .225 * Math.sin(Math.PI * u);
    c.save();
    c.translate(0, y);
    c.scale(pulse, pulse);
    f.text(f.money(f.count), 0, 0, size, width,
      {top:'#FFFEED', bottom:'#FFDA67', stroke:ink});
    c.restore();
  }
  function total(f) {
    const {ctx:c, W, H, port, t} = f;
    const s = port ? W / 1160 : W / 1600;
    const y = H * (port ? .46 : .5);
    c.fillStyle = ink;
    c.fillRect(-W, -H, W*3, H*3);
    if (port) {
      const bg = f.mode === 'hidden' ? 'bg/bg_hidden_port' : 'bg/bg_bonus_port';
      const bounds = c.getTransform();
        const h = c.canvas.height / bounds.d, w = c.canvas.width / bounds.a;
        const zoom = Math.max(w / W, h / H);
        f.draw(bg, (W-W*zoom)/2,(H-H*zoom)/2,W*zoom,H*zoom);
      c.fillStyle = 'rgba(25,13,41,.46)';
      c.fillRect(-W, -H, W*3, H*3);
    }
    c.save();
    c.translate(W / 2, y);
    c.scale(s, s);
    if (f.img('feature/bonus_outro')) {
      if (port) {
        // Feather sky and cargo into the taller backdrop without stretching brasswork.
        c.save();
        c.beginPath();
        c.rect(-800, -450, 1600, 900);
        c.clip();
        f.draw('feature/bonus_outro', -800, -450, 1600, 900);
        const fade = gradient(c, -450, 900, [ink,'#291C3500','#291C3500','#291C3500','#291C3500',ink]);
        c.fillStyle = fade;
        c.fillRect(-800,-450,1600,900);
        c.restore();
      } else {
        f.draw('feature/bonus_outro', -800, -450, 1600, 900);
      }
    } else {
      plaque(c, 530, 279, 55, gold, 11);
      plaque(c, 511, 260, 55, teal, 9);
    }
    rays(c, f.reduce ? 0 : t, 497, .15, true);
    burst(f, t, 50, 880, 180, .7);
    burst(f, t - 1520, 25, 140, 330, .8);
    const z = f.reduce ? 1 : .72 + .28 * spring(t / 360);
    c.scale(z,z);
    f.text('TOTAL WIN',0,-164,port ? 107 : 98,780,{top:cream,bottom:gold,stroke:ink});
    amount(f,-30,port ? 178 : 166,830,1600);
    sparkles(f,t,463,96);
    if (t > 1750) {
      c.globalAlpha *= sat((t-1750)/220);
      c.translate(0,143 + (f.reduce ? 0 : 3*Math.sin(t / 230)));
      plaque(c,318,47,22,gold,7);
      plaque(c,310,39,20,'#AB3B30',4);
      f.text('TAP TO CONTINUE',0,-2,port ? 55 : 46,546,{top:'#FFFFFF',bottom:cream,stroke:ink});
    }
    c.restore();
  }

  // Envelopes tumble in the outer thirds, clear of the centre amount.
  function mail(f,t,rank){
    const c=f.ctx;
    for(let j=0;j<rank*5;j++){
      const a=(t-j*83)/2100;
      if(a<0||a>1)continue;
      c.save();
      const side=j%2?1:-1;
      c.translate(side*((f.port?292:423)+Math.sin(j*42.1+a*6)*140),-f.H*.66+a*a*f.H*1.45);
      c.rotate(side*(a*4+j*23));
      const k=(.62+.33*Math.sin(j*21))*sat(a*8)*sat((1-a)*10);
      c.scale(k,k*(.22+.78*Math.abs(Math.cos(a*10))));
      c.fillStyle=cream;c.strokeStyle=ink;c.lineWidth=6;
      c.fillRect(-53,-34,106,68);c.strokeRect(-53,-34,106,68);
      c.beginPath();c.moveTo(-52,-30);c.lineTo(0,9);c.lineTo(52,-30);c.strokeStyle='#AD642E';c.lineWidth=4;c.stroke();
      disc(c,0,5,12,'#ef5432',4);disc(c,-2,2,5,gold);
      c.restore();
    }
  }
  function arc(f,t,rank){
    const c=f.ctx, k=f.reduce?1:spring(t/440);
    c.save();c.translate(0,-46);c.scale(k,k);
    c.rotate(f.reduce?0:Math.sin(t/390)*.05);
    const r=rank===5?422:370;
    c.beginPath();c.arc(0,0,r,Math.PI*1.09,Math.PI*1.91);
    for(const [width,color] of [[44,ink],[29,'#c67435'],[15,gold],[4,cream]]){
      c.strokeStyle=color;c.lineWidth=width;c.stroke();
    }
    for(let n=-4;n<=4;n++){
      const a=n*.298,w=n===0?110:58;
      f.draw('feature/fx/star',r*Math.sin(a)-w/2,-r*Math.cos(a)-w/2,w,w);
    }
    c.restore();
  }
  tp.awards = function awards(f){
    const {ctx:c,phase,tier,W,H,board,port,reduce}=f;
    if(phase==='outro'){c.save();total(f);c.restore();return;}
    const extra=phase==='retrigger';
    const rank=extra?0:({nice:1,big:2,mega:3,epic:4,max:5}[tier]||0);
    if(!extra&&(phase!=='win'||rank===0||f.t<400||f.t>=f.duration))return;
    const t=f.t-(extra?0:400), grand=rank>=2, mega=rank>=3, max=rank===5;
    const alpha=sat(t/95)*sat((f.duration-f.t)/(grand?250:180));
    if(alpha<=0)return;
    c.save();c.globalAlpha*=alpha;c.lineJoin='round';
    const x=board.x+2.5*board.cell-(grand&&!port?68:0), y=board.y+2*board.cell;
    if(grand||extra){
      const g=c.createLinearGradient(0,0,W,0);
      const dim='rgba(21,10,37,'+(extra?.41:.58+rank*.063)+')';
      g.addColorStop(0,dim);g.addColorStop(port?1:.675,dim);
      if(!port)g.addColorStop(.80,'rgba(18,9,33,0)');
      c.fillStyle=g;c.fillRect(-W,-H,3*W,H*3);
    }
    c.translate(x,y);
    if(grand||extra)rays(c,reduce?0:t,port?750:620+rank*48,.25+rank*.077,mega||extra);
    if(!reduce&&grand)mail(f,t,rank);
    burst(f,t,Math.min(80,16+rank*14),grand?940:240,110,port?.65:.87);
    if(grand)burst(f,t-f.end+445,rank*13,280,215,port?.62:.82);
    const zoom=reduce?1:.24+.76*spring(t/345);
    const size=port?(grand?.86:.99):(rank>=4?.96:grand?1.04:.92);
    c.scale(zoom*size,zoom*size);
    if(rank>=4)arc(f,t,rank);
    if(max){
      for(const d of [-1,1]){
        c.save();c.translate(d*(399+(reduce?0:12*Math.sin(t/185))),-315);
        c.scale(d,1);f.draw('symbols/h1',-125,-125,250,250);c.restore();
      }
    }
    if(grand){
      const drop=reduce?0:1-spring((t-80)/345);
      c.save();c.translate(0,79-115*drop);crest(f,t,true,mega);
      amount(f,0,max?162:145,570,f.end);
      sparkles(f,t,362,117);c.restore();
      const impact=reduce?1:.56+.44*spring((t-100)/300);
      c.save();c.translate(0,-189);c.scale(impact,impact);
      f.text(['','','BIG WIN','MEGA WIN','EPIC WIN','MAX WIN'][rank],0,0,rank>=4?206:rank===3?188:172,rank>=4?899:945,
        {top:'#fffae2',bottom:[null,null,gold,'#ff792a','#fc375c','#ffb025'][rank],stroke:ink});
      c.restore();
      if(rank>=4){
        const text=max?'5,000x LIMIT REACHED':'EPIC DELIVERY';
        c.save();c.translate(0,306);plaque(c,289,46,25,gold,8);plaque(c,280,38,20,max?'#862439':'#12606A',4);
        f.text(text,0,0,47,500,{top:cream,bottom:gold});c.restore();
      }
    }else{
      crest(f,t,false,false);
      f.text(extra?'ROUTE UPGRADE':'NICE WIN',0,-158,extra?74:106,655,{top:cream,bottom:gold});
      if(extra)f.text('+'+f.extra+' FREE SPINS',0,0,95,505,{top:cream,bottom:gold});
      else amount(f,0,124,493,f.end);
      sparkles(f,t,311,116);
    }
    c.restore();
  };
})(window.TP=window.TP||{});
