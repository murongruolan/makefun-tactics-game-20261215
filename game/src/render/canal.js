import {line,oval,grad,noise,poly} from './vector.js'
import {diamond,project} from '../visuals/readable-isometric-grid-and-elevation.js'

export function water(c,x,y,t,time) {
  diamond(c,x,y,1)
  c.fillStyle=grad(c,y-30,60,'#126681','#19bbc0','#7cf5d9')
  c.fill()
  const glint='#c2fff0'
  // A moving reflection runs along the near rim, separate from the
  // static dark contact shadow at the far edge of the channel.
  const shift=Math.sin(time*.002+t.p)*2
  line(c,[x-35,y+7+shift,x-4,y+25,x+14,y+18+shift],glint,1.5)
  oval(c,x-18,y-3,7+shift,3,null,'#cefff688',1)
  line(c,[x-49,y,x,y-27,x+49,y],'#135a79',4)
  for(let i=0;i<11;i++) {
    const u=x-22+noise(t.p*i+15)*42+Math.sin(i+time*.003)*4
    const v=y-14+noise(t.p+i)*27
    line(c,[u,v,u+7,v-2,u+12,v-1],i%3?'#75e3df':glint,1.7)
  }
}

export function falls(c,s,time) {
  for(const t of s.tiles) {
    if(!t.water || t.p<63 && t.p%9!==8) continue
    const [x,y]=project(s,t.p),d=t.p>=63?-1:1
    poly(c,[x,y+27,x+54*d,y-3,x+54*d,y+176,x,y+176],
      grad(c,y,180,'#7debdc','#1995af','#115e8900'))
    for(let i=0;i<14;i++) {
      const a=x+i*4*d,b=y+27-i*2.22+(time*.07+noise(i)*80)%85
      line(c,[a,b,a,b+noise(i+1)*58],'#b6fff884',2)
    }
  }
}
