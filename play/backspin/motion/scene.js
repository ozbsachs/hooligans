// BACKSPIN. World, mixer and transitions. All positions are in stage units.
(function(TP){
'use strict';
const tau=2*Math.PI,ink='#170F2E',ivory='#FFF1CD',mint='#30E3CE',pink='#FF4173',gold='#FFB036';
const sat=x=>Math.min(1,Math.max(0,x)),ease=t=>1-(1-sat(t))**3;
const circle=(c,x,y,r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,tau);c.fill()};
const phase=(v,t)=>Math.sin(v/t*tau);
TP.layout=(W,H,box)=>{
 const port=W<H,L={SW:W,SH:H,rects:{},btn:{},hud:{},o:port?'port':'land'};
 let fw=port?W*.985:H*.965,fh=fw*1150/1400,cell=fw*240/1400,X=W/2,cy=port?H*.485:H*.443;
 L.well=L.rects.well=box(X,cy,cell*5,cell*4);L.well.cell=L.cell=cell;
 L.frame=L.rects.frame=box(X,cy,fw,fh);
 const m=port?478:452, mx=port?805:1700,my=port?L.frame.y-m-4:H*.836-m*.97;
 L.mascot={x:mx-m*.5,y:my,size:m};L.rects.mascot=box(mx,my+m*.5,m*.91,m*.961);
 L.logo=L.rects.logo=port?box(288,183,481,337):box(222,194,395,276.5);
 L.max=L.rects.max=port?box(290,413,423,110):box(222,389,331,92);
 L.status=L.rects.status=port?box(X,1444,930,106):box(1696,196,376,111);
 const row=(id,x,y,w,h=w)=>{const b=box(x,y,w,h);L.rects[(h===w?'btn:':'hud:')+id]=b;(h===w?L.btn:L.hud)[id]=b};
 if(port){
   for(let [j,k] of ['bal','win','bet'].entries())row(k,X+(j-1)*350,1573,336,128);
   for(const [id,x,y,s]of [['menu',78,1713,103],['sound',78,1833,103],['buy',250,1770,202],['minus',427,1713,105],['plus',427,1833,105],['spin',626,1771,252],['turbo',825,1713,105],['auto',825,1833,105],['ante',980,1770,163]])row(id,x,y,s);
 }else{
   const list=[['menu',68],['sound',68],['buy',109],['ante',74],['bal',212,92],['win',198,92],['minus',61],['bet',157,92],['plus',61],['spin',137],['turbo',74],['auto',74]];
   let x=X-(list.reduce((n,a)=>n+a[1],0)+(list.length-1)*10)/2;
   for(const [id,w,h]of list){row(id,x+w/2,992,w,h);x+=w+10}
 }
 return L
};
function art(f,key,b){f.draw(key,b.x,b.y,b.w,b.h)}
function world(f,mode=f.mode){
 const {W,H,viewW:w,viewH:h,now,ctx:c,port}=f;
 const bg='bg/bg_'+(mode==='base'?'':mode==='hidden'?'hidden_':'bonus_')+(port?'port':'land');
 const s=Math.max(w/W,h/H);
 f.draw(bg,W*(1-s)/2,H*(1-s)/2,W*s,H*s);
 c.fillStyle='#12072e36';c.fillRect(-w,-h,3*w,3*h);
 if(mode==='press'){TP.pressRoom(f);return}
 if(f.reduce)return;
 c.save();c.globalCompositeOperation='screen';
 for(let i=0;i<2;i++){
   const left=i===0;c.save();c.translate(left?W*.074:W*.91,H*.77);c.rotate((left?.14:-.24)+.25*phase(now+730*i,mode==='base'?8700:4100));
   let beam=c.createLinearGradient(0,-H,0,0);beam.addColorStop(0,'#ff89de00');beam.addColorStop(1,left?'#ffa16146':'#23ebff3c');
   c.fillStyle=beam;c.beginPath();c.moveTo(-10,0);c.lineTo(-170,-H);c.lineTo(95,-H);c.lineTo(12,0);c.fill();c.restore();
 }
 for(let i=0;i<28;i++){
   const q=(now/(4300+127*i)+i*.337)%1;
   c.globalAlpha=.6*Math.sin(q*Math.PI);
   circle(c,((i*457)%W)+14*phase(now+i*216,4700),H*(.96-.85*q),2+(i%4)*.9,[mint,gold,pink][i%3]);
 }
 c.restore();
}
function plate(f,b,s,col,h=.52){art(f,'ui/logo_plate',b);f.text(s,b.cx,b.cy,h*b.h,b.w*.79,{top:col,bottom:col})}
const rolling=(f,v,done)=>done?f.money(v):v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function hud(f){
 const {G,L,text,hit,ctx:c,port}=f;
 for(const [id,b]of Object.entries(L.hud)){
   art(f,'ui/panel',b);
   let value=id==='bal'?G.balance:id==='win'?G.win:G.busy?G.book.cost*G.stake:f.cost;
   let label=id==='bal'?'BALANCE':id==='win'?'WIN':G.busy&&Object.hasOwn(window.CFG.buyCosts,G.viewMode)?'FEATURE':(G.busy?G.viewMode==='boost':G.ante)?'BOOST 2×':'BET';
   text(label,b.cx,b.cy-b.h*.184,b.h*.245,b.w*.76,{top:mint});
   text(rolling(f,value,id!=='win'||!['lines','floor'].includes(G.phase)||f.t>=f.scene.duration*.79),b.cx,b.cy+b.h*.143,b.h*.35,b.w*.78,{top:ivory});
 }
 for(const [id,b]of Object.entries(L.btn)){
   const {cx:x,cy:y,w:s}=b,auto=id==='auto'&&G.auto>0,busy=(G.busy||G.auto>0&&id!=='menu')&&id!=='sound'&&id!=='spin'&&!auto;
   let key=id==='buy'?'buyh':id==='ante'?(G.ante?'ante_on':'ante_off'):id==='turbo'&&G.speed==='super'?'turbo-2':id;
   c.save();if(busy)c.globalAlpha=.66;
   if(auto||id==='spin'&&G.busy){
     art(f,'ui/kit/_blank-square',b);
     if(auto)text('×'+G.auto,x,y,s*.43,s*.77);
     else{c.fillStyle=gold;c.beginPath();c.roundRect(x-.172*s,y-.172*s,s*.344,s*.344,.048*s);c.fill()}
   }else art(f,'ui/kit/'+key,b);
   if(id==='sound'&&!G.sound){c.lineCap='round';c.beginPath();c.moveTo(x-s*.28,y+s*.28);c.lineTo(x+s*.28,y-s*.28);c.lineWidth=s*.123;c.strokeStyle=ink;c.stroke();c.lineWidth=s*.065;c.strokeStyle=pink;c.stroke()}
   if(id==='turbo'&&G.speed!=='normal'||id==='ante'&&G.ante)circle(c,x+s*.32,y-s*.32,s*.08,mint);
   if(id==='auto'&&auto)circle(c,x+s*.32,y-s*.32,s*.08,pink);
   c.restore();if(!busy)hit(id,x,y,s,s,()=>f.action(id));
 }
}
function platters(f){
 const {ctx:c,G,board:b,step,t,scene}=f,u=b.cell;
 for(let k=0;k<5;k++){
   const x=b.x+u*(k+.5),y=f.L.frame.y+u*47/240;
   let row=G.bank[k]??-1;
   if(G.step?.kind==='flip'&&row>=0)row=3-row;
   if(row>=0&&G.mode==='press')TP.pressPlatter(f,k,x,y,row);
   else if(row>=0){
     c.save();c.beginPath();c.arc(x,y,u*.116,0,tau);c.lineWidth=u*.014;c.strokeStyle=G.step?.kind==='flip'?pink:mint;c.stroke();
     for(let j=0;j<4;j++){c.fillStyle=j===row?gold:'#493065';c.fillRect(x-u*.05,y+u*(j*.039-.072),u*.10,u*.026)}
     c.restore()
   }
   let take=G.phase==='capture',give=G.phase==='return',locked=take?scene.record.find(v=>v[0]===k)?.[1]:give&&row>=0?row:null;
   if(locked==null)continue;
   let q=sat((t/scene.duration-.059*k)/.73);if(give)q=1-q;
   const px=x+u*.31*Math.sin(q*Math.PI),py=(b.y+(locked+.5)*u)*(1-q)+y*q,z=u*(1-.73*q);
   c.save();c.translate(px,py);c.rotate(Math.sin(q*Math.PI)*.52);c.shadowColor=mint;c.shadowBlur=15;
   f.draw('symbols/wild',-z/2,-z/2,z,z);
   if(give&&G.stamps[k])f.text('×'+G.stamps[k]*2,0,z*.27,z*.29,z*.8,{top:ivory,bottom:gold});
   c.restore()
 }
}
function info(f){
 let {G,scene,t,L,port}=f,s=G.step,n=G.phase;
 if(n==='floor')return 'MINIMUM';
 if(n==='stamp')return '×2 STAMP!';
 if(G.anticReel===4&&G.reels[4]?.tease5)return 'FIFTH VINYL?';
 if(n==='scratch')return 'SCRATCH!';
 if(n==='wind'||n==='return'||n==='needle'||s?.route)return s.kind==='flip'?'B-SIDE':'NEEDLE DROP';
 if(G.mode==='press')return (port?'FINAL PRESS   •   ':'')+G.stepNo+' / 8 SPINS';
 if(G.mode==='hidden')return n==='lock'?'TAPE LOCKED!':G.left+' RESPINS';
 if(G.mode!=='base')return n==='capture'?'RECORDED!':(n==='spin'?G.stepNo:8-G.left)+' / 8 SPINS';
 if(G.anticReel>=0)return 'ONE MORE…';
 if(G.preview)return G.preview;
 return ''
}
function board(f){
 const {ctx:c,W,H,L,G,t,scene,port,board:b}=f,u=b.cell,n=G.phase,s=G.step;
 world(f);
 c.save();c.shadowBlur=15;c.shadowColor='#100525bc';c.shadowOffsetY=7;art(f,'ui/reel_bg',b);c.restore();
 const ff={...f,phase:n==='lines'?'win':n,scatterCells:[]};
 if(n==='scratch')ff.slide={col:s.scratch,p:ease((t/scene.duration-.17)*1.46)};
 if(n==='needle'){
   ff.route=s.route.map((r,i)=>[i,r]);if(s.kind==='flip')ff.route.reverse();
   ff.routeP=sat(t/scene.duration*1.4);ff.color=s.kind==='flip'?pink:mint;
 }
 if(n==='stamp'){ff.phase='trigger';ff.triggerCells=s.stamped}
 if(n==='lock'){ff.phase='trigger';ff.triggerCells=s.tapes.slice(scene.prev.tapes.length).map(d=>[d.c,d.r])}
 TP.reels(ff);
 art(f,'ui/reel_frame',L.frame);platters(f);
 if(n==='stamp')TP.stampWild(f);
 if(n==='spin')TP.masterTease(f);
 if(!f.reduce){
   for(let k=0;k<2;k++)for(let i=0;i<6;i++){
     let x=L.frame.x+(k?1352:48)*u/240;
     let level=2+Math.round(1.8*phase(f.now+k*449,500)+1.25*phase(f.now+k*153,985));
     if(i<=level){c.fillStyle=i>3?'#ff6499c7':G.mode==='press'?'#ffc332':'#6cfff491';c.fillRect(x-u*.063,b.cy-u*(.7+.084*i),u*.126,u*.04)}
   }
 }
 art(f,'lettering/backspin',L.logo);plate(f,L.max,'MAX 5,000×',gold);
 const {x,y,size}=L.mascot;c.save();
 let shade=c.createRadialGradient(x+size*.5,y+size*.5,40,x+size*.5,y+size*.5,size*.63);shade.addColorStop(0,'#170931cf');shade.addColorStop(1,'#13093300');c.fillStyle=shade;c.fillRect(x-50,y-50,size+100,size+100);
 c.fillStyle='#100525a8';c.beginPath();c.ellipse(x+size*.5,y+size*.962,size*.305,size*.037,0,0,tau);c.fill();c.restore();
 // Restart the waiting routine after a short quiet hold. Ordinary reel stops stay neutral.
 if(n==='idle'&&!f.reduce&&t>240)TP.host({...f,poseAt:f.now-t+240,resting:true});
 else if(G.pose==='idle'&&n!=='scratch')f.draw('mascot/idle',x,y,size,size);
 else if(n==='scratch')TP.host({...f,poseAt:f.now-(2460+1020*sat(t/scene.duration))});
 else TP.host(f);
 let message=info(f);
 if(message)plate(f,L.status,message,n==='scratch'?pink:G.mode==='press'||G.reels[4]?.tease5&&G.anticReel===4?gold:mint);
 if(!port&&G.mode!=='base'){
   let a={...L.status,cx:L.logo.cx,x:L.logo.cx-L.status.w/2,cy:540,y:540-L.status.h/2};
   const held=(n==='spin'?(scene.prev?.tapes||[]):G.tapes).reduce((sum,d)=>sum+d.value,0);
   plate(f,a,G.mode==='press'?'THE FINAL PRESS':G.mode==='hidden'?held+'× HELD':G.bank.filter(z=>z>=0).length+' SAVED',gold,.43);
   if(G.mode==='press'){
     const v=s?.route&&s.wins?.find(w=>w.line==='needle'||w.count===5&&w.symbol==='wild');
     const points=G.stamps.reduce((a,b)=>a+2*b,0);
     let label;
     if(n==='needle'||n==='lines'&&s?.route){
       if(v?.mult)label=v.cut?'CAP APPLIED':f.money(v.base*G.stake)+' × '+v.mult;
       else label='5 WILDS'
     }else label=points?'STAMPS  ×'+points:'5 WILDS SAVED';
     f.text(label,a.cx,a.cy+98,39,338,{top:ivory,bottom:gold})
   }
 }
 if(!G.preview||message!==G.preview)f.text(G.preview||'DEMO',W*.5,port?29:21,port?30:26,270,{top:mint});
 hud(f);
 if(n==='floor')TP.floorCredit(f);
 if(n==='lines'&&s.x>0){
   let q=sat(t/265),w=u*(.36+.15*Math.sin(q*Math.PI));
   let lab=rolling(f,G.win-G.baseline,t>=scene.duration*.79);f.text(lab,W/2,b.cy-u*.11*ease(q),w,u*3.7,{top:ivory,bottom:gold})
 }
 if(n==='award'){
   const timer=t/scene.duration,delay=400;
   TP.awards({...f,money:v=>rolling(f,v,timer>=.657),t:delay+timer*2450,end:delay+1610,duration:delay+2450,count:(G.tier==='max'?G.book.total:s.x)*G.stake*sat(timer/.657)**.81,phase:'win'});
 }
}

function feature(f){
 const {ctx:c,W,H,port,G,t,scene,text}=f,n=G.phase,out=n==='outro',vault=G.mode==='hidden',d=G.mode==='double',q=sat(t/scene.duration);
 world(f);
 if(G.mode==='press'&&n!=='wind'){(out?TP.pressOutro:TP.pressIntro)(f);return}
 c.fillStyle='#17072d90';c.fillRect(-W,-H,3*W,3*H);
 if(n==='wind'){
   const flip=G.step.kind==='flip',x=W/2,y=H*.5,z=Math.min(W,H)*.86;
   c.save();c.translate(x,y);TP.rays(c,t,800,.55,flip);c.scale(flip?Math.abs(Math.cos(q*Math.PI)):1,1);c.rotate((flip?-1:1)*q*q*tau*1.35);
   f.draw('symbols/scatter',-z/2,-z/2,z,z);c.restore();
   text(flip?'B-SIDE':'NEEDLE DROP',x,y,port?141:168,W*.86,{top:ivory,bottom:flip?pink:mint});return
 }
 const key=out?'feature/bonus_outro':vault?'feature/hidden_reveal':'feature/bonus_intro';
 if(!vault||out){
   c.save();c.translate(W/2,H*.49);const zoom=port?.88:1.18;
   c.scale(zoom,zoom);f.draw(key,-800,-450,1600,900);c.restore();
 }else{
   let z=port?1.18:1.2;f.draw(key,W/2-800*z,H/2-450*z,1600*z,900*z);
   c.fillStyle='#10032596';c.fillRect(-W,-H,3*W,3*H)
 }
 c.save();c.translate(W*.5,H*.49);
 c.save();TP.rays(c,t,port?705:831,.16,true);
 if(out){TP.burst(f,t,62,850,220,.72);TP.burst(f,t-1260,26,140,305,.94)}
 c.restore();
 const k=f.reduce?1:.7+.3*ease(t/350);c.scale(k,k);
 const name=out?'TOTAL WIN':vault?'LOST TAPE':d?'DOUBLE DROP':'SOUNDCHECK';
 text(name,0,-158,port?107:122,port?812:1060,{top:ivory,bottom:gold});
 const total=G.book.total,front=out?rolling(f,total*G.stake*Math.pow(sat(q/.72),.77),q>=.72):vault?'3 RESPINS':'8 FREE SPINS';
 text(front,0,-6,out?154:119,port?791:990,{top:'#fffddd',bottom:mint});
 const drops=G.book.steps.filter(j=>j.route).length;
 const memo=out?(vault?G.book.steps.filter(j=>j.kind==='tape').length+' RESPINS':(G.book.steps.filter(j=>j.kind==='record').length+' SPINS   •   '+drops+(drops===1?' DROP':' DROPS'))):vault?'NEW TAPES RESET RESPINS':d?'SAVE WILDS  •  PLAY BOTH SIDES':'SAVE WILDS FOR THE FINAL LINE';
 text(memo,0,129,47,port?775:1010,{top:ivory});
 text(out?'TAP TO CONTINUE':'MAX WIN 5,000×',0,213,41,740,{top:gold});c.restore();
 if(port){f.draw('lettering/backspin',W/2-209,165,418,292.6)}
 if(G.preview)text(G.preview,W*.5,H*.936,49,620,{top:mint})
}
TP.scene=f=>{
 const n=f.G.phase;
 if(['intro','outro','wind'].includes(n))feature(f);
 else board(f)
};
// Keep a fixed hit area under each moving card. Animated bounds would flicker near the edges.
TP.cardMotion=function(f,page,boxes){
 const {G,now,reduce}=f,p=G.pointer;
 let state=G.cardFocus;
 if(!state||state.page!==page)state=G.cardFocus={page,at:now-16,items:boxes.map(()=>({v:0,active:false,enter:0}))};
 const k=1-Math.exp(-Math.min(80,Math.max(0,now-state.at))/66);state.at=now;
 return boxes.map(({x,y,w,h},i)=>{
   const a=state.items[i],inside=!!p&&Math.abs(p.x-x)<=w/2&&Math.abs(p.y-y)<=h/2;
   if(inside&&!a.active)a.enter=now;
   a.active=inside;a.v+=((inside?1:0)-a.v)*k;
   if(a.v<.001)a.v=0;
   const age=now-a.enter;
   const wave=sat(age/550),v=reduce?0:a.v;
   return {i,over:inside,age,v,light:reduce?Number(inside):a.v,
     hop:inside&&v?Math.sin(wave*Math.PI*2)*Math.sin(wave*Math.PI)*v:0,
     sweep:inside&&v&&age<720?age/720:-1}
 })
};
TP.sheen=(c,x,y,w,h,t)=>{
 if(t<=0||t>=1)return;
 c.save();c.beginPath();c.roundRect(x,y,w,h,w*.055);c.clip();
 const cx=x+w*(1.9*ease(t*.82)-.45),cy=y+h*.54;
 const g=c.createLinearGradient(cx-w*.22,cy-h*.062,cx+w*.22,cy+h*.062);
 for(const [n,a]of [[0,0],[.42,.10],[.5,.29],[.61,.12],[1,0]])g.addColorStop(n,'rgba(255,240,184,'+a+')');
 c.fillStyle=g;c.fillRect(x,y,w,h);c.restore();
};
TP.splash=f=>{
 const {ctx:c,W,H,port,now,G,text}=f;world(f,'base');c.fillStyle='#100522af';c.fillRect(-W,-H,3*W,3*H);
 const t=now-G.bootAt;
 if(port)f.draw('lettering/backspin',W*.5-234,21,468,327.6);
 else f.draw('lettering/backspin',W*.5-157,0,314,219.8);
 const lines=[['SCRATCH','ONE REEL SPINS BACK',pink],['8 FREE SPINS','LAND 3 GOLD RECORDS',mint],['5,000×','MAX WIN',gold]];
 const boxes=lines.map((_,i)=>port?{x:W/2,y:568+i*430,w:940,h:406}:{x:W/2+(i-1)*568,y:548+(i===1?73:0),w:510,h:680});
 const cards=TP.cardMotion(f,'splash',boxes);
 for(const {i,hop,v,light,sweep,age} of cards.sort((a,b)=>a.light-b.light)){
   const [a,b,col]=lines[i],{x,y,w,h}=boxes[i],q=f.reduce?1:ease((t-i*75)/375);
   const dy=f.reduce?0:5*phase(t+i*310,2400)*(1-v);
   c.save();c.globalAlpha=q;c.translate(x,y+(1-q)*90+dy-(port?5:17)*v-(port?4:14)*hop);
   c.rotate((i-1)*v*(port?.009:Math.PI/120));
   const z=1+(port?.037:.10)*v;
   c.scale(z,z);
   c.save();
   if(light>0){
     c.shadowColor='rgba(255,183,58,'+(.92*light)+')';
     c.shadowBlur=light*(port?10:22);c.shadowOffsetY=4*light;
   }
   const l=port?-470:-w/2,top=port?-205:-h/2,iw=port?306:w,ih=port?408:h;
   f.draw('feature/splash_'+(i+1),l,top,iw,ih);c.restore();
   if(light>0){
     c.save();c.globalCompositeOperation='screen';c.globalAlpha=.113*light*q;
     f.draw('feature/splash_'+(i+1),l,top,iw,ih);c.restore();
     TP.sheen(c,l+iw*.042,top+ih*.033,iw*.916,ih*.926,sweep);
     // Short staggered flashes on the platter, the records and the crown.
     for(let j=0;j<3;j++){
       const flash=v*Math.sin(Math.PI*sat((age-j*82)/470));
       if(flash<.01)continue;
       c.save();c.translate(l+iw*[.22,.76,.52][j],top+ih*[.44,.27,.14][j]);
       c.rotate(flash*.58);const size=iw*.095*flash;
       f.draw('feature/fx/star',-size,-size,2*size,2*size);c.restore()
     }
   }
   if(port){
     text(a,142,-51-11*hop,87,540,{top:ivory,bottom:col});text(b,142,51,45,510,{top:ivory});
     const sub=['THE FINAL STOP COUNTS','SAVE WILDS FOR PLAYBACK','MAXIMUM PER ROUND'][i];text(sub,142,118,31,492,{top:col});
   }else{
     text(a,0,h*.314-12*hop,64+3*v,417,{top:ivory,bottom:col});text(b,0,h*.408,34,411,{top:ivory})
   }
   c.restore()
 }
 const y=port?H-134:H-60;
 text('TAP TO PLAY',W/2,y,port?75:53,640,{top:ivory,bottom:mint});
 text('PLAY MONEY   •   HOOLIGANS STUDIOS',W/2,y+(port?72:42),port?28:21,730,{top:ivory});
};
})(window.TP=window.TP||{});
