import {facing} from '../rules/positioning-flanks-elevation-and-cover.js'
import {miss,makeDamage} from '../feel/miss-feedback-explains-cover-range-and-shadow.js'
import {secondary} from './strike-effects.js'
import {spill,ignite} from './oil-fire-and-conduction.js'
import {support} from './reaction-fire.js'

export function die(s) {
  // A seed lives on the battle, never on the renderer.
  s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0
  return 1+Math.floor(s.seed/42949672.96)
}

export function resolve(s,u,i,preview) {
  const skill=u.skills[i], {p,v,kind}=preview
  const fx=skill.effect
  s.events.push({type:'shot',from:u.pos,p,text:skill.name})
  if(p!==u.pos) u.face=facing(u.pos,p)
  u.cool[i]=skill.cooldown
  u.done=true
  if(kind==='ground') return spill(s,p)
  if(kind==='ignite') return ignite(s,p,makeDamage(s,u),u)
  if(kind==='assist') return support(s,u,v,fx)
  const roll=die(s)
  if(!u.team) s.stats.shots++
  if(roll>preview.hit) return miss(s,u,v,roll,preview,skill)
  const crit=die(s)<=preview.crit
  if(!u.team) {
    s.stats.hits++
    if(preview.high) s.stats.high++
    if(preview.flank) s.stats.flanks++
  }
  const damage=makeDamage(s,u)
  damage(v,crit?Math.ceil(preview.dmg*1.5):preview.dmg,crit?'CRITICAL':skill.name.toUpperCase())
  secondary(s,u,v,fx,damage)
}
