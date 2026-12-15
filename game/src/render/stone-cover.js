import {poly,line,noise} from './vector.js'

export function cover(c,x,y,t) {
  // The rear edge stays clear of the health bar and selection ring.
  if(t.rubble) {
    // The fractured column retains a gold band on its fallen capital.
    // Fragments sit below ankle level: they grant cover but never block paths.
    poly(c,[x-23,y-3,x+9,y-13,x+22,y-1,x-5,y+10],
      '#d7b68a','#644e46',2)
    line(c,[x+2,y-8,x+14,y+3],'#ffcf66',4)
    for(let i=0;i<13;i++) {
      const a=x-27+noise(i)*52,b=y-18+noise(i+1)*26
      poly(c,[a-8,b,a-4,b-9,a+7,b-6,a+10,b+1,a+4,b+6],
        i%2?'#a3755c':'#d59a62','#764f3c',1.5)
      line(c,[a-7,b-1,a-3,b-8,a+6,b-5],'#ffecb8',3)
    }
    return
  }
  const h=t.cover===40?23:12
  c.save()
  c.translate(x+25,y-10)
  const q=[-22,-13,21,11,21,11-h,-22,-13-h]
  poly(c,q,'#c78a56','#794436',1.5)
  poly(c,[21,11,30,6,30,6-h,21,11-h],'#794738')
  poly(c,[-22,-13-h,-13,-18-h,30,6-h,21,11-h],'#ffeebd','#93593d')
  line(c,[-21,-11-h,20,12-h],'#fff6c4',3)
  line(c,[-21,-7-h,20,16-h],'#9a573e',2)
  if(h>15) line(c,[0,-2,0,-18],'#875642',2)
  for(const a of [-14,11]) {
    const b=a*.55-h*.46
    line(c,[a,b,a+6,b+3],'#fed99a',1.7)
    line(c,[a,b+2,a+6,b+5],'#955235',1.1)
  }
  c.restore()
}
