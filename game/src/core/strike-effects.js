import {distance,adjacent,at} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {facing} from '../rules/positioning-flanks-elevation-and-cover.js'
import {knock} from '../rules/unit-abilities-combine-into-tactical-chains.js'
import {ignite,arc} from './oil-fire-and-conduction.js'
import {enter} from './reaction-fire.js'

export function secondary(s,u,v,fx,damage) {
  // Use the original impact square for line and splash, even after a
  // lethal primary strike has removed the target from occupancy checks.
  const p=v.pos
  if(fx==='shove' || fx==='hook') {
    knock(s,u,v,fx,damage)
    if(v.hp && p!==v.pos) enter(s,v)
  }
  if(fx==='pin') v.stun=true
  if(fx==='fire') ignite(s,p,damage,u)
  if(fx==='shock') arc(s,u,v,damage)
  if(fx==='blast' || fx==='sweep') {
    for(const a of s.units) {
      const near=fx==='blast'?distance(a.pos,p)===1:distance(a.pos,u.pos)<=2
      if(a!==v && a.team!==u.team && near) damage(a,4,fx.toUpperCase())
    }
  }
  if(fx==='pierce') {
    const b=at(s,p+facing(u.pos,p))
    if(b && b.team!==u.team && distance(p,b.pos)===1) damage(b,5,'PIERCE')
  }
  if(fx==='leap') {
    const q=adjacent(s,p).find(j=>!at(s,j) && !s.tiles[j].solid)
    if(q!==undefined) {
      u.pos=q
      enter(s,u)
    }
  }
}
