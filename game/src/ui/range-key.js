import {poly,gold,paper} from '../render/vector.js'
import {hatch} from '../visuals/range-glass.js'

export function rangeKey(g) {
  const {c,box,label,s,unit,skill}=g
  const walk=unit.moved?0:Math.max(1,unit.move-(unit.wet?1:0))
  box(629,606,351,54)
  const entries=['MOVE '+walk,'RANGE '+skill.range,'THREAT']
  entries.forEach((text,i)=>{
    const x=[655,765,884][i],y=633
    const color=['#38bdf8','#fb923c','#492833'][i]
    poly(c,[x-14,y,x,y-8,x+14,y,x,y+8],color,i===2?'#ff8e83':paper,1.3)
    if(i===2) hatch(c,x,y,true)
    label(text,x+20,y+5,15,paper)
  })
  if(g.preview?.route) {
    // Include the cost of crossing fire, not just ending on it.
    const {steps,cost}=g.preview.route
    const risk=steps.reduce((n,p)=>n+(s.tiles[p].fire?3:0),0)
    const canal=steps.some(p=>s.tiles[p].water)
    const route='COST '+cost+' / '+walk
    const hazard=risk?'   BURN -'+risk:canal?'   SOAKED':''
    box(687,550,293,46)
    label(route+hazard,833,580,18,hazard?'#ff9579':gold,'center')
  }
  if(g.preview?.kind==='ignite') {
    box(687,550,293,46)
    label('IGNITE   /   3 AREA DMG',833,580,17,gold,'center')
  }
  if(!g.toast || g.time>g.toast.end) return
  c.save()
  c.font='bold 17px "Segoe UI",Arial'
  const w=c.measureText(g.toast.text).width+48
  box(507-w/2,106,w,43)
  label(g.toast.text,507,134,17,gold,'center')
  c.restore()
}
