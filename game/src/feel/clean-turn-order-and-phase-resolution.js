import {initiative} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {sunlight} from '../rules/terrain-elevation-pillars-and-sun-shadows.js'

export function ready(s) {
  return initiative(s).filter(u=>u.team===s.phase && !u.done)
}

export function settle(s) {
  const living=initiative(s)
  const win=living.every(u=>!u.team)
  if(win || living.every(u=>u.team) || s.round>12) {
    s.outcome=win?'VICTORY':'DEFEAT'
    s.stars=win?1+Number(s.round<=s.map.par)+Number(living.length===4):0
    s.undo=null
    return true
  }
  return false
}

export function nextPhase(s) {
  // Status durations count activations of their owner. The sundial and
  // burning terrain, in contrast, advance once per complete round.
  s.undo=null
  s.phase=1-s.phase
  if(!s.phase) {
    s.round++
    sunlight(s)
    for(const t of s.tiles) if(t.fire) t.fire--
  }
  if(settle(s)) return
  for(const u of initiative(s)) {
    if(u.team!==s.phase) continue
    u.done=u.moved=u.watch=u.guard=false
    if(u.wet) u.wet--
    if(u.boost) u.boost--
    if(u.stun) {
      u.moved=true
      u.stun=false
    }
    u.cool=u.cool.map(n=>Math.max(0,n-1))
  }
  s.active=ready(s)[0].id
  s.events.push({type:'phase',text:s.phase?'ENEMY PHASE':'PLAYER PHASE'})
}
