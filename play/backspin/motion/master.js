// BACKSPIN • visuals for the five-record stage. All values are held results, never rolled here.
(function(TP){
'use strict';
const tau=2*Math.PI, ink='#210d2c', rose='#ff345e', cream='#fff7cd', brass='#ffb127';
const clamp=t=>Math.max(0,Math.min(1,t)),soft=t=>1-(1-clamp(t))**3;
function disk(c,r,fill,outline,lw){
 c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=fill;c.fill();
 if(outline){c.lineWidth=lw;c.strokeStyle=outline;c.stroke()}
}
function metal(c,r){
 const g=c.createLinearGradient(-.55*r,-r,.55*r,r);
 for(const [t,col] of [[0,'#eb5616'],[.18,'#fff496'],[.36,'#ffbd25'],[.5,'#ffe35a'],[.61,'#fffbd2'],[.78,'#ffab19'],[1,'#cf381a']])g.addColorStop(t,col);
 return g
}
function spark(f,x,y,r,a){
 const c=f.ctx;c.save();c.translate(x,y);c.rotate(a);f.draw('feature/fx/spark',-r,-r,2*r,2*r);c.restore()
}
TP.pressRoom=f=>{
 const {ctx:c,W,H,now,viewW:w,viewH:h,reduce}=f;
 const t=reduce?0:now,beat=reduce?.45:(1-t%500/500)**3;
 c.save();
 // A split gel on the same illustrated stage, plus a bank of moving lights.
 const wash=c.createLinearGradient(0,0,0,H);
 wash.addColorStop(0,'#a40d56');wash.addColorStop(.42,'#fb3651');wash.addColorStop(.74,'#ed7414');wash.addColorStop(1,'#99124f');
 c.globalCompositeOperation='color';c.globalAlpha=.77;c.fillStyle=wash;
 c.fillRect((W-w)/2-1,(H-h)/2-1,w+2,h+2);
 c.globalCompositeOperation='screen';c.globalAlpha=1;
 for(const sign of [-1,1]){
   const x=W*(.5+.398*sign),y=H*.795;
   const flare=c.createRadialGradient(x,y,0,x,y,H*.72);
   flare.addColorStop(0,'#ffbe40bf');flare.addColorStop(.47,'#fc285739');flare.addColorStop(1,'#be152f00');
   c.fillStyle=flare;c.fillRect(-w,-h,w*3,h*3);
   for(let k=0;k<4;k++){
     c.save();c.translate(x,y);
     c.rotate(.14*Math.sin(t*tau/3900+k*.24)+sign*(.36-.226*k));
     const beam=c.createLinearGradient(0,0,0,-H);
     beam.addColorStop(0,'#fff691d4');beam.addColorStop(.3,k%2?'#ff368e9c':'#ffb7299c');beam.addColorStop(1,'#ff409b00');
     c.fillStyle=beam;c.globalAlpha=.39+beat*.37;
     c.beginPath();c.moveTo(-6,0);c.lineTo(-H*.074,-H);c.lineTo(H*.074,-H);c.lineTo(6,0);c.closePath();c.fill();
     c.restore()
   }
 }
 if(!reduce){
   for(let i=0;i<34;i++){
     const q=(t/(2180+71*i)+i*.372)%1, x=((i*447.61)%W)+18*Math.sin(q*tau+i);
     c.globalAlpha=.86*Math.sin(q*Math.PI);
     const r=(6+i%4)*(.82+.36*beat);
     spark(f,x,H*(.89-.79*q),r,q*3+i)
   }
 }
 c.restore()
};
// Five top platters show held stamps. The four adjacent notches preserve row position.
TP.pressPlatter=(f,k,x,y,row)=>{
 const {ctx:c,G,board:b,t,scene}=f,u=b.cell,s=G.step;
 const fresh=G.phase==='stamp'&&s.stamped.some(z=>z[0]===k),q=G.phase==='stamp'?t/scene.duration:0;
 const n=fresh&&(q>=.43||f.reduce)?s.stamps[k]:G.stamps[k]||0;
 const r=u*.154;
 c.save();c.translate(x,y);
 if(fresh&&!f.reduce)c.scale(1+.17*Math.sin(Math.PI*clamp((q-.43)/.38)),1+.17*Math.sin(Math.PI*clamp((q-.43)/.38)));
 disk(c,r,metal(c,r),ink,.018*u);
 disk(c,r*.77,n?'#a40f42':'#3d1636',cream,.006*u);
 if(n)f.text('×'+2*n,0,0,u*.177,r*1.54,{top:cream,bottom:'#ffcc2d'});
 else f.draw('symbols/wild',-r*.92,-r*.92,r*1.84,r*1.84);
 for(let j=0;j<4;j++){
   c.fillStyle=j===row?'#ffde51':'#4d2c57';
   c.fillRect(u*.184,(j-1.9)*u*.059,u*.082,u*.041)
 }
 c.restore()
};
function seal(f,x,y,r,rotation,label){
 const c=f.ctx;c.save();c.translate(x,y);c.rotate(rotation);
 c.save();c.translate(0,r*.098);disk(c,r,'#a42d12',ink,r*.096);c.restore();
 disk(c,r,metal(c,r),ink,r*.067);
 disk(c,r*.84,'#9c1532','#ed6422',r*.045);
 disk(c,r*.76,'#670d3d','#ffe26c',r*.044);
 for(let k=0;k<28;k++){c.rotate(tau/28);c.fillStyle=k%2?'#995212':'#ffffc2';c.fillRect(-.015*r,-r*.96,.03*r,r*.098)}
 f.text(label,0,-r*.025,r*1.08,r*1.49,{top:cream,bottom:'#ffb416'});
 c.restore()
}
TP.stampWild=f=>{
 const {ctx:c,G,t,scene,board:b,reduce}=f,u=b.cell;
 const z=reduce?.54:clamp(t/scene.duration);
 for(const [k,r]of G.step.stamped){
   const x=b.x+(k+.5)*u,y=b.y+(r+.5)*u,top=f.L.frame.y+u*47/240;
   const hit=clamp((z-.43)/.26),air=clamp((z-.66)/.30);
   const v=Math.sin(hit*Math.PI);
   if(!reduce&&z>=.43&&z<.8){
     c.save();c.globalAlpha=1-hit;
     c.lineWidth=u*.05*(1-hit);c.strokeStyle=cream;c.beginPath();c.arc(x,y,u*(.31+.55*hit),0,tau);c.stroke();c.restore()
   }
   if(z<.96){
     // The die snaps down, rebounds, then carries the seal to the occupied platter.
     const down=clamp(z/.43)**3,arc=Math.sin(Math.PI*air);
     const cx=x+.29*u*arc,cy=y-(1-down)*u*.54+(top-y)*soft(air);
     const rad=u*(.45+(1-down)*.42+.07*v-.308*air);
     c.save();c.globalAlpha=clamp(z/.16);
     if(!reduce&&z>=.43)for(let j=0;j<12;j++){
       const a=j*tau/12+hit*.4,dist=(.33+.5*hit)*u;
       spark(f,x+dist*Math.cos(a),y+dist*Math.sin(a),u*.155*v,a)
     }
     seal(f,cx,cy,rad,-.35+.23*down+air*tau,'×2');c.restore()
   }
 }
};
TP.masterTease=f=>{
 const {ctx:c,G,board:b,reduce}=f,u=b.cell,r=G.reels[4];
 if(G.anticReel!==4||!r?.tease5)return;
 const q=clamp((f.t-r.anticStart)/(r.stop-r.anticStart)),beat=reduce?.35:(1+Math.sin(tau*(q*3.5+q*q)))/2;
 c.save();c.globalCompositeOperation='screen';
 for(let k=0;k<4;k++){
   const row=G.shown[k].indexOf('scatter');if(row<0)continue;
   const x=b.x+u*(k+.5),y=b.y+u*(row+.5),d=u*(.45+.15*beat);
   const aura=c.createRadialGradient(x,y,0,x,y,d);
   aura.addColorStop(0,'#ffea6533');aura.addColorStop(.56,'#ffbc406a');aura.addColorStop(1,'#fca01a00');
   c.fillStyle=aura;c.fillRect(x-d,y-d,2*d,2*d)
 }
 for(let k=0;k<5;k++){
   c.save();c.translate(b.x+u*(k+.5),f.L.frame.y+u*47/240);
   c.globalAlpha=k===4?.18+.55*beat:.9;
   disk(c,u*.123,brass,cream,u*.019);c.restore()
 }
 c.restore();
};
TP.floorCredit=f=>{
 const {ctx:c,W,H,text,G,scene,t,port,reduce}=f, s=G.step;
 c.save();c.translate(W/2,H*.47);
 const k=reduce?1:.73+.27*soft(t/235);c.scale(k,k);
 f.draw('ui/panel',-470,-153,940,306);
 text('20× FEATURE MINIMUM',0,-68,60,790,{top:cream,bottom:brass});
 text('+'+f.money(G.stake*s.x),0,20,91,720,{top:cream,bottom:'#53efdc'});
 text('TOTAL  '+f.money(G.stake*s.floor),0,97,42,660,{top:cream});c.restore()
};
})(window.TP=window.TP||{});
