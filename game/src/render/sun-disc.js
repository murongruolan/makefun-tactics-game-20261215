import {oval,poly,line,ink,gold} from './vector.js'

// Shared device of the meridian guard, embossed on the dial and their standards.
export function sun(c,x,y,r,col=gold,core=ink) {
  // Alternating ray lengths keep the cardinal points prominent.
  c.save()
  c.translate(x,y)
  c.scale(r/30,r/30)
  for(let i=0;i<16;i++) {
    const len=i%2?23:30
    poly(c,[-3,-13,0,-len,3,-13,0,-10],col)
    c.rotate(Math.PI/8)
  }
  oval(c,0,0,13,13,col)
  oval(c,0,0,10,10,core)
  oval(c,0,0,7,7,col)
  c.restore()
}

export function dial(c,x,y,hour) {
  c.save()
  c.translate(x,y)
  c.scale(1,.55)
  oval(c,0,0,39,39,'#d7904e','#ad6639',2)
  oval(c,0,0,35,35,'#267786','#ffec9b',3)
  sun(c,0,0,32)
  // Six noon marks follow the same angle as the rotating shadow wedge.
  for(let hourMark=0;hourMark<6;hourMark++) {
    c.rotate(Math.PI/3)
    line(c,[0,-30,0,-35],'#fffdcd',2)
    oval(c,0,-31,2,2,'#fff8c7')
    for(let i=1;i<4;i++) {
      const f=i*Math.PI/12
      line(c,[31*Math.cos(f),31*Math.sin(f),
        34*Math.cos(f),34*Math.sin(f)],'#ecbf64',1)
    }
  }
  c.rotate(hour*Math.PI/3)
  poly(c,[0,0,27,-22,2,4],'#1b2a48ab')
  c.restore()
  poly(c,[x-5,y+3,x+2,y-23,x+5,y+1,x,y+5],'#fdcc50','#8c5825')
}
