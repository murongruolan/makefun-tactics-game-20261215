import {distance} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {makeDamage,record} from '../feel/miss-feedback-explains-cover-range-and-shadow.js'

export function enter(s,v,swapped=false) {
  // Spend a sentry once, even if a long route crosses its range twice.
  const t=s.tiles[v.pos]
  if(t.water) v.wet=2
  if(t.fire) makeDamage(s,s.units[t.owner])(v,3,'BURN')
  for(const a of s.units) {
    if(!v.hp || !a.watch || !a.hp || a.team===v.team || distance(a.pos,v.pos)>5) continue
    a.watch=false
    s.events.push({type:'shot',from:a.pos,p:v.pos,text:'OVERWATCH'})
    makeDamage(s,a)(v,6,swapped?'SWAP REACTION':'OVERWATCH')
    if(swapped) s.stats.combos++
  }
}

export function support(s,u,v,effect) {
  switch(effect) {
    case 'swap':
      [u.pos,v.pos]=[v.pos,u.pos]
      enter(s,v,true)
      enter(s,u,true)
      break
    case 'watch': u.watch=true; break
    case 'heal':
      v.hp=Math.min(v.max,v.hp+7)
      v.wet=0
      v.stun=false
      break
    case 'guard': v.guard=true; break
    case 'rally':
      for(const a of s.units) {
        if(a.team===u.team && distance(a.pos,u.pos)<=3) a.boost=2
      }
      break
  }
  record(s,u.name+'   /   '+effect.toUpperCase()+'   /   '+v.name,'gold')
}
