/* Hooligans house canvas kit. Registration and media for the Tempura pass. */
(function (root) {
'use strict';
const IMG = Object.create(null), MISSING = [];
const keys='logo slab street orders heat cards feast closing'.split(' ');
const sheets=['bell','printer','tempura','dumpling','rice','ramen','ticketChef'];
const flames=['heat-fire','feast-fire','blaze'];
const files=Object.fromEntries([...keys,...sheets,...flames].map(k=>[k,'assets/'+k+(sheets.includes(k)||flames.includes(k)?'.webp':'.png')]));
const KEEP=typeof createImageBitmap==='function'&&!(root.matchMedia&&matchMedia('(pointer: coarse)').matches);
function loadImg(key) {
  return new Promise((res,reject)=>{
    const im = new Image();
    // On a computer each picture is decoded once and kept (a bitmap). Together they outgrow Chrome's image cache, and decoding them again mid-game
    // showed as a stall after the splash. Phones keep the plain image, which the browser may drop from memory when it needs to.
    im.onload=()=>{
      IMG[key]=im;
      if(!KEEP)return res();
      createImageBitmap(im).then(b=>{IMG[key]=b;res()},()=>res());
    };
    im.onerror=()=>{MISSING.push(key);reject(new Error('Missing image '+files[key]))};
    im.src=files[key];
  })
}
async function load(onProgress) {
  let count=0;
  const update=()=>{if(onProgress)onProgress(++count/(keys.length+sheets.length+flames.length+1))};
  const font=document.fonts.load('40px "Tempura Brush"','TEMPURA 12345×');
  await Promise.all([font.then(update),...Object.keys(files).map(k=>loadImg(k).then(update))]);
  await document.fonts.ready;
  if(!document.fonts.check('32px "Tempura Brush"'))throw Error('Missing Tempura Brush');
}
function bind(g) {
  const c=g.ctx;
  g.img=IMG;
  g.sprite=(key,index,x,y,w,h=w)=>{
    const im=IMG[key]; if(!im || !(w>0&&h>0))return;
    const i=Math.max(0,Math.min(29,Math.floor(index)||0));
    c.drawImage(im,(i%6)*192+.5,Math.floor(i/6)*192+.5,191,191,x-w/2,y-h/2,w,h);
  };
  g.drawChef=(x,y,unit)=>root.Pass.drawTicketChef(g,x,y,unit);
  // Centre the painted bounds. CSS line boxes on this cut of Brush have extra leading.
  // fitSw: the outline width the squeeze-to-fit counts. Multi-pass lettering (Slab.enamel) gives every pass the same one, so all passes share one scale.
  g.txt=(value,cx,cy,size,fill='#fff1cc',limit=Infinity,stroke='#101932',sw=size*.09,fitSw=sw)=>{
    const str=String(value); if(!str||!(size>0)||!(limit>0))return;
    c.save();c.translate(cx,cy);c.textAlign='left';c.textBaseline='alphabetic';
    c.font=size+'px "Tempura Brush"';c.lineJoin='round';c.lineCap='round';
    const m=c.measureText(str),a=m.actualBoundingBoxLeft,b=m.actualBoundingBoxRight;
    const scale=Math.min(1,limit/Math.max(1,a+b+fitSw));
    c.scale(scale,Math.max(.86,scale));
    const x=(a-b)/2,y=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    if(stroke&&sw>0){c.lineWidth=sw;c.strokeStyle=stroke;c.strokeText(str,x,y)}
    c.fillStyle=fill;c.fillText(str,x,y);c.restore();
  };
}
root.FryAssets={files,load,bind,missing:MISSING};
})(window);
