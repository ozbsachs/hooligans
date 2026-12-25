/* A receipt advances continuously. Integrate a positive feed speed, using
 * the same velocity on both sides of a tier mark. The stamp has its own
 * timeline so a paper impact can never hold up the readout. */
(function(root){
'use strict';
const clamp=x=>Math.min(1,Math.max(0,x)),COME=.15,SLAM=.09,IMP=COME+SLAM;
function make(specs,sf=1,sit=1.2){
  let t=0;
  const stages=specs.map(({v0,v1,D,tier=0,swap=0,punch,flat=false},k)=>{
    const t0=t,d=Math.max(.001,D*sf);t+=d;
    return {k,v0,v1,tier,swap,flat,punch,t0,tN:t,t1:t0+.34*d,t2:t0+.72*d,t3:t-Math.min(.107,d*.35),t4:t-IMP,d,avg:(v1-v0)/d};
  });
  stages.forEach((s,k)=>{
    const v=s.avg;
    s.start=k?.49*Math.min(stages[k-1].avg,v):.68*v;
    s.end=k+1===stages.length?.22*v:.49*Math.min(v,stages[k+1].avg);
    // Smoothstep ramps over 34% and 28%, separated by a steady run.
    s.top=(v-.17*s.start-.14*s.end)/.69;
  });
  return {stages,x:stages[stages.length-1].v1,land:t,sit,total:t+sit,sf};
}
const ramp=(z,a,b)=>z*(a+(b-a)*z*z*(1-z*.5));
function at(pl,T){
  for(const s of pl.stages){
    if(T>=s.tN)continue;
    const p=clamp((T-s.t0)/s.d);
    if(s.flat)return s.v0+(s.v1-s.v0)*(1-(1-p)**2);
    if(p<=.34)return s.v0+s.d*.34*ramp(p/.34,s.start,s.top);
    if(p>=.72)return s.v1-s.d*.28*ramp((1-p)/.28,s.end,s.top);
    return s.v0+s.d*(.17*(s.start+s.top)+(p-.34)*s.top);
  }
  return pl.x;
}
function tierAt(pl,T){
  let tier=pl.stages[0].tier;
  for(const s of pl.stages)if(s.swap&&T>=s.tN)tier=s.swap;
  return tier;
}
function jump(pl,T){
  // A receipt already on the counter has a dry seal and no new impact.
  if(pl.finished)return {k:0,since:2,amp:0,swap:0};
  let r=null;
  for(const s of pl.stages)if(T>=s.tN)r={k:s.k,since:T-s.tN,amp:s.punch||.22,swap:s.swap};
  return r;
}
function swap(pl,T){
  let r=null;
  for(const s of pl.stages)if(s.swap&&T>=s.t4)r={since:T-s.t4,tier:s.swap,k:s.k};
  return r;
}
function umph(since){
  const out={s:1,tilt:0,shake:0,flash:0};
  if(since<0||since>IMP+.24)return out;
  if(since<IMP){
    const q=since<COME?1-(1-since/COME)**2:1-((since-COME)/SLAM)**2;
    return {...out,s:1+.072*q,tilt:.025*q};
  }
  const z=(since-IMP)/.2;
  return {s:1-.035*Math.sin(Math.PI*clamp(z)),tilt:0,shake:(1-clamp(z))**2,flash:1-clamp(z*1.65)};
}
function events(pl){
  const ev=[];
  for(const s of pl.stages){
    if(s.flat){ev.push({t:s.tN,kind:'jump',k:s.k});continue}
    for(let t=s.t0+.068;t<s.t3-.038;){
      const q=(t-s.t0)/s.d,b=Math.sin(q*Math.PI);
      ev.push({t,kind:'tick',rate:.96+.24*b+.032*s.k});
      t+=.129-.05*b;
    }
    if(s.d>=.35)ev.push({t:s.t3,kind:'jump',k:s.k});
    if(s.swap)ev.push({t:s.tN,kind:'slam',tier:s.swap});
  }
  ev.push({t:pl.land,kind:'land'});
  return ev.sort((a,b)=>a.t-b.t);
}
root.Count={make,at,tierAt,jump,swap,umph,events,COME,SLAM,IMP,clamp};
})(window);
