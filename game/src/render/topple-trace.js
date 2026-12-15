import {project} from '../visuals/citadel-projection.js'
import {adjacent} from '../rules/sundial-order.js'
import {gold,ink,oval,line,poly} from './vector.js'

const edge='#723213',light='#ffed81'

// Lay the shock wave beneath the pieces, with a flare on each affected cell.
export function shockWave(g) {
  const {s,c,preview}=g
  const p=preview?.impact?.pillar
  if(p==null) return
  const [x,y]=project(s,p)
  c.save()
  oval(c,x,y,76,42,'#ffb50026',edge,6)
  oval(c,x,y,76,42,null,'#ff9e14',4.5)
  c.setLineDash([9,7])
  oval(c,x,y,76,42,null,light,3.5)
  c.setLineDash([])
  for(const q of adjacent(s,p)) {
    const [a,b]=project(s,q)
    c.save()
    c.translate(a,b)
    c.rotate(Math.atan2(b-y,a-x))
    poly(c,[12,0,-5,-8,-1,0,-5,8],light,edge,1.8)
    c.restore()
  }
  c.restore()
}

// Keep both segments at boot level so the silhouettes stay readable.
export function chainArc(g) {
  const {s,c,unit,preview:v}=g
  const points=[unit.pos,v.p,v.impact.pillar].map(p=>project(s,p))
  for(let i=1;i<points.length;i++) {
    const [x,y]=points[i-1],[a,b]=points[i]
    const path=[]
    for(let j=0;j<=20;j++) {
      const f=j/20
      path.push(x+(a-x)*f,y+(b-y)*f+6+59*f*(1-f))
    }
    c.save()
    line(c,path,'#532720',8)
    line(c,path,'#e3710c',5)
    c.setLineDash([8,6])
    line(c,path,'#fff690',4.5)
    c.setLineDash([])
    c.translate(a,b+6)
    c.rotate(Math.atan2(b-y-42,a-x))
    poly(c,[1,0,-16,-9,-13,0,-16,9],light,'#532720',2)
    c.restore()
  }
}

export function chainLabels(g,occupied) {
  const {s,c,unit,preview:v,label}=g
  if(v?.impact?.pillar==null) return
  const [x,y]=project(s,unit.pos),[a,b]=project(s,v.impact.pillar)
  function step(n,text,w,ox,oy,dx,dy) {
    for(const [u,k] of [[dx,dy],[0,dy+29],[-dx,dy],[dx,-dy-51],[0,-dy-81]]) {
      const cx=Math.max(12+w/2,Math.min(977-w/2,ox+u)),cy=oy+k
      if(cy<116 || cy>586 || cx-w/2<430 && cy>530 || cx-w/2<260 && cy<262) continue
      if(occupied.some(r=>Math.abs(r.x-cx)<(r.w+w)/2+4 && cy<r.b+18 && cy>r.y-18)) continue
      occupied.push({x:cx,y:cy-15,b:cy+15,w})
      const l=cx-w/2
      c.beginPath()
      c.roundRect(l,cy-14,w,28,14)
      c.fillStyle=ink
      c.fill()
      c.strokeStyle=gold
      c.lineWidth=2
      c.stroke()
      oval(c,l+15,cy,10,10,gold)
      label(n,l+15,cy+5,14,ink,'center')
      label(text,l+31,cy+5,14,light)
      return
    }
  }
  step(1,g.skill.effect==='hook'?'PULL':'SHOVE',91,x,y,Math.sign(x-a)*36,54)
  step(2,'TOPPLE +'+v.impact.topple+' AOE',151,a,b,0,67)
}
