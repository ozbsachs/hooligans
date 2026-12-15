/* BACKSPIN | Echo. Registered parts, rigid joint arcs and an independent vinyl toss.
 * Milliseconds. The caller owns pose changes and can cancel a gesture on any frame.
 */
(function (TP) {
  'use strict'
  const TAU = Math.PI * 2
  const wave = (ms, period) => Math.sin(ms * TAU / period)
  const unit = v => Math.max(0, Math.min(1, v))
  function ease(v) { v = unit(v); return v*v*(3-2*v) }
  const pulse = (v,peak,end) => ease(v/peak) * ease((end-v)/(end-peak))
  const names = ['disc','body','ear_l','ear_r','head']
  const parts = names.map(k => 'mascot/echo_' + k)
  TP.hostAssets = parts.slice()
  function draw(c,img,x,y,w,h) {
    c.drawImage(img,x,y,w,h,x,y,w,h)
  }
  function limb(c,img,x,y,w,h,px,py,r) {
    c.save()
    c.translate(px,py); c.rotate(r); c.translate(-px,-py)
    draw(c,img,x,y,w,h)
    c.restore()
  }

  // Close each lid from its own slope, leaving the brow and nose untouched.
  function blink(c,ms) {
    const t=ms%9460
    const a=t<3100?t-1350:t<4800?t-4250:t<7400?t-6890:t-7400
    if(a<=0||a>=168)return
    const k=ease(a/57)*ease((168-a)/80)
    c.save()
    c.beginPath()
    c.moveTo(496,230); c.lineTo(538,227); c.lineTo(536,241)
    c.quadraticCurveTo(521,243,520,253); c.quadraticCurveTo(499,256,496,230)
    c.moveTo(566,222); c.lineTo(643,199); c.bezierCurveTo(639,241,578,249,566,222)
    c.clip()
    c.fillStyle='#5b2765'; c.lineWidth=5; c.strokeStyle='#160a23'
    for(const [x,y,w,m,h] of [[492,229,51,-3,32],[562,222,86,-26,48]]){
      c.beginPath()
      c.moveTo(x,178); c.lineTo(x+w,178); c.lineTo(x+w,y+m+k*h*.75)
      c.quadraticCurveTo(x+w*.5,y+m*.5+k*h*1.32,x,y+k*h*.77)
      c.closePath();c.fill();c.stroke()
    }
    c.restore()
  }
  // A short vertical toss. Gravity is constant in flight, the fingertips stay on the beat.
  function disc(c,img,age) {
    const dt=(age%7660)-2620
    const u=unit(dt/638), h=4*u*(1-u)
    const wind=pulse(dt+150,95,150), catchBeat=pulse(dt-638,64,224)
    c.save()
    c.translate(233-51*h,319-145*h+2*wind+2*catchBeat)
    c.rotate(.012*wave(age,950)+.02*wind-.016*catchBeat+.17*Math.sin(TAU*u))
    c.translate(-233,-319)
    draw(c,img,74,276,317,92)
    if(h>0){
      // Angular momentum moves a light-catching groove around the pin on the top plane.
      c.save()
      c.translate(234,318);c.scale(1,.239)
      c.rotate(TAU*2.5*u)
      c.globalAlpha*=.72*unit(h*5)
      c.beginPath();c.arc(0,0,136,-.24,.16);c.arc(0,0,61,.11,-.18,true)
      c.closePath();c.fillStyle='#ffebc8';c.fill()
      c.beginPath();c.arc(0,0,112,2.84,3.12)
      c.strokeStyle='#fff0c7';c.lineWidth=7;c.stroke()
      c.restore()
    }
    c.restore()
  }
  function face(c,imgs,time,age,blend) {
    const sway=wave(time,3800)
    const flick=(age%5170)-650
    const nod=blend*(.039*wave(time-45,1000)+.022*sway)
    const twitch=t=>pulse(t,78,212)-.4*pulse(t-170,88,250)
    c.save()
    c.translate(578+blend*3*sway,318+blend*(5*wave(time+60,1000)-1))
    c.rotate(nod)
    c.translate(-578,-318)
    limb(c,imgs[2],316,38,180,242,470,213,blend*(-.045*wave(time-82,1000)-.153*twitch(flick)))
    limb(c,imgs[3],670,24,234,271,699,208,blend*(.039*wave(time-108,1000)+.176*twitch(flick-115)))
    draw(c,imgs[4],426,15,320,340)
    blink(c,age)
    c.restore()
  }
  TP.host=function host(f){
    if(!f.host||!(f.host.size>0))return
    const {x,y,size}=f.host,c=f.ctx
    const pose=f.pose==='grin'?'win':f.pose||'idle'
    const frame=f.I('mascot/'+pose)||f.I('mascot/idle')
    const now=f.now||0,age=Math.max(0,now-(f.poseAt??0))
    const layers=pose==='idle'&&!f.reduce?parts.map(key=>f.I(key)):null
    const rig=layers&&layers.every(Boolean)
    if(!frame&&!rig)return
    c.save()
    c.translate(x,y);c.scale(size/1024,size/1024)
    c.beginPath();c.rect(0,0,1024,1024);c.clip()
    if(f.reduce){c.drawImage(frame,0,0,1024,1024);c.restore();return}
    const isIdle=pose==='idle',big=pose==='bigwin',listen=pose==='anticipation'
    const blend=f.resting?ease(age/350):1
    const body=rig?layers[1]:frame
    // Fixed shoe pixels. The thigh has extra coverage at the trouser fold.
    draw(c,body,0,788,1024,236)
    const settle=isIdle?0:16*pulse(age,70,169)-4*pulse(age-136,66,164)
    const groove=3+3.8*wave(now,1000)+1.9*wave(now,4000)
    const laugh=big||pose==='win'?(big?7:4)*wave(age-205,big?322:410)*pulse(age-165,310,1440):0
    const bend=blend*Math.max(0,4+settle+groove+laugh)
    // Rotate the upper body around the folded knee, never around the frame centre.
    const arc=listen?-.027*ease(age/275)+.005*wave(now,1550):-.006*blend*wave(now-103,4000)
    c.save();c.beginPath();c.rect(0,0,1024,797);c.clip()
    c.translate(510,790+bend);c.rotate(arc);c.translate(-510,-790)
    if(rig)disc(c,layers[0],age)
    draw(c,body,0,0,1024,801)
    if(rig)face(c,layers,now,age,blend)
    c.restore()
    c.restore()
  }
})(window.TP=window.TP||{})
