/* House awards. No timeouts and no random changes to the round book.
 * Everything, including the flying crumbs, is sampled from phase-local time. */
(function(){
'use strict'
const tau=2*Math.PI,clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-clamp(x))**3
const fract=x=>x-Math.floor(x)
function flakes(g,n,size,t,kind=0){
  const {ctx:c,w,h}=g,{poly,star,cream,gold,red,mint,ink}=window.Slab
  for(let j=0;j<n;j++){
    const a=fract(j*.528+t*(.12+.084*(j%4))),dx=Math.sin(j*14+t*1.74)
    const x=w*fract(j*.618033+dx*.027),y=h*(1.18*a-.09),r=size*(.45+fract(j*31.11)*.71)
    c.save();c.translate(x,y);c.rotate(j+dx*1.82)
    if(kind>=2&&j%5===0)star(c,0,0,r*1.3,cream)
    else if(kind&&j%4===0){
      poly(c,[-r*.45,-r,r*.52,-r,r*.37,r,-r*.54,r],cream,ink,.075*r)
      poly(c,[-r*.39,-r*.68,r*.42,-r*.68,r*.42,-r*.39,-r*.4,-r*.39],red)
    }else{
      c.scale(.44+.57*Math.abs(Math.sin(j+t*3)),1)
      poly(c,[-r*.59,-r*.47,r*.28,-r*.73,r*.73,r*.26,-r*.07,r*.7,-r*.68,r*.26],[gold,'#ff8e26',cream,kind>1?mint:gold][j%4],ink,r*.082)
    }
    c.restore()
  }
}
// Touch screens say TAP, mouse and keyboard say CLICK.
const tapWord=g=>g.touch?'TAP':'CLICK'
function prompt(g,y,word){
  const {ctx:c,w,h}=g,{ink,gold,cream,poly}=window.Slab,u=Math.min(w,h)
  if(g.error)return
  if(!word)word=tapWord(g)+' TO CONTINUE'
  let size=u*(w>h?.051:.069),sw=Math.min(w*.68,size*8.9)
  g.txt(word,w*.5,y,size,cream,sw,ink,size*.17)
  c.save();c.translate(w*.5,y)
  for(let a of [-1,1]){
    c.save();c.scale(a,1);c.translate(sw*.53+.042*size*Math.sin(g.t*4),0)
    poly(c,[-size*.28,0,0,-size*.224,0,size*.224],gold,ink,size*.062);c.restore()
  }
  c.restore()
}
function splash(g){
  const {ctx:c,w,h,img,t}=g,{box,fit,frame,hero,poly,plate,screw,enamel,gold,mint,cream,ink,spring}=window.Slab
  const p=h>w*1.02,u=Math.min(w,h)
  if(img.street)fit(c,img.street,box(w/2,h/2,w,h),true)
  c.fillStyle='rgba(7,14,35,.44)';c.fillRect(0,0,w,h)
  const lh=p?Math.min(h*.193,w*.38):h*.224
  fit(c,img.logo,box(w*.5,p?h*.104:h*.129,w*.87,lh))
  const ch=p?Math.min(w*.637,h*.324):Math.min(h*.552,w*.362),cw=p?Math.min(w*.437,ch*.83):ch*.778
  const d=p?Math.min(w*.244,cw*.568):cw*1.099
  const faces=[
    ['PRINTER WILD','wild','PRINTS UP TO','250×','#ff7853'],
    ['FREE SPINS','bells','LAND 3 OR MORE','BELLS',mint],
    ['MAX WIN','max','WIN UP TO','5,000×',gold]
  ]
  for(let i=0;i<3;i++){
    const [title,key,sub,amt,accent]=faces[i],j=i-1,side=j!==0
    const cx=w*.5+j*d,cy=p?h*(side?.364:.718):h*(side?.534:.613),r=box(cx,cy,cw,ch)
    const a=spring((g.elapsed-i*.065)/.44)
    c.save();c.translate(cx,cy);c.scale(.86+.14*a,.86+.14*a);c.translate(-cx,-cy+(1-a)*ch*.115)
    c.globalAlpha*=clamp(.1+a)
    const b=frame(g,r,accent,[.01,.50,.99][i])
    // A folded top clip, side folds and two fasteners. No text in the painted art.
    const s=cw
    c.save();c.translate(cx,r.y);c.scale(s,s)
    poly(c,[-.22,.035,-.18,-.028,-.113,-.028,-.083,-.058,.083,-.058,.113,-.028,.18,-.028,.22,.035],'#9cb2bd',ink,.012)
    poly(c,[-.196,.03,-.176,.008,.175,.008,.203,.03],'#3e5e77')
    plate(c,box(0,-.009,.155,.063),accent,ink,.01,.017)
    for(let j of [-1,1])screw(c,j*.145,.003,.015)
    c.restore()
    const x=b.cx,y=v=>b.y+v*b.h
    enamel(g,title,x,y(.112),ch*.104,b.w*.93,'#fff6d4','#f8ca65',ink)
    hero(g,key,x,y(i===0?.454:.426),Math.min(b.w*.92,b.h*(i===0?.544:.594)),t+i*.38)
    g.txt(sub,x,y(.755),ch*.064,cream,b.w*.895,ink,ch*.009)
    enamel(g,amt,x,y(.891),ch*(i===1?.111:.147),b.w*.91,i===1?'#a6ffe9':'#ffdf73',i===1?'#31cfbb':'#fa9928',ink)
    c.restore()
  }
  prompt(g,h*(p?.947:.95))
}
function banner(g,x,y,w,h,accent){
  const {ctx:c}=g,{ink,poly,line}=window.Slab
  c.save();c.translate(x,y)
  for(let j of [-1,1]){
    c.save();c.scale(j,1)
    poly(c,[w*.362,-h*.251,w*.585,-h*.48,w*.539,h*.035,w*.599,h*.489,w*.395,h*.57],'#562537',ink,h*.044)
    poly(c,[w*.373,-h*.203,w*.567,-h*.364,w*.528,h*.054,w*.575,h*.41,w*.381,h*.51],accent)
    poly(c,[w*.39,h*.38,w*.47,h*.363,w*.395,h*.567],'#431e30',ink,h*.021)
    c.restore()
  }
  c.beginPath();c.moveTo(-w*.47,-h*.347);c.quadraticCurveTo(0,-h*.65,w*.47,-h*.347)
  c.lineTo(w*.47,h*.392);c.quadraticCurveTo(0,h*.155,-w*.47,h*.392);c.closePath()
  c.fillStyle=accent;c.fill();c.strokeStyle=ink;c.lineWidth=h*.049;c.stroke()
  c.beginPath();c.moveTo(-w*.461,-h*.287);c.quadraticCurveTo(0,-h*.585,w*.461,-h*.287)
  c.strokeStyle='#ffe296';c.lineWidth=h*.018;c.stroke()
  c.restore()
}
// Where the painted counter's front sits, as a fraction of the picture's height (boots stand ON it).
const COUNTER={feast:.93,orders:.95,heat:.96,closing:.95}
function ember(g,cx,cy,r,q,n=18){
  const {ctx:c}=g,{poly,out}=window.Slab
  if(q<=0||q>=1)return
  c.save();c.globalAlpha*=Math.min(1,(1-q)*1.8)
  for(let j=0;j<n;j++){
    const a=j*2.399+.4,d=out(q)*r*(.5+.9*((j*.618)%1)),x=cx+Math.cos(a)*d*1.25,y=cy+Math.sin(a)*d*.8-q*q*r*.25,s=r*(.028+.014*(j%3))
    c.save();c.translate(x,y);c.rotate(a+q*4)
    poly(c,[-s,0,0,-s*1.5,s,0,0,s*1.5],j%2?'#ffd469':'#ff8a2a')
    c.restore()
  }
  c.restore()
}
function moment(g){
  const {ctx:c,w,h,img,mode,t,elapsed}=g,{box,fit,coverRect,poly,ink,cream,gold,mint,enamel,paper,star,line,spring,out}=window.Slab
  const p=h>w*.99,total=g.phase==='total',hot=mode==='meltdown',u=Math.min(w,h)
  const accent=hot?'#d3332a':'#137b80',modeName=hot?'KITCHEN MELTDOWN':'LAST ORDERS'
  // Each bonus has its own two paintings: Last Orders = neon night (intro) and the tempura counter (total); Kitchen Meltdown = the wok fire and the burning street.
  const key=hot?(total?'heat':'feast'):(total?'closing':'orders'),bgi=(hot?window.Fire.base(g,key):img[key])||img.street
  const focus=total?.8:hot&&p?.07:.19,full=box(w/2,h/2,w,h),cr=coverRect(bgi,full,focus)
  const entry=spring(elapsed/.49)
  // The chef's boots land on the painted counter: its front edge is a fixed fraction of the drawn picture. Landscape only (portrait stands on its own steel plate).
  const lineY=cr.y+COUNTER[key]*cr.h,feetY=Math.min(lineY,h*.955)
  const heroH=p?Math.min(h*.36,w*.75):Math.min(h*.83,w*.529,(feetY-h*.03)/.92)
  const hx=p?w*.5:total?w*.775:w*.215,hy=p?(h*.382-heroH/2):(feetY-heroH*.47)
  c.fillStyle=ink;c.fillRect(0,0,w,h)
  fit(c,bgi,full,true,focus)
  if(hot)window.Fire.draw(g,key,cr)
  c.fillStyle=hot?'rgba(96,18,37,.18)':'rgba(4,29,53,.30)';c.fillRect(0,0,w,h)
  flakes(g,total?31:18,u*.015,t,hot?1:0)
  // Keep the plate grounded as the eyes track the ticket and the cuff follows.
  c.save();c.translate(hx,hy)
  if(p){
    const v=heroH*.455
    poly(c,[-w*.54,v-heroH*.025,w*.54,v-heroH*.025,w*.54,v+heroH*.068,-w*.54,v+heroH*.068],'#182b46',ink,u*.01)
    poly(c,[-w*.5,v-heroH*.027,w*.5,v-heroH*.027,w*.5,v+heroH*.018,-w*.5,v+heroH*.018],'#688ea1')
    line(c,-w*.5,v+heroH*.018,w*.5,v+heroH*.018,'#c4e2d9',u*.006)
    for(let j of [-1,1])window.Slab.screw(c,w*.416*j,v+heroH*.044,u*.012)
  }else if(total&&!hot){
    // Last Orders total, landscape: the right side of the picture is a pile of tempura. He stands on a steel shelf, not on food.
    const v=heroH*.455,x0=-w*.115,x1=w-hx+6,y1=h-hy+6
    poly(c,[x0,v-heroH*.025,x1,v-heroH*.025,x1,y1,x0,y1],'#182b46',ink,u*.01)
    poly(c,[x0+u*.005,v-heroH*.027,x1,v-heroH*.027,x1,v+heroH*.018,x0+u*.005,v+heroH*.018],'#688ea1')
    line(c,x0+u*.005,v+heroH*.018,x1,v+heroH*.018,'#c4e2d9',u*.006)
    for(let j=0;j<5;j++)window.Slab.screw(c,x0+(x1-x0)*(.07+.215*j),v+heroH*.05,u*.011)
  }
  c.beginPath();c.ellipse(0,heroH*.46,heroH*(total&&!p&&!hot?.17:.249),heroH*.022,0,0,tau);c.fillStyle='rgba(6,11,27,.55)';c.fill()
  if(total&&!p)c.scale(-1,1)
  g.drawChef(0,heroH*.4766,heroH/512)
  c.restore()
  const x=p?w*.5:w*(total?.351:.648),y=p?h*.616:h*.485
  const width=p?w*.831:Math.min(w*.502,h*.912),height=p?Math.min(h*.411,w*.788):h*.623
  c.save();c.translate(x,y);c.scale(.92+.08*entry,.92+.08*entry);c.translate(0,(1-entry)*height*.266)
  if(total){
    const W=Math.min(width*1.03,height*1.41),tp=g.cplan()
    c.translate(0,-W*.237)
    const jp=tp&&Count.jump(tp,elapsed)
    if(jp&&jp.since<.7&&g.total>=g.bet*5)burst(c,0,W*.29,W*.82,jp.since/.7,12,jp.k*1.7)
    window.TempuraReceipt(g,W,tp,g.total,true)
    banner(g,0,0,W*.96,W*.235,accent)
    enamel(g,modeName,0,-W*.024,W*.117,W*.836,'#fff8da','#ffd976',ink)
  }else{
    const hSize=height*.191
    if(hot){
      // Kitchen Meltdown: the ribbon slams in from 1.6x with a short shake and an ember burst.
      const q=clamp(elapsed/.24),k=1.6-.6*q*q,shake=elapsed>.24?clamp(1-(elapsed-.24)/.2):0
      ember(g,0,-height*.33,width*.55,(elapsed-.22)/.9)   // the burst sits behind the ribbon
      c.save();c.translate(Math.sin(elapsed*95)*u*.006*shake,Math.cos(elapsed*83)*u*.005*shake);c.globalAlpha*=clamp(elapsed/.08)
      c.scale(k,k)
      banner(g,0,-height*.321,width*.953,height*.35,accent)
      enamel(g,modeName,0,-height*.354,hSize,width*.84,'#fff9dc','#ffdb7b',ink)
      c.restore()
      // The rest of the card appears once the slam has landed, so nothing sits under the 1.6x ribbon.
      c.save();c.globalAlpha*=clamp((elapsed-.2)/.14)
      enamel(g,String(g.spins||8)+' FREE SPINS',0,-height*.052,height*.224,width*.994)
      g.txt('2× AND 3× ALREADY PINNED',0,height*.17,height*.106,cream,width*.926,ink,height*.016)
      g.txt('WIN UP TO 5,000×',0,height*.373,height*.109,'#ffd469',width*.86,ink,height*.016)
      c.restore()
    }else{
      // Last Orders: the lines drop in from the top one after another, like lanterns on their cords (.07 s apart).
      const drop=(k,dy,fn)=>{
        const q=(elapsed-k*.07)/.42
        if(q<=0)return
        const a=spring(q),ang=.05*Math.sin(q*9)*(1-clamp(q)),yy=(1-a)*-(k?height*.1:height*.62)
        c.save();c.globalAlpha*=clamp(q*4);c.translate(0,dy+yy);c.rotate(ang);fn();c.restore()
      }
      drop(0,0,()=>{banner(g,0,-height*.321,width*.953,height*.35,accent);enamel(g,modeName,0,-height*.354,hSize,width*.84,'#fff9dc','#ffdb7b',ink)})
      drop(1,0,()=>enamel(g,String(g.spins||8)+' FREE SPINS',0,-height*.052,height*.224,width*.994))
      drop(2,0,()=>g.txt('PRINTER WILDS LAND MORE OFTEN',0,height*.17,height*.106,cream,width*.926,ink,height*.016))
      drop(3,0,()=>g.txt('WIN UP TO 5,000×',0,height*.373,height*.109,mint,width*.86,ink,height*.016))
    }
  }
  c.restore()
  if(total){const tp=g.cplan(),jp=tp?Count.jump(tp,g.elapsed):null;const f=jp?.26*(1-clamp(jp.since/.2)):0;if(f>.01){c.save();c.globalAlpha=f;c.fillStyle='#fff6dc';c.fillRect(0,0,w,h);c.restore()}}
  // BACK TO GAME appears once the total has finished counting.
  if(!total||g.p>=1)prompt(g,h*.924,total?'BACK TO GAME':tapWord(g)+' TO CONTINUE')
}
// The tickets that fired in THIS round: the printer shows the sum, the side tickets the two largest pinned values (none when one value is pinned).
function roundTickets(g){
  const tr=g.book&&g.book.steps&&g.book.steps.find(s=>s.kind==='tear')
  if(!tr)return null
  const pins=tr.rail.filter(v=>v>0).sort((a,b)=>b-a)
  return {sum:tr.sum,side:pins.length>=2?pins.slice(0,2):[]}
}
function bounce(q){
  q=clamp(q)
  if(q<1/2.75)return 7.5625*q*q
  if(q<2/2.75){q-=1.5/2.75;return 7.5625*q*q+.75}
  if(q<2.5/2.75){q-=2.25/2.75;return 7.5625*q*q+.9375}
  q-=2.625/2.75;return 7.5625*q*q+.984375
}
function crumb(c,x,y,r,rot,warm){
  const {poly}=window.Slab
  c.save();c.translate(x,y);c.rotate(rot)
  poly(c,[-r*1.25,0,-r*.5,-r*1.2,r*.8,-r*1.1,r*1.3,.2*r,-r*.2,r*1.2],'#301320')
  poly(c,[-r,0,-r*.4,-r*.9,r*.6,-r*.8,r,.15*r,-r*.2,r*.9],warm?'#f0a53c':'#ffcf62')
  c.restore()
}
function coin(c,x,y,r,a){
  const {dot,poly,ink,gold,cream}=window.Slab
  c.save();c.translate(x,y);c.scale(.44+Math.abs(Math.sin(a))*.56,1);c.rotate(a*.2)
  dot(c,0,r*.025,r,'#b35d22',ink,r*.18);dot(c,0,0,r*.97,gold,ink,r*.13);dot(c,0,0,r*.64,'#f69424','#ffdf77',r*.16)
  poly(c,[0,-r*.46,r*.26,0,0,r*.46,-r*.26,0],cream);c.restore()
}
// A one-shot burst of coins: n coins thrown out from (cx,cy), gone by q=1 (about 700 ms). Nothing loops.
function burst(c,cx,cy,r,q,n=12,seed=0){
  if(q<=0||q>=1)return
  const {out}=window.Slab
  c.save();c.globalAlpha*=Math.min(1,(1-q)*2.4)
  for(let j=0;j<n;j++){
    const a=j*2.399+seed,d=r*.2+out(q)*r*(.3+.6*((j*.618)%1)),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*.8-r*.25*Math.sin(q*Math.PI)+q*q*r*.6
    coin(c,x,y,r*.075,q*9+j)
  }
  c.restore()
}
// Tempura crumbs knocked off both ends of the ribbon by a slam: one shot, out and down, never across the number.
function crumbs(c,W,since,life=.4,n=14){
  if(since<0||since>=life)return
  const q=since/life,{out}=window.Slab
  c.save();c.globalAlpha*=Math.min(1,(1-q)*1.8)
  for(let j=0;j<n;j++){
    const side=j%2?1:-1,f=((j>>1)+.5)/(n/2)-.5,d=out(q)*W*(.09+.06*(j%4)),r=W*(.012+.004*(j%3))
    crumb(c,side*(W*.5+d*1.3),f*W*.2+d*f*.9+q*q*W*.14,r,j*1.3+q*6,j%2)
  }
  c.restore()
}
// A bonus is called: the bells ring one after another where they landed, fly together above the board and ring again as the bonus's ribbon slams in.
// Drawn over the whole screen, so nothing is cut by the reel frame. u: the step's progress, held at 1 until the curtain has covered it.
function trigger(g){
  const {ctx:c,w,h,t,u}=g,st=g.step,{box,ink,cream,gold,mint,enamel,spring}=window.Slab
  const hot=st.trigger==='meltdown',b=g.L.board,s=g.L.cell,n=st.bells.length,cx=b.cx,cy=b.cy+b.h*.1,W=Math.min(w*.93,h*.92,b.w*1.12)
  c.save();c.fillStyle='rgba(5,9,22,'+(.66*clamp(u/.14)).toFixed(3)+')';c.fillRect(0,0,w,h)
  const r=clamp((u-.5)/.12)
  window.Pass.chef(g)
  const sz=Math.min(W*.235,W*.94/n),by=cy-W*.12-sz*.46
  if(hot)ember(g,cx,cy,W*.62,(u-.57)/.43,26)
  st.bells.forEach((at,j)=>{
    const x0=b.x+(at%6+.5)*s,y0=b.y+(Math.floor(at/6)+.5)*s,q=clamp((u-.02-j*.075)/.2),q2=clamp((u-.6)/.4),m=clamp((u-.38-j*.015)/.16),e=m*m*(3-2*m)
    const x=x0+(cx+(j-(n-1)/2)*sz*1.02-x0)*e,y=y0+(by-y0)*e-Math.sin(Math.PI*e)*s*.5
    const swell=1+.42*spring(q)*(q>0?1:0),size=s*1.08*swell+(sz-s*1.08*swell)*e
    const ring=q2>0?q2:q,rot=.2*Math.sin(ring*34)*(1-ring)*(ring>0?1:0)
    // The sound of it: two quick rings of light off the bell each time it is struck.
    for(const [p0,k] of [[q,1],[q2,1.1]])if(p0>0&&p0<1)for(const lag of [0,.16]){
      const z=clamp((p0-lag)/.6);if(z<=0||z>=1)continue
      c.beginPath();c.arc(x,y,size*(.4+.42*z)*k,0,tau);c.lineWidth=size*.05*(1-z);c.strokeStyle='rgba(255,214,96,'+((1-z)*.85).toFixed(3)+')';c.stroke()
    }
    // Coins burst out of each scatter as it pulses (one shot).
    {const bq=(u-.02-j*.075-.03)/.3;if(bq>0&&bq<1)burst(c,x,y,s*2.6,bq,10,j*2.1)}
    c.save();c.translate(x,y-size*.3);c.rotate(rot);g.sprite('bell',ring>0&&ring<1?Math.floor(ring*29):0,0,size*.3,size);c.restore()
  })
  // One white flash as the bonus name slams in.
  {const f=u>.5?.6*(1-clamp((u-.5)/.12)):0;if(f>.01){c.save();c.globalAlpha=f;c.fillStyle='#fff8e2';c.fillRect(0,0,w,h);c.restore()}}
  const q=clamp((u-.5)/.1)
  if(q>0){
    const k0=w<h?1.3:1.9,k=k0-(k0-1)*q*q,sh=clamp(1-(u-.6)/.1)*(u>=.6?1:0),amp=Math.min(w,h)*.008*sh
    c.save();c.translate(cx+Math.sin(u*190)*amp,cy+Math.cos(u*170)*amp);c.globalAlpha*=clamp(q*2.5);c.scale(k,k)
    banner(g,0,0,W*.8,W*.235,hot?'#d3332a':'#137b80')
    enamel(g,hot?'KITCHEN MELTDOWN':'LAST ORDERS',0,-W*.026,W*(hot?.105:.125),W*.69,'#fff9dc',hot?'#ffc36b':'#9ff7e4',ink)
    c.restore()
    const z=clamp((u-.66)/.08);if(z>0)g.txt(String(g.spins||8)+' FREE SPINS',cx,cy+W*.165,W*.07*(.6+.4*spring(z)),hot?gold:mint,W*.7,ink,W*.009)
  }
  c.restore()
}
const NAMES=['NICE','BIG','MEGA','EPIC','FEAST','BANQUET','MAX']
// Each tier's own heat: plate, ribbon lettering, number, dim and hoop. Cool blue, teal, gold, orange, red, crimson, then white-hot gold for MAX.
const LOOK=[
  {accent:'#2b78c0',word:['#e3f3ff','#7ec3ff'],num:['#f1faff','#8fcbff'],dim:'5,10,26',a:.66},
  {accent:'#1d9a80',word:['#c6fff0','#3fd8b5'],num:['#e6fff7','#5be3bb'],dim:'4,17,24',a:.69},
  {accent:'#d09a1c',word:['#fff3b0','#ffc832'],num:['#fff7cf','#ffcf45'],dim:'10,12,24',a:.72},
  {accent:'#e0621d',word:['#ffe4b8','#ff9a3a'],num:['#ffe0ad','#ff8f2e'],dim:'26,10,10',a:.74},
  {accent:'#e23a2c',word:['#ffe6dc','#ff6a48'],num:['#ffd6c4','#ff5a3a'],dim:'34,8,10',a:.76},
  {accent:'#b81c46',word:['#ffe3ee','#ff5c92'],num:['#ffd3e3','#ff4f8a'],dim:'38,6,18',a:.78},
  {accent:'#d98a12',word:['#ffffff','#ffe066'],num:['#fffdf0','#ffd21f'],dim:'58,22,8',a:.72}
]
function award(g){
  const {ctx:c,w,h,t,elapsed,p}=g
  const {box,ink,red,mint,gold,cream,star,hoop,enamel,hero,spring,stamp,paper,poly,line,dot,coins}=window.Slab
  const aw=g.aw(),ti=Math.max(0,g.tierIdx()-1),i=ti,tier=NAMES[ti],lk=LOOK[i],art=[0,1,2,3,2,3,4][i]
  // The count's own clock (Count): a tier swap comes out toward the player, then slams back; every jump punches the number.
  const T=elapsed,sw=aw?Count.swap(aw,T):null,climbed=!!sw&&sw.tier===ti+1,since=climbed?sw.since:T
  const um=climbed?Count.umph(sw.since):{s:1,tilt:0,shake:0,flash:0},jp=aw?Count.jump(aw,T):null
  const u=Math.min(w,h),x=w*.5,y=h*(h>w*1.16?.46:.45),W=Math.min(w*.76,h*.70)
  const a=spring(elapsed/.325),alpha=clamp(((aw?aw.len:1)-T)/.3),punch=sw?Count.umph(sw.since).s:1
  c.save();c.globalAlpha=alpha
  c.fillStyle='rgba('+lk.dim+','+lk.a+')';c.fillRect(0,0,w,h)
  // The cook stays at his station behind the ribbon.
  if(i<6)window.Pass.chef(g)
  flakes(g,9+Math.min(i,4)*9,u*(.012+Math.min(i,4)*.0019),elapsed*1.31,Math.min(i,4))
  c.translate(x+Math.sin(T*520)*W*.016*um.shake,y+Math.cos(T*470)*W*.012*um.shake);c.rotate(um.tilt*(i%2?-1:1));c.scale((.74+.26*a)*punch,(.74+.26*a)*punch)
  const accent=lk.accent
  const f=Math.floor((t%1.2)*25)
  if(art===0){
    // Two lacquered chopsticks lift the gyoza.
    c.save();c.scale(W,W);c.translate(0,-.32)
    for(let j of [-1,1]){
      c.save();c.rotate(-.36+j*(.067+.016*Math.sin(t*6)))
      poly(c,[-.152,-.004,.395,-.018,.395,.018,-.152,.004],gold,ink,.009)
      poly(c,[.187,-.011,.39,-.016,.39,.014,.187,.011],red)
      for(let x of [.22,.24,.36])line(c,x,-.013,x,.013,cream,.007)
      c.restore()
    }
    c.restore()
    g.sprite('dumpling',f,0,-W*.311,W*.43)
  }else if(art===1){
    // Ramen in the middle, rice and dumpling either side: each hops in turn on an arc and plays its 30-frame win move on landing.
    const T=1.65,hopD=.42,list=[['dumpling',-1,.29,.1],['ramen',0,.43,.08],['rice',1,.29,.1]]
    list.forEach(([key,side,sz,hop],k)=>{
      const s0=(((t-k*.55)%T)+T)%T
      let xx=side*W*.3,yy=-W*(side?.25:.29),fr=0,sy=1
      if(s0<hopD){const q=s0/hopD;yy-=Math.sin(q*Math.PI)*W*hop;xx+=(side||(k%2?1:-1))*Math.sin(q*Math.PI)*W*.045}
      else{const q=(s0-hopD)/1.0;if(q<1)fr=Math.floor(q*30);sy=1-.1*(1-clamp((s0-hopD)/.14))}
      c.save();c.translate(xx,yy+W*sz*.5*(1-sy)*.5)
      c.beginPath();c.ellipse(0,W*sz*.47,W*sz*.3,W*sz*.04,0,0,tau);c.fillStyle='rgba(6,11,27,.45)';c.fill()
      g.sprite(key,fr,0,0,W*sz,W*sz*sy);c.restore()
    })
  }else if(art===2){
    if(i===4)coins(c,0,-W*.06,W*.471,t,13)   // FEAST: the printer prints money
    const R=roundTickets(g)
    // Small blank receipts flutter out of the printer and fall before they reach the ribbon.
    for(let j=0;j<5;j++){
      const q=(t/1.9+j*.2)%1,dir=j%2?1:-1,rx=dir*W*(.05+.24*q)*(1+.18*Math.sin(j*2.1)),ry=-W*.5+q*q*W*.35
      c.save();c.globalAlpha*=clamp(q*9)*clamp((1-q)*5);c.translate(rx,ry);c.rotate(dir*(.25+q*1.5)+Math.sin(q*9+j)*.3)
      paper(c,box(0,0,W*.085,W*.06));c.restore()
    }
    // The printer and the ticket numbers go over the loose paper.
    hero(g,'wild',0,-W*.317,W*.42,t,{value:R?R.sum+'\u00d7':''})
    if(R)R.side.forEach((v,j)=>{const side=j?1:-1;stamp(g,side*W*.32,-W*.253,W*.19,W*.139,v+'\u00d7',side*.22)})
  }else if(art===3){
    coins(c,0,-W*.06,W*.471,t,i===5?16:10)
    // The pair of tempura leap out of the black steel pan in alternating arcs, with crumbs; the pan rocks.
    const rock=.045*Math.sin(t*3.1)
    c.save();c.translate(0,-.188*W);c.rotate(rock);c.scale(W,W)
    for(let j of [-1,1]){
      const q=((t/1.5+(j<0?0:.5))%1),hop=Math.sin(q*Math.PI)*.72,ang=j*q*Math.PI*4
      c.save();c.translate(j*(.1+.2*q),-.02-hop*.36);c.rotate(ang);c.scale(1/W,1/W)
      g.sprite('tempura',Math.floor(q*29),0,0,W*.34);c.restore()
      const lq=q<.3?q/.3:q>.9?-(q-.9)/.1:-1
      if(q<.3)for(let k=0;k<6;k++){const aa=-Math.PI*(.15+.7*k/5),d=ease(q/.3)*.16;crumb(c,j*.1+Math.cos(aa)*d*j*1.2*1,-.02+Math.sin(aa)*d,.012,k*1.7+q*5,k%2)}
      else if(q>.9)for(let k=0;k<5;k++){const qq=(q-.9)/.1,aa=-Math.PI*(.2+.6*k/4);crumb(c,j*.3+Math.cos(aa)*qq*.1,-.02+Math.sin(aa)*qq*.12,.011*(1-qq*.4),k*2+qq*3,k%2)}
    }
    c.beginPath();c.moveTo(-.35,-.021);c.quadraticCurveTo(-.253,.141,0,.131)
    c.quadraticCurveTo(.25,.141,.35,-.021);c.closePath();c.fillStyle='#1d3250';c.fill();c.strokeStyle=ink;c.lineWidth=.012;c.stroke()
    line(c,-.349,-.018,.349,-.018,'#a2c0cf',.012)
    line(c,.341,0,.5,-.094,ink,.038);line(c,.344,-.003,.5,-.097,'#bf6337',.019)
    c.restore()
  }else{
    // MAX: coins rain behind the crown, which drops in with a bounce.
    for(let j=0;j<16;j++){
      const q=(t*.5+j*.371)%1,cx=((j*.618)%1-.5)*W*1.55,cy=-W*.8+q*W*1.25,rr=W*(.035+.012*(j%3))
      c.save();c.globalAlpha*=clamp(q*8)*clamp((1-q)*6)*.95;coin(c,cx,cy,rr,t*4+j);c.restore()
    }
    const drop=climbed?clamp(since/.75):1,dy=-(1-bounce(drop))*W*.85
    c.save();c.translate(0,dy);c.scale(W,W);c.translate(0,-.203)
    poly(c,[-.347,.103,-.43,-.149,-.221,-.04,-.182,-.215,0,-.083,.182,-.215,.221,-.04,.43,-.149,.347,.103],gold,ink,.011)
    for(let j of [-1,1]){
      dot(c,.43*j,-.149,.022,cream,ink,.01);dot(c,.182*j,-.215,.019,red,ink,.01)
      star(c,.43*j,-.149,.045+Math.sin(t*7+j)*.013,cream)
    }
    c.restore()
    g.drawChef(0,-W*.01,W*.481/512)
    for(let j of [-1,1])g.sprite('bell',f,W*.29*j,-W*.232,W*.276)
  }
  // The slam's impact: an ink hoop in the tier's own colour from behind the ribbon, and crumbs off its ends (MAX: a second, golden hoop).
  if(climbed){
    hoop(c,0,0,W*.27,W*.69,(since-Count.IMP)/.42,lk.accent)
    if(i===6)hoop(c,0,0,W*.34,W*.76,(since-Count.IMP-.2)/.42,'#ffe066')
  }
  if(jp)burst(c,0,W*.31,W*.86,jp.since/.7,jp.k>=1||i>=3?16:10,jp.k*1.3)
  window.TempuraReceipt(g,W,aw,g.win)
  banner(g,0,0,W*1.01,W*.248,accent)
  enamel(g,tier+' WIN',0,-W*.026,W*.157,W*.835,lk.word[0],lk.word[1],ink)
  if(climbed)crumbs(c,W,since-Count.IMP)
  for(let j of [-1,1])star(c,j*W*.443,W*.094,W*(.032+.014*Math.sin(5*t+j)),gold)
  c.restore()
  // One white flash on every slam and a softer one on every jump.
  const fl=Math.max(um.flash*.23,jp?.17*(1-clamp(jp.since/.18)):0)
  if(fl>.01){c.save();c.globalAlpha=alpha*fl;c.fillStyle='#fff6dc';c.fillRect(0,0,w,h);c.restore()}
}
// Under the first tier: the plaque's readout flashes and a Good win throws coins from the board to the readout. Everything is a one-shot.
function tally(g){
  const pl=g.cplan();if(!pl)return
  const T=g.elapsed,jp=Count.jump(pl,T),bd=g.bandNow();if(!jp||bd==='tiny')return
  const {ctx:c,L}=g,P=L.plaque,{box,out}=window.Slab
  c.save()
  const f=.5*(1-clamp(jp.since/.25))
  if(f>.01){const r=box(P.cx,P.cy,P.w*.8,P.h*.95);c.globalAlpha=f;c.fillStyle='#fff3c8';c.beginPath();c.roundRect?c.roundRect(r.x,r.y,r.w,r.h,r.h*.3):c.rect(r.x,r.y,r.w,r.h);c.fill()}
  c.restore()
  if(bd==='good'&&jp.k===pl.stages.length-1){
    const q=clamp(jp.since/.7);if(q>0&&q<1){
      c.save();c.globalAlpha*=Math.min(1,(1-q)*3)
      for(let j=0;j<12;j++){
        const sx=L.board.x+L.board.w*(.12+.76*((j*.618)%1)),sy=L.board.y+L.board.h*(.2+.6*((j*.382+.1)%1))
        const e=out(clamp(q*1.15-j*.02)),x=sx+(P.cx-sx)*e,y=sy+(P.cy-sy)*e-Math.sin(e*Math.PI)*L.board.h*.12
        coin(c,x,y,L.cell*.2,q*12+j)
      }
      c.restore()
    }
  }
}
function draw(g){
  if(g.phase==='tally'){tally(g);return}
  if(g.phase==='spin'&&g.step&&g.step.kind==='trigger'){trigger(g);return}
  if(!['splash','intro','total','award'].includes(g.phase))return
  const c=g.ctx;c.save();c.lineJoin='round';c.lineCap='round'
  // The menu button stays live under the award's dim; every other control waits until the count is over.
  for(let i=g.hits.length;i--;)if(g.phase!=='award'||g.hits[i].id!=='menu')g.hits.splice(i,1)
  if(g.phase==='splash')splash(g)
  else if(g.phase==='award')award(g)
  else moment(g)
  c.restore()
}
window.Awards={draw}
})()

