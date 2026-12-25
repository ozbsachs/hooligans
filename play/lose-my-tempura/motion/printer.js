/* Kitchen order printer. All dimensions in a 1000 unit case. One clock drives the paper,
   latch, ejected order stubs and the money readout. No timers can outlive a skipped count. */
(function(root){
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),tau=2*Math.PI;
const marks=['','5×','20×','50×','100×','250×','1,000×','5,000×'];
const ink='#181b2c',red='#ba2921';
function rect(c,x,y,w,h,r,fill,stroke,sw=3){
  c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke()}
}
function tint(c,y,h,stops){
  let grad=c.createLinearGradient(0,y,0,y+h);for(const [at,color] of stops)grad.addColorStop(at,color);return grad;
}
function seal(g,x,y,s,label,age){
  const c=g.ctx;
  const q=clamp(age/.15),k=1-.19*Math.sin(Math.PI*q)*(1-q)+.19*(1-q)**4;
  c.save();c.translate(x,y);c.rotate(-.095);c.scale(k*s,k*s);
  rect(c,-115,-41,230,82,9,null,red,7);rect(c,-105,-32,210,64,3,null,red,2);
  g.txt(label,0,-1,58,red,190,ink,0);
  c.restore();
}
function code(c,x,y,w,h){
  const bars=[4,1,3,2,2,6,2,3,5,1,2,5,2,2,6,1,4,2,1,5,5,2,3,2,3,6,2,2,5,3,6];
  let u=w/bars.reduce((a,b)=>a+b+2,0);c.fillStyle='#493039';
  for(const b of bars){c.fillRect(x,y,b*u,h);x+=(b+2)*u}
}
function eject(g,s,age){
  if(age<0||age>1.14)return;
  const c=g.ctx;
  for(let j=0;j<4;j++){
    const q=(age-.042*(j>>1))/(.88+(j%3)*.117);
    if(q<=0||q>=1)continue;
    const dir=j%2?1:-1,r=j>>1,z=1-(1-q)**2;
    const h=174+r*24,dx=dir*(227+((r?615:483)+28*Math.sin(s.k+j))*z);
    const dy=420+q*(-978+455*r)+q*q*1430;
    c.save();c.translate(dx,dy);c.rotate(dir*(.21+q*(3.5+r*3.4)));
    c.scale(1-.26*q,1-.35*Math.sin(q*Math.PI));c.globalAlpha*=clamp((1-q)*5);
    rect(c,-70,-h/2,140,h,4,'#fff0cd',ink,6);
    code(c,-52,38,105,23);
    for(let i=0;i<3;i++){c.fillStyle=i===0?red:'#a78666';c.fillRect(-52,-h/2+18+i*10,101-i*17,5)}
    seal(g,0,0,.49,marks[s.swap]||'PAID',.2);
    c.restore();
  }
}
function receipt(g,W,plan,value,summary=false){
  if(!plan)return;
  const c=g.ctx,T=g.elapsed,{dot,line,star}=root.Slab;
  const stop=T>=plan.land,st=plan.stages.find(v=>v.tN>T)||plan.stages[plan.stages.length-1];
  const progress=clamp((T-st.t0)/st.d),beat=Count.jump(plan,T),age=beat?beat.since:99;
  const last=beat&&plan.stages[beat.k];
  const feed=stop?1:progress,walk=2*Math.sin(T*67)*Math.sin(Math.PI*feed);
  const read=Count.at(plan,T),raw=plan.x>0?value*read/plan.x:value;
  const decimals=root.RGS&&root.RGS.on?root.RGS.decimals(value):Math.max(2,(g.fmt(value).split('.')[1]||'').length);
  const scale=10**decimals;
  const amount=stop?value:Math.max(0,Math.min(value-1/scale,Math.floor((raw+1e-9)*scale)/scale));
  const display=g.fmtLike(amount,value);
  c.save();c.scale(W/1000,W/1000);
  for(const s of plan.stages){
    if(s.swap&&T>=s.tN&&T-s.tN<1.14)eject(g,s,T-s.tN);
  }
  const kick=Math.sin(Math.PI*clamp(age/.15))*Math.exp(-age*8);
  c.translate(0,9*kick);
  // Lacquered housing, recessed brass strip and black roller.
  rect(c,-490,38,980,187,42,'#481e25',ink,13);
  rect(c,-491,28,982,173,42,tint(c,65,135,[[0,'#952327'],[.31,'#ff7742'],[.4,'#f53a26'],[.92,'#a92426'],[1,'#692024']]),ink,10);
  rect(c,-466,95,932,75,19,'#86241e','#ffae54',5);
  rect(c,-448,111,896,84,19,tint(c,111,84,[[0,'#fff2af'],[.23,'#cb8851'],[.32,'#6b4641'],[.46,'#ffdda0'],[.55,'#fff8d0'],[1,'#ab714a']]),ink,7);
  rect(c,-428,134,856,47,13,'#111926',ink,4);
  for(const dir of [-1,1]){
    dot(c,dir*466,156,11,'#f3d9af',ink,4);
    line(c,dir*466-5,152,dir*466+5,160,ink,4);
  }
  // Feed an uninterrupted strip. Only the perforated end resets at a stamp.
  const feedPx=Math.round(feed*19)*4;
  const bottom=528+feedPx+walk+22*kick,top=154;
  c.save();
  c.beginPath();c.moveTo(-400,top);c.lineTo(400,top);c.lineTo(422,bottom);
  for(let i=0;i<42;i++){c.lineTo(422-(i+.5)*844/42,bottom-11);c.lineTo(422-(i+1)*844/42,bottom)}
  c.closePath();
  c.save();c.shadowColor='rgba(8,10,16,.58)';c.shadowBlur=.021*W;c.shadowOffsetY=.014*W;
  c.lineJoin='round';c.lineWidth=10;c.strokeStyle=ink;c.stroke();
  c.fillStyle=tint(c,top,bottom-top,[[0,'#885441'],[.043,'#dfb675'],[.111,'#fff0c6'],[.31,'#fffadd'],[.86,'#ffedc2'],[1,'#eebc7f']]);c.fill();c.restore();
  c.clip();
  for(let side of [-1,1]){
    line(c,side*371,top,side*388,bottom,'#d5a672',2);
    for(let j=0;j<16;j++)dot(c,(385+j*1.39)*side,183+(feedPx%32)+j*32,6,'#c58a62');
  }
  const baseline=288+feed*27;
  c.setLineDash([15,10]);line(c,-362,409+feed*14,362,409+feed*14,'#945948',3);c.setLineDash([]);
  const hit=1+.078*Math.sin(Math.PI*clamp(age/.205));
  c.save();c.translate(0,baseline);c.scale(hit,hit);
  g.txt(display,0,3,190,'#e2aa68',694,ink,0);
  g.txt(display,0,0,190,ink,694,ink,0);c.restore();
  const foot=468+feed*42;
  if(summary)g.txt('TOTAL WIN',-186,foot,62,ink,319,ink,0);
  else code(c,-335,foot-21,278,42);
  if(last&&(last.swap||stop)&&value>0){
    seal(g,188,foot,.95,last.swap?marks[last.swap]:'PAID',age);
  }else if(stop){
    seal(g,188,foot,.95,'CLOSED',age);
  }else{
    for(let i=0;i<3;i++)rect(c,105+84*i,foot-9,55,16,4,i<=Math.floor(T*9)%3?'#be3025':'#e7bc8b');
  }
  if(stop)line(c,-358,bottom-45,358,bottom-45,'#bd865c',3);
  c.restore();
  if(age<.43&&value>0){
    for(let j=0;j<9;j++){
      const q=age/.43,angle=tau*j/9;
      star(c,188+Math.cos(angle)*(141+q*195),foot+Math.sin(angle)*(56+q*130),(.9+.32*Math.cos(j))*25*(1-q),'#ffb111');
    }
  }
  c.restore();
}
root.TempuraReceipt=receipt;
})(window);

