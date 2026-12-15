import {distance,adjacent,at} from '../rules/grid-units-moves-ranges-and-turn-order.js'

export function strip(s,p) {
  // Pick a complete run even when the flask lands against a parapet.
  const row=Math.floor(p/9)*9
  const start=Math.min(row+6,Math.max(row,p-1))
  return s.tiles.slice(start,start+3).filter(t=>!t.water && !t.solid)
}

export function spill(s,p) {
  for(const t of strip(s,p)) t.oil=true
}

export function ignite(s,p,damage,u) {
  // Flood only the connected slick. Clearing a token on the way in
  // prevents loops where two strips touch in more than one place.
  const queue=[p]
  let count=0
  while(queue.length) {
    const q=queue.shift(), t=s.tiles[q]
    if(!t.oil) continue
    t.fire=3
    t.owner=u.id
    t.oil=false
    count++
    const v=at(s,q)
    if(v) damage(v,3,'IGNITE')
    queue.push(...adjacent(s,q))
  }
  if(count && !u.team) s.stats.combos++
  if(!count && !s.tiles[p].water) Object.assign(s.tiles[p],{fire:2,owner:u.id})
}

export function arc(s,u,v,damage) {
  // Wetness lingers for one full turn after leaving the canal. Charge
  // radiates from the target, so the caster can stand safely nearby.
  if(!v.wet && !s.tiles[v.pos].water) return
  if(!u.team) s.stats.combos++
  for(const a of s.units) {
    if(a.hp && a.team!==u.team && distance(a.pos,v.pos)<=2)
      damage(a,4,'CONDUCT')
  }
}
