// Lose My Tempura · steel pass, ambient loops and persistent ticket rail.
// Backspin's stage-space layout now works in CSS pixels. One cell is 100 drawing units.
(function (TP) {
  'use strict';
  const tau = Math.PI*2, ink = '#0a1427', rice = '#fff1cc', gold = '#ffbf38';
  const clamp = n => Math.max(0,Math.min(1,n));
  const ease = t => 1-(1-clamp(t))**3;
  const smooth = t => { let a = clamp(t); return a*a*(3-2*a); };
  const lerp = (a,b,u) => a+(b-a)*u;
  const rect = (cx,cy,w,h) => ({x:cx-w/2,y:cy-h/2,cx,cy,w,h});
  function layout(w,h) {
    const portrait = w < h, x = w/2;
    let hud, frame, chef, logo, c;
    if (portrait) {
      const hw = Math.min(.98*w,.735*h);
      const hh = hw/3.1;
      c = Math.min(.976*w/6.60,(h-hh-.20*h)/6);
      const fh = c*6, slack = h-hh-fh;
      const lw = Math.min(w*.74,(slack-.056*h)/.714);
      const lh = lw*.714, free = Math.max(0,slack-lh);
      logo = rect(x,free*.25+lh/2,lw,lh);
      frame = rect(x,free*.48+lh+fh/2,6.6*c,fh);
      // Share the unused apron between a readout and a row of thumb controls.
      // This changes neither the board's dimensions nor the logo's position.
      const extra = Math.min(hh*.19, free*.24);
      hud = rect(x,h-free*.28-hh/2,Math.min(w*.97,h*.91),hh+extra);
      chef = rect(w,h,0,0);
    } else {
      const hh = Math.min(h*.1475,w*.148);
      const hudTop = h*.986-hh;
      const ch = h*.435;
      const cw = ch*326/473;
      c = Math.min((hudTop-h*.024)/6,(w-2*(cw+.008*h))/6.60);
      const fh = c*6, fw=c*6.60;
      frame = rect(x,(hudTop+Math.min(.01*h,hudTop-fh))/2,fw,fh);
      const lw = Math.min(w*.194,frame.x*.89,h*.424);
      logo = rect(frame.x*.527,h*.047+lw*.357,lw,lw*.714);
      chef = rect(frame.x+fw+cw/2,.945*h-ch/2,cw,ch);
      // Keep the spin slab to the left of the chef's planted feet, even on 4:3.
      if(w<h*1.26){
        // A near-square window has clear space below the narrower reel frame.
        // Use the phone controls here without changing the stage orientation.
        const hw = chef.x+cw*.12-w*.016;
        const height = Math.min(hw*.35,h*.961-frame.y-fh);
        hud = rect(w*.016+hw/2,h*.986-height/2,hw,height);
        hud.stacked = true;
      }else{
        const end = chef.x+cw*.18;
        const hw = Math.min(6.92*hh,Math.max(5.55*hh,(end-x)*2),end-w*.014);
        hud = rect(Math.min(x,end-hw/2),hudTop+hh/2,hw,hh);
      }
    }
    const board = rect(x,frame.y+c*3.24,6*c,5*c);
    const rail = rect(x,board.y-c*.168,board.w,c*.332);
    const plaque = rect(x,board.y-c*.545,c*2.56,c*.39);
    return {board,frame,logo,chef,hud,cell:c,portrait,plaque,rail};
  }

  function polygon(c,coords,fill,weight=0,line=ink) {
    c.beginPath();c.moveTo(coords[0],coords[1]);
    for(let p=2;p<coords.length;p+=2)c.lineTo(coords[p],coords[p+1]);
    c.closePath();c.fillStyle=fill;c.fill();
    if(weight){ c.lineWidth=weight;c.strokeStyle=line;c.stroke(); }
  }
  function box(c,x,y,w,h,cut,fill,wt=0,edge=ink) {
    polygon(c,[x+cut,y,x+w-cut,y,x+w,y+cut,x+w,y+h-cut,x+w-cut,y+h,x+cut,y+h,x,y+h-cut,x,y+cut],fill,wt,edge);
  }
  function bar(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
  function line(c,x,y,X,Y,col,w) { c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke(); }
  function oval(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=col;c.fill();}
  function bolt(c,x,y,r,p,rot=1) {
    oval(c,x,y+r*.20,r*1.13,r*1.15,ink);
    oval(c,x,y,r*.99,r,p.dark);
    oval(c,x,y-r*.15,r*.92,r*.79,p.light);
    oval(c,x-.25*r,y-r*.46,r*.44,r*.23,p.shine);
    line(c,x-r*.46,y-r*.1+r*.29*rot,x+r*.46,y-r*.1-r*.29*rot,p.deep,r*.36);
  }

  // The three lighting setups share geometry. Steel stays recognisable in every shift.
  const steels = {
    base: {deep:'#19293e',dark:'#334b64',low:'#426481',mid:'#7095aa',light:'#adcbd4',shine:'#fff2d2',stripe:'#f26639',lamp:'#ffbc3b',air:'#a3e8f9',well:'#101b30'},
    bonus:{deep:'#211e47',dark:'#383762',low:'#575189',mid:'#8179b4',light:'#bfabd9',shine:'#b3fff3',stripe:'#2cd4b2',lamp:'#8afcdb',air:'#77fce7',well:'#171a34'},
    rush:{deep:'#19293e',dark:'#334b64',low:'#2f6f82',mid:'#7095aa',light:'#adcbd4',shine:'#d9fff3',stripe:'#2cd4b2',lamp:'#8afcdb',air:'#a3e8f9',well:'#101b30'},
    meltdown:{deep:'#35162b',dark:'#66313b',low:'#904047',mid:'#be6252',light:'#f59562',shine:'#ffe39d',stripe:'#ff5031',lamp:'#ffcf44',air:'#ff9e3a',well:'#211828'},
  };
  function palette(g){return steels[g.mode] || steels.base;}
  function bonus(g){return g.mode==='bonus'||g.mode==='meltdown'||g.mode==='rush';}   // the header lamps light for every special mode (Rush Hour too)

  // Hard-keyed curls, fading only at the tips of each loop.
  function wisp(c,x,y,h,t,alpha,color) {
    const v = (t%1+1)%1, bend = Math.sin(5*v)*.11;
    c.save();c.translate(x,y-h*.67*v);c.scale(h,h);
    c.globalAlpha*=alpha*Math.sin(Math.PI*v);
    c.beginPath();c.moveTo(0,.02);
    c.bezierCurveTo(.19+bend,-.18,-.17+bend,-.28,.01,-.53);
    c.bezierCurveTo(-.11+bend,-.26,.28+bend,-.20,0,.02);
    c.fillStyle=color;c.fill();c.restore();
  }
  // The Meltdown rail's sum. A new ticket counts once it has landed on its pin.
  function railSum(g) {
    const st=g.phase==='spin'&&g.step;
    return (st&&st.kind==='print'&&g.u<.8?st.beforeRail:g.rail).reduce((a,b)=>a+b,0);
  }
  // Seconds since a ticket last joined the Meltdown rail, in normal-speed time.
  const pinned = g => g.pinAt>0&&g.mode==='meltdown' ? (g.t-g.pinAt)/[1,.6,.4][g.speed] : 9;
  // The fire climbs both sides of the frame as the rail grows: none on the opening 5x, full height at 30x. Every new ticket makes it leap.
  function blaze(g) {
    const {w,h,L}=g,F=L.frame,level=n=>n>5?.3+.7*clamp((n-6)/24)**.7:0;
    const q=pinned(g),to=level(railSum(g)),from=q<.5?level(g.pinFrom):to;
    const k=lerp(from,to,ease(q/.5))*(1+.4*Math.sin(Math.PI*clamp(q/.9))*(1-clamp(q/.9)));
    if(k<.02)return;
    if(L.portrait){
      const H=Math.min(F.y*1.02,h*.34)*k,W=Math.min(H*.8,w*.46),y=F.y+L.cell*.4;
      window.Fire.blaze(g,w+W*.07,y,W,H,false,0);window.Fire.blaze(g,-W*.07,y,W,H,true,5);
    }else{
      const H=h*.74*k,W=Math.min(H*.654,F.x*.86),y=h*.888,tuck=F.w*.03;
      // Each side is a whole flame (the cut-out and its mirror), so no straight edge shows where the frame ends above the counter.
      for(const [X,off] of [[F.x+tuck,0],[F.x+F.w-tuck,5]]){window.Fire.blaze(g,X+1,y,W,H,false,off);window.Fire.blaze(g,X-1,y,W,H,true,off)}
    }
  }
  function background(g) {
    const {ctx:c,w,h,t,img,L,mode} = g;
    const hot = mode==='meltdown', orders = mode==='bonus', p=palette(g);
    const bg = (hot ? window.Fire.base(g,'heat') : orders ? img.orders : img.street) || img.street;
    c.save();
    // Keep the lower edge of the picture on the ground line in every wide aspect.
    const ratio = bg.width/bg.height, sh = h, sw = Math.max(w,h*ratio);
    const sx = L.portrait ? -.078*sw : (w-sw)/2;
    c.drawImage(bg,sx,0,sw,sh);
    if(hot)window.Fire.draw(g,'heat',{x:sx,y:0,w:sw,h:sh});
    if(L.portrait)bar(c,0,0,w,h,'#08132d29');
    else bar(c,0,0,w,h,hot?'#3a071520':orders?'#190d311c':'#06132a20');
    if(hot)blaze(g);
    // A steam plume vents from the saucepan below the lantern.
    for(let j=0;j<3;j++) wisp(c,sx+sw*(.079+j*.005),h*.85,h*.19,t/(4.55+j*.33)+j/3,.38,p.air);
    c.save();
    c.beginPath();c.rect(sx+sw*.092,h*.165,sw*.855,h*.68);c.clip();
    if(hot) {
      for(let j=0;j<26;j++) {
        const q=(t/(3.6+(j%7)*.32)+j*.77)%1;
        c.globalAlpha=.8*Math.sin(q*Math.PI);
        const xx=sx+sw*(.08+((j*.618)%1)*.9)+h*.027*Math.sin(8*q+j);
        const yy=h*(.85-.7*q), r=h*(.0017+(j%4)*.00075);
        polygon(c,[xx-r,yy+r,xx,yy-r*3,xx+r,yy-r,xx+.4*r,yy+r],j%2?p.lamp:rice);
      }
    } else {
      // Separate rain layers cross the distant street, behind the pass.
      for(let j=0;j<(orders?74:42);j++) {
        const q=(t/(orders?1.88+j%5*.186:2.8+j%5*.25)+j*.259)%1;
        const xx=sx+sw*(.107+((j*.618)%1)*.892)-q*h*.075, yy=h*(.146+q*.711);
        c.globalAlpha=(orders?.37:.24)*Math.sin(q*Math.PI);
        const r=h*(.013+(j%5)*.0044);
        line(c,xx,yy,xx-r*.15,yy+r,p.air,Math.max(.65,h*.0013));
      }
    }
    c.restore();
    // A single travelling reflection in the polished serving ledge.
    // It stays on the steel: the pots at the left end stand in front of it.
    c.beginPath();c.rect(L.portrait?0:sx+sw*.14,h*.89,sw,h*.08);c.clip();
    const u=(t/9.5+.357)%1;
    c.globalAlpha=.145*Math.sin(u*Math.PI);
    const X=(w+h)*u-h*.55;
    polygon(c,[X,.895*h,X+.16*h,.895*h,X+.085*h,.966*h,X-.10*h,.966*h],p.air);
    polygon(c,[X+.20*h,.895*h,X+.229*h,.895*h,X+.154*h,.966*h,X+.125*h,.966*h],p.air);
    c.restore();
  }

  function channels(c,p) {
    // A folded apron and raised inner lip replace a single flat stroke.
    box(c,-27,-59,654,582,13,ink,3.2);
    box(c,-25,-55,650,575,12,p.mid);
    box(c,-22,-52,644,569,10,p.dark);
    box(c,-12,-16,624,528,7,p.low);
    box(c,-8,-10,616,518,6,p.deep);
    bar(c,0,0,600,500,p.well);
    for(let j=0;j<2;j++){
      c.save();
      if(j){c.translate(600,0);c.scale(-1,1);}
      bar(c,-24,-9,4,511,j?p.low:p.light);
      bar(c,-20,-9,9,511,p.mid);
      bar(c,-10,-9,2,511,p.light);
      polygon(c,[-20,34,-11,25,-11,90,-20,109],p.light);
      polygon(c,[-20,118,-11,99,-11,107,-20,126],p.light);
      polygon(c,[-20,412,-11,402,-11,430,-20,442],p.light);
      for(const y of [112,252,392]){
        box(c,-27,y-15,23,30,4,p.low,2);box(c,-26,y-14,21,23,3,p.mid);
        bar(c,-23,y-14,15,2,p.light);
        bolt(c,-15.5,y-1,5,p,j?1:-1);
      }
      c.restore();
    }
    bar(c,0,506,600,2,p.light);
    bar(c,0,509,600,8,p.mid);
    bar(c,0,518,600,3,p.dark);
    polygon(c,[92,509,218,509,199,517,79,517],p.light);
    polygon(c,[235,509,254,509,233,517,218,517],p.light);
    polygon(c,[430,509,514,509,498,517,412,517],p.light);
    for(const x of [92,196,300,404,508]) bolt(c,x,513,3.3,p);
  }
  function header(c,p,active){
    box(c,-23,-62,646,57,9,p.dark,3);
    box(c,-20,-60,640,35,6,p.mid);
    bar(c,-11,-59,622,4,p.light);
    bar(c,-6,-55,612,2,p.shine);
    bar(c,-6,-37,612,5,p.low);
    box(c,3,-28,594,17,5,p.deep,2);
    bar(c,8,-14,584,2,p.light);
    for(const x of [50,150,250,350,450,550]){
      box(c,x-16,-30,32,21,4,p.low,1.8);
      box(c,x-14,-28,28,12,3,p.light);
      bar(c,x-10,-28,20,2,p.shine);
      bar(c,x-9,-17,18,4,active?p.lamp:p.dark);
    }
    box(c,155,-70,290,36,6,p.low,2.6);
    box(c,169,-73,262,39,7,p.dark,2.4);
    box(c,173,-70,254,33,5,p.light);
    box(c,175,-68,250,30,5,p.deep,2);
    box(c,178,-66,244,26,3,'#0d1930');
    for(const x of [163,437]) bolt(c,x,-52,5,p);
    for(const x of [185,415]) oval(c,x,-53,2.6,2.6,p.lamp);
  }
  function frame(g) {
    const c=g.ctx, b=g.L.board, s=g.L.cell/100, p=palette(g);
    c.save();c.translate(b.x,b.y);c.scale(s,s);c.lineJoin='round';c.lineCap='round';
    channels(c,p);header(c,p,bonus(g));corners(c,p,g);
    if(g.mode==='rush'){
      // Rush Hour is on: a static mint stripe runs down both rails and along the sill, so the board shows the mode.
      bar(c,-23,-9,3,511,p.stripe);bar(c,620,-9,3,511,p.stripe);bar(c,0,506,600,2,p.stripe);
      for(const x of [92,300,508])oval(c,x,513,3,2,p.lamp);
    }
    c.restore();
  }
  function brand(g) {
    const {ctx:c,L:{logo:r},t,img} = g;
    c.save();c.translate(r.x,r.y);c.scale(r.w/100,r.w/100);
    box(c,4,12,92,49,7,'#22354a',1.8);
    box(c,6,13,88,45,6,'#6496a3');
    box(c,7,15,86,44,5,'#153544');
    box(c,9,49,82,20,5,'#122a3c',1.7);
    box(c,11,50,78,17,4,'#205160');
    c.drawImage(img.logo,0,0,100,51.28);
    for(let j=0;j<2;j++) wisp(c,64+j*4,10,13,t/3.6+j*.42,.66,rice);
    c.restore();
    g.txt('WIN UP TO 5,000×',r.cx,r.y+r.w*.586,r.w*.091,rice,r.w*.705);
  }
  function corners(){}
  // ---- The tear beat: the payoff is the moment. The board dims, a receipt slides up, the tickets fly into it, the line
  // "win x rail" prints and the total slams in below it. Everything is sampled from the step's progress u.
  const popv = (v,over=1.18) => { const q = clamp(v); return q<.6 ? over*Math.sin(q/.6*Math.PI/2) : over-(over-1)*(q-.6)/.4; };
  // The receipt stays on screen behind an open menu (the game clock is stopped, so it is a still).
  function tearOn(g){ return g.phase==='spin' && g.step && g.step.kind==='tear'; }
  function tearShake(g) {
    if(!tearOn(g)) return [0,0];
    const st=g.step, u=g.u*g.tearBeats(st).scale, s=g.L.cell, amp=Math.min(1.4,Math.max(.6,s/90));
    if(st.total<1) return [0,0];
    const q=(u-.6)/.14; if(q<0||q>=1) return [0,0];
    return [3*amp*Math.sin(q*41)*(1-q), 3*amp*Math.cos(q*33)*(1-q)];
  }
  function tearGeo(g) {
    const st=g.step, b=g.L.board, s=g.L.cell, beats=g.tearBeats(st), u=g.u*beats.scale, k=st.total<1?.8:1;
    const down=beats.arr.filter(a=>u>=a).length, hitAt=down?beats.arr[down-1]:2;   // tickets on the receipt so far, and when the last one landed
    const rw=Math.min(5.2*s,b.w*.96)*k, rh=1.85*s*k, S=window.Slab;
    const startY=b.y+b.h+rh*.6, y=startY+(b.cy-startY)*S.spring(u/.14);
    const sh=tearShake(g), amp=Math.min(1.4,Math.max(.6,s/90));
    const q2=(u-hitAt)/.09, hit=q2>0&&q2<1?2*amp*Math.sin(q2*30)*(1-q2):0;   // the receipt shudders as each ticket lands (2 px at 1366)
    return {k,rw,rh,x:b.cx+sh[0]+hit,y:y+sh[1],s,u,b,small:k<1,big:g.awardNext(),beats,down,hitAt,alpha:clamp((1-g.u)/.07)};
  }
  function tearPaper(g) {
    if(!tearOn(g)) return;
    const c=g.ctx, S=window.Slab, gm=tearGeo(g), b=gm.b, u=gm.u, sh=tearShake(g);
    const dim=clamp(u/.1)*(gm.big?1:gm.alpha);   // the win screen takes over an already dark board
    c.save(); c.fillStyle='rgba(6,10,24,'+(.55*dim)+')'; c.fillRect(b.x+sh[0],b.y+sh[1],b.w,b.h); c.restore();
    c.save(); c.beginPath(); c.rect(b.x-2,b.y-2,b.w+4,b.h+4); c.clip();
    c.globalAlpha*=gm.alpha;
    c.translate(gm.x,gm.y); c.rotate(-.02);
    S.paper(c,S.box(0,0,gm.rw,gm.rh));
    c.restore();
  }
  function tearText(g) {
    if(!tearOn(g)) return;
    const c=g.ctx, S=window.Slab, st=g.step, gm=tearGeo(g), u=gm.u, s=gm.s, k=gm.k, bet=g.bet, ink2='#101932';
    // Crumbs fly off the paper's lower edge at the slam (not for a small win): down and out, never across the numbers.
    if(!gm.small && u>=.6 && u<.9) {
      const q=(u-.6)/.3, ctx=g.ctx;
      ctx.save(); ctx.globalAlpha*=clamp((1-q)*1.6);
      for(let j=0;j<12;j++) {
        const f=(j+.5)/6-1, d=S.out(q)*s*(.35+(j%4)*.2), r=s*(.05+.015*(j%3));
        const x=gm.x+f*gm.rw*.5+f*d*1.1, y=gm.y+gm.rh*.5+d*(.3+.35*((j*.618)%1))+q*q*s*.8;
        ctx.save(); ctx.translate(x,y); ctx.rotate(j*1.3+q*6);
        S.poly(ctx,[-r*1.25,0,-r*.5,-r*1.2,r*.8,-r*1.1,r*1.3,.2*r,-r*.2,r*1.2],'#301320');
        S.poly(ctx,[-r,0,-r*.4,-r*.9,r*.6,-r*.8,r,.15*r,-r*.2,r*.9],j%2?'#f0a53c':'#ffcf62');
        ctx.restore();
      }
      ctx.restore();
    }
    c.save(); c.beginPath(); c.rect(gm.b.x-2,gm.b.y-2,gm.b.w+4,gm.b.h+4); c.clip();
    c.globalAlpha*=gm.alpha;
    c.translate(gm.x,gm.y); c.rotate(-.02);
    // The multiplier adds up as the tickets land: 2, then 2+3, up to the whole rail.
    const rh=gm.rh, {cols,arr}=gm.beats, K=gm.beats.K;
    const sum=gm.down>=arr.length?st.sum:cols.slice(0,gm.down).reduce((a,col)=>a+st.rail[col],0), parts=[g.fmt(st.base*bet),'× '+sum];
    // The line: the win, then its multiplier. From u .52 it slides up and shrinks, and at .6 the total lands under it.
    // It is clear of the total's spot before the slam.
    // A small receipt (under 1x) is a quick beat: every stage of the sequence comes at .7 of its normal point, so no number waits.
    // Before a win screen the line stays alone and takes the slam itself: the win screen reveals the amount.
    const e=gm.big?0:S.out((u-.52*K)/(.08*K)), size0=s*.72*k, size1=s*.44*k, size=size0+(size1-size0)*e, y=rh*(.03+(-.24-.03)*e);
    c.font=size+'px "Tempura Brush"';
    const w0=c.measureText(parts[0]).width, w1=c.measureText('× '+st.sum).width, gap=size*.34, tot=w0+gap+w1;
    const kf=Math.min(1,gm.rw*.84/tot), x0=-tot*kf/2;
    const p0=popv((u-.12*K)/(.12*K)), bump=1+.22*(1-clamp((u-gm.hitAt)/(.06*K))), p1=gm.down>1?bump:popv((u-gm.hitAt)/(.08*K));
    if(gm.big){const q=clamp((u-.6)/.12),z=1+.16*Math.sin(Math.PI*q);c.scale(z,z);}
    if(u>=.12*K) g.txt(parts[0],x0+w0*kf/2,y,size*kf*Math.max(.01,p0),ink2,Infinity,ink2,0);
    if(gm.down) g.txt(parts[1],x0+(w0+gap)*kf+w1*kf/2,y,size*kf*Math.max(.01,p1),'#b42b24',Infinity,ink2,0);
    if(u>=.6*K && !gm.big) {
      const q=clamp((u-.6*K)/(.16*K)), sc=gm.small?1:1+.5*(1-S.out(q)), ty=rh*.155;
      const text=g.fmt(st.total*bet);
      c.save(); c.translate(0,ty); c.scale(sc,sc);
      S.enamel(g,text,0,0,s*.85*k,gm.rw*.86,'#ffdf73','#fa9928','#51212c');
      c.restore();
    }
    c.restore();
  }
  function status(g) {
    if(g.noticeEnd>g.t&&!g.menu)return;
    const p=g.L.plaque,q=pinned(g);let text,fill,pop=1;
    if(q<1&&g.phase!=='award'&&g.phase!=='tally'&&!(g.phase==='spin'&&g.step?.kind==='tear')){
      // A ticket has joined the Meltdown rail: the new sum punches in, with sparks off its pin.
      const s=g.L.cell,b=g.L.board,e=ease(q/.7);
      text='RAIL '+railSum(g)+'×';fill='#ffe9a0';pop=1+.34*(1-ease(q/.45));
      if(q<.7)for(const {col} of g.pinStep.prints)for(let j=0;j<11;j++){
        const a=j*.571+col,d=s*(.25+.5*((j*.618)%1))*e,r=s*.05*(1-e)+.6,x=b.x+(col+.5)*s+Math.cos(a)*d*1.3,y=b.y-s*.12+Math.sin(a)*d*.75;
        polygon(g.ctx,[x-r,y,x,y-r*1.5,x+r,y,x,y+r*1.5],j%2?'#ffd257':'#ff8a2a');
      }
    }
    else if(g.phase==='spin'&&g.step&&g.step.kind==='tear'){

      // The plaque keeps the win before its tickets until the receipt's total lands (a win screen shows the amount itself).
      const b=g.tearBeats(g.step);
      if(!g.awardNext()&&g.u>=.6*b.K)return; // the stamped amount is already on the paper
      text='WIN '+g.fmt(g.awardNext()||g.u<.6*b.K+.02?g.step.base*g.bet:g.win);fill='#ffbf38'}
    else if(g.phase==='award')return;   // one number on screen: the win screen's counter
    else if(g.phase==='tally'&&g.cplan()){
      // A win under the first tier counts up here (BELLS.md): the readout punches at every jump.
      const pl=g.cplan(),T=g.elapsed,v=Math.max(0,Count.at(pl,T))*g.bet,jp=Count.jump(pl,T)
      const k=jp?1+jp.amp*Math.sin(Math.min(1,jp.since/.28)*Math.PI):1
      text='WIN '+g.fmtLike(v,g.win);fill='#ffbf38'
      const c=g.ctx;c.save();c.translate(p.cx,p.cy);c.scale(k,k);c.translate(-p.cx,-p.cy)
      g.txt(text,p.cx,p.cy+p.h*.03,p.h*.58,fill,p.w*.86,'#0a1427',p.h*.09);c.restore();return
    }
    else if((g.phase==='spin'?(g.winDisp==null?g.win:g.winDisp):g.win)>0&&(g.phase==='spin'||g.phase==='idle')){
      text='WIN '+g.fmt(g.phase==='spin'&&g.winDisp!=null?g.winDisp:g.win);fill='#ffbf38';}
    else if(g.mode==='meltdown'){
      // Count a new ticket only once it has landed on the rail.
      const st=g.phase==='spin'&&g.step,rail=st&&st.kind==='print'&&g.u<.8?st.beforeRail:g.rail;
      const sum=rail.reduce((a,b)=>a+b,0);
      if(!sum)return;text='RAIL '+sum+'×';fill='#ffd257';
    }
    else return;
    g.txt(text,p.cx,p.cy+p.h*.03,p.h*.58*pop,fill,p.w*.86,'#0a1427',p.h*.09);
  }
  function tickets(g) {
    if(!(g.phase==='spin'||g.phase==='award'||g.phase==='idle'))return;
    const S=window.Slab,s=g.L.cell,b=g.L.board,small=s<80,big=small?1.25:1,W=s*.60*big,H=s*.34*big,sy=b.y-s*(small?.12:.155);
    const sx=col=>b.x+(col+.5)*s;
    const ang=col=>((col%2?.06:-.06)+.018*Math.sin(g.t*1.4+col*1.7))*(small?.5:1);
    // A ticket never touches the win plaque, at rest or in flight to its pin: its box is held below the plaque's lower edge.
    const pl=g.L.plaque;
    const draw=(x,y,k,v,a,free=false)=>{
      const w=W*k,h=H*k,hh=(w*Math.abs(Math.sin(a))+h*Math.cos(a))/2+Math.max(1.5,h*.07);
      if(!free)y=Math.max(y,pl.y+pl.h+hh+1);

      S.stamp(g,x,y,w,h,String(v)+'×',a);
    };
    const step=g.phase==='spin'?g.step:null,u=g.u,kind=step?step.kind:'';
    if(kind==='tear') {
      // The tickets leave their pins and fly into the receipt on the board (a sticky rail keeps its tickets on the pins).
      const tx=b.cx,ty=b.cy;
      if(step.keep)for(let col=0;col<6;col++)if(step.rail[col]>0)draw(sx(col),sy,1,step.rail[col],ang(col));
      // One ticket after another, left to right; the receipt's multiplier steps up as each lands.
      const bt=g.tearBeats(step),v=u*bt.scale,ctx=g.ctx;
      bt.cols.forEach((col,j)=>{
        if(v>=bt.arr[j])return;
        const q=S.clamp((v-bt.dep[j])/(bt.arr[j]-bt.dep[j]));if(!q&&step.keep)return;
        const e=q*q*(3-2*q);
        ctx.save();ctx.globalAlpha*=1-S.clamp((q-.8)/.2)*.8;
        draw(lerp(sx(col),tx+s*.9,e),lerp(sy,ty,e)-s*.35*Math.sin(Math.PI*e),1-.25*e,step.rail[col],ang(col)+(col-2.5)*.18*e,true);
        ctx.restore();
      });
      return;
    }
    if(kind==='scrap'){
      const q=u,ctx=g.ctx;
      for(let col=0;col<6;col++)if(step.rail[col]>0)draw(sx(col),sy,1,step.rail[col],ang(col));
      for(let col=0;col<6;col++)if(step.lost[col]>0){
        ctx.save();ctx.globalAlpha*=1-q;
        draw(sx(col),sy+s*.9*q*q,1,step.lost[col],ang(col)+(col%2?1:-1)*.8*q);
        ctx.restore();
      }
      return;
    }
    const printed=new Set();
    if(kind==='print')for(const p of step.prints)printed.add(p.col);
    // The ticket feeds out of the printer (to .34), tears off and lands on the rail at .8.
    const feed=.34,land=.8;
    for(let col=0;col<6;col++) {
      if(printed.has(col)) {
        if(u<land){if(step.beforeRail[col]>0)draw(sx(col),sy,1,step.beforeRail[col],ang(col));}
        else if(g.rail[col]>0){S.hoop(g.ctx,sx(col),sy,W*.3,W*.95,(u-land)/(1-land),'#ffd469',.55);draw(sx(col),sy,1+.5*(1-S.out((u-land)/(1-land))),g.rail[col],ang(col));}
      } else if(g.rail[col]>0) {
        draw(sx(col),sy,1,g.rail[col],ang(col));
      }
    }
    if(kind==='print'&&u<land) {
      const ctx=g.ctx;
      for(const p of step.prints) {
        const cx=b.x+((p.i%6)+.5)*s,slot=b.y+(Math.floor(p.i/6)+.5)*s-s*.2,out=slot-H*.62;
        if(u<feed){
          // Clipped at the paper slot so the ticket rises out of the printer.
          const f=S.out(u/feed);
          ctx.save();ctx.beginPath();ctx.rect(cx-s,b.y-s*3,s*2,slot-(b.y-s*3));ctx.clip();
          draw(cx+s*.01*Math.sin(g.t*62)*(1-f),lerp(slot+H*.55,out,f),.9,p.mult,.04*Math.sin(u*38)*(1-f));
          ctx.restore();
        }else{
          const q=S.out((u-feed)/(land-feed));
          const x=lerp(cx,sx(p.col),q),y=lerp(out,sy,q)-s*.55*Math.sin(Math.PI*q);
          draw(x,y,.9+.1*q,p.mult,lerp(-.3,ang(p.col),q)+.25*Math.sin(Math.PI*q));
        }
      }
    }
  }
  function foreground(g) {
    brand(g);TP.chef(g);status(g);tearPaper(g);tickets(g);tearText(g);
  }
  Object.assign(TP,{layout,background,frame,foreground,tearShake});
})(window.Pass = window.Pass || {});
