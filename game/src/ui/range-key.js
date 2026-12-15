import {line,poly,rect,ink,gold,paper} from '../render/vector.js'

export function rangeKey(g) {
  const {c,box,label,s,unit,skill}=g
  const walk=unit.moved?0:Math.max(1,unit.move-(unit.wet?1:0))
  box(685,606,295,54)
  for(let i=0;i<2;i++) {
    const x=715+i*131,y=633
    const color=i?'#ff7945':'#3cbdfa'
    poly(c,[x-15,y,x,y-9,x+15,y,x,y+9],color,paper,1.2)
    label(i?'RANGE '+skill.range:'MOVE '+walk,x+25,y+6,17,paper)
  }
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
