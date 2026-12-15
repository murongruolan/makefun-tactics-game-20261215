import {poly,line,grad,noise} from './vector.js'
import {diamond,rx,ry,riser} from '../visuals/citadel-projection.js'

export function slab(c,x,y,t,dusk) {
  // Extrude upward from the sea-level course.
  const z=20+t.h*riser
  for(const side of [-1,1]) {
    const a=side*rx,b=y+ry
    const face=side<0?(t.h?'#be7444':'#d48d57'):(t.h?'#704237':'#80544a')
    poly(c,[x,b,x+a,y,x+a,y+z,x,b+z],face,'#684942')
    for(let i=6;i<z;i+=15) {
      line(c,[x,b+i,x+a,y+i],side<0?'#af7056':'#624753',2)
      const d=i%2?.25:.68
      line(c,[x+a*d,b+i-ry*d,x+a*d,b+i-ry*d+11],'#744d4777',2)
    }
    if(t.h) {
      // A projecting lip, dark undercut and a course of stone dentils.
      line(c,[x,b+7,x+a,y+7],'#703d30',4)
      line(c,[x,b+3,x+a,y+3],side<0?'#ffe2a0':'#e8ab6b',4)
      line(c,[x,b+10,x+a,y+10],side<0?'#f5b969':'#b37351',1.5)
      for(let k=1;k<=5;k++) {
        const u=x+a*k/6,v=b-ry*k/6
        line(c,[u,v+5,u,v+8],side<0?'#ffc983':'#cf8e59',3)
      }
    } else line(c,[x,b+4,x+a,y+4],side<0?'#ffe2a0':'#c68d67',4)
  }
  diamond(c,x,y)
  const sun=dusk?['#dc814c','#f29d55','#ffbd69']:['#f0c88d','#f8d7a3','#ffe7b7']
  const shade=dusk?['#765260','#936565','#ad7063']:['#89929e','#9b9ea8','#adb1b6']
  c.fillStyle=t.shade?shade[t.h]:t.grass?'#acb875':sun[t.h]
  c.fill()
  c.strokeStyle='#886448'
  c.lineWidth=1.6
  c.stroke()
  line(c,[x-rx+3,y,x,y-ry+2,x+rx-3,y],t.h?'#fff8d4':'#fff8cfbd',t.h?3:2)
  line(c,[x-rx+2,y,x,y+ry-1,x+rx-2,y],t.h?'#ffe6a4':'#ad754857',2)
  if(t.h===2) {
    diamond(c,x,y,7)
    c.strokeStyle='#b176374f'
    c.lineWidth=1.3
    c.stroke()
  }
  for(let k=0;k<9;k++) {
    const a=x+noise(t.p*39+k)*54-27,b=y+noise(t.p*66+k)*23-12
    line(c,[a,b,a+3+k%4,b+2],k%3?'#99552926':'#ffffff57',1.3)
  }
}
