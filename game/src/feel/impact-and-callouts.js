import {flight} from '../render/trajectory.js'
import {project} from '../visuals/readable-isometric-grid-and-elevation.js'
import {oval,rect,line,noise,ink,gold,paper} from '../render/vector.js'

export function feedback(g) {
  const {c,s,label,anim:e}=g
  if(e?.type==='phase') {
    c.save()
    c.globalAlpha=Math.min(1,e.f*6,(1-e.f)*6)
    rect(c,0,336,1280,95,'#0d2037ee')
    line(c,[0,338,1280,338],gold,2)
    line(c,[0,428,1280,428],gold,2)
    label(e.text,640,397,39,s.phase?'#ff9472':gold,'center',true)
    c.restore()
  }
  if(s.lastMiss && g.time<g.missUntil) {
    const parts=s.lastMiss.text.split('  ·  ')
    g.box(16,551,408,110)
    label(parts[0],36,586,25,'#ff9479')
    const penalties=parts.slice(1).join('  /  ')||'AIM ROLL FAILED'
    label(penalties,36,613,penalties.length>38?13:16,paper)
    label('TIP: '+s.lastMiss.tip,36,640,15,gold)
  }
  if(!e || e.p===undefined) return
  const [x,y]=project(s,e.p),t=e.f
  if(e.type==='shot') {
    for(let i=0;i<9;i++) {
      const [a,b]=flight(s,e.from,e.p,Math.max(0,t-i*.018))
      oval(c,a,b,8-i*.8,8-i*.8,i?'#ff991f99':'#fffecd')
    }
  }
  if(e.type==='hit') {
    for(let i=0;i<26;i++) {
      const a=x+(noise(i)-.5)*150*t
      const b=y-13-noise(i+3)*180*t+140*t*t
      const r=(1-t)*6
      rect(c,a,b,r,r,i%3?'#ffc54f':'#81502c')
    }
    c.font='bold 22px Arial'
    c.textAlign='center'
    c.lineWidth=5
    c.strokeStyle=ink
    c.strokeText(e.text,x,y-50-31*t)
    label(e.text,x,y-50-31*t,22,'#fff3b5','center')
  }
}
