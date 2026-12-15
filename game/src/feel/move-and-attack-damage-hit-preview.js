import {at,distance,paths} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {forecast} from '../rules/positioning-flanks-elevation-and-cover.js'
import {displacement} from '../rules/unit-abilities-combine-into-tactical-chains.js'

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
  const impact=['shove','hook'].includes(skill.effect)?displacement(s,u,v,skill.effect):null
  return {kind:'attack',p,v,impact,...forecast(s,u,v,skill)}
}
