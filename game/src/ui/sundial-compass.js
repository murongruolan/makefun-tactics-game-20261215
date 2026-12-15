import {sunPhase,inShadow} from '../rules/terrain-elevation-pillars-and-sun-shadows.js'
import {line,oval,poly,gold,ink,paper} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'
import {project,diamond} from '../visuals/readable-isometric-grid-and-elevation.js'

export function shadowMarks(g) {
  const {s,c}=g
  const next=sunPhase(s,1)
  for(const t of s.tiles) {
    if(t.solid || !inShadow(t.p,next.hour)) continue
    const [x,y]=project(s,t.p)
    diamond(c,x,y,10)
    c.fillStyle='#17264a65'
    c.fill()
    c.strokeStyle='#abffff'
    c.lineWidth=2
    c.stroke()
  }
}

export function compass(g) {
  const {c,label,box,s}=g
  const now=sunPhase(s),next=sunPhase(s,1)
  box(15,107,239,87)
  c.save()
  c.translate(60,150)
  oval(c,0,0,33,33,'#5e422e',gold,2)
  oval(c,0,0,28,28,ink,'#c48837',2)
  for(let i=0;i<24;i++) {
    line(c,[0,-26,0,i%4?-23:-20],gold,i%4?1:2)
    c.rotate(Math.PI/12)
  }
  c.rotate(now.phase*Math.PI/3)
  poly(c,[25,0,-12,-7,-7,0,-12,7],'#f8af36',gold,1.2)
  sun(c,0,0,14)
  c.rotate(Math.PI/3)
  poly(c,[31,0,24,-4,24,4],'#8bf5ff')
  c.restore()
  label('SUN: '+now.name,103,142,16,gold)
  label('NEXT: '+next.name,103,170,15,paper)
  if(g.showShift || g.hoverButton==='dial') {
    const p=g.hover<0?g.unit.pos:g.hover
    box(16,203,230,43)
    const cell=String.fromCharCode(65+p%9)+(Math.floor(p/9)+1)
    label(cell+'  NEXT: '+(inShadow(p,next.hour)?'SHADE':'SUN'),131,231,16,paper,'center')
  }
  g.zone('dial',15,107,239,87)
}
