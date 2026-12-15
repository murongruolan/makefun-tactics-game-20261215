import {inspect} from '../feel/move-and-attack-damage-hit-preview.js'
import {nextPhase,ready,settle} from '../feel/clean-turn-order-and-phase-resolution.js'
import {resolve} from './attack-resolution.js'
import {walk} from './walk-and-undo.js'

export function advance(s) {
  if(settle(s)) return
  const actors=ready(s)
  if(!actors.length) nextPhase(s)
  else if(!actors.some(u=>u.id===s.active)) s.active=actors[0].id
}

export function command(s,p,i=0) {
  const u=s.units[s.active]
  // Both computer orders and pointer orders use this same validation.
  // In particular no cooldown, log entry or die roll is spent on a rejection.
  if(s.outcome || u.done || u.team!==s.phase || !u.hp || !u.skills[i] || u.cool[i]) return false
  const preview=inspect(s,u,p,u.skills[i])
  if(!preview) return false
  if(preview.kind==='move') walk(s,u,preview.route)
  else {
    s.undo=null
    resolve(s,u,i,preview)
  }
  advance(s)
  return true
}

export function pass(s) {
  if(s.outcome) return
  const u=s.units[s.active]
  u.done=true
  u.guard=true
  s.undo=null
  advance(s)
}

export function endTurn(s) {
  if(s.outcome || s.phase) return
  for(const u of ready(s)) {
    u.done=true
    u.guard=true
  }
  nextPhase(s)
}
