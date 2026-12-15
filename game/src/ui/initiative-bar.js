import {rect,poly,grad,ink,gold,paper,line,oval} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'

export function timeline(g) {
  const {c,s,label,portrait,unit}=g
  rect(c,0,0,1280,93,grad(c,0,93,'#243d50','#10243b'))
  line(c,[0,91,1280,91],gold,3)
  line(c,[0,86,1280,86],'#85683d',1)
  sun(c,43,44,34)
  label('SUNDIAL',85,39,29,gold,'left',true)
  label('C I T A D E L',86,67,19,paper)
  line(c,[258,12,258,76],'#b39462',2)
  label('TURN',281,38,18,paper)
  label('ORDER',281,61,18,gold)
  const order=g.initiative(s).sort((a,b)=>{
    const score=v=>v===unit?-1:(v.team===s.phase?0:2)+(v.done?1:0)
    return score(a)-score(b)
  })
  const step=Math.min(78,645/order.length)
  order.forEach((u,i)=>{
    const x=391+i*step,r=u===unit?30:24
    if(i) poly(c,[x-step/2-3,41,x-step/2+3,46,x-step/2-3,51],'#9c8f74')
    c.save()
    if(u.done && u.team===s.phase) c.globalAlpha=.44
    portrait(u,x,42,r,u===unit)
    g.zone('unit:'+u.id,x-r,11,r*2,65)
    c.restore()
  })
  line(c,[1017,10,1017,77],'#a67f52',2)
  label('ROUND  '+String(s.round).padStart(2,'0')+' / 12',1149,36,22,paper,'center')
  label(s.phase?'ENEMY PHASE':'PLAYER PHASE',1149,67,22,s.phase?'#ff816e':'#70e0ff','center')
}
