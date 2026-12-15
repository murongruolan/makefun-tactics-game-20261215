import {intent} from '../ai/execute-plan.js'
import {inRange} from '../rules/sundial-order.js'
import {project} from '../visuals/citadel-projection.js'
import {line,poly} from './vector.js'

// The chips, firing lanes and arrows describe the same projected orders.
// Retain only IDs and cells: undo can replace every live piece at once.
export function readOrders(g) {
  const {s}=g
  if(g.anim || s.phase || s.outcome) return null
  const key=JSON.stringify([s.map.index,s.round,s.units,s.stats,s.tiles])
  if(key===g.orders?.key) return g.orders
  const plans=new Map(),danger=new Set()
  for(const u of s.units) {
    if(!u.team || !u.hp) continue
    const plan=intent(s,u)
    plans.set(u.id,plan)
    if(plan.target===undefined) continue
    plan.path=bow(s,u,s.units[plan.target])
    const art=u.skills[u.awake?1:0]
    for(const t of inRange(s,plan.from,art.range))
      if(!t.solid && t.p!==plan.from) danger.add(t.p)
  }
  return {key,plans,danger}
}

// Sample a shallow bow on either side of the line of fire. Prefer the
// route that leaves more of the trace visible between intervening pieces.
function bow(s,u,v) {
  const [x,y]=project(s,u.pos),[a,b]=project(s,v.pos)
  const dx=a-x,dy=b-y,d=Math.hypot(dx,dy)
  const blocks=s.units.filter(w=>w.hp).map(w=>project(s,w.pos))
  // At long range a brief dip behind a pillar keeps the field legible.
  // At arm's length it could swallow the entire arrow.
  if(d<120) for(const t of s.tiles) if(t.solid) blocks.push(project(s,t.p))
  let best=Infinity,points
  for(const k of [1,-1,1.7,-1.7,.32,-.32]) {
    const bend=Math.max(29,Math.min(52,d*.2))*k
    const path=[]
    let score=Math.abs(k)===1?0:2
    for(let j=0;j<=36;j++) {
      const f=j/36,h=4*f*(1-f)*bend/d
      const px=x+dx*f-dy*h,py=y+dy*f+dx*h+3
      if(Math.hypot(px-x,(py-y)*1.7)<31 || Math.hypot(px-a,(py-b)*1.7)<39) continue
      for(const [cx,cy] of blocks) {
        if(Math.abs(px-cx)<33 && py<cy+14 && py>cy-81)
          score+=f>.72?4:1
      }
      path.push(px,py)
    }
    if(path.length>=6 && score<best) {
      best=score
      points=path
    }
  }
  return points
}

export function intentArrows(g) {
  const {orders,c,preview}=g
  g.traces=[]
  if(!orders) return
  for(const [id,plan] of orders.plans) {
    // A kill or forced displacement invalidates that foe's projected line.
    if(preview?.v?.id===id && (preview.lethal || preview.impact)) continue
    if(preview?.impact?.pillar!=null && plan.target===g.unit.id) continue
    const path=plan.path
    if(!path) continue
    g.traces.push(path)
    const [a,b,x,y]=path.slice(-4)
    c.save()
    c.lineCap='round'
    c.setLineDash([7,6])
    line(c,path,'#fff0bfdb',4.6)
    line(c,path,'#bc1e35',2.6)
    c.setLineDash([])
    c.translate(x,y)
    c.rotate(Math.atan2(y-b,x-a))
    poly(c,[4,0,-11,-7,-8,0,-11,7],'#b7102e','#fff1bf',1.6)
    c.restore()
  }
}
