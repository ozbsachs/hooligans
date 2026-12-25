/* The kitchen pass. Carved Slab hardware, ticket stock and enamel type.
 * Adapted from the house Final Press. All animation follows the local clock. */
(function(){
'use strict'
const ink='#101932',cream='#fff1cc',gold='#ffbf38',mint='#4edfc0',red='#f34738',
  steel='#6389a0',dark='#0a1126',tau=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x)),
  out=x=>1-(1-clamp(x))**3,spring=v=>{let x=clamp(v)-1;return 1+x*x*(2.52*x+1.52)}
const box=(cx,cy,w,h=w)=>({x:cx-w/2,y:cy-h/2,cx,cy,w,h})
function paint(c,fill,stroke,width=1){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke&&width){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function poly(c,p,fill,stroke,width){
  c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  c.closePath();paint(c,fill,stroke,width)
}
function line(c,x,y,X,Y,color,width){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);paint(c,null,color,width)
}
function dot(c,x,y,r,fill,stroke,w){
  c.beginPath();c.arc(x,y,r,0,tau);paint(c,fill,stroke,w)
}
function cut(c,r,s){
  const {x,y,w,h}=r;s=Math.min(s,w*.42,h*.42)
  c.beginPath();c.moveTo(x+s,y);c.lineTo(x+w-s,y);c.lineTo(x+w,y+s)
  c.lineTo(x+w,y+h-s);c.lineTo(x+w-s,y+h);c.lineTo(x+s,y+h)
  c.lineTo(x,y+h-s);c.lineTo(x,y+s);c.closePath()
}
function plate(c,r,fill,stroke,width=1,s=Math.min(r.w,r.h)*.12){
  cut(c,r,s);paint(c,fill,stroke,width)
}
function inset(r,n){return box(r.cx,r.cy,r.w-2*n,r.h-2*n)}
function screw(c,x,y,r){
  dot(c,x,y+r*.16,r,ink)
  dot(c,x,y-r*.1,r*.78,'#d7e2dc')
  dot(c,x,y+r*.15,r*.65,steel)
  line(c,x-r*.41,y+r*.3,x+r*.41,y-r*.35,ink,r*.29)
}
function fit(c,img,r,cover=false,focus=.5,yFocus=.5){
  if(!img)return
  let k=(cover?Math.max:Math.min)(r.w/img.width,r.h/img.height)
  c.save();c.beginPath();c.rect(r.x,r.y,r.w,r.h);c.clip()
  c.drawImage(img,r.x+(r.w-img.width*k)*focus,r.y+(r.h-img.height*k)*yFocus,img.width*k,img.height*k);c.restore()
}
// The rectangle fit(...,cover=true) draws the whole picture into (so overlays can follow the same cover-fit).
function coverRect(img,r,focus=.5,yFocus=.5){
  const k=Math.max(r.w/img.width,r.h/img.height)
  return {x:r.x+(r.w-img.width*k)*focus,y:r.y+(r.h-img.height*k)*yFocus,w:img.width*k,h:img.height*k}
}
// Re-use the exact neutral kit silhouette and bevels. Slice along the quiet middle.
const finishes=new Map()
function kit(g,r,color='sea'){
  const c=g.ctx,img=g.img.slab
  if(!img){plate(c,r,'#286c80',ink,2);return}
  if(!finishes.has(color)){
    const b=document.createElement('canvas');b.width=img.width;b.height=img.height
    const z=b.getContext('2d');z.drawImage(img,0,0)
    // Standalone file:// origins can disallow pixel reads. The source stays
    // visible there and source-atop safely tints only its existing silhouette.
    let a
    try{a=z.getImageData(0,0,b.width,b.height)}catch{
      z.globalCompositeOperation='source-atop';z.globalAlpha=color==='sea'?.08:.56
      z.fillStyle=({sea:'#154064',fire:'#ff3816',ice:'#6485b4',jade:'#08b894',off:'#283749'})[color]
      z.fillRect(0,0,b.width,b.height);finishes.set(color,b)
    }
    if(a){
    const d=a.data
    let sw=({sea:['#0b162e','#1e6277','#458da2','#a7e8e3'],fire:['#25132a','#a42832','#f65539','#ffcc78'],ice:['#0f1831','#2d526d','#6389a0','#ecf2de'],jade:['#0b1a32','#116d71','#28a996','#98ffe6'],off:['#141e35','#2a3c52','#445574','#899ab2']})[color]
    sw=sw.map(h=>[1,3,5].map(i=>parseInt(h.substring(i,i+2),16)))
    for(let i=0;i<d.length;i+=4){
      let k=clamp((d[i+1]-23)/192)*3,lo=Math.min(2,Math.floor(k)),f=k-lo
      for(let j=0;j<3;j++)d[i+j]=sw[lo][j]*(1-f)+sw[lo+1][j]*f
    }
    z.putImageData(a,0,0);finishes.set(color,b)
    }
  }
  const im=finishes.get(color)
  if(r.w/r.h<1.32)c.drawImage(im,r.x,r.y,r.w,r.h)
  else{
    const cap=im.width*.31,p=r.h*.31
    c.drawImage(im,0,0,cap,im.height,r.x,r.y,p+.45,r.h)
    c.drawImage(im,cap,0,im.width-2*cap,im.height,r.x+p,r.y,r.w-2*p+.45,r.h)
    c.drawImage(im,im.width-cap,0,cap,im.height,r.x+r.w-p,r.y,p,r.h)
  }
}
// Solid bands are clipped to the actual glyphs. No raster text, CSS fallback or gradient.
function enamel(g,text,x,y,size,maxW,light='#ffde66',low='#f29328',stroke='#3d1520',dx=0){
  const c=g.ctx
  c.save();c.lineJoin='round'
  const fs=size*.175 // one fit width for all three passes: both colour bands share the same letter edges
  g.txt(text,x+dx,y+size*.074,size,ink,maxW,ink,size*.175,fs)
  g.txt(text,x,y,size,light,maxW,stroke,size*.108,fs)
  c.beginPath();c.rect(x-maxW*.6,y+size*.035,maxW*1.2,size*.55);c.clip()
  g.txt(text,x,y,size,low,maxW,stroke,0,fs)
  c.restore()
}
function paper(c,r,face=cream,stroke=ink){
  const {x,y,w,h}=r,teeth=Math.ceil(w/(h*.13)),d=Math.min(w,h)*.06
  c.save();c.lineJoin='round'
  c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h)
  for(let i=0;i<teeth;i++){c.lineTo(x+w*(1-(i+.5)/teeth),y+h-d);c.lineTo(x+w*(1-(i+1)/teeth),y+h)}
  c.closePath();paint(c,face,stroke,d*.68)
  c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h*.12);c.lineTo(x,y+h*.085);c.closePath();paint(c,'#d99c54')
  c.restore()
}
function stamp(g,x,y,w,h,s,angle=-.07){
  const c=g.ctx;c.save();c.translate(x,y);c.rotate(angle);paper(c,box(0,0,w,h))
  g.txt(s,0,h*.022,h*.79,'#a92028',w*.83,ink,0);c.restore()
}
function star(c,x,y,r,color=cream){
  poly(c,[x,y-r,x+r*.17,y-r*.18,x+r*.74,y,x+r*.17,y+r*.16,x,y+r,x-r*.16,y+r*.16,x-r*.74,y,x-r*.16,y-r*.17],color)
}
// A one-shot ink hoop thrown out from (x,y): radius r0 to r1 as q runs 0 to 1, then gone. Ink outline, a colour band, a short cream highlight. flat 1 = a circle.
function hoop(c,x,y,r0,r1,q,color,flat=.62){
  if(q<=0||q>=1)return
  const e=1-(1-q)**3,r=r0+(r1-r0)*e,lw=Math.max(1.5,r1*.06*(1-q)**1.2)
  c.save();c.globalAlpha*=Math.min(1,(1-q)*2.2);c.translate(x,y)
  c.beginPath();c.ellipse(0,0,r,r*flat,0,0,tau);c.lineWidth=lw+Math.max(2,r1*.016);c.strokeStyle=ink;c.stroke()
  c.lineWidth=lw;c.strokeStyle=color;c.stroke()
  const r2=Math.max(1,r-lw*.2)
  c.beginPath();c.ellipse(0,0,r2,r2*flat,0,Math.PI*1.12,Math.PI*1.88);c.lineWidth=Math.max(1,lw*.2);c.strokeStyle=cream;c.stroke()
  c.restore()
}
// A strip of folded metal around the painted art and two copper corner straps.
function frame(g,r,accent,focus=.5,selected=false){
  const c=g.ctx,u=Math.min(r.w,r.h),a=u*.047,b=inset(r,a*1.28)
  c.save();c.lineJoin='round'
  plate(c,box(r.cx,r.cy+a*.38,r.w,r.h),dark,ink,a*.42,a*1.5)
  plate(c,r,selected?'#ffcf5b':'#bed2d4',ink,a*.36,a*1.48)
  plate(c,inset(r,a*.22),selected?'#be612d':steel,null,0,a*1.28)
  plate(c,inset(r,a*.53),selected?'#783326':'#213b59',ink,a*.14,a*1.03)
  plate(c,inset(r,a*.95),accent,ink,a*.19,a*.84)
  c.save();cut(c,b,a*.63);c.clip();c.fillStyle='#132942';c.fillRect(b.x,b.y,b.w,b.h)
  if(g.img.cards){
    const img=g.img.cards,i=Math.round(focus*2),sw=img.width/3,sh=img.height
    const scale=Math.max(b.w/sw,b.h/sh),cw=b.w/scale,ch=b.h/scale
    c.drawImage(img,(i+.5)*sw-cw*.5,(sh-ch)*.5,cw,ch,b.x,b.y,b.w,b.h)
  }else fit(c,g.img.street,b,true,focus,.5)
  c.fillStyle='rgba(8,17,42,.37)';c.fillRect(b.x,b.y,b.w,b.h)
  c.restore()
  for(const sx of [-1,1])for(const sy of [-1,1]){
    c.save();c.translate(r.cx+sx*r.w/2,r.cy+sy*r.h/2);c.scale(-sx*a,-sy*a)
    poly(c,[0,1.38,1.38,0,3.6,0,3.06,1.2,1.96,1.2,1.2,1.96,1.2,3.06,0,3.6],'#ce7531',ink,.15)
    poly(c,[.1,1.44,1.45,.09,3.5,.09,3.24,.48,1.55,.48,.48,1.55,.48,3.24,.1,3.5],'#ffdd79')
    screw(c,1.14,1.14,.48);c.restore()
  }
  c.restore();return b
}
function coins(c,x,y,r,t,count=5){
  for(let j=0;j<count;j++){
    let h=r*(j%3)*.04,a=t*(2+j%2)+j*tau/count
    c.save()
    if(count>=10)c.globalAlpha*=clamp((.455-Math.sin(a))/.19)
    c.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.64-h);c.rotate(a*.53)
    c.scale(.44+Math.abs(Math.sin(a))*.56,1)
    dot(c,0,r*.025,r*.138,'#b35d22',ink,r*.025)
    dot(c,0,0,r*.134,gold,ink,r*.018)
    dot(c,0,0,r*.088,'#f69424','#ffdf77',r*.022)
    poly(c,[0,-r*.064,r*.036,0,0,r*.064,-r*.036,0],cream);c.restore()
  }
}
function hero(g,k,x,y,s,t=g.t,o){
  const c=g.ctx,beat=(lag=0)=>Math.floor(((t+lag)%2.75)*25)
  const spr=(key,n,cx,cy,w)=>g.sprite(key,n>29?0:n,cx,cy,w)
  c.save();c.translate(x,y)
  if(k==='wild'){
    const n=beat(),p=out(n/12)*(1-clamp((n-50)/12))
    if(p>0.01){
      const v=-s*(.14+p*.26);c.save()
      c.translate(0,v);c.rotate(-.07+.021*Math.sin(4*t))
      // o.value: a real ticket text ('' = a blank receipt); without o the splash card cycles its example values.
      const value=o?o.value:['25×','50×','250×'][Math.floor(t/2.75)%3]
      paper(c,box(0,s*.15,s*.5,s*.45));if(value)g.txt(value,0,s*.048,s*.206,'#b42b24',s*.4,ink,0);c.restore()
    }
    spr('printer',n,0,s*.094,s*.98)
    if(n>10&&n<20)star(c,s*.25,-s*.37,s*.08*Math.sin((n-10)*Math.PI/10))
  }else if(k==='bells'){
    for(let j of [-1,1,0]){
      const n=beat((j+1)*.19),v=j?s*.085:-s*.16
      c.save();c.translate(s*j*.22,v);c.rotate((j||-1)*.074*(n<16?Math.sin(n*1.14):0))
      spr('bell',n,0,0,s*(j?.56:.66));c.restore()
    }
  }else if(k==='max'){
    coins(c,0,0,s*.411,t*.57,6)
    c.save();c.rotate(-.09+.075*Math.sin(t*2));spr('tempura',beat(),0,-s*.02,s*1.08);c.restore()
    star(c,s*.31,-s*.28,s*(.06+.032*Math.sin(t*4)))
  }else if(k==='rush'){
    for(let i=0;i<3;i++)line(c,-s*.43,s*(i-1)*.09,-s*(.23+.08*(i%2)),s*(i-1)*.09,gold,s*.034)
    spr('bell',beat(),s*.055,0,s*.88)
  }else if(k==='bonus'){
    spr('printer',beat(),0,-s*.009,s*.96)
    stamp(g,0,s*.26,s*.52,s*.23,'5×')
  }else if(k==='meltdown'){
    const cy=((t%3)*20)|0
    g.drawChef(0,s*.49,s/512)
    stamp(g,-s*.254,s*.23,s*.29,s*.216,'2×',-.19)
    stamp(g,s*.254,s*.23,s*.29,s*.216,'3×',.19)
  }
  c.restore()
}
// Canvas context lost: every cached offscreen plate is rebuilt on its next use. poison() is the test hook that blanks them the way a loss does.
function reset(){finishes.clear()}
function poison(){for(const b of finishes.values())b.getContext('2d').clearRect(0,0,b.width,b.height)}
window.Slab={ink,cream,gold,mint,red,steel,dark,tau,clamp,out,spring,box,paint,poly,line,dot,cut,plate,inset,screw,fit,coverRect,kit,enamel,paper,stamp,star,hoop,frame,coins,hero,reset,poison}
})()

