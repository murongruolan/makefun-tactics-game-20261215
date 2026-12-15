import {at,distance,paths} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {forecast} from '../rules/positioning-flanks-elevation-and-cover.js'
import {displacement} from '../rules/unit-abilities-combine-into-tactical-chains.js'

// Normal-hit forecast, including guaranteed secondary damage. Critical
// damage remains a separate probability rather than inflating the pill.
export function impactPreview(s,u,v,skill) {
  const fx=skill.effect
  const impact=['shove','hook'].includes(fx)?displacement(s,u,v,fx):null
  const tile=s.tiles[v.pos]
  const ignite=tile.oil && fx==='fire'?3:0
  const shock=(v.wet || tile.water) && fx==='shock'?4:0
  const burn=impact && impact.dest!==v.pos && s.tiles[impact.dest].fire?3:0
  const bonus=impact?impact.topple+impact.fall+impact.riposte+burn:ignite+shock
  const f=forecast(s,u,v,skill)
  const remaining=Math.max(0,v.hp-f.dmg-bonus)
  return {...f,impact,bonus,remaining,lethal:remaining===0}
}

export function inspect(s,u,p,skill) {
  const v=at(s,p), tile=s.tiles[p]
  if(!tile || !u || u.done) return null
  const range=distance(u.pos,p)
  if(!v && tile.oil && skill.effect==='fire' && range<=skill.range)
    return {kind:'ignite',p}
  if(!v && !u.moved && !skill.ground) {
    const route=paths(s,u).get(p)
    if(!route) return null
    const targets=s.units.filter(a=>a.hp && a.team!==u.team && distance(p,a.pos)<=u.skills[0].range)
    targets.sort((a,b)=>a.hp-b.hp)
    const next=targets[0]
    const shot=next && forecast(s,u,next,u.skills[0],p)
    return {kind:'move',p,route,next,shot}
  }
  if(range>skill.range || tile.solid) return null
  if(skill.ground) return {kind:'ground',p}
  if(!v) return null
  if(skill.ally) {
    if(v.team!==u.team && skill.effect!=='swap') return null
    if(v===u && skill.effect==='swap') return null
    return {kind:'assist',p,v}
  }
  if(v.team===u.team) return null
  return {kind:'attack',p,v,...impactPreview(s,u,v,skill)}
}
