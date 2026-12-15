import {planAttack} from '../campaign/enemy-ai-tactical-planner-and-bosses.js'
import {command,pass} from '../core/commands.js'
import {record} from '../feel/miss-feedback-explains-cover-range-and-shadow.js'

// Resolve one decision at a time: replan after a step in case a trap or
// reaction changed which pieces are still on the board.
export function decision(s) {
  if(s.outcome) return
  const u=s.units[s.active]
  const plan=planAttack(s,u)
  if(plan && plan.p!==u.pos && command(s,plan.p)) return
  if(plan && plan.target!==null) {
    const v=s.units[plan.target]
    if(command(s,v.pos,plan.skill)) return
  }
  record(s,u.name+'   /   HOLDS GROUND')
  pass(s)
}

export function simulate(s) {
  // Twelve rounds, two decisions per unit, ten pieces at most. The cap
  // catches an invalid order spinning forever rather than declaring a win.
  for(let i=0;i<300 && !s.outcome;i++) {
    s.events=[]
    decision(s)
  }
  if(!s.outcome) throw Error('Unresolved fight: '+s.map.name)
  s.events=[]
  return s
}

export function threat(s,u) {
  if(!u.hp || u.done && u.team===s.phase) return null
  const plan=planAttack(s,u)
  if(!plan || plan.target===null) return null
  return {unit:s.units[plan.target],skill:u.skills[plan.skill],from:plan.p}
}
