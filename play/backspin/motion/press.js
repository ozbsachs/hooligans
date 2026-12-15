/* BACKSPIN | The Final Press. The phase clock owns every transform.
 * No timers, no random draws, no audio and no mutations to the round book.
 */
(function(TP) {
'use strict'
const TAU=Math.PI*2, ink='#160c28', cream='#fff1cd', mint='#30e3ce', raspberry='#ff3369', golden='#ffb335'
const clamp=x=>Math.min(1,Math.max(0,x)), out=x=>1-(1-clamp(x))**3
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
const spring=x=>{x=clamp(x)-1;return 1+x*x*(2.52*x+1.52)}
const brass=['#a83f21','#ffa52c','#fff8bd','#ffcb52','#e96919','#ffca51','#fff5b3','#b94726']
function grad(c,x,y,X,Y,colors){
 const g=c.createLinearGradient(x,y,X,Y)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 return g
}
function paint(c,fill,stroke=0,line=ink){
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=line;c.lineWidth=stroke;c.stroke()}
}
function dot(c,x,y,r,fill,w,color){
 c.beginPath();c.arc(x,y,r,0,TAU);paint(c,fill,w,color)
}
function ring(c,r,color,width,a=0,b=TAU){
 c.beginPath();c.arc(0,0,r,a,b);paint(c,null,width,color)
}
function polygon(c,p,fill,w,color){
 c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i])
 c.closePath();paint(c,fill,w,color)
}
function halo(c,x,y,r,color,level){
 if(level<=0)return
 c.save();c.globalAlpha*=clamp(level)
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
}
function glint(c,x,y,r,angle){
 if(r<1)return
 c.save();c.translate(x,y);c.rotate(angle)
 polygon(c,[[0,-r],[.14*r,-.12*r],[.77*r,0],[.13*r,.13*r],[0,r],[-.13*r,.13*r],[-.77*r,0],[-.14*r,-.12*r]],'#fffbe1')
 c.restore()
}
function stud(c,x,y,r){
 dot(c,x,y,r,grad(c,x,y-r,x,y+r,[cream,golden,'#af4322']),r*.24)
 c.beginPath();c.moveTo(x-.45*r,y+.42*r);c.lineTo(x+.45*r,y-.42*r);paint(c,null,r*.23,ink)
}
// The specular blades move around the spindle more slowly than the stamped label.
function vinyl(c,t,gold){
 const a=t*.00165
 c.save()
 dot(c,0,14,312,grad(c,-302,0,302,0,gold?brass:['#352454','#8352aa','#200e36']),11)
 dot(c,0,0,313,gold?grad(c,-220,-202,252,201,brass):'#3e2b65',10)
 dot(c,0,0,301,gold?grad(c,-202,-231,218,230,['#ffde6a','#ed7920','#ffca3a','#fff197','#ffb728','#d95b12']):'#160d27',6)
 c.save();c.rotate(.4*Math.sin(a)+.04*Math.sin(2*a))
 for(let i=0;i<2;i++){
   c.rotate(Math.PI)
   for(const [l,h,op] of [[.24,.89,.30],[.30,.54,.55],[.68,.73,.63],[.02,.09,.37],[1.07,1.11,.32]]){
     c.beginPath();c.arc(0,0,296,l,h);c.arc(0,0,105,h-.12,l-.12,true);c.closePath()
     c.fillStyle=gold?'rgba(255,255,225,'+op+')':'rgba(179,145,222,'+op+')';c.fill()
   }
 }
 c.restore()
 for(let j=0;j<17;j++){
   const r=126+j*10.25
   ring(c,r,gold?'#78201080':'#ae89f679',j%4?1.45:3.65)
   ring(c,r+2.7,gold?'#ffffdcba':'#bf95ff75',1.5,-2.92,-1.78)
 }
 ring(c,294,gold?'#fff4b4':'#dbb6ff',4,-3.01,-1.11)
 dot(c,0,0,120,grad(c,-70,-90,65,110,['#ff8894','#fc2057','#971343']),10)
 ring(c,108,'#fff6bc',3)
 c.save();c.rotate(.33*Math.sin(a*.9))
 c.beginPath();c.moveTo(0,72)
 c.bezierCurveTo(-30,39,-86,10,-78,-29);c.bezierCurveTo(-70,-70,-22,-73,0,-45)
 c.bezierCurveTo(22,-73,70,-70,78,-29);c.bezierCurveTo(86,10,30,39,0,72)
 paint(c,cream,5,'#af162d');c.restore()
 dot(c,0,0,14,ink,2,cream);dot(c,-2,-3,7,golden)
 if(gold){
   glint(c,-227,-207,23+16*Math.sin(a*4),.2)
   glint(c,256,-118,20+18*Math.sin(a*5.6+1.4),-.2)
 }
 c.restore()
}
function motor(c,t,on){
 const color=on?golden:'#8b679f'
 dot(c,0,26,346,'#451635',11)
 dot(c,0,0,350,grad(c,-246,-212,252,302,['#7c2253','#ff4970','#b21c53','#661642']),10)
 dot(c,0,0,337,'#24163f',7)
 c.save();c.rotate(t*.00069);c.setLineDash([5,12.2]);ring(c,329,color,9);c.restore()
}
function arm(c,t){
 // Lift the cartridge vertically, then swing the tube around the bearing to its rest.
 const q=smooth((t-85)/402),lift=Math.sin(Math.PI*clamp(t/500))
 c.save();c.translate(331,-212)
 dot(c,0,7,68,'#742d4d',10)
 dot(c,0,0,61,grad(c,-48,-43,40,52,brass),8)
 dot(c,0,0,45,'#44255a',5)
 c.save();c.rotate(-.815*q-.045*lift)
 c.beginPath();c.moveTo(6,-48);c.lineTo(0,102);c.quadraticCurveTo(-2,130,-25,149)
 c.lineTo(-136,237)
 for(const [w,k] of [[36,ink],[24,'#ad5824'],[19,'#ffc044'],[7,cream]]){paint(c,null,w,k);c.translate(-1,-1)}
 c.translate(-137,239);c.rotate(-.65-.13*lift)
 polygon(c,[[-68,18],[-45,19],[-69,53]],cream,5)
 polygon(c,[[-82,-20],[29,-20],[49,10],[34,32],[-82,27]],'#15678d',7)
 polygon(c,[[-82,-34],[30,-34],[34,9],[-82,9]],grad(c,0,-34,0,9,['#a6ffdf',mint,'#09a79f']),7)
 stud(c,-57,-13,8);stud(c,8,-13,8)
 c.restore()
 dot(c,0,0,30,grad(c,0,-30,0,30,brass),7)
 stud(c,0,0,15);c.restore()
}
// Hinges open outward like Echo's ears. The four feather sections settle out of phase.
function fins(c,t,port){
 if(t<0)return
 const edge=port?462:706
 for(const sign of [-1,1]){
   c.save();c.scale(sign,1);c.translate(215,-35)
   for(let i=3;i>=0;i--){
     const length=(edge-215)*(1-i*.147)
     const q=spring((t-39*i)/436)
     if(q<.005)continue
     c.save();c.translate(0,i*47);c.rotate(.71*(1-q))
     const top=-(172-i*25)
     c.beginPath();c.moveTo(0,-47);c.quadraticCurveTo(length*.52,-50,length,top)
     c.quadraticCurveTo(length*.86,top+95,length*.69,top+107)
     c.lineTo(length*.74,top+109);c.quadraticCurveTo(length*.43,48,0,54)
     c.closePath();paint(c,grad(c,0,top,0,57,[cream,'#ffc541','#ef7d13','#86223b']),11)
     c.beginPath();c.moveTo(12,-38);c.quadraticCurveTo(length*.6,-51,length-20,top+24)
     c.quadraticCurveTo(length*.7,top+100,12,-8);paint(c,'#fff0a0')
     c.restore()
   }
   c.restore()
 }
}
function casework(c,hw,hh,tone){
 const path=(w,h,col,l)=>polygon(c,[[-w+40,-h],[w-40,-h],[w,-h+40],[w,h-40],[w-40,h],[-w+40,h],[-w,h-40],[-w,-h+40]],col,l)
 c.save();c.translate(0,13);path(hw,hh,'#921842',10);c.restore()
 path(hw,hh,grad(c,-hw,-hh,hw,hh,brass),10)
 path(hw-14,hh-13,grad(c,0,-hh,0,hh,tone?['#80224a','#441633','#250d2b']:['#321b50','#170e2b','#250b2b']),6)
 for(const side of [-1,1]){
   stud(c,side*(hw-36),0,12)
   polygon(c,[[side*(hw-57),-hh+13],[side*(hw-140),-hh+13],[side*(hw-154),-hh+21],[side*(hw-66),-hh+21]],cream)
 }
}
function platter(f,age,x,r){
 const c=f.ctx,lit=age>=0,start=out(age/113),kick=f.reduce?0:Math.sin(Math.PI*clamp(age/261))
 c.save();c.translate(x,-12*kick);const z=r/80*(1+kick*.14);c.scale(z,z)
 if(lit)halo(c,0,0,146,golden,.55+kick*.43)
 dot(c,0,8,82,'#441033',6)
 dot(c,0,0,80,lit?grad(c,-62,-46,61,60,brass):'#625077',7)
 dot(c,0,0,67,lit?'#381336':'#180e2a',5)
 if(!lit){
   ring(c,56,'#543361',3);ring(c,48,'#39264e',3)
   dot(c,0,0,20,'#603763',4);dot(c,0,0,6,ink)
 }else{
   c.save();c.rotate(.0009*age);c.setLineDash([8,6]);ring(c,60,cream,3);c.restore()
   dot(c,0,0,55,grad(c,0,-51,0,47,['#ff8734','#e82b51','#710f43']),4)
   const w=154*(.5+.5*start)
   f.draw('symbols/wild',-w/2,-w/2,w,w)
   if(kick>0){
     glint(c,-42,-62,38*kick,-.2)
     c.save();c.globalAlpha*=kick;ring(c,80+31*clamp(age/261),cream,4);c.restore()
   }
 }
 c.restore()
}
function burst(c,age,port,full){
 if(age<0||age>1650)return
 const max=full?64:32
 for(let j=0;j<max;j++){
   const time=(age-(j%5)*21)/1000
   if(time<0)continue
   const s=j%2?1:-1,angle=-1.15+(j*17%29)/18
   const speed=(port?250:420)+(j*53%560)
   const radius=273+speed*time
   c.save();c.translate(s*Math.cos(angle)*radius,Math.sin(angle)*radius+time*time*740)
   c.rotate(j*12+s*time*6);c.globalAlpha*=clamp((1.55-time)*2)
   c.fillStyle=[golden,cream,mint,raspberry][j%4]
   const len=16+(j*19%23)
   c.fillRect(-len*.5,-4,len,3+8*Math.abs(Math.sin(time*11+j*8)))
   c.restore()
 }
}
function preview(f){
 if(!f.G.preview)return
 const c=f.ctx
 c.save();c.translate(f.port?f.W/2:188,f.port?79:67)
 c.beginPath();c.roundRect(-134,-36,268,72,29);paint(c,ink,4,mint)
 f.text(f.G.preview,0,0,45,226,{top:cream,bottom:mint});c.restore()
}
function scrim(f,alpha){
 const c=f.ctx,w=f.viewW||f.W,h=f.viewH||f.H
 c.fillStyle='rgba(18,4,31,'+clamp(alpha)+')'
 c.fillRect((f.W-w)/2,(f.H-h)/2,w,h)
}
function beams(f,t,r,level){
 const c=f.ctx;c.save()
 halo(c,0,0,r,raspberry,.60*level)
 if(level>0)TP.rays(c,t,r*1.4,.46*level,true)
 c.restore()
}
function flash(c,t,s){
 if(t<0||t>460)return
 const p=clamp(t/460)
 c.save();c.globalAlpha*=.87*(1-p)
 ring(c,s*(.65+out(p)*.95),cream,13*(1-p)+1)
 ring(c,s*(.61+out(p)*.87),golden,5)
 c.restore()
}
TP.pressIntro=function(f){
 const {ctx:c,W,H,port:p,text,reduce}=f
 const t=reduce?2910:Math.max(0,f.t),age=t-850
 const land=clamp((t-490)/360),pulse=reduce?0:Math.max(0,Math.cos((t-1000)*TAU/250))**5
 const y=p?646:377,scale=p?1.16:.91
 const rebound=age>=0&&!reduce?Math.sin(age*.032)*Math.exp(-age/99):0
 c.save();c.lineJoin='round';c.lineCap='round'
 scrim(f,.39+.55*smooth(t/448)-.44*out(age/382))
 c.save();c.translate(W/2,y+12*rebound)
 beams(f,t,p?752:848,clamp(age/150)*(.84+.16*pulse))
 fins(c,age,p)
 c.save();c.scale(scale,scale)
 motor(c,t,age>=0)
 if(age<0)vinyl(c,t,false)
 arm(c,t)
 if(land>0){
   c.save()
   const run=(y+scale*394)/scale
   c.translate(0,-run*(1-land*land)+16*rebound)
   c.rotate((1-land)*-.145)
   vinyl(c,t,true)
   c.restore()
 }
 if(!reduce){flash(c,age,347);burst(c,age,p,false)}
 c.restore()
 c.restore()
 // The stamping die leaves the title on a dark lacquer ribbon.
 if(age>=0){
   const q=spring(age/304)
   c.save();c.translate(W/2,(p?975:528)+(1-q)*62)
   c.globalAlpha*=out(age/105)
   const k=.73+.27*q;c.scale(k,k)
   casework(c,p?462:546,p?96:86,true)
   text('THE FINAL PRESS',0,-2,p?114:125,p?815:956,{top:'#fffde0',bottom:golden})
   c.restore()
 }
 const platesY=p?1230:757, dx=p?183:203
 c.save();c.translate(W/2,platesY)
 const arrive=out((t-735)/244)
 c.globalAlpha*=arrive;c.translate(0,54*(1-arrive))
 c.beginPath();c.roundRect(-2*dx-50,-12,4*dx+100,25,10);paint(c,ink,4,'#9e5261')
 const charge=clamp((t-1000)/1000)
 if(charge>0){c.fillStyle=golden;c.fillRect(-2*dx,-4,4*dx*charge,9)}
 for(let i=0;i<5;i++)platter(f,t-1000-250*i,(i-2)*dx,p?74:77)
 c.restore()
 c.save()
 c.globalAlpha*=out((t-1110)/260)
 text('5 WILDS   •   8 SPINS   •   2 DROPS',W/2,p?1440:916,p?67:65,p?972:1240,{top:cream,bottom:mint})
 text('NEW WILDS ADD ×2 STAMPS',W/2,p?1548:989,p?57:44,p?939:965,{top:cream,bottom:cream})
 text('MAX WIN 5,000×',W/2,p?1665:1042,p?61:37,670,{top:cream,bottom:golden})
 c.restore()
 preview(f)
 c.restore()
}
TP.pressOutro=function(f){
 const {ctx:c,W,H,port:p,G,text,reduce}=f
 const duration=f.scene.duration||3600,t=reduce?duration:Math.max(0,f.t)
 const y=p?648:378,lim=window.CFG?.maxWinX||5000
 const lock=t>=duration*.72,progress=clamp(t/(duration*.72)),master=G.book.total
 const isMax=master>=lim-.00001,amount=master*G.stake
 const count=lock?f.money(amount):(Math.floor(amount*Math.pow(progress,.79)*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
 const steps=G.book.steps||[],recorded=steps.filter(s=>s.kind==='record').length
 const drops=steps.filter(s=>s.kind==='drop'||s.kind==='flip').length
 const k=.5+.5*spring(t/398),hit=t-duration*.72
 c.save();c.lineJoin='round';c.lineCap='round'
 scrim(f,.65)
 c.save();c.translate(W/2,y)
 beams(f,t,p?761:910,.98)
 if(!reduce){burst(c,t,p,true);burst(c,hit,p,true)}
 c.scale(k,k);fins(c,t,p)
 c.save();const z=p?1.24:1.01;c.scale(z,z)
 motor(c,t,true);vinyl(c,t,true)
 if(!reduce)flash(c,hit,355)
 c.restore()
 // The crown balances on the top lip of the title.
 c.save();const size=p?329:249
 c.translate(0,p?-145:-167);c.rotate(reduce?0:.045*Math.sin(t/474))
 f.draw('symbols/h1',-size/2,-size/2,size,size);c.restore()
 c.restore()
 c.save();c.translate(W/2,p?848:493)
 const press=.78+.22*spring((t-119)/361)
 c.scale(press,press)
 casework(c,p?483:617,p?217:176,false)
 text(lock&&isMax?'MAX WIN':'TOTAL WIN',0,p?-112:-90,p?89:76,p?682:764,{top:cream,bottom:lock&&isMax?golden:mint})
 c.save()
 const pop=reduce?1:1+.045*Math.sin(Math.PI*clamp(hit/307))
 c.scale(pop,pop)
 text(count,0,p?43:39,p?183:191,p?813:1065,{top:'#fffde1',bottom:golden})
 c.restore();c.restore()
 c.save();c.globalAlpha*=out((t-255)/250)
 text('THE FINAL PRESS',W/2,p?1220:786,p?107:90,p?936:1080,{top:cream,bottom:golden})
 text(recorded+' SPINS   •   '+drops+(drops===1?' DROP':' DROPS'),W/2,p?1345:886,p?63:55,p?884:946,{top:cream,bottom:cream})
 if(lock)text(isMax?'5,000× LIMIT REACHED':master.toLocaleString('en-US',{maximumFractionDigits:2})+'× BASE BET',W/2,p?1450:956,p?57:47,p?881:890,{top:cream,bottom:mint})
 text('TAP TO CONTINUE',W/2,p?1668:1031,p?49:34,720,{top:cream,bottom:cream})
 c.restore()
 preview(f)
 c.restore()
}
})(window.TP=window.TP||{})
