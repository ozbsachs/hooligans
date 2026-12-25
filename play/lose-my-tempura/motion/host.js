// One continuously posed rig. The game outcome never selects a face or an action.
(function(TP){
  'use strict';
  const atlas={"roots":[4,4,426,716,231,810,410,816],"face":[438,4,473,637,299,65,473,490],"tail":[919,4,134,467,219,854,320,906],"near":[1061,4,403,449,90,71,489,117],"body":[4,728,630,426,150,422,410,816],"arm":[642,728,391,402,541,486,563,796],"far":[1041,728,427,400,66,12,489,81],"ties":[4,1162,333,193,158,257,481,408]};
  const still=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const pi=Math.PI,sin=Math.sin,tau=2*pi;
  function ease(t){return t<=0?0:t>=1?1:t*t*(3-2*t)}
  // The chef shifts his grip and reads a little farther down the paper.
  // Asymmetric eases, staggered nod and return. All angles in radians.
  function read(t){
    const u=(t+7.4)%11.6;
    return ease((u-1.2)/.92)-ease((u-3.04)/1.24)+.52*(ease((u-7.54)/.83)-ease((u-8.7)/.93))
  }
  function paint(g,x,y,unit){
    const c=g.ctx,source=g.img.ticketChef;
    if(!source||!(unit>0))return;
    const k=unit*473/1510;
    const t=g.t,quiet=still?.matches||false;
    const b=quiet?0:sin(tau*t/4.65+.23*sin(tau*t/12.4));
    const study=quiet?0:read(t);
    const tip=quiet?0:read(t-.21);
    const carry=quiet?0:sin(tau*t/4.65-.56);
    function turn(px,py,r,ys=1){
      c.translate(px,py);c.rotate(r);if(ys!==1)c.scale(1,ys);c.translate(-px,-py)
    }
    function joint(key,angle=0){
      const [sx,sy,w,h,dx,dy,px,py]=atlas[key];
      if(angle!==0){c.save();turn(px,py,angle)}
      c.drawImage(source,sx,sy,w,h,dx,dy,w,h);
      if(angle!==0)c.restore()
    }
    c.save();c.translate(x,y);c.scale(k,k);c.translate(-444,-1525);
    // Lower apron and both boots remain in stage space.
    joint('tail',quiet?0:.015*sin(tau*t/5.75-.89)-.006*carry);
    joint('roots');
    turn(410,816,.0041*b-.003*tip,1+.009*b);
    joint('body');
    joint('arm',quiet?0:.006*carry+.028*study);
    // The antenna roots live on the skull. Only the thin ends flex.
    turn(473,490,.004*carry+.013*tip);
    joint('far',quiet?0:.018*sin(tau*t/4.75-1.23)-.012*read(t-.49));
    joint('near',quiet?0:.016*sin(tau*t/4.75-1.86)+.006*sin(tau*t/7.25)-.009*read(t-.62));
    joint('ties',quiet?0:.013*sin(tau*t/5.85+.72)-.009*carry);
    joint('face');
    c.restore()
  }
  function skeleton(r){
    const s=r.h/473,axis=r.x+166*s,floor=r.y+r.h;
    return {s,axis,floor,left:axis-90*s,wrist:floor-267*s,palm:axis-116*s};
  }
  function host(g){
    const {ctx:c,L:{chef:r}}=g;
    if(!r||!r.h||g.phase==='award'&&g.tierIdx()>6)return;
    const {s,axis,floor}=skeleton(r);
    c.save();c.translate(axis,floor);c.scale(-s,s);
    c.fillStyle='#080f245c';
    c.beginPath();c.ellipse(-28,0,119,10,-.01,0,tau);c.fill();
    c.fillStyle='#080e21b5';
    c.beginPath();c.ellipse(-20,-1,81,6,0,0,tau);c.fill();
    g.drawChef(-21,0,1);
    c.restore()
  }
  TP.drawTicketChef=paint;
  TP.chef=host;
  TP.arm=skeleton;
})(window.Pass=window.Pass||{});
