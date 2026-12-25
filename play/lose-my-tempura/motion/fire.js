/* Live fire. The painted flames on heat.png (Meltdown scene, Meltdown total) and feast.png (Meltdown intro) burn.
 * assets/*-fire.webp are opaque frame sheets baked offline by tools/r2-fire-warp.py: the painting itself, warped. The movement is full on the
 * flame, fades to nothing about 28 px outside it, and is zero at the crop's edge and on lanterns, pot, utensils, window and moon, so a frame drops
 * onto the painting with no seam, hole or ghost. Drawn on twos (cel look): one frame per flame at 12 a second from the stepped clock g.t, the two
 * flames out of step. One drawImage per flame, no per-frame allocation. */
(function(){
'use strict'
const IW=1672,IH=941,FPS=12,N=12,PAD=8
// Per flame: dx,dy crop origin in picture px, cw,ch frame size (each sits in a PAD border on the sheet), sx grid origin (x), cols, off = frame offset.
const FLAMES={
  heat:[{dx:0,dy:528,cw:244,ch:301,cols:4,sx:0,off:0},{dx:1399,dy:467,cw:239,ch:361,cols:4,sx:1040,off:5}],
  feast:[{dx:0,dy:61,cw:376,ch:535,cols:4,sx:0,off:2},{dx:1317,dy:39,cw:355,ch:556,cols:4,sx:1568,off:8}]
}
function base(g,key){return g.img[key]}
// rect: where the whole 1672x941 picture is drawn.
function draw(g,key,rect){
  const im=g.img[key+'-fire'],list=FLAMES[key]
  if(!im||!list)return
  const c=g.ctx,kx=rect.w/IW,ky=rect.h/IH,step=Math.floor(g.t*FPS)
  for(const f of list){
    const i=(((step+f.off)%N)+N)%N,col=i%f.cols,row=(i/f.cols)|0
    c.drawImage(im,f.sx+col*(f.cw+2*PAD)+PAD,row*(f.ch+2*PAD)+PAD,f.cw,f.ch,rect.x+f.dx*kx,rect.y+f.dy*ky,f.cw*kx,f.ch*ky)
  }
}
// The same painted flame cut out (assets/blaze.webp), for the fire that climbs the frame in the Kitchen Meltdown: (x,y) = the foot of its flat side.
function blaze(g,x,y,w,h,flip,off){
  const im=g.img.blaze;if(!im||h<2)return
  const c=g.ctx,i=(((Math.floor(g.t*FPS)+off)%N)+N)%N
  c.save();c.translate(x,y);if(flip)c.scale(-1,1)
  c.drawImage(im,(i%4)*244+4,((i/4)|0)*369+4,236,361,-w,-h,w,h);c.restore()
}
window.Fire={draw,base,FLAMES,blaze}
})()
