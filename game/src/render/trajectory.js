import {line,oval,poly,ink,gold} from './vector.js'
import {project,diamond} from '../visuals/citadel-projection.js'
import {chainArc} from './topple-trace.js'

export function flight(s,from,to,f) {
  const [x,y]=project(s,from),[a,b]=project(s,to)
  const height=Math.min(98,Math.hypot(a-x,b-y)*.34)
  return [x+(a-x)*f,y+(b-y)*f-33-height*4*f*(1-f)]
}

export function plotTrail(g) {
  const {c,s,preview:v,unit}=g
  if(v?.kind!=='move') return
  const pts=[unit.pos,...v.route.steps].map(p=>project(s,p))
  line(c,pts.flat(),ink,6)
  line(c,pts.flat(),'#9dffff',3)
  for(const [x,y] of pts.slice(1)) oval(c,x,y,5,4,'white','#095483',2)
}

export function trajectory(g) {
  const {c,s,preview:v,unit}=g
  if(!v || v.kind==='move' || v.p===unit.pos) return
  if(v.impact?.pillar!=null) return chainArc(g)
  const color=v.kind==='assist'?'#88ffdf':'#ffdd64'
  const path=[]
  for(let j=0;j<=40;j++) path.push(...flight(s,unit.pos,v.p,j/40))
  c.save()
  line(c,path,'#552e297a',6)
  line(c,path,color,3)
  c.setLineDash([4,9])
  c.lineDashOffset=-g.time*.018
  line(c,path,'#fffced',3)
  c.restore()
  if(!v.impact) return
  const {pillar,dest}=v.impact
  const [x,y]=project(s,pillar??dest)
  const [a,b]=project(s,v.p)
  if(x===a && b===y) return
  c.save()
  c.translate(x,y)
  c.rotate(Math.atan2(y-b,x-a))
  const d=Math.hypot(x-a,y-b)
  poly(c,[-d+15,-4,-15,-4,-15,-11,0,0,-15,11,-15,4,-d+15,4],'#ff8c3e',ink,2)
  c.restore()
}
