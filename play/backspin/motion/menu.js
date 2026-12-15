/* BACKSPIN | The station guide and practice desk. Payouts and prices come from CFG.
 * Menu geometry is entirely in stage space. Every target is registered at its centre.
 */
(function (TP) {
  'use strict'
  const ink='#140c25', shell='#291942', peach='#ffb637', mint='#36ebce', paper='#fff1cd', pink='#ff5780'
  const coin=n=>Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:4})
  const times=n=>n.toLocaleString('en-US')+'×'
  function rect(c,x,y,w,h,r,fill,border,line=4){
    r=Math.min(r,w/2,h/2)
    c.beginPath()
    c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r)
    c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
    c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r)
    c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y);c.closePath()
    c.fillStyle=fill; c.fill()
    if(border){c.strokeStyle=border;c.lineWidth=line;c.stroke()}
  }
  function panel(c,x,y,w,h){
    rect(c,x-10,y-8,w+20,h+25,53,ink)
    rect(c,x,y,w,h,45,'#6c4488',peach,7)
    rect(c,x+12,y+11,w-24,h-23,37,shell,ink,6)
    for(const [a,b] of [[x+27,y+27],[x+w-27,y+27],[x+27,y+h-27],[x+w-27,y+h-27]]){
      c.beginPath();c.arc(a,b,10,0,Math.PI*2);c.fillStyle=peach;c.fill()
      c.lineWidth=4;c.strokeStyle=ink;c.stroke()
      c.beginPath();c.moveTo(a-4,b+4);c.lineTo(a+4,b-4);c.stroke()
    }
  }
  function menu(f){
    const cfg=window.CFG,{ctx:c,W,H,port:p,G}=f
    if(!G.menu)return
    const center=W/2,base=cfg.bets[G.betIdx]??cfg.bets[cfg.defaultBet]
    const price=base*(G.ante?cfg.anteCost:1)
    const cash=G.balance,act=f.action
    const label=(s,x,y,size,maxW,col=paper)=>f.text(String(s),x,y,size,maxW,{top:col,bottom:col,stroke:ink})
    function art(k,cx,cy,sz){
      if(f.img(k))f.draw(k,cx-sz/2,cy-sz/2,sz,sz)
    }
    function button(id,title,x,y,w,h,fn,tone='normal',enabled=true,fs=40){
      const active=enabled&&tone==='active', hot=enabled&&tone==='hot'
      const color=!enabled?'#685575':active?mint:hot?peach:'#ab8ad1'
      const fill=!enabled?'#34264a':active?'#105367':hot?'#a52b52':'#493067'
      rect(c,x-w/2,y-h/2+6,w,h,22,ink,ink)
      rect(c,x-w/2,y-h/2,w,h,22,fill,color,4)
      label(title,x,y,fs,w-28,enabled?active?mint:paper:'#aa99b7')
      if(enabled)f.hit(id,x,y,w,h,fn)
    }
    function close(){act('close')}
    c.save()
    c.fillStyle='rgba(11,5,26,.83)';c.fillRect((W-(f.viewW||W))/2,(H-(f.viewH||H))/2,f.viewW||W,f.viewH||H)
    if(G.menu==='buy'){
      const idx=G.shopIdx??G.betIdx,unit=cfg.bets[idx],buy=cfg.buyCosts
      const offers=[
        {id:'hidden',name:'LOST TAPE',tint:mint,bg:'hidden_',art:'hidden',head:'3 LOCKED TAPES',pitch:'Land a tape to reset respins.',a:'Start with 3 tapes and 3 respins.',b:'Each new tape resets the counter.',detail:'Tape values pay once at the end.'},
        {id:'buy',name:'SOUNDCHECK',tint:peach,bg:'',art:'scatter',head:'8 FREE SPINS',pitch:'Save Wilds for Needle Drop.',a:'Record Wilds across 8 free spins.',b:'Needle Drop plays the saved positions.',detail:'You can upgrade to Double Drop.'},
        {id:'double',name:'DOUBLE DROP',tint:pink,bg:'bonus_',art:'wild',head:'8 SPINS + BOTH SIDES',pitch:'Replay a second, mirrored line.',a:'Record Wilds across 8 free spins.',b:'Play Needle Drop, then flip the saved rows.',detail:'The B-side plays from right to left.'}
      ]
      const selected=offers.find(o=>o.id===G.offer)
      const adjust=(cx,cy,sz)=>{
        const gap=sz*1.97
        for(const step of [-1,1]){
          const up=step===1,X=cx+step*gap,id=up?'plus':'minus',ok=up?idx<cfg.bets.length-1:idx>0
          c.save();c.globalAlpha=ok?1:.45;art('ui/kit/'+id,X,cy,sz);c.restore()
          if(ok)f.hit('shop-'+id,X,cy,sz,sz,()=>act('shop-bet',step))
        }
        rect(c,cx-sz*1.36,cy-sz*.47,sz*2.72,sz*.94,17,ink,'#8659ad',4)
        label('BASE BET',cx,cy-sz*.196,sz*.24,sz*2.30,mint)
        label(coin(unit),cx,cy+sz*.139,sz*.404,sz*2.27)
      }
      const charm=(o,cx,cy,size,hop=0)=>{
        c.save();c.translate(cx,cy-hop*size*.081);c.rotate(hop*.11)
        c.shadowColor='#0e082bf0';c.shadowBlur=10;c.shadowOffsetY=5
        if(o.id==='double'){
          for(const side of [-1,1]){
            c.save();c.translate(side*size*.43,0);c.rotate(side*(.36+.09*hop));art('symbols/scatter',0,0,size*.81);c.restore()
          }
        }
        art('symbols/'+o.art,0,0,size*(1+.035*hop));c.restore()
      }
      if(selected){
        const o=selected,w=p?964:1230,h=p?1460:984,x=center-w/2,y=H/2-h/2,T=k=>y+h*k
        const mult=buy[o.id],cost=unit*mult,ok=cash+1e-8>=cost
        panel(c,x,y,w,h)
        label(o.name,center,T(.089),p?87:79,w*.8,o.tint)
        charm(o,center,T(.227),p?244:162)
        const lines=[o.a,o.b,o.detail]
        lines.forEach((line,i)=>label(line,center,T(.35+i*.052),p?44:39,w*.895,i===2?o.tint:paper))
        label('Feature return   20× to '+times(cfg.maxWinX)+' the base bet.',center,T(.512),p?38:34,w*.87,peach)
        adjust(center,T(.614),p?151:103)
        label(times(mult)+'   •   '+coin(cost)+' CREDITS',center,T(.736),p?60:54,w*.87,peach)
        const sub=ok?'Balance after cost   '+coin(cash-cost):'Short by '+coin(cost-cash)+' credits'
        label(sub,center,T(.797),p?43:35,w*.89,ok?paper:pink)
        button('cancel','BACK',center-w*.224,T(.9),w*.367,h*.097,()=>act('offer',null),'normal',true,p?48:43)
        button('confirm-buy',ok?'CONFIRM BUY':'LOW BALANCE',center+w*.201,T(.9),w*.425,h*.097,()=>act('buy',true),'hot',ok,p?48:43)
        c.restore();return
      }
      const top=p?121:86
      label('FEATURE BUYS',center,top,p?78:87,p?570:874,peach)
      button('cancel','CLOSE',p?929:1670,top,p?219:226,p?102:80,close,'normal',true,p?44:38)
      if(!p)label('BALANCE   '+coin(cash),316,top,39,472,mint)
      else label('BALANCE   '+coin(cash),center,222,47,905,mint)
      const boxes=offers.map((o,i)=>p?{x:center,y:469+i*411,w:978,h:375}:{x:center+(i-1)*548,y:494,w:492,h:656})
      const focus=TP.cardMotion(f,'offers',boxes)
      for(const {i,v,light,hop,sweep} of focus.sort((a,b)=>a.light-b.light)){
        const o=offers[i],b=boxes[i],{x,y,w,h}=b,cost=buy[o.id]*unit,ok=cash+1e-8>=cost
        const rise=ok?v:0,tone=o.tint,l=-w/2,t=-h/2
        const price=coin(cost),cta=ok?'BUY   •   '+price:'LOW BALANCE   •   '+price
        c.save();c.translate(x,y-rise*(p?4:10));c.rotate((i===1?1:-1)*.0105*rise)
        const z=1+rise*(p?.014:.027);c.scale(z,z)
        c.save()
        if(light&&ok){c.shadowBlur=26*light;c.shadowColor=tone}
        if(!p)f.draw('feature/buy_card',l,t,w,h)
        else rect(c,l,t,w,h,34,'#140c24',tone,6)
        c.restore()
        if(p||o.id!=='buy'){
          c.save()
          const ax=p?l+7:l+w*.054,ay=p?t+6:t+h*.04,aw=p?w*.35:w*.892,ah=p?h-12:h*.46
          c.beginPath();c.roundRect(ax,ay,aw,ah,p?28:11);c.clip()
          const sky=f.img('bg/bg_'+o.bg+'land')
          if(sky){
            const scale=Math.max(aw/sky.width,ah/sky.height)
            c.drawImage(sky,ax+(aw-sky.width*scale)/2,ay+(ah-sky.height*scale)/2,sky.width*scale,sky.height*scale)
          }
          const fade=p?c.createLinearGradient(ax,0,ax+aw,0):c.createLinearGradient(0,ay,0,ay+ah)
          fade.addColorStop(0,'#10091c22');fade.addColorStop(.55,'#10091c3c');fade.addColorStop(1,p?'#140c24':'#10091d')
          c.fillStyle=fade;c.fillRect(ax,ay,aw,ah);c.restore()
        }
        charm(o,p?l+173:0,p?-8:-185,p?201:181,ok?hop:0)
        const tx=p?160:0,limit=p?579:397
        label(o.name,tx,p?-126:-43,p?62:61,limit,tone)
        label(o.head,tx,p?-60:22,p?42:38,limit)
        label(o.pitch,tx,p?-7:70,p?37:34,limit)
        label(times(buy[o.id])+' BASE BET',tx,p?46:145,p?35:37,limit,tone)
        const bw=p?563:393,bh=p?88:94,by=p?116:232
        rect(c,tx-bw/2,by-bh/2+6,bw,bh,22,'#08051a')
        rect(c,tx-bw/2,by-bh/2,bw,bh,22,ok?['#106264','#974015','#982049'][i]:'#332647',ok?tone:'#80698a',5)
        label(cta,tx,by,p?49:46,bw-38,ok?paper:'#c9adc7')
        if(ok)TP.sheen(c,l+w*.046,t+h*.04,w*.908,h*.91,sweep)
        c.restore()
        if(ok)f.hit('pick-'+o.id,x,y,w,h,()=>act('offer',o.id))
      }
      adjust(center,p?1613:917,p?155:115)
      const caption=G.ante?'Boost resumes on your next regular spin.':'Choose one bonus, then confirm the price.'
      label(caption,center,p?1768:1016,p?43:37,p?980:1120,paper)
      if(p)label('ROUND LIMIT   '+times(cfg.maxWinX),center,1840,41,900,peach)
      else label('ROUND LIMIT   '+times(cfg.maxWinX),1582,917,38,480,peach)
      if(!p)label(G.ante?'BOOST ON':'BOOST OFF',331,917,39,490,G.ante?mint:paper)
      c.restore();return
    }
    if(G.menu==='auto'){
      const w=p?972:1190,h=p?1430:938,x=center-w/2,y=(H-h)/2
      const ty=q=>y+h*q
      panel(c,x,y,w,h)
      label('AUTOPLAY',center,ty(.091),p?80:74,w-105,mint)
      {
        const counts=cfg.autoplayCounts
        const chosen=counts[G.tab]??counts[0]
        label((G.ante?'BOOST':'BASE')+'   '+coin(price)+' PER ROUND',center,ty(.203),p?52:43,w-100,peach)
        label('Select a round count',center,ty(.295),p?49:42,w-100)
        counts.forEach((n,i)=>{
          const gap=(w-108)/counts.length
          button('count-'+n,n,x+54+gap*(i+.5),ty(.407),gap-16,h*.117,()=>{G.tab=i},n===chosen?'active':'normal',true,p?56:52)
        })
        label('Up to '+coin(chosen*price)+' demo credits',center,ty(.546),p?47:42,w-100,peach)
        label('Tap autoplay again to stop.',center,ty(.617),p?44:37,w-120)
        label('Stops on a bonus or low balance.',center,ty(.674),p?44:37,w-120)
        label(cash+1e-7>=price?'Balance  '+coin(cash):'Insufficient credits',center,ty(.744),p?43:36,w-120,cash+1e-7>=price?mint:pink)
        button('cancel','CANCEL',center-w*.224,ty(.868),w*.37,h*.105,close,'normal',true,p?49:40)
        button('confirm-auto','START '+chosen,center+w*.205,ty(.868),w*.41,h*.105,()=>act('auto',chosen),'hot',cash+1e-7>=price,p?49:40)
      }
      c.restore()
      return
    }
    const w=p?1000:1640,h=p?1780:994,x=(W-w)/2,y=(H-h)/2
    const L=x+46, R=x+w-46,A=R-L
    const titles=['GUIDE','BONUS','PAYS','LINES','TRY IT']
    const tab=titles[G.tab]?G.tab:0
    const top=y+(p?303:221), bottom=y+h-(p?208:149), body=bottom-top
    panel(c,x,y,w,h)
    label('BACKSPIN',center,y+(p?91:63),p?81:68,w*.49,peach)
    button('close','CLOSE',R-(p?105:89),y+(p?94:66),p?204:174,p?92:65,close,'normal',true,p?46:35)
    label('DEMO',L+(p?80:86),y+(p?94:66),p?47:37,p?154:163,pink)
    titles.forEach((s,i)=>{
      const gap=A/titles.length
      button('tab-'+i,s,L+gap*(i+.5),y+(p?222:156),gap-(p?11:18),p?106:75,()=>{G.tab=i},i===tab?'active':'normal',true,p?40:37)
    })
    function block(i,n,key,title,lines,tint){
      const rows=p?n:Math.ceil(n/2)
      const bh=body/rows,bw=p?A:A/2,l=L+(p?0:(i%2)*bw),r=top+(p?i:Math.floor(i/2))*bh
      const cx=l+bw/2+(p?47:52),limit=bw-(p?150:151)
      rect(c,l+5,r+6,bw-10,bh-12,26,'#1c102e','#523869',3)
      art(key,l+(p?72:65),r+bh*.5,p?122:105)
      const sz=p?40:32,ty=r+bh*.5-(lines.length*(p?47:36))/2-4
      label(title,cx,ty,p?48:40,limit,tint)
      lines.forEach((s,j)=>label(s,cx,ty+(p?56:43)+j*(p?47:36),sz,limit))
    }
    if(tab===0){
      block(0,6,'ui/kit/spin','SPIN',['Tap spin again for a quick stop.','Scratch rewinds a reel by one stop.','Only the final board pays.'],mint)
      block(1,6,'ui/kit/ante_on','BOOST  '+times(cfg.anteCost),['More record bonuses per spin.','Payouts use the base bet.','Current base bet  '+coin(base)],peach)
      block(2,6,'ui/kit/buyh','H   •   FEATURE BUYS',['Lost Tape  '+times(cfg.buyCosts.hidden)+'   •   Soundcheck  '+times(cfg.buyCosts.buy),'Double Drop  '+times(cfg.buyCosts.double)+'   •   Both sides','Choose one bonus, then confirm.'],peach)
      block(3,6,'ui/kit/auto','AUTOPLAY',['Pick a count, then press Start.','Tap autoplay again to stop.','Speed cycles normal, turbo and super.'],mint)
      block(4,6,'ui/kit/sound','AUDIO & REPLAY',['Speaker toggles music and effects.','Replay shows the last round again.','It never changes your balance.'],mint)
      block(5,6,'symbols/h1',times(cfg.maxWinX)+' ROUND CAP',['Includes every spin and playback.','Feature minimum is 20× the base bet.','Demo credits   •   RTP 96.40%'],peach)
    }else if(tab===1){
      block(0,6,'symbols/h1','THE FINAL PRESS',['Land five Gold Vinyl to press the master.','Spin or Boost only   •   1 in 40,000','WIN UP TO 5,000×'],peach)
      block(1,6,'symbols/scatter','SOUNDCHECK',['3 records start 8 spins. Reel 1 is saved.','The other reels save their first Wild.','Spun-in Wild odds exceed bought odds.'],peach)
      block(2,6,'symbols/wild','NEEDLE DROP',['Saved Wilds return on a fresh board.','A new left-to-right line joins them.','Empty reels use row 2 from the top.'],mint)
      block(3,6,'symbols/scatter','DOUBLE DROP',['4 records add a second board.','Wild rows flip. Empty reels use row 3.','The extra line runs right to left.'],peach)
      block(4,6,'symbols/wild','PRESS   •   5 SAVED WILDS',['8 spins, then both sides play.','Each new Wild adds ×2 to its reel.','Stamped values on a win add.'],mint)
      block(5,6,'symbols/hidden','LOST TAPE',['3 tapes lock. New tapes reset 3 respins.','At zero or a full board, add all tapes.',cfg.tapeValues.join(' / ')+'×'],peach)
    }else if(tab===2){
      const rows=Object.keys(cfg.pays)
      const step=(body-(p?212:122))/(rows.length+1)
      const cols=[.23,.493,.694,.892].map(k=>L+A*k)
      ;['SYMBOL','3','4','5'].forEach((a,i)=>label(a,cols[i],top+step/2,p?45:36,A*.17,peach))
      rows.forEach((k,i)=>{
        const cy=top+step*(i+1.5)
        if(i%2===0)rect(c,L,cy-step/2,A,step,13,'#190e2e')
        art('symbols/'+k,L+A*.073,cy,step*1.04)
        label(cfg.symbolLabels[k],L+A*.264,cy,p?41:32,A*.246,k==='wild'?mint:paper)
        cfg.pays[k].forEach((n,j)=>label(times(n),cols[j+1],cy,p?43:35,A*.185,j===2?peach:paper))
      })
      label('Base bet multiples   •   Round limit  '+times(cfg.maxWinX),center,bottom-(p?157:93),p?40:32,A,mint)
      label('Wild replaces paying symbols only.',center,bottom-(p?99:57),p?40:32,A)
      label('Records and tapes trigger features only.',center,bottom-(p?46:21),p?40:32,A)
    }else if(tab===3){
      const n=p?4:5, cw=A/n, rh=(body-(p?250:154))/Math.ceil(cfg.paylines.length/n)
      cfg.paylines.forEach((line,i)=>{
        const l=L+(i%n)*cw,t=top+Math.floor(i/n)*rh
        const dx=(cw-(p?70:97))/5,dy=(rh-(p?45:35))/4
        const cell=(j,k)=>[l+(p?52:70)+dx*(j+.5),t+(rh-4*dy)/2+dy*(k+.5)]
        rect(c,l+5,t+5,cw-10,rh-10,16,'#190e2e')
        label(i+1,l+(p?29:39),t+rh/2,p?33:32,p?39:51,peach)
        for(let j=0;j<5;j++)for(let k=0;k<4;k++){
          const [cx,cy]=cell(j,k)
          rect(c,cx-dx*.41,cy-dy*.41,dx*.82,dy*.82,5,line[j]===k?'#127679':'#39274c')
        }
        c.beginPath();line.forEach((k,j)=>j?c.lineTo(...cell(j,k)):c.moveTo(...cell(j,k)))
        c.strokeStyle=mint;c.lineWidth=6;c.lineJoin='round';c.lineCap='round';c.stroke()
      })
      const notes=['20 fixed lines pay left to right from reel 1.','Match 3 or more in a row. Only the best win per line pays.','A needle win on the same cells pays once.']
      notes.forEach((v,i)=>label(v,center,bottom-(p?185:111)+i*(p?69:43),p?40:33,A,i?paper:mint))
    }else{
      label('FEATURE SAMPLER',center,top+body*.06,p?60:47,A,mint)
      label('Previews do not change your balance.',center,top+body*.143,p?40:32,A-40)
      button('sample-press','THE FINAL PRESS   •   PREVIEW',center,top+body*.272,A*.95,body*.147,()=>act('showcase','press'),'hot',true,p?52:45)
      const items=[['scratch','SCRATCH','h2'],['bonus','SOUNDCHECK','scatter'],['double','DOUBLE DROP','wild'],['hidden','LOST TAPE','hidden'],['bigwin','BIG WIN','h3'],['max','MAX WIN','h1']]
      items.forEach(([kind,name,key],i)=>{
        const cols=p?2:3,dx=A/cols,dy=body*.613/(6/cols)
        const cx=L+dx*(i%cols+.5),cy=top+body*.381+dy*(Math.floor(i/cols)+.5)
        art('symbols/'+key,cx,cy-dy*.21,dy*.58)
        button('sample-'+kind,name,cx,cy+dy*.235,dx-35,dy*.39,()=>act('showcase',kind),'active',true,p?44:38)
      })
    }
    const foot=y+h-(p?112:82)
    const footer=[['sound',G.sound?'SOUND ON':'SOUND OFF',true],['replay','REPLAY',!!G.last],['reset','RESET CREDITS',true]]
    footer.forEach(([id,s,enabled],i)=>button(id,s,L+A*(i+.5)/3,foot,A/3-18,p?109:80,()=>act(id),'normal',enabled,p?43:36))
    c.restore()
  }
  TP.menu=menu
})(window.TP=window.TP||{})
