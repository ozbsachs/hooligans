/* Lose My Tempura. Backspin's strip and landing clocks drive the six lanes.
   All positions are sampled directly from the event book, including skips. */
(function(root){
  'use strict';
  const tau=2*Math.PI, clamp=v=>Math.max(0,Math.min(1,v));
  const pulse=v=>Math.sin(Math.PI*clamp(v));
  const strip=['K','tempura','J','rice','dumpling','Q','10','ramen','A','tempura','dumpling','J','ramen','rice','Q','K','ramen','A']
    .map(id=>({id,mult:0}));
  const inks={
    A:['#df7863','#903c41','#ffb18a'],
    K:['#caa363','#896034','#f6d593'],
    Q:['#aa87c4','#714d8c','#ddbbef'],
    J:['#689cd2','#355c93','#a8d4f1'],
    '10':['#61b7a9','#2f726b','#a2e3cd']
  };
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
    const steps = Math.max(11, Math.round(length*.024));
    const speed = Math.min(1,u/ramp,(d-u)/brake) *
      (fade ? 1-(1-velocity)*clamp((u-slow)/fade) : 1);
    return [steps*(distance(u)/length),steps,speed,speed*steps/length];
  }


  // Bake a crisp, reusable enamel face from Claude's loaded brush glyph.
  // Every plane follows the ink silhouette, including the cut lower edge.
  const letters=new Map();
  // Fried letters: the same glyph in the logo's batter golds, with the ink outline kept, so the crust never changes the silhouette.
  const crustInks=['#ffdf73','#fa9928','#fff0a8'];
  function enamel(id,crust){
    const key=crust?id+'*':id;
    if(letters.has(key))return letters.get(key);
    const tile=document.createElement('canvas');
    tile.width=tile.height=320;
    const c=tile.getContext('2d'),[face,side,rim]=crust?crustInks:inks[id];
    c.font='240px "Tempura Brush"';
    c.textAlign='center'; c.textBaseline='alphabetic'; c.lineJoin='round';
    const word=id==='10'?'1O':id;   // the brush's 0 is square-shouldered and read as a D beside the 1
    const m=c.measureText(word),h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
    const w=m.actualBoundingBoxRight+m.actualBoundingBoxLeft;
    c.translate(160,154);c.transform((id==='10'?211:160)/w,0,-.038,195/h,0,0);
    const x=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2;
    const y=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    function plane(ink,dy,weight,dx=0,to=c){
      to.strokeStyle=to.fillStyle=ink;to.lineWidth=weight;
      to.strokeText(word,x+dx,y+dy);to.fillText(word,x+dx,y+dy);
    }
    plane('#071222',9,18,2);
    plane(side,7,9,1);
    plane(rim,-3,5);
    // The face is a layer of its own, so its light and shade stop at its edge and never fall on the dark outline.
    const top=document.createElement('canvas');top.width=top.height=320;
    const k=top.getContext('2d');k.font=c.font;k.textAlign='center';k.textBaseline='alphabetic';k.lineJoin='round';k.setTransform(c.getTransform());
    plane(face,2,3,1,k);
    k.setTransform(1,0,0,1,0,0);c.setTransform(1,0,0,1,0,0);
    k.globalCompositeOperation='source-atop';
    k.fillStyle='#07122c35';k.beginPath();k.moveTo(0,225);k.lineTo(320,163);
    k.lineTo(320,320);k.lineTo(0,320);k.fill();
    k.fillStyle='#fff4d32a';k.beginPath();k.moveTo(0,117);k.lineTo(320,31);
    k.lineTo(320,60);k.lineTo(0,150);k.fill();
    if(crust){
      // Batter speckle and a few darker bubbles, drawn once; fixed pseudo-random so every rebuild looks the same.
      let r=id.charCodeAt(0)*977+11;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
      for(let i=0;i<46;i++){k.fillStyle=i%3?'#c8691a55':'#fff6c488';k.beginPath();k.arc(40+rnd()*240,60+rnd()*200,2+rnd()*4.5,0,tau);k.fill()}
    }
    c.drawImage(top,0,0);
    letters.set(key,tile);return tile;
  }
  // Opaque bounds, measured on the supplied 192px cels. Rows give the
  // furthest left, right and top extent from the registration point. Preserve
  // the size of the food at rest and reserve air for the extreme tail poses.
  const bounds={
    tempura:[[74,74,74,74,74,74,75,77,79,81,81,79,77,74,72,71,73,74,76,77,79,81,83,74,74,74,74,74,74,74],
      [74,76,85,90,87,78,72,65,58,58,62,64,66,72,78,82,83,81,81,83,86,84,78,72,71,72,74,74,74,74],
      [60,59,52,47,50,57,64,68,74,78,79,79,77,75,73,72,70,68,64,55,45,44,50,57,58,59,60,60,60,60]],
    ramen:[74,[74,74,74,74,74,74,74,74,74,75,75,75,76,77,78,79,80,81,82,82,81,80,79,78,77,77,76,75,75,75],
      [64,64,64,64,65,65,66,68,69,72,74,77,79,82,84,85,85,85,83,81,79,76,73,71,69,69,68,65,65,64]],
    rice:[[74,76,79,81,79,76,74,73,71,70,70,70,71,72,75,79,82,82,78,74,72,72,73,74,75,75,74,74,74,74],
      [74,75,76,77,76,75,75,75,77,77,78,77,77,76,76,78,80,78,74,72,72,73,75,77,77,76,75,74,74,74],
      [64,61,55,52,55,62,69,71,73,74,74,81,86,88,85,75,68,67,71,71,73,70,65,60,59,60,62,64,64,64]],
    dumpling:[[74,75,78,79,79,77,75,75,75,76,77,77,77,78,77,77,76,76,76,77,78,77,76,75,75,75,75,75,75,74],
      [74,76,80,82,82,78,75,74,74,74,74,74,74,74,74,74,74,75,77,79,80,79,77,75,74,74,74,74,74,74],
      [43,41,36,32,33,38,43,45,47,50,52,53,55,55,57,60,62,64,67,69,71,74,76,78,78,79,80,80,44,43]]
  };
  function symbol(g,cell,x,y,size,frame=0,stamp=1,labelsOnly=false,zoom=1){
    const {id,mult}=cell,c=g.ctx;
    if(id==='empty')return;
    if(inks[id]){
      const e=enamel(id),s=size*.875;
      c.drawImage(e,x-s/2,y-s/2,s,s);return;
    }
    if(id==='printer'||id==='bell'){
      const wild=id==='printer',fs=wild?.99:1.08;
      if(!labelsOnly)g.sprite(id,frame,x,y-size*(wild?.04:.055),size*fs);
      const text=wild?'WILD':'BONUS', ink=wild?'#fff2d1':'#ffd257';
      if(!cell.bare)g.txt(text,x,y+size*.303,size*.284,ink,size*.83,'#301320',size*.049);
      if(wild&&stamp>0){
        // Ticket numbers stay legible against the cream curl at thumbnail size.
        const n=String(mult)+'×', k=size*stamp;
        const rise=.064*pulse((frame-1)/27);
        g.txt(n,x+.032*size,y-size*(.238+rise),k*.26,'#fff7df',k*.61,'#5a1b1b',k*.049);
      }
      return;
    }
    let scale=id==='dumpling'?1.17:1.13;
    if(frame){
      const [a,b,d]=bounds[id],left=a[frame]||a,right=b[frame],up=d[frame];
      const margin=.481/zoom;
      scale=Math.min(scale,384*margin/(left+right));
      const k=scale/192;
      x+=size*Math.max(left*k-margin,Math.min(0,margin-right*k));
      y+=size*Math.max(0,up*k-margin);
    }
    g.sprite(id,frame,x,y,size*scale);
  }
  // Speed blur: a soft, vertically smeared copy of each symbol, made once per symbol, level and size (rebuilt when the size changes).
  const smears=new Map();let smearSize=0;
  function smear(g,id,size,level){
    const d=g.dpr||1,px=Math.round(size*d);
    if(px!==smearSize){smears.clear();smearSize=px}
    const key=id+'|'+level,hit=smears.get(key);if(hit)return hit;
    const pad=1.5,W=Math.ceil(size*pad*d),tile=document.createElement('canvas');tile.width=tile.height=W;
    const c=tile.getContext('2d');c.scale(d,d);
    const cx=size*pad/2,draws=[];
    if(inks[id]){const e=enamel(id),k=size*.875;draws.push(()=>c.drawImage(e,cx-k/2,cx-k/2,k,k))}
    else{
      const im=g.img[id];if(!im){smears.set(key,null);return null}
      const wild=id==='printer',sz=(id==='printer'||id==='bell')?size*(wild?.99:1.08):size*(id==='dumpling'?1.17:1.13);
      draws.push(()=>c.drawImage(im,.5,.5,191,191,cx-sz/2,cx-sz/2,sz,sz));
    }
    const N=26,amt=size*(level>1?.22:.1);
    for(let i=0;i<N;i++){c.globalAlpha=1/(i+1);c.save();c.translate(0,amt*(i/(N-1)*2-1));draws[0]();c.restore()}
    tile.__pad=size*pad;smears.set(key,tile);return tile;
  }
  function beam(g,left,top,s,t){
    const c=g.ctx;
    c.save();c.translate(left,top);c.scale(s,s);
    c.beginPath();c.rect(0,0,1,5);c.clip();
    // Gold lane glow: a vertical gradient that breathes at about 5 Hz while this reel is the one anticipating.
    const breath=.72+.28*Math.sin(tau*5*g.t),gr=c.createLinearGradient(0,0,0,5);
    gr.addColorStop(0,'rgba(255,191,56,0)');gr.addColorStop(.5,'rgba(255,191,56,'+(.28*breath/.9).toFixed(3)+')');gr.addColorStop(1,'rgba(255,191,56,0)');
    c.fillStyle=gr;c.fillRect(0,0,1,5);
    for(let i=0;i<8;i++){
      const x=i%2?.915:.065,y=5.75-((t*3.4+i*.717)%5.75);
      c.fillStyle=i%3?'#ffc546':'#ffefac';c.beginPath();
      c.moveTo(x,y);c.lineTo(x+.035,y-.47);c.lineTo(x+.041,y-.08);
      c.lineTo(x+.01,y+.03);c.fill();
    }
    c.fillStyle='#ffe690';c.fillRect(.025,0,.012,5);c.fillRect(.963,0,.012,5);
    c.restore();
  }
  function spin(g,step,u){
    const c=g.ctx,s=g.L.cell,{x,y}=g.L.board;
    const t=u*step.duration,ms=t*1000;
    const {stops,anticipation,prior,board}=step;
    // The stop button replaces stops[col] with slamStop. Keep the book's own stops once, so a braking reel can be bridged from where it truly was.
    const own=step._os||(step._os=stops.slice()),slamT=step.slamAt!=null?step.slamAt*1000:-1;
    const focus=anticipation<0||t<stops[anticipation-1]?-1:stops.findIndex(stop=>stop>t);
    for(let col=0;col<6;col++){
      const cx=x+(col+.5)*s;
      const stop=stops[col],start=.031*col,lag=t-stop;
      const active=col===focus;
      if(active)beam(g,x+col*s,y,s,t-stops[col-1]);
      if(t>start&&t<stop){
        const orig={start:start*1000,stop:own[col]*1000,
          anticStart:anticipation>=0&&col>=anticipation?own[Math.max(0,col-1)]*1000:null,
          tease5:col===5};
        let lane=orig;
        if(slamT>=0&&own[col]*1000>slamT+1){
          // Slammed: brake from the exact position and speed at slamAt to the final board by slamStop (the existing Hermite bridge).
          const sp=step._sp||(step._sp={});let plan=sp[col];
          if(!plan){
            const [from,S,b,vel]=travel(orig,slamT),T=stop*1000-slamT;
            const target=S-from<=5.5?S:Math.ceil(from+Math.max(2.5,vel*T*.5));
            plan=sp[col]={at:slamT,from,target,slope:vel*T,blur:b};
          }
          lane={start:orig.start,stop:stop*1000,slamPlan:plan};
        }
        const [position,steps,speed]=travel(lane,ms),whole=Math.floor(position);
        // Blur level follows the reel's speed; reels in anticipation, and the last symbols before the stop (the board's own rows), stay sharp.
        const lvl=active?(speed>.7?1:0):speed>.78?2:speed>.4?1:0;
        c.save();c.globalAlpha*=(active?1:.97)-.12*speed;
        for(let row=-1;row<5;row++){
          const k=row-whole,incoming=k+steps;
          const fromBoard=incoming>=0&&incoming<5,fromPrior=k>=0&&k<5;
          const item=fromPrior?prior[k*6+col]:
            fromBoard?board[incoming*6+col]:
            strip[((-k*7+col*5)%strip.length+strip.length)%strip.length];
          const cy=y+(row+.5+position-whole)*s;
          c.save();c.translate(cx,cy);c.scale(1-.035*speed,1+.086*speed);
          const sm=lvl&&!fromBoard&&!fromPrior&&item.id!=='empty'?smear(g,item.id,s,lvl):null;
          if(sm)c.drawImage(sm,-sm.__pad/2,-sm.__pad/2,sm.__pad,sm.__pad);else symbol(g,item,0,0,s);
          c.restore();
        }
        c.restore();
      }else{
        const landed=t>=stop,grid=landed?board:prior;
        const squash=pulse(lag/.125),bounce=.046*pulse(lag/.155);
        for(let r=0;r<5;r++){
          const cell=grid[r*6+col],bell=cell.id==='bell'&&landed;
          // A printer lands with a beat of its own: it pokes its paper out and pulls it back in.
          const n=bell?(focus>=0?Math.floor(lag*22)%30:Math.min(29,Math.floor(lag*30))):cell.id==='printer'&&landed?Math.round(11*Math.sin(Math.PI*clamp(lag/.42))):0;
          // Landed bells swell 1.0 to 1.12 at the lane's 5 Hz breath while a reel is still anticipating.
          const strike=bell?(focus>=0?1+.06*(1+Math.sin(tau*5*g.t)):1+.055*pulse(lag/.31)):1;
          c.save();
          if(focus>=0&&!bell)c.globalAlpha*=.55;
          c.translate(cx,y+s*(r+.5+bounce));
          c.scale((1+.045*squash)*strike,(1-.073*squash)*strike);
          if(cell.id==='empty')scorch(g,0,0,s,r*6+col);
          symbol(g,cell,0,0,s,n);
          c.restore();
        }
      }
    }
  }
  // Traverse the actual breadth-first tree. Even a forked order only draws
  // side-adjacent segments, never a diagonal shortcut across a losing cell.
  function trace(g,group,u,index){
    const c=g.ctx,{x,y}=g.L.board,s=g.L.cell,edges=group.links;
    const reach=clamp((u-.035)/.53)*edges.length;
    const fade=clamp(u/.09)*clamp((.94-u)/.36);
    if(fade<=0)return;
    c.save();c.globalAlpha*=fade;
    c.lineCap='round';c.lineJoin='round';c.beginPath();
    let ex,ey;
    for(let k=0;k<reach;k++){
      const [a,b]=edges[k],q=clamp(reach-k);
      const ax=x+(a%6+.5)*s,ay=y+(Math.floor(a/6)+.5)*s;
      ex=ax+(b%6-a%6)*s*q;
      ey=ay+(Math.floor(b/6)-Math.floor(a/6))*s*q;
      c.moveTo(ax,ay);c.lineTo(ex,ey);
    }
    for(const [color,width] of [['#321729',.061],[index%2?'#52e7cb':'#ffb42f',.041],['#fff5c5',.014]]){
      c.strokeStyle=color;c.lineWidth=s*width;c.stroke();
    }
    if(ex!==undefined&&reach<edges.length){
      c.translate(ex,ey);c.rotate(tau*u);c.fillStyle='#fff8cd';c.beginPath();
      for(let i=0;i<8;i++){
        const a=i*tau/8,r=s*(i%2?.032:.115);
        c.lineTo(r*Math.cos(a),r*Math.sin(a));
      }
      c.closePath();c.fill();
    }
    c.restore();
  }
  function burst(g,x,y,s,u,i){
    const c=g.ctx;
    // Two torn receipt slivers, hot crumbs on ballistic paths and a curling
    // puff of steam. Nothing is ever painted over the well to hide a symbol.
    const p=clamp((u-.075)/.925);
    c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha*=1-p**2;
    for(let j=0;j<10;j++){
      const a=j*2.4+i+.31,travel=(.28+.32*(j%5)/4)*p;
      const x=Math.cos(a)*travel,y=Math.sin(a)*travel-.44*p+.57*p*p;
      const r=(.044+.014*(j%3))*(1-.52*p);
      c.save();c.translate(x,y);c.rotate(a+p*(j%2?5:-6));
      if(j<2){
        c.fillStyle='#fff1cc';c.beginPath();c.moveTo(-r,-r*.5);
        c.lineTo(-r*.57,-r*.95);c.lineTo(r*1.8,-r*.82);c.lineTo(r*1.34,r*.37);
        c.lineTo(-r,r*.52);c.fill();c.fillStyle='#de5943';c.fillRect(-r*.46,-.55*r,r*1.42,.28*r);
      }else{
        c.fillStyle=j%2?'#ec7d22':'#ffbe38';
        c.beginPath();c.moveTo(-r,0);c.lineTo(-.55*r,-.83*r);c.lineTo(.52*r,-r);
        c.lineTo(r,.32*r);c.lineTo(-.4*r,r);c.closePath();c.fill();
        c.fillStyle='#ffe488';c.fillRect(-r*.54,-r*.61,.85*r,.54*r);
      }
      c.restore();
    }
    c.strokeStyle='#fff2d7';c.lineCap='round';c.lineWidth=.037*(1-p*.6);
    c.globalAlpha*=.8*pulse(p);
    for(const d of [-1,1]){
      const a=.32*p;
      c.beginPath();c.moveTo(.095*d,-a);
      c.bezierCurveTo(.19*d,-a-.11,.018*d,-a-.15,.099*d,-a-.26);
      c.stroke();
    }
    c.restore();
  }
  // Steam where a printer was, in the art's own style: six flat cel puffs with an ink edge and one lighter inner shape. They swell and lift,
  // then break into small bits that drift off and shrink.
  function poof(g,x,y,s,p,i){
    const c=g.ctx;if(p>=1)return;
    c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';
    const swell=clamp(p/.5),brk=clamp((p-.5)/.5);
    for(let j=0;j<6;j++){
      // A round cluster: five puffs around a bigger one (drawn last), each ring a little different.
      const mid=j===5,ang=-Math.PI/2+(j+.3*Math.sin(i*2.3))*tau/5,R=mid?0:.06+.15*Math.sqrt(swell)+brk*.14;
      const px=Math.cos(ang)*R*1.12,py=.05-.2*p+Math.sin(ang)*R*.82;
      if(brk<=0){
        const r=(mid?.2:.125+.02*(j%3))*(.35+.65*Math.sqrt(swell));
        puff(c,px,py,r,1,j);
      }else{
        // Each puff pops into three bits that fly out and shrink.
        const r=(mid?.2:.125+.02*(j%3))*(1-brk);
        if(brk<.28)puff(c,px,py,r*(1+.2*(.28-brk)/.28),1-brk/.28*.4,j);
        for(let m=0;m<3;m++){
          const aa=ang+(m-1)*1.1+j,dd=brk*(.17+.06*m),rr=(.03+.012*m)*(1-brk*.9);
          puff(c,px+Math.cos(aa)*dd,py+Math.sin(aa)*dd*.8-.05*brk,rr,1-brk*.5,j+m);
        }
      }
    }
    c.restore();
  }
  function puff(c,x,y,r,al,j){
    if(r<.008)return;
    c.save();c.globalAlpha*=al;c.translate(x,y);
    // A lumpy cel puff: a main round with two side lobes, one ink outline, then a lighter inner shape.
    const lobes=[[0,0,r],[-r*.7,r*.24,r*.55],[r*.68,r*.22,r*.52]];
    c.strokeStyle='#301320';c.lineWidth=Math.max(.02,r*.4);c.fillStyle='#fff0d4';
    for(const [lx,ly,lr] of lobes){c.beginPath();c.arc(lx,ly,lr,0,tau);c.stroke()}
    for(const [lx,ly,lr] of lobes){c.beginPath();c.arc(lx,ly,lr,0,tau);c.fill()}
    c.fillStyle='#fffaf0';c.beginPath();c.ellipse(-r*.2,-r*.28,r*.52,r*.34,-.35+j*.2,0,tau);c.fill();
    c.restore();
  }
  function draw(g){
    const c=g.ctx,s=g.L.cell,{x,y,w,h}=g.L.board;
    const step=g.phase==='spin'?g.step:null,kind=step?.kind,u=clamp(g.u||0);
    const board=step?.board||g.board;
    // After the print step, the printers that fired are gone for the rest of the round.
    const book=g.book,pi=step&&book?book.steps.findIndex(t=>t.kind==='print'):-1;
    const fired=pi>=0&&g.stepNo>pi?new Set(book.steps[pi].prints.map(p=>p.i)):null;
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    if(kind==='spin'){
      spin(g,step,u);c.restore();return;
    }
    const hit=step?.hit||step?.bells||[];
    const isWin=kind==='win',trigger=kind==='trigger',clear=kind==='clear';
    const foreground=[],late=[],fry=[],cough=[];
    // Printers left over from a round with no win jam once as the board settles: the paper feeds, sticks, snaps back.
    const jam=!step&&g.phase==='idle'&&g.jamAt>=0?(g.t-g.jamAt)/g.jamFor:1;
    for(let i=0;i<30;i++){
      const col=i%6,row=Math.floor(i/6),cx=x+(col+.5)*s;
      const cell=board[i],active=hit.includes(i),low=!!inks[cell.id];
      let cx2=cx,cy=y+(row+.5)*s,k=1,sy=1,frame=0,stamp=1,alpha=1,flash=0;
      if(cell.id==='empty'||(fired&&fired.has(i))){scorch(g,cx,cy,s,i);continue}
      if(kind==='fall'&&step.drop[i]){
        const q=clamp((u-.013*col)/.75);
        cy-=s*step.drop[i]*(1-q*q);
        const squash=pulse((u-.75-.013*col)/.18);
        cy+=.033*s*squash;
        sy=1-.065*squash;k=1+.028*squash;
      }
      if(clear&&active){
        if(u>=.32)continue;
        k=1-clamp(u/.32)**2;
      }
      if(isWin&&active&&low){
        // Letters get fried: a dip, a hop, and a batter crust that climbs the glyph from the bottom (drawn below).
        const lu=clamp((u-.011*Math.min(12,step.hit?step.hit.indexOf(i):0))/.9);
        const dip=pulse(lu/.14),hopq=clamp((lu-.12)/.3),hop=Math.sin(Math.PI*hopq)*(1-.25*hopq),land=pulse((lu-.42)/.12);
        k=1+.05*Math.sin(Math.PI*clamp(lu/.5));
        sy=1-.13*dip-.07*land+.04*hop;
        cy-=s*.17*hop;
        fry.push({id:cell.id,i,lu,cx:cx2,cy,k,sy});continue;
      }else if(clear&&active&&low){
        fry.push({id:cell.id,i,lu:1,cx:cx2,cy,k,sy:1,clear:true});continue;
      }else if(isWin&&active){
        const slot=step.hit?step.hit.indexOf(i):0;
        const p=clamp((u-.011*Math.min(12,slot))/.83);
        k=winPop(u);
        flash=clamp(1-u/.133)*(cell.id==='printer'?.5:1);
        frame=Math.min(29,Math.floor(p*30));
      }else if(trigger&&active){
        continue;   // the bells that called the bonus ring above everything (awards.js, trigger)
      }else if(kind==='print'&&step.prints.some(p=>p.i===i)){
        // Print, then poof: the printer rattles while its ticket feeds out
        // (scene.js draws the ticket), then shrinks away inside the puff.
        frame=Math.min(29,Math.floor(clamp(u/.34)*30));
        stamp=u<.03?1:0;
        const gone=clamp((u-.4)/.2);
        if(gone>=1){scorch(g,cx,cy,s,i,clamp((u-.6)/.3));continue}
        k=(1+.06*pulse(u/.34))*(1-gone*gone);alpha=1-gone;
        if(u<.34)cx2+=s*.018*Math.sin(g.t*62);
      }else if(jam<1&&cell.id==='printer'){
        const feed=clamp(jam/.22),back=clamp((jam-.6)/.1);
        frame=Math.round(14*feed*(1-back));
        if(jam<.6)cx2+=s*.022*Math.sin(g.t*70)*feed;
        sy=1-.07*pulse((jam-.6)/.25);cy+=.035*s*pulse((jam-.6)/.25);
        if(jam>.6)cough.push([cx,cy,(jam-.6)/.4,i]);
      }else if(!step&&!low&&cell.id!=='printer'&&cell.id!=='bell'){
        const t=(g.t+.91*((i*11)%30))%27.3;
        if(t<1.2)frame=Math.min(29,Math.floor(t*25));
      }
      c.save();c.globalAlpha*=alpha;
      if((isWin||trigger)&&!active&&!(isWin&&cell.id==='printer'))c.globalAlpha*=1-.56*clamp(u/.15)*(trigger?1:clamp((1-u)/.18));
      c.translate(cx2,cy);c.scale(k,k*sy);
      // A printer that is going up in smoke drops its name first, so no letters stick out of the puff.
      symbol(g,kind==='print'&&alpha<1?{...cell,bare:true}:cell,0,0,s,frame,stamp,false,k);
      if(flash>0){
        // A short additive flash of the symbol's own sprite, so the pop reads as a hit.
        c.globalCompositeOperation='lighter';c.globalAlpha*=Math.min(1,flash*.9);
        symbol(g,cell,0,0,s,frame,0,false,k);symbol(g,cell,0,0,s,frame,0,false,k);
      }
      if(isWin&&active&&cell.id==='printer')foreground.push({cell,cx,cy,k,frame});
      c.restore();
    }
    for(const [cx,cy,q,i] of cough){
      // Three small puffs off the paper slot.
      c.save();c.translate(cx,cy-s*.2);c.scale(s,s);c.lineJoin='round';
      for(let j=0;j<3;j++)puff(c,(j-1)*(.08+.16*q)+.02*Math.sin(i+j),-.1-.2*q-(j===1?.07*q:0),(j===1?.1:.075)*Math.sin(Math.PI*Math.min(1,.25+.75*q)),1-q*.5,j);
      c.restore();
    }
    for(const f of fry)fried(g,f,s,u);
    if(isWin)labels(g,step,u);
    // A connecting stroke may cross the printer casing, never its digits.
    for(const {cell,cx,cy,k,frame} of foreground){
      c.save();c.translate(cx,cy);c.scale(k,k);
      symbol(g,cell,0,0,s,frame,1,true);
      c.restore();
    }
    if(clear&&u>.075)for(const i of hit)burst(g,x+(i%6+.5)*s,y+(Math.floor(i/6)+.5)*s,s,u,i);
    if(kind==='print'&&u>.38)for(const p of step.prints)poof(g,x+(p.i%6+.5)*s,y+(Math.floor(p.i/6)+.5)*s,s,clamp((u-.38)/.62),p.i);
    c.restore();
    // Triggering bells come last, outside the board clip, so their 1.6x pop sits over the dimmed neighbours and the frame.
    for(const b of late){
      c.save();c.translate(b.cx,b.cy);c.scale(b.k,b.k);
      symbol(g,b.cell,0,0,s,b.frame,1,false,b.k);c.restore();
    }
  }
  // ---- fried letters
  const sm3=q=>{q=clamp(q);return q*q*(3-2*q)};
  function fried(g,f,cell,u){
    const c=g.ctx,{id,lu,cx,cy,k,sy,i}=f,e=enamel(id),cr=enamel(id,true),size=cell*.875,t=g.t;
    c.save();c.translate(cx,cy);c.scale(k,k*sy);
    c.drawImage(e,-size/2,-size/2,size,size);
    // The crust climbs from the glyph's foot (0..1 of its height) with a wavy edge, then stays golden until the letter clears.
    const p=f.clear?1:sm3((lu-.08)/.55);
    if(p>0){
      const top=size/2-p*size*1.12,amp=size*.04*(1-p*.6);
      c.save();c.beginPath();
      c.moveTo(-size/2-1,size/2+1);c.lineTo(-size/2-1,top);
      for(let x=-size/2;x<=size/2+1;x+=size/16)c.lineTo(x,top+amp*Math.sin(x/size*11+t*7+i));
      c.lineTo(size/2+1,top);c.lineTo(size/2+1,size/2+1);c.closePath();c.clip();
      c.drawImage(cr,-size/2,-size/2,size,size);c.restore();
    }
    c.restore();
    // A few crumbs flick off the top while the crust sets.
    const q=clamp((lu-.3)/.5);
    if(!f.clear&&q>0&&q<1){
      c.save();c.translate(cx,cy-size*.34);
      for(let j=0;j<6;j++){
        const h1=((i*7+j*13)*.618)%1,h2=((i*11+j*5)*.414)%1,a=-Math.PI/2+(j-2.5)*.4+(h1-.5)*.9,d=size*(.1+.5*q)*(.35+1.05*h2),r=size*(.022+.026*h1)*(1-q*.7);
        c.save();c.translate(Math.cos(a)*d,Math.sin(a)*d+size*.5*q*q);c.rotate(a*2+q*4);c.globalAlpha=1-q*q;
        c.fillStyle='#301320';c.beginPath();c.moveTo(-r*1.3,0);c.lineTo(-r*.5,-r*1.3);c.lineTo(r*.9,-r*1.1);c.lineTo(r*1.4,.2*r);c.lineTo(-r*.2,r*1.3);c.closePath();c.fill();
        c.fillStyle=j%2?'#fa9928':'#ffdf73';c.beginPath();c.moveTo(-r,0);c.lineTo(-r*.4,-r*.9);c.lineTo(r*.6,-r*.8);c.lineTo(r,.15*r);c.lineTo(-r*.2,r*.9);c.closePath();c.fill();
        c.restore();
      }
      c.restore();
    }
  }
  // ---- win and trigger presentation
  function backOut(q){q=clamp(q);const k=1.70158,v=q-1;return 1+(k+1)*v*v*v+k*v*v}
  // Pop to 1.3x with an ease-out-back over the first 0.22 s of the 0.9 s win step, then a gentle 1.1x to 1.16x beat until the clear.
  function winPop(u){
    const q=clamp(u/.244);
    if(u<.244)return 1+.3*backOut(q);
    const r=clamp((u-.244)/.12);
    return 1.3-.17*r*r*(3-2*r)+.03*r*Math.sin((u-.244)*tau*3.6);
  }
  // A small scorch mark with three tempura crumbs marks the spot where a printer went poof.
  function scorch(g,cx,cy,s,i,a=1){
    const c=g.ctx;
    c.save();c.globalAlpha*=a;c.translate(cx,cy);
    c.beginPath();c.ellipse(0,s*.1,s*.3,s*.16,(i%3-1)*.12,0,tau);c.fillStyle='rgba(10,8,16,.4)';c.fill();
    c.beginPath();c.ellipse(0,s*.1,s*.19,s*.09,(i%3-1)*.12,0,tau);c.fillStyle='rgba(10,8,16,.3)';c.fill();
    for(let j=0;j<3;j++){
      const ang=(i*1.7+j*2.2),d=s*(.1+.05*((i+j)%3)),px=Math.cos(ang)*d*1.5,py=s*.1+Math.sin(ang)*d*.75,r=s*(.034+.008*j);
      c.save();c.translate(px,py);c.rotate(ang);
      c.fillStyle='#301320';c.beginPath();c.moveTo(-r*1.25,0);c.lineTo(-r*.5,-r*1.2);c.lineTo(r*.8,-r*1.1);c.lineTo(r*1.3,.2*r);c.lineTo(-r*.2,r*1.2);c.closePath();c.fill();
      c.fillStyle=j%2?'#f0a53c':'#ffcf62';c.beginPath();c.moveTo(-r,0);c.lineTo(-r*.4,-r*.9);c.lineTo(r*.6,-r*.8);c.lineTo(r,.15*r);c.lineTo(-r*.2,r*.9);c.closePath();c.fill();
      c.restore();
    }
    c.restore();
  }
  // Win amounts: one per group, on that group's own winning cell nearest its centre. Boxes that meet move to the next-nearest cell.
  function labelPlan(g,step){
    const s=g.L.cell,{x,y}=g.L.board,c=g.ctx,size=s*.42;
    if(step._lab&&step._labS===s&&step._labB===g.bet)return step._lab;
    c.save();c.font=size+'px "Tempura Brush"';
    const placed=[],plan=[];
    for(const group of step.groups){
      let mx=0,my=0;
      for(const i of group.cells){mx+=(i%6+.5);my+=(Math.floor(i/6)+.5)}
      mx/=group.cells.length;my/=group.cells.length;
      const text=g.fmt(group.amount*g.bet),tw=Math.min(s*5,c.measureText(text).width)+size*.62,th=size*1.16;
      const order=[...group.cells].sort((a,b)=>Math.hypot(a%6+.5-mx,Math.floor(a/6)+.5-my)-Math.hypot(b%6+.5-mx,Math.floor(b/6)+.5-my));
      let pick=order[0],box;
      for(const cell of order){
        const cx=x+(cell%6+.5)*s,cy=y+(Math.floor(cell/6)+.83)*s,b={   // on the lower edge: the symbol that won stays in sight
          x:cx-tw/2,y:cy-th/2,w:tw,h:th};
        if(!placed.some(p=>b.x<p.x+p.w&&p.x<b.x+b.w&&b.y<p.y+p.h&&p.y<b.y+b.h)){pick=cell;box=b;break}
        if(!box)box=b;
      }
      placed.push(box);
      // Never cut off at the board's edge: keep the whole number inside the six columns.
      const bw=g.L.board.w,bh=g.L.board.h,bx=Math.min(Math.max(box.x+box.w/2,x+box.w/2),x+bw-box.w/2),by=Math.min(Math.max(box.y+box.h/2,y+box.h/2),y+bh-box.h/2);
      plan.push({text,cx:bx,cy:by,w:box.w,h:box.h,size,cell:pick});
    }
    c.restore();
    step._lab=plan;step._labS=s;step._labB=g.bet;return plan;
  }
  function labels(g,step,u){
    const c=g.ctx,s=g.L.cell,plan=labelPlan(g,step);
    step.groups.forEach((group,j)=>{
      const v=u-j*.08,a=clamp(v/.06)*clamp((1-v)/.2);
      if(a<=0)return;
      const L=plan[j],q=clamp(v/.244),pop=q<.7?1.15*Math.sin(q/.7*Math.PI/2):1.15-.15*((q-.7)/.3);
      c.save();c.globalAlpha*=a;
      // A printed ticket, like the ones on the rail: cream paper, ink digits, torn ends. Solid, so it reads the same on tempura, a 10 or rice.
      const k=Math.max(.01,pop),W=L.w,H=L.h,n=4,t=H*.09;
      c.translate(L.cx,L.cy);c.rotate(j%2?.035:-.035);c.scale(k,k);c.lineJoin='round';
      for(const drop of [1,0]){
        const oy=drop*H*.09;
        c.beginPath();c.moveTo(-W/2,-H/2+oy);c.lineTo(W/2,-H/2+oy);
        for(let z=1;z<=n*2;z++)c.lineTo(W/2-(z%2?t:0),-H/2+oy+H*z/(n*2));
        for(let z=n*2-1;z>=0;z--)c.lineTo(-W/2+(z%2?t:0),-H/2+oy+H*z/(n*2));
        c.closePath();c.strokeStyle='#101932';c.lineWidth=H*.13;c.stroke();c.fillStyle=drop?'#101932':'#fff1cc';c.fill();
      }
      g.txt(L.text,0,0,L.size,'#101932',W-H*.3,'#101932',L.size*.03);
      c.restore();
    });
  }
  // Canvas context lost: drop every cached tile so it is rebuilt on the next frame. poison() blanks them the way a loss does (test hook).
  function reset(){letters.clear();smears.clear()}
  function poison(){for(const m of [letters,smears])for(const t of m.values())if(t)t.getContext('2d').clearRect(0,0,t.width,t.height)}
  root.Reels={draw,reset,poison,labelPlan};
})(globalThis);

