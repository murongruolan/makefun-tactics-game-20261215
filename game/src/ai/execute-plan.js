import {planAttack} from '../campaign/enemy-ai-tactical-planner-and-bosses.js'
import {command,pass} from '../core/commands.js'
import {record} from '../feel/miss-feedback-explains-cover-range-and-shadow.js'
import {forecast} from '../rules/positioning-flanks-elevation-and-cover.js'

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

// Predict the next activation, not the spent movement left over from
// the last enemy phase. No die rolls or writes to the live board.
export function intent(s,u) {
  const actor=s.phase?u:{...u,done:false,moved:!!u.stun,
    wet:Math.max(0,u.wet-1),cool:u.cool.map(n=>Math.max(0,n-1))}
  const order=threat(s,actor)
  if(!order) return {caption:'GUARD'}
  const {unit,skill,from}=order
  const {dmg}=forecast(s,actor,unit,skill,from)
  const verb={fire:'IGNITE',hook:'PULL',shove:'PUSH',pin:'PIN',blast:'BLAST',shock:'ARC'}
  const caption=(verb[skill.effect]||'ATK')+' '+dmg
  return {caption,target:unit.id,from,dmg}
}
