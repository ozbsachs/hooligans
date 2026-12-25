// Tailwind Post. Custom skyport signwriting from separate hand-drawn paths.
// Width in hundredths of cap height. Open counters leave room for the cut lip.
(function (tp) {
  'use strict';
  const shapes = {
    A:[80,'M0 100L21 7L28 2L62 0L81 97L56 101L53 82L29 83L26 99Z M32 62L49 61L42 23L39 23Z'],
    B:[74,'M2 3L42 0Q72 0 71 25Q71 42 57 48Q76 51 74 72Q73 96 44 99L1 100Z M28 21L28 41L37 40Q46 39 46 30Q47 19 37 20Z M28 59L27 80L37 79Q49 78 48 68Q48 57 37 58Z'],
    C:[76,'M75 8L67 32Q56 24 44 25Q26 26 26 53Q26 79 44 78Q56 77 69 68L74 92Q58 101 40 101Q0 101 0 55Q0 1 42 0Q61 -2 75 8Z'],
    D:[79,'M2 3L35 0C66 -2 81 13 79 47Q78 96 37 99L0 100Z M28 24L27 77L35 76Q51 75 52 49Q53 22 36 23Z'],
    E:[68,'M2 4L67 0L63 24L28 25L28 40L58 39L56 59L27 60L27 77L68 74L63 98L0 100Z'],
    F:[66,'M2 4L67 0L63 25L29 26L28 44L56 42L54 65L28 65L26 98L0 100Z'],
    G:[80,'M76 8L70 31Q58 22 44 23Q25 25 26 55Q27 80 43 80L55 78L55 63L41 64L43 45L79 43L78 92Q60 101 38 101Q-1 100 0 53Q1 1 43 0Q61 -2 76 8Z'],
    H:[78,'M2 3L29 0L28 38L51 36L52 3L78 0L76 98L49 100L50 60L27 61L26 98L0 100Z'],
    I:[34,'M2 4L33 0L31 98L0 100Z'],
    J:[66,'M13 4L66 0L64 67Q64 99 31 101Q10 101 0 94L4 71Q14 78 26 76Q38 76 38 62L39 24L12 25Z'],
    K:[81,'M2 3L28 0L27 42L52 2L80 0L49 47L81 95L51 101L27 60L26 98L0 100Z'],
    L:[65,'M2 3L30 0L28 76L65 72L61 98L0 100Z'],
    M:[98,'M1 3L34 0L49 50L66 3L97 0L98 98L72 100L73 44L56 90L41 92L25 43L25 98L0 100Z'],
    N:[79,'M2 4L27 0L54 53L52 3L79 0L77 98L52 100L25 48L26 97L0 100Z'],
    O:[83,'M43 -1C71 -2 84 14 83 47C82 83 67 101 39 101C12 101 -1 84 0 53C1 18 15 0 43 -1Z M43 22Q28 22 27 51Q26 80 40 79Q55 79 56 49Q57 21 43 22Z'],
    P:[72,'M2 3L38 0Q73 -2 72 32Q71 66 39 68L27 69L26 98L0 100Z M28 23L27 47L35 46Q46 45 46 33Q47 21 36 22Z'],
    Q:[86,'M42 0C71 -1 83 15 82 47Q81 77 66 89L86 99L60 111L44 100Q0 104 0 53Q1 1 42 0Z M42 22Q28 22 27 51Q26 79 40 79Q54 79 55 50Q56 21 42 22Z'],
    R:[77,'M2 3L39 0Q73 -2 72 31Q71 51 54 59L78 95L49 101L31 66L27 66L26 99L0 100Z M28 22L27 46L35 45Q46 44 46 32Q47 20 36 21Z'],
    S:[71,'M70 7L64 31Q50 21 36 22Q25 23 26 30Q26 36 43 41Q72 48 71 70Q70 101 33 101Q12 101 0 93L6 69Q21 80 36 79Q46 78 45 71Q45 65 28 60Q0 53 1 30Q2 1 36 0Q57 -2 70 7Z'],
    T:[74,'M0 4L74 0L71 25L51 26L49 98L21 101L23 27L0 29Z'],
    U:[80,'M2 4L29 0L27 63Q27 80 39 79Q52 79 52 60L53 3L80 0L78 63Q77 100 39 101Q-1 101 0 64Z'],
    V:[83,'M0 3L28 0L40 70L54 4L83 0L57 98L22 101Z'],
    W:[112,'M0 3L27 0L32 61L47 12L68 10L78 61L87 3L112 0L92 98L65 100L55 56L43 98L15 101Z'],
    X:[80,'M0 5L29 0L41 29L55 2L80 0L54 48L80 96L51 101L38 71L24 99L0 100L25 51Z'],
    Y:[81,'M0 5L29 0L41 36L55 3L81 0L53 59L52 98L24 101L26 59Z'],
    Z:[72,'M2 4L72 0L71 20L32 77L72 74L68 98L0 100L1 81L39 24L1 27Z'],
    '0':[74,'M38 0Q76 -2 74 49Q72 100 36 101Q-2 102 0 52Q2 2 38 0Z M39 22Q26 22 25 52Q24 80 36 79Q48 78 49 48Q50 21 39 22Z'],
    '1':[46,'M0 19L22 3L46 0L44 98L16 101L18 34L0 44Z'],
    '2':[70,'M1 11Q15 0 36 0Q71 -1 70 29Q70 48 32 77L70 75L67 98L0 100L1 81Q44 42 44 32Q45 21 33 23Q19 24 5 36Z'],
    '3':[70,'M2 8Q12 0 35 0Q69 -1 68 24Q67 41 53 47Q71 50 70 70Q69 100 32 101Q13 101 0 94L5 71Q18 81 32 79Q44 78 44 68Q44 59 30 59L17 60L18 41L31 40Q43 39 43 30Q43 21 32 22Q19 22 6 31Z'],
    '4':[77,'M36 4L68 0L67 58L78 57L76 78L66 79L65 99L41 101L42 80L0 81L1 62Z M23 60L43 59L45 25Z'],
    '5':[70,'M6 4L67 0L64 23L27 25L26 38Q71 33 70 66Q69 100 31 101Q14 101 0 94L5 71Q16 80 31 79Q44 78 44 66Q44 53 20 57L3 60Z'],
    '6':[72,'M67 5L63 27Q52 21 40 22Q26 23 24 43Q31 37 43 37Q73 35 72 66Q71 101 35 101Q-1 101 0 54Q1 1 42 0Q56 -1 67 5Z M36 56Q24 56 25 68Q25 82 36 81Q47 81 47 67Q47 55 36 56Z'],
    '7':[68,'M0 4L68 0L67 21L34 98L5 101L40 24L0 26Z'],
    '8':[72,'M37 0Q72 -1 71 26Q70 40 56 47Q73 52 72 70Q71 101 35 101Q-1 102 0 73Q1 56 17 49Q0 42 2 26Q4 1 37 0Z M37 18Q27 18 27 29Q27 40 37 39Q46 39 46 28Q46 17 37 18Z M36 58Q25 58 25 70Q25 83 36 82Q47 82 47 69Q47 57 36 58Z'],
    '9':[72,'M4 96L8 74Q21 80 32 79Q46 78 48 58Q41 64 29 64Q-1 65 0 34Q1 0 37 0Q73 0 72 47Q71 100 30 101Q17 102 4 96Z M36 45Q48 45 47 33Q47 19 36 20Q25 20 25 34Q25 46 36 45Z'],
    'x':[56,'M1 37L21 34L29 51L39 35L57 33L39 66L56 97L36 100L27 82L17 100L0 100L17 67Z'],
    '×':[63,'M0 31L15 16L32 35L49 16L63 29L45 51L63 70L47 86L31 66L14 86L0 71L18 51Z'],
    '+':[66,'M0 44L22 43L23 20L45 19L44 42L66 41L65 63L43 64L42 88L20 89L21 64L0 65Z'],
    '•':[23,'M0 53L12 39L24 51L12 65Z'],
    ':':[19,'M1 28H19V47H0Z M1 69H19V89H0Z'],
    ',':[18,'M1 80H19L17 101L4 113L0 108L5 98L0 98Z'],
    '.':[18,'M1 80H19L18 99H0Z'],
    '/':[40,'M26 2L41 0L15 99L0 101Z'],
    '-':[43,'M0 44L43 42L42 61L0 63Z']
  };
  // A stepped face, narrow gold flange, plum ink and a copper side wall. Each letter is
  // cached only at the sizes the player sees. The masks remain independent in motion.
  const ink='#291C35', tau=2*Math.PI, sat=v=>Math.min(1,Math.max(v,0));
  const palettes={
    sun:['#FFFFF0','#FFFDBB','#FFE96B','#FFCC2F','#FF9A16','#DD5F15','#FFFFBC'],
    brass:['#FFFCDD','#FFED9A','#FFD55D','#FFA92C','#F47D27','#C44B27','#FFF6B0'],
    pearl:['#FFFFFF','#FFF9DB','#FFF3C6','#FFDB8A','#FEB14B','#D8692A','#FFF9CA'],
    ice:['#F6FFFC','#C5FFED','#7EEDE2','#43D1CC','#2DA9BA','#156780','#CDFFF4'],
    coral:['#FFF7AD','#FFDA74','#FFB33D','#FF813A','#F34F29','#BC2D34','#FFEE95'],
    sky:['#FFFFFF','#E9F7FF','#BDE5FF','#82C6F4','#4C9BDB','#245F9F','#E4F5FF'],
    red:['#FFF4E8','#FFD0B0','#FF9468','#F4552F','#C62A1C','#7E1414','#FFE3CF'],
    ember:['#FFFFFF','#FFE4EC','#FFA3BE','#F4487C','#B3174F','#6A0B30','#FFE9F0'],
    berry:['#FFFFEF','#FFEBD2','#FDC6B8','#FE9D86','#F95D56','#AD2E49','#FFF5CD']
  };
  const plates={
    'NICE WIN':['sky',3,.028,1.02], 'BIG WIN':['ice',8,.049,1.055],
    'MEGA WIN':['brass',12,.081,1.083], 'EPIC WIN':['coral',16,.095,1.12],
    'SPECIAL DELIVERY':['red',17,.085,1.14], 'RED LETTER DAY':['ember',18,.078,1.155],
    'MAX WIN':['sun',18,.072,1.17], 'TOTAL WIN':['brass',10,.05,1.07],
    'FREE SPINS':['pearl',3,.04,1.035], 'SUPER':['coral',10,.062,1.07],
    'SUPER NIGHT MAIL':['coral',7,.05,1.04], 'NIGHT MAIL':['ice',7,.04,1.045],
    'LOCKED HOLD':['brass',6,.018,1.05], 'WILD':['brass',4,.04,1.055],
    'PRIORITY DISPATCH':['brass',4,.03,1.015], 'PRIORITY':['brass',3,.042,1.03],
    'PARCEL DROP':['pearl',3,.025,1.025], 'INTEREST':['brass',3,.012,1.035],
    'ROUTE UPGRADE':['ice',6,.042,1.045], 'CHOOSE A ROUTE':['pearl',6,.03,1.04],
    'AIR MAIL':['berry',5,.05,1.035]
  };
  const glyphs=new Map(), layouts=new Map();
  let pixels=0;
  const keyline=(c,p,col,w,dx=0,dy=0)=>{
    c.save();c.translate(dx,dy);c.fillStyle=c.strokeStyle=col;
    if(w){c.lineWidth=w;c.stroke(p)}
    c.fill(p,'evenodd');c.restore();
  };
  function raster(ch,tone,res){
    const id=ch+tone+res;
    if(glyphs.has(id))return glyphs.get(id);
    const [width,d]=shapes[ch], path=new Path2D(d), colors=palettes[tone];
    const im=document.createElement('canvas');
    im.width=Math.ceil((width+32)*res);im.height=Math.ceil(142*res);
    const c=im.getContext('2d');
    c.scale(res,res);c.translate(16,15);c.lineJoin='round';c.lineCap='round';
    const g=c.createLinearGradient(10,3,34,101);
    [0,.2,.47,.476,.84,1].forEach((v,i)=>g.addColorStop(v,colors[i]));
    if(res<1){
      keyline(c,path,ink,14,1,4);
      keyline(c,path,ink,12);
      keyline(c,path,g,0);
    }else{
      keyline(c,path,'#1E142B',16,2,10);
      keyline(c,path,ink,17,1,4);
      keyline(c,path,'#97412F',10,1,7);
      keyline(c,path,'#DE7731',8,1,5);
      keyline(c,path,ink,12);
      keyline(c,path,colors[6],7);
      keyline(c,path,'#612E31',3);
      keyline(c,path,'#FFF6C1',0);
      c.save();c.clip(path,'evenodd');
      keyline(c,path,g,0,3.7,4.5);
      c.save();c.translate(-2,-2);c.lineWidth=3.3;c.strokeStyle=colors[5];c.stroke(path);c.restore();
      c.strokeStyle='#FFFDF2';c.lineWidth=1.35;c.stroke(path);c.restore();
    }
    pixels+=im.width*im.height;
    while(pixels>8e6&&glyphs.size){
      const first=glyphs.keys().next().value, old=glyphs.get(first);
      pixels-=old.width*old.height; glyphs.delete(first);
    }
    glyphs.set(id,im);
    return im;
  }
  const kerning={TA:-6,PA:-5,YA:-5,VA:-6,LA:-1,LT:-4,AV:-6,AT:-5,AW:-4,AY:-6,LY:-4,WA:-3,TY:-3};
  function arrange(s){
    if(layouts.has(s))return layouts.get(s);
    let width=0,last='',parts=[];
    const profile=plates[s]||(/FREE SPINS$/.test(s)?plates['FREE SPINS']:null);
    for(const ch of s){
      if(ch===' '){width+=26;last='';continue}
      if(!shapes[ch])return null;
      width+=kerning[last+ch]||0;
      const [w]=shapes[ch];
      parts.push({ch,x:width+w/2,w});
      width+=w+(profile?10:12);last=ch;
    }
    width-=(profile?10:12);
    for(const part of parts){part.x-=width/2;part.r=part.x*2/width}
    const result={width,parts,profile};
    if(layouts.size>160)layouts.clear();
    layouts.set(s,result); return result;
  }
  const still=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  tp.letter=function letter(c,text,x,y,size,o={}){
    if(typeof text!=='string'||text.length>38||!/[A-Z]/.test(text)||/[^A-Z 0-9x×+.,:•\/-]/.test(text))return false;
    const s=text.trim().replace(/ +/g,' ');
    const plan=arrange(s); if(!plan)return false;
    const {width,parts,profile}=plan;
    const [tone,bow,slant,outer]=profile||[(/^(ON|SPIN|WILDS HELD|HOOLIGANS STUDIOS|GAME INFO)$/.test(s)?'ice':
      /^(WIN|BET|BALANCE|ANTE|MIN STAMP|PLAY)$/.test(s)?'brass':'pearl'),0,.012,1];
    const time=still?0:o.t??performance.now();
    const sx=Math.min(size/(profile?118:122),(o.maxW||o.max||Infinity)/(width+27+(outer-1)*110));
    const sy=Math.min(size/(profile?118:122),sx*(profile?1.32:1.21));
    const k=c.getTransform(), cap=Math.hypot(k.c,k.d)*sy*100;
    const res=cap<=25?.48:cap<=63?1.1:cap<=134?1.95:3;
    const play=profile&&!still&&o.motion!==false, won=play&&/ WIN$/.test(s);
    const anchor=(o.align==='left'?1:o.align==='right'?-1:0)*width*sx*.5;
    c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.translate(x+anchor,y);c.scale(sx,sy);
    if(o.alpha!=null)c.globalAlpha*=o.alpha;
    for(let j=0;j<parts.length;j++){
      const {ch,x:cx,r,w}=parts[j];
      const face=s==='SUPER NIGHT MAIL'&&j>=5?'ice':tone;
      const image=raster(ch,face,res);
      const wave=play?Math.sin((time-j*51)*.0034+ch.charCodeAt(0)*.051):0;
      const angle=bow*r*.0029+wave*.022;
      const peak=1+(outer-1)*r*r;
      const dy=bow*(r*r-.48)+wave*(1+Math.abs(r)*1.4);
      c.save();c.translate(cx,dy);c.rotate(angle);
      c.transform(1,0,-slant,peak,0,0);
      c.drawImage(image,-w*.5-16,-69,image.width/res,image.height/res);
      if(won){
        const front=(time%2700)/700*(width+200)-width/2-100;
        const u=front-cx;
        if(Math.abs(u)<w*.5+72){
          c.translate(-w*.5,-54);
          c.clip(new Path2D(shapes[ch][1]),'evenodd');
          c.fillStyle='#FFFFF88C';c.transform(1,0,-.45,1,0,0);
          c.fillRect(u+w/2+4,0,26,104);c.fillRect(u+w/2+35,0,5,104);
        }
      }
      c.restore();
    }
    c.restore();return true;
  };
  const atlas={wing:[0,0,512,512],letter:[512,0,512,288]};
  tp.ornament=function(c,image,name,cx,cy,width){
    if(!image||!atlas[name])return;
    const [x,y,w,h]=atlas[name], height=width*h/w;
    c.drawImage(image,x,y,w,h,cx-width/2,cy-height/2,width,height);
  };
  // All page turns and emissions are sampled on the award clock. A skipped count
  // therefore lands on exactly the same title, score and motion as a natural finish.
  // Seller pass: seven named steps up to the cap. Every step has its own plate colour, number colour and burst tint,
  // rising in heat: sky, teal, gold, orange, vermilion, rose-crimson, white-gold. Names are for display only.
  const tiers=['','NICE WIN','BIG WIN','MEGA WIN','EPIC WIN','SPECIAL DELIVERY','RED LETTER DAY','MAX WIN'];
  const cuts=[0,0,380,790,1210,1640,2070,2500];
  tp.tierCuts=cuts; tp.tierNames=tiers;
  const look=[null,
    {num:['#FFFFFF','#F0FAFF','#D4EEFF','#8FD0FA','#4FA2E6'],dark:'#1E5C99',hi:'#F4FCFF',plate:'#2A78C4',rim:'#9ADAFF',burst:0},
    {num:['#F7FFFD','#DDFFF6','#99F5E4','#3FD6C4','#12A6A0'],dark:'#0C6A6A',hi:'#E6FFF9',plate:'#10938F',rim:'#7CF2E0',burst:1},
    {num:['#FFFAF0','#FFF5C8','#FFE08C','#FFBE45','#FF9632'],dark:'#9C4727',hi:'#FFF3CE',plate:'#B87A14',rim:'#FFD66A',burst:2},
    {num:['#FFF6E4','#FFE2B0','#FFB66B','#FF8A3A','#F0601C'],dark:'#9A3412',hi:'#FFE9C8',plate:'#D5561A',rim:'#FF9C52',burst:3},
    {num:['#FFF0E8','#FFC9B2','#FF8E6C','#F2502E','#CF2E1C'],dark:'#8A1A12',hi:'#FFE2D4',plate:'#D02A22',rim:'#FF6E52',burst:4},
    {num:['#FFF4F8','#FFD2E0','#FF92B4','#F2457C','#C21E5A'],dark:'#7E0F3C',hi:'#FFE6EE',plate:'#C41F64',rim:'#FF86B0',burst:5},
    {num:['#FFFFFF','#FFFFE8','#FFF6A8','#FFDC3C','#FFB01A'],dark:'#A8560E',hi:'#FFFFFF',plate:'#FFC21C',rim:'#FFF4B0',burst:6}
  ];
  tp.tierLook=look;
  const ease=x=>1-(1-sat(x))**3;
  function spring(x){ const t=sat(x)-1;return 1+t*t*(2.64*t+1.64) }
  const pulse=x=>Math.sin(Math.PI*sat(x));
  function fit(f,key,cx,cy,w,h){
    const img=f.img(key);if(!img)return;
    const k=Math.min(w/img.width,h/img.height);
    if(key==='show/jackpot'&&tp.chest)return tp.chest(f.ctx,img,cx,cy,img.width*k,f.t);
    if(key==='show/courier'&&tp.airlift&&f.airlift)return tp.airlift(cx,cy,img.width*k,f.t+cx*.34,0,1);
    f.ctx.drawImage(img,cx-img.width*k/2,cy-img.height*k/2,img.width*k,img.height*k);
  }
  function panel(f,x,y,w,h,hot=false,tint){
    if(f.plate)f.plate(x-w/2,y-h/2,w,h,hot,0,tint);
    else f.pressMetal(x-w/2,y-h/2,w,h,Math.min(22,h*.1),hot);
  }
  function spark(f,x,y,r,phase){
    const c=f.ctx;c.save();c.translate(x,y);c.rotate(phase);
    f.draw('feature/fx/spark',-r*.5,-r*.5,r,r);c.restore();
  }
  // Each thin foil streamer has a front and back. Fold width passes through zero
  // when the foil turns edge on. The free end trails the knot on its own arc.
  function ribbon(c,i,t,side,x,y,r){
    c.save();c.translate(x,y);c.rotate(side*(.2+.29*Math.sin(t*3+i)));
    const phase=t*6+i*3.85;
    // Paint each continuous face in one path. Splitting a foil into touching
    // quads introduced antialias seams along the bends on a dark background.
    const bands=i%3===0?['#B93A2C','#FF9161']:i%3===1?['#99602B','#FFE594']:['#176882','#88F0DD'];
    const edges=[0];
    for(let n=Math.ceil((phase-Math.PI/2)/Math.PI);;n++){
      const cut=(Math.PI/2+n*Math.PI-phase)/9.6;
      if(cut>=1)break;
      if(cut>0)edges.push(cut);
    }
    edges.push(1);
    for(let j=1;j<edges.length;j++){
      const a=edges[j-1],b=edges[j],slices=Math.max(2,Math.ceil(36*(b-a)));
      c.beginPath();
      for(const sign of [-1,1])for(let k=0;k<=slices;k++){
        const q=a+(b-a)*(sign<0?k:slices-k)/slices;
        const angle=phase+q*9.6;
        const offset=side*r*(.58*Math.sin(angle)+q*.35*Math.cos(phase));
        const width=r*.54*Math.cos(angle)*(.65+.35*q);
        c.lineTo(offset+sign*width,q*r*5.22);
      }
      c.closePath();
      c.fillStyle=bands[Math.cos(phase+(a+b)*4.8)>0?1:0];c.fill();
    }
    c.restore();
  }
  const flecks=Array.from({length:78},(_,i)=>{
    const id=k=>{
      let n=Math.imul(i+17,0x9E3779B9)^Math.imul(k,0x213AB17F);
      n=Math.imul(n^n>>>16,0x7FEB352D);n=Math.imul(n^n>>>15,0x846CA68B);
      return ((n^n>>>16)>>>0)/4294967296;
    };
    return {dx:130+545*id(32),dy:565+724*id(15),r:34+68*id(9),rot:2+6*id(7),delay:id(21),side:i%2?1:-1};
  });
  function flotilla(f,t,level,width,height,sideOnly=false,group=0){
    if(f.reduce||t<0)return;
    level=Math.min(level,5);
    const c=f.ctx, atlas=f.img('type/ornaments');
    const n=sideOnly?33:group?level*3+5:level*7+8;
    for(let i=0;i<n;i++){
      const p=flecks[(i+group*19)%flecks.length];
      const age=(t-p.delay*(level===1?280:1040))/1000;
      if(age<=0)continue;
      const parcel=i%11===5, letter=i%7===3;
      const fall=(i%3===1||sideOnly)&&level>=2;
      const a=sideOnly?age%3.9:age;
      if(a>(fall?3.9:2.24))continue;
      const x=p.side*(fall?width*(.275+p.delay*.247)+55*Math.sin(a*3+i):117+a*p.dx);
      const y=fall?-height*.67+a*(height*.32+50*p.delay)+29*Math.sin(i+a*3):97-a*p.dy+635*a*a;
      if(Math.abs(x)>width*.55+110||y>height*.66)continue;
      c.save();c.globalAlpha*=ease(a*8)*sat(((fall?3.9:2.24)-a)*5);
      const r=p.r*(parcel?1.35:letter?1.22:1);
      if(level>=3&&fall&&i%4===0){
        ribbon(c,i,a,p.side,x,y,r*.43);c.restore();continue;
      }
      c.translate(x,y);c.rotate(p.side*(a*p.rot*(fall?.4:1)+i));
      if(parcel){
        fit(f,'show/parcel',0,0,r,r);
      }else if(letter){
        c.scale(1,.24+.76*Math.abs(Math.cos(a*p.rot*.7)));
        tp.ornament(c,atlas,'letter',0,0,r);
      }else{
        c.scale(.14+.86*Math.abs(Math.cos(a*p.rot*1.45)),1);
        f.draw(i%9===2?'feature/fx/star':'feature/fx/coin',-r/2,-r/2,r,r);
      }
      c.restore();
    }
  }
  // Postmark and brass sun-ray burst behind every banner. Both are painted once per
  // tint and size bucket on an offscreen canvas; each frame is two rotated drawImage calls.
  const burstTints=[
    ['205,236,255','140,200,245'], ['198,255,242','118,232,226'], ['255,236,160','255,200,80'], ['255,204,156','255,128,76'],
    ['255,170,150','240,80,60'], ['255,176,206','240,70,130'], ['255,246,160','255,198,66']
  ];
  const burstCache=new Map();
  function burstImage(kind,tone,px){
    const id=kind+tone+px;let im=burstCache.get(id);if(im)return im;
    im=document.createElement('canvas');im.width=im.height=px;
    const g=im.getContext('2d'),U=px/2,[a,b]=burstTints[tone];
    g.translate(U,U);
    if(kind==='rays'){
      const n=20,rg=g.createRadialGradient(0,0,U*.12,0,0,U);
      rg.addColorStop(0,'rgba('+b+',0)');rg.addColorStop(.3,'rgba('+b+',.5)');
      rg.addColorStop(.68,'rgba('+a+',.24)');rg.addColorStop(1,'rgba('+a+',0)');
      g.fillStyle=rg;
      for(let i=0;i<n;i++){
        const th=i*tau/n,half=tau/n*(i%2?.15:.23),len=i%2?.82:1;
        g.beginPath();g.moveTo(0,0);
        g.lineTo(Math.cos(th-half)*U*len,Math.sin(th-half)*U*len);
        g.lineTo(Math.cos(th+half)*U*len,Math.sin(th+half)*U*len);
        g.closePath();g.fill();
      }
    }else{
      // Double postmark ring with radial ticks; plum ink underneath keeps it legible on gold.
      const gr=g.createLinearGradient(-U,-U,U,U);
      gr.addColorStop(0,'rgb('+a+')');gr.addColorStop(1,'rgb('+b+')');
      g.lineCap='round';
      for(const pass of [0,1]){
        g.strokeStyle=pass?gr:'rgba(41,28,53,.62)';
        const grow=pass?0:U*.022;
        g.lineWidth=U*.026+grow;g.beginPath();g.arc(0,0,U*.97,0,tau);g.stroke();
        g.lineWidth=U*.012+grow;g.beginPath();g.arc(0,0,U*.86,0,tau);g.stroke();
        g.lineWidth=U*.014+grow;g.beginPath();
        for(let i=0;i<60;i++){
          const th=i*tau/60,r0=U*(i%5?.89:.865),r1=U*(i%5?.94:.965);
          g.moveTo(Math.cos(th)*r0,Math.sin(th)*r0);g.lineTo(Math.cos(th)*r1,Math.sin(th)*r1);
        }
        g.stroke();
      }
    }
    if(burstCache.size>24)burstCache.clear();
    burstCache.set(id,im);return im;
  }
  // level: 1..5 banner tier. age grows the burst a little each time the tier steps up.
  function lamps(f,t,level,k=1,age=1e5,cy=-14){
    const c=f.ctx,reduce=f.reduce;
    const L=level>1&&!reduce?level-1+ease(age/320):level;
    const ringR=(352+34*L)*k,rayR=(470+56*L)*k;
    const dev=Math.hypot(c.getTransform().a,c.getTransform().b);
    const tone=Math.min(6,Math.max(0,Math.round(L)-1));
    const fade=reduce?1:ease(t/320);
    const ring=burstImage('ring',tone,ringR*2*dev>640?1024:512);   // round 3: the sun-ray fan behind banners is removed (read as AI)
    c.save();c.translate(0,cy);
    c.save();c.globalAlpha*=fade*.7;
    c.drawImage(ring,-ringR,-ringR,ringR*2,ringR*2);c.restore();
    if(!reduce){
      for(let j=0;j<level;j++){
        const th=t*.0011+j*tau/level;
        spark(f,ringR*.97*Math.cos(th),ringR*.97*Math.sin(th),74,th*2);
      }
    }
    c.restore();
  }
  // Damped spring in, then a gentle breath while the amount counts. s0 is where it starts:
  // higher tiers start smaller, so they overshoot harder.
  function punch(age,rank,reduce){
    if(reduce)return {s:1,rot:0,dy:0};
    const u=age/700, s0=.62-.07*rank;
    const sp=u>=1.8?1:1+(s0-1)*Math.exp(-5.4*u)*Math.cos(11.5*u);
    const calm=sat((age-420)/320);
    return {
      s:sp*(1+.065*Math.sin(age*.0081)*calm),
      rot:.024*Math.sin(age*.0053+rank)*calm+(1-sat(u))*.05*Math.sin(u*18),
      dy:-5*Math.sin(age*.0081+1.2)*calm
    };
  }
  // Rough width of a text run in logical units at a size, so a plate can be sized around it.
  function runWidth(s,size){
    const p=arrange(s);
    if(!p)return size*s.length*.62;
    const o=p.profile?p.profile[3]:1;
    return (p.width+27+(o-1)*110)*size/(p.profile?118:122);
  }
  function trim(f,level,t,age,w,h){
    const c=f.ctx, atlas=f.img('type/ornaments');
    if(level<2)return;
    const swing=f.reduce?1:level===2?spring(age/350):1+.085*pulse(age/396);
    for(const dir of [-1,1]){
      c.save();c.scale(-dir,1);c.translate(-w*.45,-h*.025);
      const wave=f.reduce?0:Math.sin(t/289+dir*.16)*.053;
      const wingWidth=[0,0,201,237,259,272,285,300][level];
      c.rotate(-1.18*(1-swing)+wave+.03*level);
      tp.ornament(c,atlas,'wing',-wingWidth*.39,0,wingWidth);
      c.restore();
    }
  }
  function count(f,y,size,maxW,end,lk){
    const c=f.ctx, q=f.reduce||f.noCount?0:pulse((f.t-end)/285);
    c.save();c.translate(0,y);c.scale(1+.067*q,1+.067*q);
    f.text(f.money(f.count),0,0,size,maxW,lk?{top:lk.num[0],bottom:lk.num[4],stroke:ink,face:lk.num,dark:lk.dark,hi:lk.hi}:{top:'#FFFDE6',bottom:'#FFBE4B',stroke:ink});
    c.restore();
  }
function letterArt(rank){
 const key=Math.max(1,rank);
 if(!letterArt.atlas)letterArt.atlas=[];
 if(letterArt.atlas[key])return letterArt.atlas[key];
 const el=document.createElement('canvas');el.width=280;el.height=194;
 const c=el.getContext('2d');c.lineJoin='round';c.lineCap='round';
 const ink='#361433',sea='#19779c',red='#dc3b3e';
 function paint(fill,width=6,col=ink){c.fillStyle=fill;c.fill();c.strokeStyle=col;c.lineWidth=width;c.stroke();}
 c.beginPath();c.roundRect(8,10,264,168,17);paint('#c37838',12);
 c.beginPath();c.roundRect(8,5,264,162,16);paint('#fff3bf',7);
 c.save();c.clip();
 for(let i=-2;i<11;i++){c.fillStyle=i%2?red:sea;c.beginPath();c.moveTo(30*i,0);c.lineTo(30*i+16,0);c.lineTo(30*i+101,170);c.lineTo(30*i+85,170);c.closePath();c.fill();}
 c.fillStyle='#fff4ce';c.fillRect(23,21,233,130);
 c.beginPath();c.moveTo(22,151);c.lineTo(140,62);c.lineTo(257,151);paint('#f3cc82',4,'#be7a45');
 c.beginPath();c.moveTo(15,20);c.lineTo(140,115);c.lineTo(265,20);paint('#fff8e2',5,'#a45a3c');c.restore();
 c.beginPath();c.arc(140,101,31,0,Math.PI*2);paint(key<4?red:look[key].plate,6);
 c.save();c.translate(140,101);c.beginPath();
 for(let j=0;j<10;j++){let q=j*Math.PI/5,r=j%2?10:23;c.lineTo(Math.sin(q)*r,-Math.cos(q)*r);}
 c.closePath();paint('#ffdc58',2,'#a84223');c.restore();
 return letterArt.atlas[key]=el;
}
function postStack(f,x,y,k){
 const c=f.ctx,em=letterArt(f.postRank),a=postAge(f);
 const t=f.reduce?0:f.t,stopped=f.postSealing||f.reduce;
 c.save();c.translate(x,y);c.scale(k,k);
 const squash=impact(f);
 const count=stopped?1:1+Math.min(3,Math.floor(Math.max(0,f.postAge)/300));
 for(let j=count-1;j>=0;j--){
   c.save();c.translate(0,j*9+squash*19);
   c.rotate([-.07,.11,-.13,.05][j]);c.scale(1+.08*squash,1-.19*squash);
   c.drawImage(em,-78,-51,156,108);c.restore();
 }
 if(!stopped){
   const u=(Math.max(0,f.postAge)%300)/300;
   c.save();c.translate(-132*(1-u),-32*Math.sin(Math.PI*u)-18*(1-u));
   c.rotate(-.38*(1-u));c.globalAlpha*=.92*sat(u*3)*sat((1-u)*6);
   c.drawImage(em,-78,-51,156,108);c.restore();
 }
 // A steel die on a lacquered handle. The face contacts the letter at the impact frame.
 const next=f.postHits.find(j=>j.t>t&&(f.end-j.t)/f.rate>=360);
 const until=((next?next.t:f.end)-t)/f.rate;
 if(!f.reduce&&!f.calm&&!f.noCount&&((until>0&&until<205)||a<260)){
   const down=a<260?1-a/260:1-until/205;
   const off=a<260?1-down*down:1-down;
   c.save();c.globalAlpha*=sat(4*down);c.translate(0,-10-82*off);c.scale(.91,.79);c.rotate(-.18*off);
   const box=(x,y,w,h,r,fill)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.lineWidth=6;c.strokeStyle='#32152f';c.fillStyle=fill;c.fill();c.stroke();};
   box(-19,-91,38,63,12,'#ffbc32');box(-40,-116,80,52,24,'#c02e40');
   box(-52,-49,104,30,9,'#f09c28');box(-66,-30,132,26,7,'#642742');
   c.fillStyle='#ffe99c';c.beginPath();c.ellipse(-16,-100,13,6,-.44,0,Math.PI*2);c.fill();
   c.fillRect(-46,-44,92,6);c.restore();
 }
 c.restore();
}
function postAge(f){
 if(f.reduce||f.calm||f.noCount)return Infinity;
 if(f.postSealing)return (f.t-f.end)/f.rate;
 if(!f.postRank)return Infinity;
 const j=f.postHits[f.postRank-1];
 return j&&(f.end-j.t)/f.rate>=360&&(f.rate<3.5||j.rank===f.postHits.length)?(f.t-j.t)/f.rate:Infinity;
}
function impact(f){const a=postAge(f);return a<0||a>370?0:Math.sin(2*Math.PI*(a+55)/360)*Math.exp(-a/124);}
function mailSpray(f,x,y,k){
 const a=postAge(f);if(!(a>=0&&a<1160))return;
 const c=f.ctx,rank=f.postRank,em=letterArt(rank),n=4+Math.min(4,rank);
 c.save();c.translate(x,y);c.scale(k,k);
 for(let i=0;i<n;i++){
   const side=i%2?1:-1,j=i>>1,u=(a-j*28)/1050;if(u<=0||u>=1)continue;
   const vy=510+104*j,vel=340+j*144;
   const X=side*(54+vel*u),Y=-vy*u+1100*u*u;
   const w=116+22*(j%3),h=w*.69;
   c.save();c.globalAlpha*=sat((1-u)*3);c.translate(X,Y);
   c.rotate(side*(.12+u*(2.5+1.1*j)));c.scale(1,.53+.47*Math.cos(9*u+j*.6));
   if(j%2===1){fit(f,'feature/fx/coin',0,0,w*.68,w*.68);}
   else c.drawImage(em,-w*.5,-h*.5,w,h);
   c.restore();
 }
 c.restore();
}
function total(f){
 const {ctx:c,W,H,port,t,reduce}=f,rank=f.postRank,earned=!f.calm&&!f.noCount;
 f.presentation(f.mode==='hidden',true);
 const z=Math.min(W/(port?1100:1830),H/1080),x=W*.5,y=H*(port?.478:.484),press=impact(f);
 const age=f.postAge,lk=look[rank||1],k=reduce||f.noCount?1:spring(t/390);
 c.save();c.translate(x,y);c.scale(z,z);
 if(earned){
   lamps(f,t,Math.max(2,rank),1,age,-20);flotilla(f,t,Math.max(2,rank),W/z,H/z,true);
   mailSpray(f,0,port?327:264,1.17);
   postStack(f,0,port?324:272,port?1.19:.94);
 }
 if(!earned){
   c.save();c.translate(0,port?197:168);
   for(const side of [-1,1]){
     c.save();c.scale(side,1);
     c.strokeStyle='#f2bb68';c.lineWidth=4;c.lineCap='round';
     for(let j=0;j<3;j++){c.beginPath();c.moveTo(88,j*13-12);c.lineTo(206-j*36,j*13-12);c.stroke();}
     c.restore();
   }
   c.rotate(-.094);c.drawImage(letterArt(1),-71,-49,142,98);c.restore();
 }
 c.save();c.scale(k*(1+press*.073),k*(1-press*.087));
 const width=port?944:902, h=port?236:211;
 const ty=port?-220:-186,ts=port?171:163;
 f.text('TOTAL WIN',0,ty,ts,port?954:882);
 panel(f,0,0,width,h,rank>=6,tintFor(rank||1,age,reduce));
 count(f,0,port?179:164,width*.79,f.end,lk);
 if(rank>0&&earned){
   const fade=reduce?1:ease(age/140);c.save();c.globalAlpha*=f.postSealing?1:fade;
   f.text(tiers[rank],0,port?186:154,port?86:75,824,{top:'#fffac6',bottom:'#ffad32'});c.restore();
 }
 c.restore();
 c.restore();
 if(t>Math.max(510,f.end+220)){
   const fade=reduce?1:sat((t-Math.max(510,f.end+220))/175);
   c.save();c.globalAlpha*=fade;
   const p=port?H*(earned?.716:.66):H*(earned?.858:.792);
   panel(f,x,p,port?721*z:627*z,110*z,true);
   f.text('TAP TO CONTINUE',x,p,port?60*z:52*z,port?605*z:514*z);c.restore();
 }
}
  function escort(f,rank,t,age){
    if(rank<4)return;
    const c=f.ctx;
    for(const side of [-1,1]){
      const open=f.reduce?1:ease((age-(side+1)*35)/433);
      const sway=f.reduce?0:Math.sin(t/499+side*.3);
      const stop=rank===7?(f.port?505:572):(f.port?490:505);
      c.save();c.translate(side*(stop+(1-open)*260),-279+32*open+18*sway);
      c.globalAlpha*=open;c.scale(-side,1);c.rotate(.11+.043*sway);
      if(rank===7)fit(f,'show/courier',0,-10,f.port?203:248,211);
      else fit(f,'show/parcel',0,0,154,150);
      c.restore();
    }
  }
  // ROUTE UPGRADE / +N FREE SPINS: one solid plate, both lines at full opacity, sized
  // so the real text height is at least 58 device px even on a 390-wide phone at DPR 2.
  function upgrade(f,t,alpha){
    const {ctx:c,W,H,board,port,reduce}=f;
    const scale=Math.min(port?W/1170:W/1680,H/1010), width=W/scale;
    const line1='ROUTE UPGRADE', line2='+'+f.extra+' FREE SPINS', line3=f.minStamp?'MIN STAMP NOW '+f.minStamp+'×':'';
    const maxPlate=width*.94;
    let T=Math.max(88,Math.min(150,60/scale)), S=T*1.08;
    const need=Math.max(runWidth(line1,T),runWidth(line2,S))+170;
    if(need>maxPlate){const q=(maxPlate-170)/(need-170);S*=q;T*=q}
    const pw=Math.min(maxPlate,Math.max(runWidth(line1,T),runWidth(line2,S))+170);
    const U=line3?T*.72:0, ph=(S+T+U*1.12)*.98+150, p=punch(t,3,reduce);
    c.save();
    c.save();c.globalAlpha*=alpha*.56;c.fillStyle='#1A102C';c.fillRect(-W,-H,3*W,3*H);c.restore();
    c.globalAlpha*=alpha;
    c.translate(board.x+2.5*board.cell,board.y+2*board.cell);c.scale(scale,scale);
    lamps(f,t,2,.95,1e5,0);
    c.translate(0,p.dy);c.rotate(p.rot*.5);c.scale(p.s,p.s);
    panel(f,0,0,pw,ph,true);
    f.text(line1,0,-ph/2+68+T*.5,T,pw-130);
    f.text(line2,0,ph/2-68-U*1.12-S*.5,S,pw-110);
    if(line3)f.text(line3,0,ph/2-62-U*.5,U,pw-130);
    c.restore();
    if(!reduce){
      c.save();c.globalAlpha*=alpha;c.translate(board.x+2.5*board.cell,board.y+2*board.cell);c.scale(scale,scale);
      for(let j=0;j<6;j++){
        const u=((t+j*263)%1100)/520;if(u>1)continue;
        spark(f,(j%2?1:-1)*pw*(.27+.09*(j%3)),(j%3?1:-1)*ph*.5-u*15,64*pulse(u),u*.8);
      }
      c.restore();
    }
  }
  // v9 D7: the NICE WIN plate is a compact two-line plate that sits in a board row with no winning
  // symbol (or the row with the fewest), never over the symbols the line runs through.
  function compact(f,t,alpha){
    const {ctx:c,board,reduce}=f, u=board.cell;
    // v10 H1: the plate is ~3.1u x .9u. Take the first row whose rectangle holds no winning symbol and no stretch of the payline;
    // if every row is touched, sit just above the board's top edge.
    const hw=1.8, hh=.52, cells=[], segs=[];
    for(const w of f.wins||[]){const q=w.cells||[];for(let i=0;i<q.length;i++){cells.push(q[i]);if(i)segs.push([q[i-1],q[i]]);}}
    for(const q of f.scatterCells||[])cells.push(q);
    const free=cy=>{                       // cy in cell units from the board top; plate spans x 2.5+-hw
      for(const q of cells)if(Math.abs(q[0]+.5-2.5)<hw+.43&&Math.abs(q[1]+.5-cy)<hh+.43)return false;
      for(const [m,n] of segs)for(let i=0;i<=16;i++){
        const x=m[0]+.5+(n[0]-m[0])*i/16,y=m[1]+.5+(n[1]-m[1])*i/16;
        if(Math.abs(x-2.5)<hw+.06&&Math.abs(y-cy)<hh+.06)return false;
      }
      return true;
    };
    let row=-1,cyU=-hh-.04;
    for(const r of [1,2,0,3])if(free(r+.5)){row=r;cyU=r+.5;break;}
    // v13: with every row touched, a one-line plate covers the title badge completely (no stray letters either side).
    const badge=row<0;
    if(badge)cyU=Math.max(-.32,(6+.27*u-board.y)/u);
    const p=punch(t,1,reduce), k=u/150*(1+impact(f)*.091), nt=tintFor(1,1e5,true);
    c.save();c.globalAlpha*=alpha;
    c.translate(board.x+2.5*u,board.y+cyU*u+p.dy*k);
    c.scale(k*p.s,k*p.s);c.rotate(p.rot*.5);
    if(badge){
      panel(f,0,0,330,80,false,nt);
      f.text('NICE WIN  '+f.money(f.count),0,2,36,290);
      c.restore();return;
    }
    const pw=470,ph=132;
    mailSpray(f,0,0,.57);
    panel(f,0,0,pw,ph,false,nt);
    f.text('NICE WIN',0,-28,33,pw*.5);   // v15: both lines clear the gold trim
    count(f,17,52,pw*.68,f.end,look[1]);
    for(const d of [-1,1]){c.save();c.translate(d*185,1);c.rotate(d*(-.18+.14*impact(f)));c.drawImage(letterArt(1),-35,-25,70,50);c.restore();}
    c.restore();
  }
  const mixHex=(a,b,k)=>{
    const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16));
    return '#'+pa.map((v,j)=>Math.round(v+(pb[j]-v)*k).toString(16).padStart(2,'0')).join('');
  };
  // Plate tint for the compact NICE plate and the big plates: the rank's own colour, cross-fading from the rank below
  // over the same 215 ms the panel takes to grow, so the colour is seen to climb.
  const tintFor=(rank,age,reduce)=>{
    const L=look[rank],P=look[Math.max(1,rank-1)],k=rank>1&&!reduce?ease(age/215):1;
    return {c:mixHex(P.plate,L.plate,k),rim:mixHex(P.rim,L.rim,k)};
  };
  tp.awards=function awards(f){
    const {ctx:c,phase,tier,W,H,board,port,reduce}=f;
    if(phase==='outro'){c.save();total(f);c.restore();return}
    const extra=phase==='retrigger';
    const target=extra?1:({nice:1,big:2,mega:3,epic:4,special:5,stamp:6,max:7}[tier]||0);
    const lead=f.lead==null?400:f.lead;   // v12 J1: the capped spin's banner starts at once (lead 0), its lines already played
    if(!extra&&(phase!=='win'||!target||f.t<lead||f.t>=f.duration))return;
    const t=f.t-(extra?0:lead), alpha=sat(t/85)*sat((f.duration-f.t)/220);
    if(alpha<=0)return;
    if(extra){upgrade(f,t,alpha);return}
    const rank=f.postRank||0;if(!rank)return;
    if(rank===1){compact(f,t,alpha);return}
    const lk=look[rank];
    const age=f.postSealing?Math.max(550,f.postAge):f.postAge,beat=impact(f);
    const grow=(values)=>rank===1||reduce?values[rank]:values[rank-1]+(values[rank]-values[rank-1])*ease(age/215);
    const w=grow([0,561,661,693,717,740,762,790]), h=grow([0,170,191,203,214,222,230,240]);
    const scale=Math.min(port?W/1240:W/1680, H/1010);
    const width=W/scale,height=H/scale;
    c.save();c.globalAlpha*=alpha;
    // The board dims behind every plate from BIG up, a little more at every step.
    c.save();
    c.globalAlpha*=Math.min(.74,.32+.062*rank)*(reduce?1:ease(age/230+.3));
    c.fillStyle='#1A102C';c.fillRect(-W,-H,3*W,3*H);c.restore();
    const rise=reduce?0:(1-ease(age/280))*18;       // each step up arrives from a little lower and settles
    c.translate(board.x+2.5*board.cell,board.y+2*board.cell+grow([0,0,0,0,25,25,25,25])*scale+rise*scale);
    c.scale(scale,scale);
    lamps(f,t,rank,1,age);
    flotilla(f,t,rank,width,height);
    mailSpray(f,0,246,port?1.2:1);
    const zoom=reduce?1:(.45+.55*spring(t/285))*(1+beat*(.059+.008*rank));
    c.scale(zoom,zoom);
    escort(f,rank,t,age);
    // A ring in the new tier's colour leaves the plate at every step.
    if(!reduce&&rank>1&&age>=0&&age<520){
      const u=ease(age/520),e=10+78*u;
      c.save();c.globalAlpha*=.85*(1-u);c.strokeStyle=lk.rim;c.lineWidth=14*(1-u)+2;c.lineJoin='round';
      c.beginPath();c.roundRect?c.roundRect(-w/2-e,47-h/2-e*.6,w+2*e,h+e*1.2,46+e*.4):c.rect(-w/2-e,47-h/2-e*.6,w+2*e,h+e*1.2);c.stroke();c.restore();
    }
    c.save();c.translate(0,47+(reduce?0:(1-spring(t/380))*75));
    postStack(f,0,port?267:228,port?1.25:1.02);
    trim(f,rank,t,age,w,h);
    panel(f,0,0,w,h,rank===7,tintFor(rank,age,reduce));
    if(extra)f.text('+'+f.extra+' FREE SPINS',0,0,79,w*.76);
    else count(f,0,[0,103,119,129,129,134,139,143][rank],w*.7,f.end,lk);
    c.restore();

    const title=tiers[rank];
    const titleSize=[0,106,165,174,185,190,198,211][rank];
    const titleWidth=[0,596,751,832,886,980,1000,935][rank];
    const launch=reduce?1:spring(age/275);
    if(rank>1&&!reduce&&age<110){
      c.save();c.globalAlpha*=1-ease(age/110);
      const prevSize=[0,106,165,174,185,190,198][rank-1];
      c.translate(0,47-h*.49-prevSize*.62-11+age*.31);
      f.text(tiers[rank-1],0,0,prevSize,[0,596,751,832,886,980,1000][rank-1]);c.restore();
    }
    // Pivot sits just above the panel edge so the overshoot grows upward, never into the panel.
    const pop=punch(age,Math.min(rank,5),reduce);
    c.save();c.translate(0,47-h*.49-24+pop.dy);c.rotate(pop.rot);
    if(rank>1&&!reduce)c.globalAlpha*=sat(age/98);
    c.scale(pop.s,pop.s);
    f.text(title,0,-titleSize*.62+11,titleSize,titleWidth/1.12);c.restore();
    if(rank===7){
      // Limit plate sits below the seal on its own panel so nothing crosses it.
      const sz=50,pw=Math.min(width*.92,runWidth('5,000x LIMIT REACHED',sz)+150);
      c.save();c.translate(0,port?458:397);
      const k=reduce?1:spring((age-220)/300);c.scale(k,k);
      c.globalAlpha*=reduce?1:sat((age-200)/120);
      panel(f,0,0,pw,96,true,{c:lk.plate,rim:lk.rim});
      f.text('5,000x LIMIT REACHED',0,0,sz,pw-110);c.restore();
    }
    if(!reduce){
      for(let j=0;j<6;j++){
        const u=((t+j*491)%1640)/510;if(u>1)continue;
        spark(f,(j%2?1:-1)*w*(.3+.088*(j%3)),47+(j%3?1:-1)*h*.47-u*17,66*pulse(u),u*.76);
      }
    }
    c.restore();
  };
})(window.TP=window.TP||{});
