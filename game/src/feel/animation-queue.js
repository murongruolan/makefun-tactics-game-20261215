import {project} from '../visuals/readable-isometric-grid-and-elevation.js'

const duration={step:165,shot:340,hit:520,phase:790,miss:1450}

export function updateQueue(g) {
  // Rules settle synchronously so headless play and live play agree.
  // Visual time is separate: while an interrupt is playing, pin the
  // walker at the start of the next queued step instead of showing it
  // on the logical destination. Pausing the field guide freezes this
  // clock and therefore never skips a phase announcement.
  const {s,time}=g
  if(g.anim && time>=g.anim.end) g.anim=null
  g.walker=null
  if(!g.anim && s.events.length) {
    const e=s.events.shift()
    const ms=duration[e.type]
    g.anim={...e,start:time,end:time+ms}
    g.audio.play(e.type)
    if(e.type==='miss') g.missUntil=time+3900
  }
  const e=g.anim
  if(!e) return
  const f=(time-e.start)/(e.end-e.start)
  e.f=f
  const step=e.type==='step'?e:s.events.find(a=>a.type==='step')
  if(step) {
    const [x,y]=project(s,step.from), [a,b]=project(s,step.p)
    const t=step===e?f:0
    g.walker={id:step.id,x:x+(a-x)*t,y:y+(b-y)*t-Math.sin(Math.PI*t)*8}
  }
}

export function locked(g) {
  return !!(g.anim || g.s.events.length || g.s.phase || g.s.outcome)
}
