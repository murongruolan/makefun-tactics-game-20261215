import {poly,line,noise,grad} from './vector.js'
import {project,riser} from '../visuals/readable-isometric-grid-and-elevation.js'
import {trailingVines} from './cypress.js'

export function ramparts(c,s) {
  // Only the two viewer-facing edges need a foundation.
  for(const t of s.tiles) {
    if(t.p%9!==8 && t.p<63) continue
    const [x,b]=project(s,t.p),y=b+t.h*riser+8
    for(const d of [-1,1]) {
      if(d===1 && t.p%9!==8 || d===-1 && t.p<63) continue
      const h=139,wall=d<0?'#c69465':'#624e56'
      const slope=(u,v)=>[x+u*d,y+30-u*30/54+v]
      const face=(lo,hi,fill,l=0,r=54)=>poly(c,[...slope(l,lo),...slope(r,lo),
        ...slope(r,hi),...slope(l,hi)],fill)
      face(0,h,grad(c,y,h,wall,'#856d63','#355366'))
      for(let j=0;j<8;j++) {
        face(j*16,j*16+2,'#362e3e59')
        face(j*16,j*16+16,'#39273e40',j%2?16:34,j%2?18:36)
      }
      face(12,26,'#9f5037')
      face(15,18,'#f7b651')
      face(24,27,'#f7cb80')
      face(42,119,'#263244',13,35)
      face(46,115,'#3d414a',17,35)
      face(27,110,d<0?'#ba885c':'#796058',43,51)
      face(87,91,'#b99a72',43,51)
      face(42,46,'#f6c67e',42,52)
      if(d===-1 && !t.water && t.p%3===0)
        trailingVines(c,x-45,y+26,t.p)
    }
  }
}
