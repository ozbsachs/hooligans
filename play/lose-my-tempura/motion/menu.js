/* Station guide, Carved Slab controls and demo orders.
 * As in Backspin the painted geometry is the single source of truth for input. */
(function(){
'use strict'
const offers={
  rush:{label:'RUSH HOUR',cost:3,accent:'#4edfc0',sub:'MORE BELLS',lines:['MORE CHANCES TO LAND BELLS','THE EXTRA COST APPLIES EACH SPIN']},
  bonus:{label:'LAST ORDERS',cost:100,accent:'#ffd461',sub:'8 FREE SPINS',lines:['8 FREE SPINS','PRINTER WILDS LAND MORE OFTEN']},
  meltdown:{label:'KITCHEN MELTDOWN',cost:300,accent:'#ff8064',sub:'8 FREE SPINS',lines:['8 FREE SPINS','START WITH 2× AND 3× PINNED']}
}
const waiting=g=>g.phase==='idle'&&!g.auto&&!g.rgsWait&&!g.error&&!g.resume
function playIcon(g,id,r,enabled=true,tone='sea',embedded=false){
  const {kit,ink,dark,gold,cream,red,mint,box,dot,plate,paint,line,poly,enamel,tau}=window.Slab
  const c=g.ctx,sz=r.h,pressed=g.down===id&&enabled,hot=g.hover===id&&enabled
  const f=pressed?.943:hot?1.015:1
  const face=box(r.cx,r.cy+(pressed?.025*sz:0),r.w*f,sz*f)
  c.save();c.lineJoin='round';c.lineCap='round'
  if(!embedded)kit(g,face,!enabled?'off':tone)
  const scale=face.h/100*(embedded&&id!=='vol'?1.15:1)
  c.translate(face.cx,face.cy);c.scale(scale,scale)
  const fg=enabled?(embedded&&tone==='jade'?mint:id==='spin'||(embedded&&hot)?cream:gold):'#778da3'
  function seal(p,fill=fg){
    c.save();c.translate(0,2.2);poly(c,p,ink,ink,4.7);c.restore()
    poly(c,p,fill,ink,3.6);poly(c,p,fill)
  }
  function arrow(radius,angle,width,start,end){
    c.save();c.rotate(angle);c.beginPath()
    c.arc(0,0,radius,start,end)
    let ax=radius*Math.cos(end),ay=radius*Math.sin(end)
    for(let [col,w] of [[ink,width+5.3],[fg,width]]){
      c.lineWidth=w;c.strokeStyle=col;c.stroke()
    }
    c.translate(ax,ay);c.rotate(end+Math.PI/2)
    poly(c,[-6,-8,10,0,-6,8],fg,ink,3.5)
    poly(c,[-7,-6,7,0,-7,6],fg);c.restore()
  }
  if(id==='buy'){
    // The word itself, in the house brush. Static. (Social builds map it to PLAY through the canvas text hook.)
    g.txt('BUY',0,-1,44,fg,84,ink,5.5)
    if(g.mode==='rush'){dot(c,29,28,10,mint,ink,3);line(c,25,28,28,32,ink,3);line(c,28,32,34,24,ink,3)}
  }else if(id==='spin'){
    if(g.phase==='spin'){
      c.save();c.rotate(g.t*4);arrow(31,0,5,3.52,5.54);arrow(31,Math.PI,5,3.52,5.54);c.restore()
      plate(c,box(0,0,29),cream,ink,3.2,3)
    }else{
      arrow(31,0,5,3.66,5.42);arrow(31,Math.PI,5,3.66,5.42)
      enamel(g,g.auto?String(g.auto):g.replay?(g.replay.win!=null?'REPLAY':'PLAY'):'SPIN',0,-.5,30,65,'#fff8d2','#ffdc70','#511b23')
    }
  }else if(id==='vol'){
    // A loudspeaker: the cone and, when the sound is on, three arcs of sound. Off (muted or at zero) it carries a cross instead.
    seal([-34,-14,-16,-14,10,-34,10,34,-16,14,-34,14],fg)
    const off=g.muted||g.vol<=0
    if(!off){
      const n=g.vol>.66?3:g.vol>.33?2:1
      for(let j=1;j<=n;j++){c.beginPath();c.arc(8,0,10+j*10,-.78,.78);for(const [col,w] of [[ink,8.2],[fg,4.4]]){c.lineWidth=w;c.strokeStyle=col;c.stroke()}}
    }else{
      for(const [col,w] of [[ink,9],[g.muted?'#ff7a5c':fg,5]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(22,-17);c.lineTo(42,17);c.moveTo(42,-17);c.lineTo(22,17);c.stroke()}
    }
  }else if(id==='menu'){
    for(let y of [-18,0,18])plate(c,box(0,y,51,11),fg,ink,3.5,2)
  }else if(id==='speed'){
    if(!g.speed){
      for(const z of [-12,12])seal([z-8,-21,z+13,0,z-8,21,z-8,9,z+1,0,z-8,-9],enabled?cream:fg)
    }else{
      for(let z of g.speed===2?[-13,13]:[0]){
        c.save();c.translate(z,0);if(g.speed===2)c.scale(.71,.86)
        seal([-6,-27,16,-27,3,-7,19,-7,-11,28,-4,6,-20,6],fg);c.restore()
      }
    }
  }else if(id==='auto'){
    arrow(23,0,7,3.3,5.8);arrow(23,Math.PI,7,3.3,5.8)
    // While autoplay runs the spins left show on the button itself, never under 8 px tall, outlined in ink.
    if(g.auto)g.txt(String(g.auto),0,1,Math.max(46,820/face.h),cream,86,ink,Math.max(6,820/face.h*.16))
    else poly(c,[-5,-8,8,0,-5,8],cream,ink,1.7)
  }
  c.restore()
}
// The balance as the player should see it right now: during a demo win count it climbs with the counter. The bar and the menu both use it.
const balanceNow=g=>g.fmt(g.balance)
// One pass of the same painted steel as the reels. The parting lines separate
// controls without carving a whole new stone around each pictogram.
function tray(g,r){
  const {kit,ink,plate,inset,line}=window.Slab,c=g.ctx,h=r.h
  kit(g,r,'ice')
  const well=inset(r,h*.071)
  plate(c,well,'#0c1b33',ink,h*.021,h*.087)
  plate(c,inset(well,h*.018),'#10233b','#284964',h*.013,h*.075)
  line(c,r.x+h*.2,r.y+h*.094,r.x+r.w-h*.2,r.y+h*.094,'#40667d',h*.012)
}
function seam(c,x,y,h){
  const {line}=window.Slab
  line(c,x,y-h/2,x,y+h/2,'#07152b',h*.049)
  line(c,x+h*.019,y-h/2,x+h*.019,y+h/2,'#38546c',h*.029)
}
// Both tracks use the same brass thumb. Track endpoints correspond exactly
// to the first and last choices; a captured drag can continue past the ends.
function track(c,x,x2,y,frac,r,enabled){
  const {line,dot,ink,gold,cream,mint,steel}=window.Slab,k=x+(x2-x)*frac
  line(c,x,y,x2,y,'#061122',r*1.32)
  line(c,x,y,x2,y,'#47607b',r*.79)
  if(frac>0)line(c,x,y,k,y,enabled?mint:steel,r*.79)
  dot(c,k,y,r,enabled?'#c67322':steel,ink,r*.39)
  dot(c,k,y-r*.15,r*.83,enabled?gold:'#7e95ac')
  line(c,k-r*.33,y-r*.46,k+r*.25,y-r*.46,enabled?cream:steel,r*.22)
}
function controls(r,p){
  const {box}=window.Slab,{cx,cy,x,y,w,h}=r
  const edge=x+w
  if(p){
    const plate=box(cx,y+.224*h,w,.448*h),by=y+.727*h
    const spin=box(edge-.27*h,by,.54*h),buy=box(x+.237*h,by,.474*h)
    const a=buy.x+buy.w+h*.025,b=spin.x-h*.025,step=(b-a)/4
    const rail=box((a+b)*.5,by,b-a,.412*h)
    const key=i=>box(a+step*(i+.5),by,step-.4,.474*h)
    return {buy,spin,plate,rail,menu:key(0),vol:key(1),speed:key(2),auto:key(3),
      readout:box(cx,plate.cy,w-.254*plate.h,plate.h*.794)}
  }
  const spin=box(edge-.5*h,cy,h),buy=box(x+.431*h,cy,.862*h)
  const a=buy.x+buy.w+h*.034,b=spin.x-h*.034
  const plate=box((a+b)/2,cy,b-a,h*.935),u=h*.535
  const left=a+u*.5+h*.039,right=b-u*.5-h*.039
  const key=(x,i)=>box(x,cy+i*.25*h,u,h*.495)
  return {buy,spin,plate,menu:key(left,-1),vol:key(left,1),speed:key(right,-1),auto:key(right,1),
    readout:box(plate.cx,cy,right-left-u-.01*h,plate.h*.794)}
}
function hud(g){
  const {gold,cream,steel,mint,box,line,dot,clamp}=window.Slab
  const {ctx:c,L,bet,bets}=g,r=L.hud,H=r.h,p=L.portrait||r.stacked
  const feature=g.mode==='bonus'||g.mode==='meltdown',rush=g.mode==='rush'
  const fl=g.flags||{},rep=g.replay,noBuy=!!rep||!!fl.disabledBuyFeature,noAuto=!!rep||!!fl.disabledAutoplay,noSpeed=!!fl.disabledTurbo
  const lastSpin=feature&&g.left===0
  const cost=rush?bet*3:bet,allow=waiting(g)&&!feature&&!rep
  // While the receipt or plaque is counting, keep the last settled readout.
  const award=(g.phase==='award'||g.phase==='tally')&&!rep
  const shownTotal=award?g.fmtLike(g.shownTotal(),g.total):g.fmt(rep&&rep.win!=null?rep.win:g.total)
  const shownBalance=rep?g.fmt(rep.win!=null?rep.win:g.win):balanceNow(g)
  const {buy,spin,plate:R,menu,vol,speed,auto,rail,readout:A}=controls(r,p),h=R.h
  const menuOK=['spin','award','tally','idle'].includes(g.phase)&&!g.wiping()&&!g.rgsWait&&!g.error
  const autoOK=!feature&&!noAuto&&(waiting(g)||!!g.auto)
  function reg(id,hit,fn,ok=true){if(ok&&!g.volOpen)g.hit(id,hit,fn)}
  function open(id){g.volOpen=false;g.menu=id;g.page=0}
  c.save();c.lineJoin='round';c.lineCap='round'
  tray(g,R)
  if(rail){
    tray(g,rail)
    for(const key of [vol,speed,auto])seam(c,key.x,rail.cy,rail.h*.476)
  }else{
    for(const key of [menu,speed]){
      line(c,key.cx-H*.127,R.cy,key.cx+H*.127,R.cy,'#38546c',H*.015)
    }
    seam(c,A.x,A.cy,h*.602);seam(c,A.x+A.w,A.cy,h*.602)
  }
  // No live, invisible stake controls under the sound track.
  g.volBtn=vol;g.volPanel=A
  if(!g.volOpen){
    const split=A.x+A.w*(feature?.5:.405),cy=A.cy
    const bx=(A.x+split)/2,tx=(split+A.x+A.w)/2
    const valueH=Math.max(h*(p?.391:.354),8),labelH=Math.max(h*(p?.244:.214),7)
    function pair(x,w,label,value,accent=gold){
      const y=cy+(feature?.03:-.072)*h
      g.txt(label,x,y-h*.145,labelH,accent,w)
      g.txt(value,x,y+h*.151,valueH,cream,w)
    }
    seam(c,split,cy,h*.562)
    const readWin=rep?g.fmt(rep.win!=null?rep.win:feature?g.total:g.win):shownTotal
    pair(bx,(split-A.x)*.916,rep?'WIN':feature?'TOTAL WIN':'BALANCE',rep||feature?readWin:shownBalance)
    if(feature){
      pair(tx,A.w*.457,offers[g.mode].label,lastSpin?'LAST SPIN':g.left+(g.left===1?' FREE SPIN':' FREE SPINS'),mint)
    }else{
      const width=A.x+A.w-split
      const cell=Math.min(width*.245,h*(p?.745:.561))
      const pad=Math.min(h*.113,width*.041),left=split+pad+cell/2,right=A.x+A.w-pad-cell/2
      const span=right-left-cell,sy=cy+h*.32
      pair(tx,span,rush?'RUSH BET':'BET',g.fmt(cost),rush?mint:gold)
      const index=Math.max(0,bets.indexOf(bet)),steps=bets.length-1
      const size=Math.min(h*.064,span*.08),trackW=span-2*size
      const start=tx-trackW/2,end=tx+trackW/2
      track(c,start,end,sy,steps>0?index/steps:0,size,allow&&steps>0)
      const dragH=Math.min(A.h,Math.max(h*.35,p?32:16))
      reg('slider',box(tx,Math.min(sy,A.y+A.h-dragH/2),span-.4,dragH),
        xx=>g.action('bet',bets[Math.round(clamp((xx-start)/trackW)*steps)]),allow&&steps>0)
      for(const i of [-1,1]){
        const id=i<0?'minus':'plus',x=i<0?left:right,n=index+i,ok=allow&&n>=0&&n<bets.length
        const radius=cell*(ok&&g.down===id?.359:ok&&g.hover===id?.429:.395)
        const fill=ok?gold:steel,gl=radius*.501,gw=radius*.224
        dot(c,x,cy+radius*.105,radius,'#07162c')
        dot(c,x,cy,radius,ok?'#204c62':'#172e45',ok?'#6bb2bd':'#36536d',radius*.093)
        line(c,x-gl,cy,x+gl,cy,fill,gw)
        if(i>0)line(c,x,cy-gl,x,cy+gl,fill,gw)
        reg(id,box(x,cy,cell,A.h),()=>g.action('bet',bets[n]),ok)
      }
    }
  }
  playIcon(g,'buy',buy,allow&&!noBuy,rush?'jade':'sea')
  reg('buy',buy,()=>open('buy'),allow&&!noBuy)
  playIcon(g,'spin',spin,true,'fire')
  reg('spin',spin,()=>g.action('spin'))
  function utility(id,key,enabled,on=false){
    const z=Math.min(key.w*.809,key.h*(p?.652:.687))
    playIcon(g,id,box(key.cx,key.cy,z),enabled,on?'jade':'sea',true)
  }
  utility('menu',menu,menuOK||!!g.rgsWait)
  reg('menu',menu,()=>open('menu'),menuOK)
  utility('vol',vol,true,g.volOpen)
  utility('speed',speed,!noSpeed,!!g.speed)
  reg('speed',speed,()=>g.action('speed'),!noSpeed)
  utility('auto',auto,autoOK,!!g.auto)
  reg('auto',auto,()=>g.auto?g.action('auto',0):open('auto'),autoOK)
  c.restore()
}
function overlay(g){
  if(!g.menu)return
  g.volOpen=false
  const {ctx:c,w,h,menu,mode,bet,offer}=g,p=h>w*.97,mid=w*.5
  const {gold,cream,mint,red,steel,ink,dark,box,fit,cut,plate,line,screw,hero,kit,enamel,frame,inset}=window.Slab
  const close=()=>g.action('close'),nav=(id,page=0)=>{g.menu=id;g.page=page}
  g.hits.length=0
  c.save();c.lineJoin='round';c.lineCap='round'
  c.fillStyle='rgba(6,12,31,.82)';c.fillRect(0,0,w,h)
  const wide=menu==='buy'||menu==='pays',high=wide||menu==='confirm'
  const H=p?Math.min(h*.915,w*(high?1.58:1.23)):Math.min(h*(high?.90:.77),w/(wide?1.32:1.06))
  const tiny=!p&&h<300 // the popout: the paytable panel uses the full width so six tabs and the rules stay readable
  const W=p?w*.945:Math.min(w*.93,H*(menu==='buy'?1.46:menu==='pays'?(tiny?1.72:1.27):1.065))
  const R=box(mid,h*.5,W,H),u=Math.min(W,H),X=a=>R.x+a*W,Y=a=>R.y+a*H
  // One solid panel behind every menu, the buy menu included: nothing behind it shows through.
  plate(c,R,'#47728a',ink,u*.015,u*.051)
  plate(c,inset(R,u*.009),'#9abac7',null,0,u*.046)
  plate(c,inset(R,u*.018),'#26415b',ink,u*.006,u*.038)
  plate(c,inset(R,u*.032),'#11213c',ink,u*.005,u*.032)
  if(menu!=='buy')for(let x of [.055,.945])screw(c,X(x),Y(.946),u*.014)
  // Rules text never goes below 8 CSS px, even in the popout.
  const label=(s,x,y,size,max,col=cream)=>g.txt(String(s),X(x),Y(y),Math.max(size*u,8),col,max*W)
  function button(id,title,x,y,a,b,cb,tone='sea',yes=true,fs=.045){
    const r=box(X(x),Y(y),W*a,H*b),f=g.down===id?.944:g.hover===id?1.022:1
    const rr=box(r.cx,r.cy,r.w*f,r.h*f)
    kit(g,rr,yes?tone:'off')
    g.txt(title,rr.cx,rr.cy,Math.min(rr.h*.51,fs*u)*f,yes?cream:'#98a7b8',rr.w*.79)
    if(yes)g.hit(id,r,cb)
  }
  // AUTOPLAY is greyed out during a bonus, autoplay itself and a replay.
  const fl=g.flags||{},rep=g.replay,inBonus=g.mode==='bonus'||g.mode==='meltdown',noAuto=!!rep||!!fl.disabledAutoplay||inBonus||!!g.auto||!waiting(g),goBack=menu==='confirm'||menu==='pays'
  const title=({menu:'MENU',auto:'AUTOPLAY',pays:'PAYTABLE',buy:'BONUS BUY',confirm:offers[offer]?.label})[menu]||''
  enamel(g,title,mid,Y(menu==='buy'?(p?.067:.077):.104),u*(menu==='buy'?.088:.081),W*.69)
  const closeR=box(X(menu==='buy'?(p?.9:.935):.914),Y(menu==='buy'?(p?.07:.09):.095),u*.096)
  kit(g,closeR,g.hover==='close'?'fire':'sea')
  for(let d of [-1,1])line(c,closeR.cx-u*.018,closeR.cy-d*u*.018,closeR.cx+u*.018,closeR.cy+d*u*.018,cream,u*.009)
  g.hit('close',closeR,close)
  if(menu==='menu'){
    label(rep?rep.label.toUpperCase()+', BET '+g.fmt(rep.bet):'BALANCE '+balanceNow(g),.5,.213,.043,.74,mint)
    button('pays','PAYTABLE AND RULES',.5,.346,.735,.139,()=>nav('pays'),'jade')
    button('mute',g.muted?'SOUND OFF':'SOUND ON',.5,.506,.735,.139,()=>g.action('mute'))
    button('menu-auto','AUTOPLAY',.5,.666,.735,.139,()=>nav('auto'),'sea',!noAuto)
    button('resume','BACK TO GAME',.5,.839,.63,.124,close,'fire')
  }else if(menu==='auto'){
    label('CHOOSE SPINS',.5,.239,.052,.73,mint)
    for(let [j,n] of [10,25,50,100].entries()){
      button('auto-'+n,''+n,.326+(j%2)*.35,.393+Math.floor(j/2)*.195,.31,.16,()=>g.action('auto',n),'sea',true,.076)
    }
    label((g.touch?'TAP':'CLICK')+' AUTOPLAY AGAIN TO STOP',.5,.713,.041,.79)
    label('STOPS WHEN A BONUS STARTS',.5,.757,.037,.79,mint)
    button('cancel','CANCEL',.5,.864,.49,.113,close)
  }else if(menu==='buy'){
    // Bet stepper: the prices on the cards follow the bet.
    // On phones the balance stays in the bar below, so the stepper gets the row.
    const k=g.bets.indexOf(bet),y=p?.139:.172,bh=p?.062:.08,bw=bh*H/W,fs=p?.058:.043
    const stepTo=d=>()=>g.action('bet',g.bets[k+d])
    button('buy-minus','-',p?.2:.255,y,bw,bh,stepTo(-1),'sea',k>0,.07)
    label('BET '+g.fmt(bet),p?.5:.39,y,fs,p?.4:.2,gold)
    button('buy-plus','+',p?.8:.525,y,bw,bh,stepTo(1),'sea',k<g.bets.length-1,.07)
    if(!p)label('BALANCE '+g.fmt(g.balance),.775,y,fs,.36,cream)
    for(let [i,id] of ['rush','bonus','meltdown'].entries()){
      const o=offers[id],off=id==='rush'&&mode==='rush',cost=bet*o.cost,can=off||cost<=g.balance
      const r=p?box(mid,Y(.295+i*.266),W*.91,H*.235):box(X(.18+i*.32),Y(.556),W*.292,H*.63)
      const key='offer-'+id,isHot=g.hover===key||g.down===key
      c.save();if(!can)c.globalAlpha=.62
      const v=frame(g,r,o.accent,[.03,.49,.96][i],off||isHot)
      const sx=p?v.x+v.w*.655:v.cx,sw=p?v.w*.585:v.w*.905
      const text=(s,y,size,col)=>g.txt(s,sx,v.y+v.h*y,u*size,col,sw)
      const subCol=id==='meltdown'?cream:o.accent   // the Meltdown card's 8 FREE SPINS is cream, not red
      if(p){
        hero(g,id,v.x+v.w*.175,v.cy,Math.min(v.h*.91,v.w*.377))
        text(o.label,.184,.062,o.accent)
        if(u*.036>=7)text(o.sub,.31,.036,subCol)
        if(can)text(off?'ACTIVE / TURN OFF':(id==='rush'?'ACTIVATE ':'BUY ')+o.cost+'×',.433,.047,cream)
        text(off?'BASE '+g.fmt(bet):g.fmt(cost),.659,.061,gold)
        text('MAX WIN 5,000×',.865,.037,cream)
      }else{
        text(o.label,.115,.058,o.accent)
        if(u*.036>=7)text(o.sub,.612,.036,subCol)
        hero(g,id,v.cx,v.y+v.h*.37,v.w*(id==='meltdown'?.62:.68))
        if(can)text(off?'ACTIVE / TURN OFF':(id==='rush'?'ACTIVATE ':'BUY ')+o.cost+'×',.711,.045,cream)
        text(off?'BASE '+g.fmt(bet):g.fmt(cost),.823,.062,gold)
        text('MAX WIN 5,000×',.939,.036,cream)
      }
      c.restore()
      // A card the player cannot afford keeps its dim; where the BUY line would be it says why, at full strength so it reads.
      if(!can)g.txt('LOW BALANCE',sx,v.y+v.h*(p?.433:.711),u*(p?.047:.045),'#ffbb62',sw)
      if(can)g.hit(key,r,()=>{if(off)g.action('buy','base');else{g.offer=id;nav('confirm')}})
    }
    if(!p)label('RUSH HOUR INCREASES YOUR BONUS CHANCE',.5,.947,.041,.875,mint)
  }else if(menu==='confirm'){
    const o=offers[offer],cost=bet*o.cost
    hero(g,offer,mid,Y(.35),Math.min(W*.62,H*.368))
    label(o.lines[0],.5,.572,.052,.8,offer==='meltdown'?cream:o.accent)
    label(o.lines[1],.5,.646,.044,.82)
    label('MAX WIN 5,000×',.5,.717,.039,.75,gold)
    button('back','BACK',.245,.85,.282,.124,()=>nav('buy'))
    button('confirm',(offer==='rush'?'ACTIVATE ':'BUY ')+g.fmt(cost),.645,.85,.478,.124,()=>g.action('buy',offer),'fire',cost<=g.balance,.056)
  }else if(menu==='pays'){
    const page=(g.page||0)%6
    const cfg=window.TempuraConfig
    const wrap=(txt,size,bw)=>{
      c.save();c.font=size+'px "Tempura Brush"';const rows=[];let cur=''
      for(const word of txt.split(' ')){const t=cur?cur+' '+word:word;if(cur&&c.measureText(t).width>bw){rows.push(cur);cur=word}else cur=t}
      if(cur)rows.push(cur);c.restore();return rows
    }
    label('MAX WIN 5,000×',.5,.185,.044,.84,gold)
    for(let [i,s] of ['PAYS','RULES','TICKETS','MODES','GUIDE','INFO'].entries())button('page-'+i,s,.5+(i-2.5)*.148,.271,.143,.099,()=>nav('pays',i),page===i?'jade':'sea',true,.042)
    if(page===0){
      const sy=.366,row=.054
      label('COUNT',.19,sy,.038,.205,mint)
      for(let [j,v] of cfg.threshold.entries())label(v+'+',.375+j*.159,sy,.038,.148,mint)
      for(let [i,k] of ['tempura','rice','ramen','dumpling','A','K','Q','J','10'].entries()){
        const yy=sy+(i+1)*row
        if(i%2===0)plate(c,box(mid,Y(yy),W*.83,H*row*.972),'#1b3650',null,0,H*.007)
        if(i<4)g.sprite(k,0,X(.19),Y(yy),H*row*1.32)
        else label(k,.19,yy,p?.057:.044,.15,gold)
        cfg.pays[k].forEach((v,j)=>label(v/100+'×',.375+j*.159,yy,p?.049:.041,.14))
      }
      label('PAYS SHOWN AS MULTIPLES OF YOUR BET',.5,.912,.035,.79,mint)
    }else if(page===4){
      // Every control the player can press, drawn as its own HUD button.
      // Controls the server has turned off (buy, autoplay, turbo, space bar) are left out.
      const rows=[
        ['spin','fire',(fl.disabledSpacebar?'SPIN':'SPIN, SPACE OR ENTER')+' STARTS A ROUND.'+(fl.disabledSlamstop?'':' PRESS AGAIN TO SKIP.')],
        ['bet','sea','USE - AND + OR DRAG TO SET YOUR BET.'],
        fl.disabledBuyFeature?null:['buy','sea','BUY OPENS BONUSES. CONFIRM THE PRICE. PICK RUSH AGAIN TO END IT.'],
        fl.disabledTurbo?null:['speed','sea',fl.disabledSuperTurbo?'SPEED SELECTS NORMAL OR TURBO.':'SPEED SELECTS NORMAL, TURBO OR SUPER TURBO.'],
        fl.disabledAutoplay?null:['auto','sea','AUTOPLAY STOPS ON A BONUS, A SECOND TAP OR ESC.'],
        ['vol','sea','DRAG OR USE ARROWS FOR VOLUME. TAP THE INNER SPEAKER TO MUTE.'],
        ['menu','sea','MENU OPENS HELP AND SOUND. X CLOSES.']





      ].filter(Boolean)
      const top=Y(.338),rh=(Y(.935)-top)/rows.length,ic=Math.min(rh*.84,W*.12),x0=X(.08)+ic+W*.03,tw=X(.925)-x0
      let size=Math.max(8,Math.min(rh*.36,u*.04)),laid
      for(;;){laid=rows.map(r=>wrap(r[2],size,tw));if(size<=8||laid.every(l=>l.length*size*1.2<=rh*.94))break;size=Math.max(8,size-.5)}
      for(let [i,[id,tone]] of rows.entries()){
        const cy=top+rh*(i+.5),r=box(X(.08)+ic/2,cy,ic)
        if(id==='bet'){kit(g,r,tone);g.txt('- +',r.cx,r.cy,ic*.42,gold,ic*.7)}
        else playIcon({...g,phase:'idle',auto:0,mode:'base',speed:0,hover:'',down:'',replay:null},id,r,true,tone)
        laid[i].forEach((row,j)=>{
          c.save();c.font=size+'px "Tempura Brush"';const rw=Math.min(tw,c.measureText(row).width);c.restore()
          g.txt(row,x0+rw/2,cy+(j-(laid[i].length-1)/2)*size*1.2,size,cream,tw)
        })
      }
    }else if(page===3||page===5){
      // Wrapped to the panel: the type shrinks (never below 8 px) until every line fits.
      const paras=page===3?[
        ['BASE GAME, 1× BET',['RTP 96.10%. MAX WIN 5,000× THE BET.']],
        fl.disabledBuyFeature?null:['RUSH HOUR, 3× BET',['STAYS ON, ALSO AFTER A BONUS, UNTIL YOU TURN IT OFF IN THE BUY MENU. EVERY SPIN COSTS 3× THE BET AND HAS MORE CHANCES TO LAND BELLS. WINS ARE MULTIPLES OF THE 1× BET. RTP 96.10%. MAX WIN 5,000× THE BET.']],
        ['LAST ORDERS'+(fl.disabledBuyFeature?'':', 100× BET'),['8 FREE SPINS WHERE PRINTER WILDS LAND MORE OFTEN. THE TICKET RAIL CLEARS AFTER EVERY SPIN. RTP 96.10%. MAX WIN 5,000× THE BET.']],
        ['KITCHEN MELTDOWN'+(fl.disabledBuyFeature?'':', 300× BET'),['8 FREE SPINS WITH 2× AND 3× ALREADY PINNED. TICKETS FIRED ON A WIN STAY PINNED FOR THE WHOLE BONUS. RTP 96.10%. MAX WIN 5,000× THE BET.']]
      ].filter(Boolean):[
        ['RTP AND MAX WIN',['THEORETICAL RTP 96.10% IN EVERY MODE. MAX WIN 5,000× THE BET IN EVERY MODE. A ROUND ENDS AS SOON AS IT REACHES THE MAX WIN.']],
        ['DISCLAIMER',['MALFUNCTION VOIDS ALL WINS AND PLAYS. A CONSISTENT INTERNET CONNECTION IS REQUIRED. IN THE EVENT OF A DISCONNECTION, RELOAD THE GAME TO FINISH ANY UNCOMPLETED ROUNDS. THE EXPECTED RETURN IS CALCULATED OVER MANY PLAYS. THE GAME DISPLAY IS NOT REPRESENTATIVE OF ANY PHYSICAL DEVICE AND IS FOR ILLUSTRATIVE PURPOSES ONLY. WINNINGS ARE SETTLED ACCORDING TO THE AMOUNT RECEIVED FROM THE REMOTE GAME SERVER AND NOT FROM EVENTS WITHIN THE WEB BROWSER. TM AND © 2026 ENGINE.']]
      ]
      const bx=.5,bw=W*.84,top=Y(.345),bot=Y(.93)
      let size=Math.max(8,Math.min(u*(p?.04:.036),H*.05)),laid
      for(;;){
        const head=Math.max(8,size*1.1),pitch=size*1.2,hp=head*1.25
        const blocks=paras.map(([t,body])=>({t,rows:body.flatMap(b=>wrap(b,size,bw))}))
        const need=blocks.reduce((a,b)=>a+hp+b.rows.length*pitch+size*.5,0)
        laid={blocks,head,pitch,hp,need}
        if(need<=bot-top||size<=8)break
        size=Math.max(8,size-.5)
      }
      // Headings are dropped, never the 8 px floor, when even the smallest type would not fit with them.
      const showHead=laid.need<=bot-top
      // Without headings the mode names go inline, so no mode loses its name.
      if(!showHead&&page===3)for(const [i,b] of laid.blocks.entries())b.rows=wrap(paras[i][0]+': '+paras[i][1][0],size,bw)
      let yy=top
      for(const b of laid.blocks){
        if(showHead){g.txt(b.t,X(bx),yy+laid.head*.5,laid.head,gold,bw);yy+=laid.hp}
        for(const row of b.rows){g.txt(row,X(bx),yy+size*.5,size,cream,bw);yy+=laid.pitch}
        yy+=size*.5
      }
    }else{
      const lines=page===1?[
        ['PAY ANYWHERE','8 OR MORE OF ONE SYMBOL ANYWHERE PAYS.','WINNERS CLEAR. NEW SYMBOLS DROP.','THE DROPS GO ON UNTIL NOTHING PAYS.'],
        ['PRINTER WILD','HOLDS A 2× TO 250× TICKET.','IT NEVER SUBSTITUTES OR CLEARS.','IN KITCHEN MELTDOWN TICKETS GO UP TO 75×.'],
        ['FREE SPINS','3 BELLS START LAST ORDERS.','4 OR MORE START KITCHEN MELTDOWN.','BOTH AWARD 8 SPINS. NO RETRIGGERS.']
      ]:[
        ['THE TICKET RAIL','EACH WILD PINS ITS TICKET ABOVE ITS COLUMN.','TICKETS ON ONE PIN ADD TOGETHER.'],
        ['END OF THE DROPS','WILDS WAIT UNTIL THE DROPS STOP.','IF THEY PAID, EVERY WILD FIRES ITS TICKET','AND THE WHOLE WIN IS MULTIPLIED BY THE SUM.'],
        ['KITCHEN MELTDOWN','TICKETS FIRED ON A WIN STAY FOR','THE WHOLE BONUS. IT STARTS WITH 2× AND','3× PINNED. EVERY WIN USES THE WHOLE RAIL.']
      ]
      for(let [i,group] of lines.entries()){
        const y=.369+i*.201
        label(group[0],.5,y,p?.053:.042,.84,gold)
        if(page===1&&(i===1||i===2)){
          // The printer wild and the bonus bell, drawn next to their headings.
          const fs=Math.max((p?.053:.042)*u,8);c.save();c.font=fs+'px "Tempura Brush"';const tw=Math.min(c.measureText(group[0]).width,.84*W);c.restore()
          const sz=H*.058,sx=X(.5)+tw/2+sz*.62
          g.sprite(i===1?'printer':'bell',0,sx,Y(y),sz)
        }
        for(let j=1;j<group.length;j++)label(group[j],.5,y+.044*j,p?.041:.036,.837)
      }
    }
  }
  c.restore()
}
// The error box: a panel in the menu style over a dimmed game. Fatal errors have no button and block all input.
function error(g){
  if(!g.error)return
  const {ctx:c,w,h}=g,p=h>w*.97
  const {ink,cream,gold,box,plate,inset,kit,enamel,screw}=window.Slab
  const W=Math.min(w*.94,p?w*.94:Math.max(h*1.45,300)),H=Math.min(h*.94,p?W*.96:W*.52),R=box(w/2,h/2,W,H),u=Math.min(W,H*1.7)
  c.save();c.lineJoin='round';c.lineCap='round';g.hits.length=0
  c.fillStyle='rgba(6,12,31,.88)';c.fillRect(0,0,w,h)
  plate(c,R,'#47728a',ink,u*.015,u*.051)
  plate(c,inset(R,u*.009),'#9abac7',null,0,u*.046)
  plate(c,inset(R,u*.018),'#26415b',ink,u*.006,u*.038)
  plate(c,inset(R,u*.032),'#11213c',ink,u*.005,u*.032)
  enamel(g,'NOTICE',w/2,R.y+H*.15,Math.min(u*.1,H*.16),W*.6)
  const fs=Math.min(u*.056,H*.1),max=W*.82
  c.font=fs+'px "Tempura Brush"'
  const words=String(g.error).toUpperCase().split(/\s+/),rows=[]
  let line=''
  for(const word of words){const t=line?line+' '+word:word;if(line&&c.measureText(t).width>max){rows.push(line);line=word}else line=t}
  if(line)rows.push(line)
  const top=R.y+H*(g.fatal?.34:.31),step=fs*1.28
  rows.forEach((row,i)=>g.txt(row,w/2,top+i*step,fs,cream,max))
  if(!g.fatal){
    const b=box(w/2,R.y+H*.83,W*.34,H*.19),f=g.down==='err-ok'?.944:g.hover==='err-ok'?1.022:1,bb=box(b.cx,b.cy,b.w*f,b.h*f)
    kit(g,bb,'fire');g.txt('OK',bb.cx,bb.cy,Math.min(bb.h*.5,u*.06),cream,bb.w*.79)
    g.hit('err-ok',b,()=>g.action('dismiss'))
  }
  c.restore()
}
// The replay card: a panel in the menu style above the control bar. It waits for PLAY (button, Space or Enter), shows the real bet and cost
// before the round, and after it the win, its multiplier, the bet and the total cost with PLAY AGAIN (a beat after the board is seen).
function replay(g){
  const r=g.replay,L=g.L
  if(!r||!L||g.phase!=='idle'||g.menu||g.error||g.wiping()||g.rgsWait||r.st==='run')return
  const done=r.st==='done'
  if(done&&g.t<r.idleAt+.8)return
  const {ctx:c,w,h}=g,{gold,cream,mint,ink,box,plate,inset,kit,enamel}=window.Slab
  const pad=Math.max(4,h*.02),top=pad,bot=L.hud.y-pad,AH=bot-top,p=L.portrait
  const H=Math.min(AH*(p?.9:.94),p?w*1.12:w*.5),W=Math.min(w*.94,H*(p?.92:1.32)),R=box(w/2,top+AH/2,W,H),u=Math.min(W,H*1.2)
  c.save();c.lineJoin='round';c.lineCap='round'
  plate(c,R,'#47728a',ink,u*.015,u*.051)
  plate(c,inset(R,u*.009),'#9abac7',null,0,u*.046)
  plate(c,inset(R,u*.018),'#26415b',ink,u*.006,u*.038)
  plate(c,inset(R,u*.032),'#11213c',ink,u*.005,u*.032)
  const X=R.cx,Y=a=>R.y+a*H,lab=(s,y,size,col=cream,lim=.84)=>g.txt(String(s),X,Y(y),Math.max(size*H,8),col,lim*W)
  const paid=r.cost>r.bet*1.0001
  enamel(g,'REPLAY',X,Y(done?.1:.125),H*(done?.1:.125),W*.6)
  lab((r.label||'').toUpperCase(),done?.2:.245,.066,mint)
  const rows=[]
  if(done){
    lab('WIN',.3,.062,gold)
    enamel(g,g.fmt(r.win),X,Y(.4),H*.13,W*.84,cream,'#ffcc54',ink)
    rows.push([.51,Math.round((r.x||0)*100)/100,.07,gold])
    rows.push([.605,'BET '+g.fmt(r.bet),.063])
    if(paid)rows.push([.69,'TOTAL COST '+g.fmt(r.cost),.063])
  }else{
    rows.push([paid?.38:.44,'BET '+g.fmt(r.bet),.075])
    if(paid){rows.push([.5,'COST '+r.mult+'×',.075,gold]);rows.push([.62,'TOTAL COST '+g.fmt(r.cost),.075])}
  }
  for(const [y,s,size,col] of rows)lab(typeof s==='number'?s.toLocaleString('en-US')+'×':s,y,size,col||cream)
  const b=box(X,Y(.865),Math.min(W*.58,H*.9),H*.16),f=g.down==='replay-play'?.944:g.hover==='replay-play'?1.022:1,bb=box(b.cx,b.cy,b.w*f,b.h*f)
  kit(g,bb,'fire');g.txt(done?'PLAY AGAIN':'PLAY',bb.cx,bb.cy,Math.min(bb.h*.52,u*.1)*f,cream,bb.w*.82)
  g.hit('replay-play',b,()=>g.action('spin'))
  c.restore()
}
// Volume replaces only the readout, so a phone user never reaches over a reel.
// Award shading is painted first. Tap the small speaker in the track to mute.
function volume(g){
  if(g.menu||g.error||!g.volBtn||!['spin','award','tally','idle'].includes(g.phase))return
  const {gold,cream,box,plate,clamp}=window.Slab
  const c=g.ctx,A=g.volPanel,h=A.h
  if(g.volOpen){
    const muteW=Math.min(A.w*.216,h*.956),labelW=Math.min(A.w*.27,h*1.51)
    const mute=box(A.x+muteW/2,A.cy,muteW,h)
    const left=A.x+muteW+h*.145,right=A.x+A.w-labelW-h*.145
    const frac=g.muted?0:g.vol
    c.save();c.lineJoin='round';c.lineCap='round'
    plate(c,A,'#10233b',null,0,h*.071)
    playIcon(g,'vol',box(mute.cx,mute.cy,muteW*.728),true,g.muted?'off':'sea')
    track(c,left,right,A.cy,frac,h*.133,!g.muted)
    g.txt('VOLUME',A.x+A.w-labelW/2,A.cy-h*.167,h*.261,gold,labelW*.906)
    g.txt(Math.round(frac*100)+'%',A.x+A.w-labelW/2,A.cy+h*.166,h*.396,cream,labelW*.9)
    c.restore()
    g.hit('volume',box((left+right)/2,A.cy,right-left+h*.274,h),x=>g.setVol(clamp((x-left)/(right-left))))
    g.hit('volicon',mute,()=>g.action('mute'))
    g.hit('volpanel',A,()=>{})
  }
  g.hit('vol',g.volBtn,()=>g.action('vol'))
}
window.Menu={hud,overlay,error,replay,volume}
})()

