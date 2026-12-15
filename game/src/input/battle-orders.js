import {command,endTurn,pass} from '../core/commands.js'
import {undoMove,select} from '../core/walk-and-undo.js'
import {locked} from '../feel/animation-queue.js'
import {hints} from '../ui/ability-icons.js'

function notify(g,text) {
  g.toast={text,end:g.time+1700}
}

export function order(g,action,n) {
  if(locked(g)) return
  const {s}=g,u=s.units[s.active]
  const skill=u.skills[g.slot]
  if(action==='slot') {
    if(!u.skills[n]) return
    if(u.cool[n]) return notify(g,'Resting: '+u.cool[n]+' rounds')
    g.slot=n
    g.hover=u.skills[n].range===0?u.pos:-1
    notify(g,hints[u.skills[n].effect]+'   /   Select a target')
    return
  }
  if(action==='undo') {
    if(!undoMove(s)) notify(g,'No uncommitted walk')
  } else if(action==='end') endTurn(s)
  else if(action==='wait') pass(s)
  else if(action==='cycle') {
    const list=g.ready(s)
    const next=list[(list.indexOf(u)+1)%list.length]
    select(s,next.id)
    g.hover=next.pos
  } else if(action==='unit') {
    if(!select(s,n)) {
      g.hover=s.units[n].pos
      return
    }
  } else if(action==='tile') {
    const v=g.at(s,n)
    if(v && !v.team && !skill.ally && !skill.ground) {
      if(!select(s,v.id)) notify(g,'Already acted this round')
    } else if(!command(s,n,g.slot)) {
      notify(g,'Invalid target or out of range')
      return
    } else g.toast=null
  }
  g.slot=0
}
