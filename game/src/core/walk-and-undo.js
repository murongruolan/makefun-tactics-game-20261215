import {
  facing,
} from '../rules/high-ground-and-flanks.js'
import {enter} from './reaction-fire.js'
import {vantage} from '../rules/shadow-clock.js'
import {
  record,
} from '../feel/miss-readout.js'

export function walk(s,u,route) {
  // Resolve entry hazards one cell at a time.
  // Undo restores the whole deterministic action, including reactions and traps.
  if(!u.team) s.undo=structuredClone({...s,undo:null,events:[],medals:[]})
  u.moved=true
  for(const p of route.steps) {
    const from=u.pos
    u.face=facing(from,p)
    u.pos=p
    s.events.push({type:'step',from,p,id:u.id})
    enter(s,u)
    if(!u.hp) break
  }
  record(s,u.name+'   /   MOVE '+route.cost+'   /   '+vantage(s.tiles[u.pos]))
}

export function undoMove(s) {
  // A completed action closes the undo window. Retaining the live medals
  // reference keeps campaign progress separate from tactical snapshots.
  if(!s.undo || s.phase || s.outcome) return false
  const medals=s.medals
  Object.assign(s,s.undo)
  s.medals=medals
  record(s,'MOVE UNDONE')
  return true
}

export function select(s,id) {
  const u=s.units[id]
  if(!u || u.done || !u.hp || u.team!==s.phase || s.outcome) return false
  if(s.undo && s.active!==id) s.undo=null
  s.active=id
  return true
}
