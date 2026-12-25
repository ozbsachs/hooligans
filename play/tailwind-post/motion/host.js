/* Tailwind Post. All joints use the same 1024 square registration as the picked pilot. */
(function (TP) {
  'use strict';
  const rad=Math.PI/180, sin=(t,p)=>Math.sin(2*Math.PI*t/p);
  const clip=u=>Math.max(0,Math.min(1,u));
  function smooth(u){u=clip(u);return u*u*(3-2*u)}
  function ramp(a,b,t){return smooth((t-a)/(b-a))}
  function hump(a,b,c,t){return ramp(a,b,t)*(1-ramp(b,c,t))}
  const frames={
    torso:[4,4,430,410,207,315],left:[443,4,140,136,200,375],leftCuff:[589,4,123,146,195,450],
    right:[719,4,170,145,448,366],rightCuff:[443,156,156,153,464,437],leftFist:[606,156,136,192,154,150],
    rightFist:[748,156,226,215,578,159],blink:[443,316,172,79,309,154],mouth:[620,360,100,91,325,222],
    cheer:[730,380,198,201,302,129],clear:[4,423,453,332,250,23],goggles:[462,594,268,140,288,20],
    strap:[740,591,134,212,508,83],eyeGlass:[3,764,239,140,176,200],glassStrap:[248,765,160,94,390,204]
  };
  const actors=new Map();
  // Sample the outgoing pose before retargeting, so an interrupted salute, tease or win
  // returns from the current wrist and neck positions, even during turbo or slam-stop.
  function controls(f,t){
    const id=f.hostId||'main';
    const pose=(f.phase==='trigger'||f.phase==='retrigger')?'bonus':f.pose||'idle';
    const idle={lean:0,nod:0,left:0,right:0,visor:0,talk:0,joy:0,tail:0,wind:0,ear:0,wink:0,sq:0,sw:0};
    let state=actors.get(id);
    if (!state||state.at>t||t-state.at>1400)state={pose:'idle',at:t,start:t,prev:idle,out:idle};
    const rate=Math.max(1,Math.min(1.7,Math.sqrt(f.rate||1)));
    if(state.pose!==pose){
      state={pose,at:t,start:t,prev:state.out,out:state.out};
    }
    // v10 H1: the win / big-win pose starts ~70 ms into its own clock, so the arm is already rising on the first win frame.
    const lead=!f.reduce&&(pose==='win'||pose==='bigwin')?70:0;
    let age=f.reduce?600:(t-state.start)*rate+lead;
    const v={...idle};
    const brace=hump(0,86,192,age),release=hump(102,266,450,age);
    const laugh=sin(age-180,382)*ramp(245,440,age)*(1-ramp(975,1710,age));
    if(pose==='anticipation'){
      const lean=ramp(20,330,age)+.14*hump(220,358,522,age);
      v.lean=-8*lean;v.nod=-6*lean+1.8*sin(age,1320)*lean;
      v.visor=ramp(106,299,age);v.tail=8*lean;v.wind=-6*lean;
    }else if(pose==='grin'){
      v.nod=3.1*ramp(0,194,age)+1.85*release;
      v.talk=.42*ramp(34,146,age);v.tail=-3*ramp(0,232,age);
    }else if(['win','bonus','bigwin'].includes(pose)){
      const big=pose==='bigwin',bonus=pose==='bonus';
      v.lean=-3.6*brace+(big?2.8:bonus?3.5:1.6)*ramp(86,301,age)+.8*laugh;
      v.nod=-3.7*brace+(big?4.2:2.5)*ramp(111,255,age)+1.1*release+2.3*laugh;
      v.left=ramp(74,352,age)+.038*hump(260,364,470,age)-.055*hump(382,509,679,age);
      if(big||bonus)v.right=ramp(bonus?285:143,bonus?550:404,age)+.06*hump(345,466,614,age);
      if(bonus)v.left-=.24*hump(446,629,855,age);
      if(!big&&!bonus)v.left-=.12*ramp(528,980,age);
      v.talk=ramp(65,246,age)*(1+.07*laugh);
      v.joy=big?ramp(191,355,age):bonus?hump(394,723,1100,age):0;
      v.tail=7*brace-10*release+(big?-4:-2)*ramp(256,471,age);
      v.wind=4*brace-3.5*release-1.8*ramp(206,410,age);
      // Torso bounce with damped follow-through (feet stay planted, scaled about the soles).
      const fol=Math.exp(-Math.max(0,age-90)/520)*ramp(40,110,age);
      v.sq=(big?.05:.04)*fol*sin(age-90,330)*(f.reduce?0:1);
      v.sw=(f.reduce?0:1)*(1.4*fol*sin(age-60,660));
      if(!big&&!bonus)v.left+=.16*fol*sin(age-352,300);
      if(big&&age>520&&!f.reduce){
        // Cheer repeated in rhythm for as long as the banner counts.
        const cyc=(age-520)%640,pump=hump(0,170,360,cyc),alt=hump(320,490,640,cyc);
        v.left=1-.26*(1-pump);v.right=1-.26*(1-alt);
        v.sq+=.032*pump+.02*alt;v.sw+=2.2*sin(age-520,1280);v.nod+=2.6*pump;
      }
      if(bonus&&!f.reduce){
        // Surprised lean back, then a point toward the board.
        v.sw+=-4.2*hump(0,110,430,age)+3.2*ramp(470,760,age)*(1-ramp(1500,1900,age));
        v.sq+=.045*hump(0,90,300,age);v.lean-=2.5*hump(0,110,430,age);
        v.nod-=3*hump(0,110,430,age);
      }
    }
    // Look to the next delivery first. The collar, glove and tail follow,
    // each returning to rest before its event ends, even on the shortest drop.
    if(!f.reduce){
      const main=id==='main', drop=main&&f.phase==='drop', held=main&&f.phase==='interest';
      const key=drop?f.t-(f.land&&f.land[0]!=null?f.land[0]:580):held?f.t-450:Infinity;
      if(drop||held){
        const look=hump(-433,-191,38,key),hit=hump(-77,57,309,key);
        v.nod+=5.7*look-5.1*hit;v.lean-=3.6*hump(-344,-55,284,key);
        v.ear=9*look-15*hit;v.left+=.18*hump(-141,66,335,key);
        v.tail+=7.5*hump(-212,9,279,key)-4.7*hump(49,202,356,key);
        v.talk+=.51*hump(-20,91,302,key);
      }else if(pose==='idle'&&main&&f.phase==='idle'&&!f.splash){
        const a=(age*1.8)%12860;
        const tip=hump(2010,2230,2610,a),turn=hump(2030,2535,3280,a);
        v.ear=17*tip-8*hump(2330,2490,2750,a)+12*hump(7650,7800,8050,a);
        v.nod=3.5*turn-2.1*hump(2620,2900,3300,a);v.lean=-2.2*hump(2200,2590,3360,a);
        v.wink=hump(2810,2875,3080,a);v.tail=4.7*hump(2420,2940,3640,a);
      }else if(pose==='grin'||pose==='win'||pose==='bonus'||pose==='bigwin'){
        v.ear=14*hump(32,191,395,age)-8*hump(198,370,580,age);
        if(pose==='grin'||pose==='win')v.wink=hump(277,355,554,age);
        if(pose==='bigwin'){
          v.right-=.16*hump(653,794,980,age);
          v.left-=.12*hump(761,898,1095,age);
        }
      }
    }
    // Tween every pose change over about 240 ms: back-ease for overshoot, plus a dip before it.
    const u=ramp(0,pose==='idle'?300:lead?170:240,age-lead*.6);
    const blend=f.reduce?1:1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2);
    for(const k of Object.keys(v))v[k]=state.prev[k]*(1-blend)+blend*v[k];
    v.left=Math.min(1.1,v.left);v.right=Math.min(1.1,v.right);
    state.out={...v};state.at=t;actors.set(id,state);
    if(!f.reduce&&pose!=='idle')v.sq+=-.036*hump(0,70,170,age-lead)+.03*hump(110,200,360,age-lead);
    if(f.reduce)return {...v,wind:0,tail:0,sq:0,sw:0};
    // Follow-through on the loose attachments is separate from the shoulder motion.
    if(state.trail==null)state.trail=[state.prev.tail,state.prev.wind,0,t];
    const a=state.trail,dt=Math.max(0,Math.min(100,t-a[3]));
    a[0]+=(v.tail-a[0])*(1-Math.exp(-dt/105));
    a[1]+=(v.wind-a[1])*(1-Math.exp(-dt/81));
    a[2]+=(a[1]-a[2])*(1-Math.exp(-dt/82));a[3]=t;
    return {...v,tail:a[0],wind:a[1],tip:a[2]};
  }
  function joint(c,x,y,turn,dx=0,dy=0,sx=1,sy=1){
    c.translate(x+dx,y+dy);c.rotate(turn*rad);c.scale(sx,sy);c.translate(-x,-y);
  }
  function cell(c,atlas,name,alpha=1){
    if(alpha<=0)return;
    const [x,y,w,h,dx,dy]=frames[name],before=c.globalAlpha;
    c.globalAlpha=before*clip(alpha);c.drawImage(atlas,x,y,w,h,dx,dy,w,h);c.globalAlpha=before;
  }
  // The scarf and jacket share one root. Travelling bends carry progressively more
  // weight at the loose end. The overlaps are smaller than one stage pixel.
  function scarf(c,i,t,v,still){
    const bend=x=>{
      const u=clip((x-552)/424);
      return u*(still?0:19*sin(t-485*u,2000)+11*sin(t-305*u,1050)+8*sin(t-420*u,4300)+6*((v.tip||0)-v.wind)*u);
    };
    const n=13;
    for(let j=0;j<n;j++){
      const x=490+j*39,delta=bend(x),slope=(bend(x+39)-delta)/39;
      c.save();c.translate(x,delta);c.transform(1,slope,0,1,0,0);
      c.drawImage(i,x,242,40,228,0,242,40,228);c.restore();
    }
  }
  function face(c,img,atlas,v,t,still){
    const visor=v.visor,blinkTime=(t+711)%3300;
    const blink=still?0:Math.max(...[1400,1400+(Math.floor((t+711)/3300)%3===2?240:9999)].map(a=>hump(a,a+60,a+149,blinkTime)));
    if(visor<.001){
      if(Math.abs(v.ear)<.025)c.drawImage(img,0,0,1024,1024);
      else{
        // The outer ear is a continuation of the original drawing. Weight
        // falls to zero at the leather helmet, with no rigid ear cutout.
        const from=600,span=16;
        c.drawImage(img,0,0,from+.8,390,0,0,from+.8,390);
        const shift=x=>-v.ear*smooth((x-from)/101);
        for(let x=from;x<712;x+=span){
          const y=shift(x);
          c.save();c.translate(x,y);c.transform(1,(shift(x+span)-y)/span,0,1,0,0);
          c.drawImage(img,x,0,span+.8,390,0,0,span+.8,390);c.restore();
        }
      }
    }else{
      cell(c,atlas,'clear');
      // The brow loops turn to face the viewer as they pass the temple.
      const w=visor>=.6?1:0;   // v13: one pair of goggles at a time
      c.save();
      joint(c,606,236,-42*visor,-2*visor,-11*visor,1,1-.15*visor);
      cell(c,atlas,'strap',1-w);c.restore();
      c.save();
      joint(c,410,96,-6*visor,-39*visor,94*visor,1+.025*visor,1+.12*visor);
      cell(c,atlas,'goggles',1-w);c.restore();
      c.save();
      c.translate(72+42*(1-visor),-78-95*(1-visor));
      cell(c,atlas,'glassStrap',w);cell(c,atlas,'eyeGlass',w);c.restore();
    }
    if(visor<.65){
      const close=Math.max(blink,ramp(.04,.41,v.joy));
      cell(c,atlas,'blink',close);
      if(v.wink>0&&close<.98){
        c.save();c.beginPath();c.rect(380,142,112,99);c.clip();
        cell(c,atlas,'blink',v.wink);c.restore();
      }
      if(v.talk>.005){
        c.save();joint(c,360,247,0,0,-v.joy*3,.86+.14*v.talk+.095*v.joy,.20+.80*v.talk+.13*v.joy);
        cell(c,atlas,'mouth',ramp(0,.28,v.talk));c.restore();
      }
      if(v.joy>.44){
        // Keep the nose and jaw on the same pivots. Only the two painted lids turn up.
        c.save();c.translate(-2,10);
        c.clip(new Path2D('M312 152L354 155L353 181L336 193L315 197Z M388 156L460 137L486 174L482 196L437 207L402 210L390 193Z'));
        cell(c,atlas,'cheer',ramp(.44,.79,v.joy));c.restore();
      }
    }
  }
  function arm(c,atlas,right,u){
    const sx=right?492:324,sy=right?410:412,ex=right?556:254,ey=right?472:485;
    const shoulder=(right?-79:86)*u;
    const up=ramp(.26,.92,u),lift=ramp(.05,.82,u);
    const elbow=(right?-160:179)*lift;
    const foreshorten=1-.30*Math.sin(Math.PI*clip(u));
    c.save();
    joint(c,sx,sy,shoulder,0,0,1+.12*up,1+.10*up);
    cell(c,atlas,right?'right':'left');
    c.translate(ex,ey);c.rotate((elbow-shoulder)*rad);
    c.scale(foreshorten,foreshorten);c.translate(-ex,-ey);
    const swap=u>=.5?1:0;   // v13: a clean cut between the two painted hands, never a see-through mix
    if(!swap)cell(c,atlas,right?'rightCuff':'leftCuff');
    if(swap>0){
      c.translate(ex,ey);c.rotate(((right?160:-179))*rad);c.scale(.92,.92);
      c.translate(right?-622:-217,right?-308:-305);
      cell(c,atlas,right?'rightFist':'leftFist',swap);
    }
    c.restore();
  }
  TP.host=function host(f){
    if(!f.host||!(f.host.size>0))return;
    const c=f.ctx,{x,y,size}=f.host,t=f.now||0,still=f.reduce;
    const [body,head,tail,silk]=['body','head','tail','scarf'].map(k=>f.img('mascot/mascot_'+k));
    const atlas=f.img('actor/keys')||f.img('actor/keys-v2');
    if(!body||!head||!tail||!silk)return;
    c.save();c.translate(x,y);c.scale(size/1024,size/1024);
    if(!atlas){for(const part of [tail,silk,head,body])c.drawImage(part,0,0,1024,1024);c.restore();return}
    const v=controls(f,t),breath=still?0:sin(t,2600),tilt=v.lean+(still?0:1.1*breath+1.3*sin(t-400,7300));
    // Whole-body squash/stretch and weight-shift shear, both pivoting on the sole row (y=977).
    const sqz=1+v.sq+(still?0:.0125*breath),swd=v.sw+(still?0:2.4*sin(t,6900)+.7*sin(t-500,3100));
    c.translate(512,977);c.transform(1,0,-Math.tan(swd*rad),sqz,0,0);c.scale(1-.5*(sqz-1),1);c.translate(-512,-977);
    // Tail roots remain under the satchel. The boot layer is never transformed.
    c.save();
    joint(c,603,655,v.tail+(still?0:10.5*sin(t-135,3100)+3.2*sin(t-237,1850)),-10,-5,1.028,1.013);
    c.drawImage(tail,0,0,1024,1024);c.restore();
    c.drawImage(body,0,689,1024,335,0,689,1024,335);
    c.drawImage(atlas,4,234,430,180,207,545,430,180);
    c.save();c.translate(392,545);
    c.transform(1,0,-Math.tan(tilt*rad),1+.03*breath,0,0);c.translate(-392,-545);
    c.save();joint(c,543,367,v.wind+(still?0:1.9*sin(t-116,3000)),-3,1);
    scarf(c,silk,t,v,still);c.restore();
    arm(c,atlas,false,v.left);
    c.save();joint(c,439,321,v.nod+(still?0:3.4*sin(t-220,5200)+1.1*sin(t,2900)),0,5);
    face(c,head,atlas,v,t,still);c.restore();
    c.drawImage(atlas,4,4,430,232,207,315,430,232);
    arm(c,atlas,true,v.right);c.restore();c.restore();
  };

  // Original mid-plane landmarks, in each painting's native 1672x941 or 941x1672 coordinates.
  // Lamp ring, glass, awning endpoints, parcel base and windsock pole.
  const porchData={
    base:[[1395,442,517,24],[1338,398,1672,238],[1483,643,1637,832],[224,585,288]],
    night:[[1399,458,544,20],[1431,408,1672,362],[1491,656,1639,832],[219,591,286]],
    hold:[[1335,508,581,21],null,[1466,673,1622,853],[244,606,318]],
    baseTall:[[723,1250,1315,19],[677,1218,941,1116],[795,1398,922,1541],[170,1302,222]],
    nightTall:[[739,1259,1322,15],[757,1223,941,1181],[806,1407,915,1539],[164,1295,217]],
    holdTall:[[713,1261,1316,16],null,[804,1396,916,1536],[188,1310,237]]
  };
  TP.porch=function(c,I,o){
    const {x,y,w,h,sceneH,phone,theme,t,ground,foot,sc}=o;
    const prefix='world/'+theme+'-'+(phone?'tall-':'wide-');
    const mid=I(prefix+'mid'+(!phone&&theme==='night'?'-v2':'')),near=I(prefix+'near');
    const W=phone?941:1672,H=phone?1672:941;
    function layer(im){
      if(!im)return;
      const y1=ground*im.height;
      const paint=g=>{
        g.drawImage(im,0,0,im.width,y1,x,y,w,foot-y+.55/(sc||1));
        g.drawImage(im,0,y1,im.width,im.height-y1,x,foot,w,y+h-foot);
      };
      if(!TP.porchPaint)return paint(c);
      // All six registered near sheets have fully clear pixels down to
      // at least 87% of image height. Leave ample room for edge sampling.
      const dock=im===near;
      const inset=dock&&im.width===W&&im.height===H?.8*(foot-y):0;
      TP.porchPaint(c,dock?'dock':'porch',prefix+':'+foot,x,y+inset,w,h-inset,paint);
    }
    layer(mid);if(!mid)return layer(near);
    c.save();c.translate(x,y);c.scale(w/W,sceneH/H);
    const [lamp,roof,boxes,sock]=porchData[theme+(phone?'Tall':'')];
    const [lx,ly,bulb,r]=lamp,wind=t?sin(t,5432)+.36*sin(t,2075):0;
    // Sample from the unsullied source on every pass. Overdraw covers the old extremities.
    function area(a,b,u,v){
      c.drawImage(mid,a*mid.width/W,b*mid.height/H,(u-a)*mid.width/W,(v-b)*mid.height/H,a,b,u-a,v-b);
    }
    const swing=t?(2.7*sin(t,4737)+1.11*sin(t,3395)):0;
    c.save();joint(c,lx,ly,swing);
    area(lx-r*1.5,ly,lx+r*1.5,bulb+2*r+.5);
    const pool=c.createRadialGradient(lx,bulb,0,lx,bulb,r*3.7);
    const energy=.28+.061*sin(t,1199)+.022*sin(t,322)+.042*sin(t,2607);
    pool.addColorStop(0,'rgba(255,246,181,'+energy+')');
    pool.addColorStop(.34,'rgba(255,206,96,'+energy*.55+')');
    pool.addColorStop(1,'rgba(255,168,69,0)');
    c.fillStyle=pool;c.fillRect(lx-4*r,bulb-4*r,r*8,r*8);c.restore();
    const [ax,ay,ar]=sock;
    c.save();c.translate(ax,ay);
    c.transform(1,wind*.088,0,1,0,0);c.translate(-ax,-ay);
    area(ax,ay-17,ar+4,ay+29);c.restore();
    if(roof){
      const [a,b,end,ey]=roof,d=(ey-b)/(end-a),height=phone?35:42;
      const n=14,span=(end-a)/n;
      for(let k=0;k<n;k++){
        const left=a+k*span,top=b+(left-a)*d-12;
        const lift=t?(2.7*sin(t-93*k,3694)+1.1*sin(t-64*k,2164))*(1-k/n*.55):0;
        c.save();joint(c,left,top,0,0,0,1,1+lift/height);
        area(left,top,Math.min(end,left+span+.7),top+height+14);c.restore();
      }
    }
    const [a,b,end,base]=boxes,sw=t?(1.65*sin(t-96,5312)+.70*sin(t,2537)):0;
    c.save();c.translate(a,base);c.transform(1,0,-sw*.006,1,0,0);
    c.translate(-a,-base);area(a-5,b,end+6,base);c.restore();
    const letter=I('feature/fx/paper_scrap');
    if(letter){
      const k=t?(t%10300)/10300:0;
      const flight=ramp(.38,.91,k),bounce=Math.sin(Math.PI*flight);
      const width=(phone?40:56);
      c.save();c.globalAlpha*=.88*(1-ramp(.80,.92,k))*ramp(0,.12,k);
      c.translate((a+end)/2+flight*(end-a)*.89+wind*3,b+4-145*bounce);
      c.rotate((wind*4-17+flight*294)*rad);c.scale(1,.75-.44*Math.sin(flight*12));
      c.drawImage(letter,-width/2,-width/2,width,width);c.restore();
    }
    c.restore();layer(near);
    // v13: the painted dock stays in every scene; the flat v12 slabs looked worse than the art they covered.
  };
  // Mask the two painted feathers away from the lettering. Only their tips hinge.
  let badgeTex=null;
  TP.badge=function(c,im,x,y,w,h,t=0,alpha=1){
    if(!im||!w||!h)return;
    if(!badgeTex||badgeTex.im!==im){
      function layer(mask,subtract){
        const node=document.createElement('canvas');node.width=im.width;node.height=im.height;
        const g=node.getContext('2d');
        g.scale(im.width/1060,im.height/594);
        g.drawImage(im,0,0,1060,594);
        g.globalCompositeOperation=subtract?'destination-out':'destination-in';
        g.fill(new Path2D(mask));
        return node;
      }
      const left='M0 231L93 251L104 337L195 323L199 488L0 495Z';
      const right='M866 265L932 264L1016 174H1060V461H800L806 338L853 337Z';
      const plate=layer(left+' '+right,true),l=layer(left),r=layer(right);
      const mask=document.createElement('canvas');mask.width=530;mask.height=297;
      badgeTex={im,plate,l,r,mask};
    }
    const {plate,l,r,mask}=badgeTex;
    const flap=t?2.9*sin(t,4210)+1.2*sin(t-520,6900):0;
    c.save();c.globalAlpha*=clip(alpha);c.translate(x,y);c.scale(w/1060,h/594);
    c.save();joint(c,191,364,flap,1.5,0,1.018,1.021);c.drawImage(l,0,0,1060,594);c.restore();
    c.save();joint(c,858,324,-flap,-1.5,0,1.018,1.021);c.drawImage(r,0,0,1060,594);c.restore();
    c.drawImage(plate,0,0,1060,594);
    const p=(t+1120)%5280;
    if(p<996){
      const b=mask.getContext('2d'),s=p/996*790-127;
      b.clearRect(0,0,530,297);b.drawImage(plate,0,0,530,297);
      b.globalCompositeOperation='source-in';
      const beam=b.createLinearGradient(s,0,s+62,16);
      beam.addColorStop(0,'rgba(255,246,199,0)');beam.addColorStop(.55,'rgba(255,253,215,.58)');
      beam.addColorStop(1,'rgba(255,247,194,0)');b.fillStyle=beam;b.fillRect(0,0,530,297);
      b.globalCompositeOperation='source-over';c.drawImage(mask,0,0,1060,594);
    }
    c.restore();
  };
})(window.TP=window.TP||{});

