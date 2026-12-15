import {oval,poly,grad,line,noise} from './vector.js'

export function hazards(c,t,x,y,time) {
  if(t.oil) {
    for(let n=0;n<5;n++) {
      const a=x+noise(n)*32-16,b=y+noise(n+7)*14-6
      oval(c,a,b,17,7,'#422e3d','#a95819')
      line(c,[a-6,b-3,a,b-4,a+4,b-3],'#bf7a3b',1.5)
    }
  }
  if(!t.fire) return
  // A dark iron bowl silhouettes the fuel bed against pale stone and
  // separates a burning position from an orange attack-range square.
  poly(c,[x-30,y,x-19,y+10,x,y+14,x+19,y+10,x+30,y],
    '#692b28','#52252b',2)
  for(const d of [-1,1]) {
    line(c,[x+d*6,y+13,x+d*16,y+15],'#ffcb51',3)
    line(c,[x+d*17,y+9,x+d*25,y+6],'#f69339',2)
  }
  oval(c,x,y,33,14,'#9a3420')
  const bloom=c.createRadialGradient(x,y-20,3,x,y-20,50)
  bloom.addColorStop(0,'#ffce26')
  bloom.addColorStop(1,'#ff370000')
  oval(c,x,y-20,50,50,bloom)
  for(let n=0;n<9;n++) {
    const a=x-26+6*n,b=y+n%3*3
    const h=20+12*Math.sin(n+time*.008)+Math.sin(n*.39)*19
    const red=grad(c,b-h,h,'#ffde32','#ff5b09','#c22714')
    poly(c,[a-6,b,a-10,b-h*.5,a-5,b-h*.4,a+3,b-h,a+4,b-h*.7,a+9,b-6,a+3,b+4],red)
    poly(c,[a-4,b,a+3,b-h*.6,a+5,b-4,a,b+1],'#fff99c')
    oval(c,a+4,b-h-8,1.6,2.8,'#ffdf59')
  }
}
