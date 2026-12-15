import {rect,line,poly,oval,grad} from './vector.js'

export function pillar(c,x,y,short=false) {
  // Cut away the shaft when it would conceal a rear unit.
  const h=short?40:62
  oval(c,x+9,y,32,11,'#46334366')
  const block=(y,r,h)=>{
    poly(c,[x-r,y,x,y-10,x+r,y,x+r,y+h,x,y+10+h,x-r,y+h],
      '#cc8e55','#795345',1.4)
    poly(c,[x,y+10,x+r,y,x+r,y+h,x,y+10+h],'#865b43')
    poly(c,[x-r,y,x,y-11,x+r,y,x,y+10],'#ffecbb','#fff8d7')
  }
  block(y-5,23,6)
  rect(c,x-14,y-h,28,h-6,'#f9d994')
  oval(c,x,y-6,14,5,'#f9d994')
  rect(c,x+4,y-h,10,h-6,'#b1754a')
  for(let i=-11;i<12;i+=5) {
    line(c,[x+i,y-h+6,x+i,y-9],i<4?'#dcaa66':'#855343',2)
    line(c,[x+i-1,y-h+7,x+i-1,y-10],'#fff1bb',.8)
  }
  for(const a of [y-10,y-h+6]) {
    rect(c,x-16,a,32,4,'#915026')
    rect(c,x-16,a,29,2,'#ffcf58')
  }
  block(y-h-2,22,6)
  oval(c,x,y-h-2,10,4,'#c5874d')
  oval(c,x,y-h-3,7,3,'#f9c251')
  // Radial lines distinguish a breakable pillar from rectangular cover.
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4
    line(c,[x+Math.cos(a)*9,y-h-3+Math.sin(a)*4,
      x+Math.cos(a)*14,y-h-3+Math.sin(a)*7],'#ac773c',1.2)
  }
  line(c,[x-6,y-18,x-3,y-21,x-5,y-25,x,y-29],'#805338',1)
  line(c,[x-5,y-25,x-10,y-27],'#805338',1)
}
