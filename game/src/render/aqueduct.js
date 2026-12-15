import {poly,line,rect,oval,grad} from './vector.js'

function arch(c,x,y,w,h) {
  // Leave the bays transparent so the water shows through.
  rect(c,x,y,w,22,'#c88d67')
  rect(c,x,y-4,w,6,'#f9d098')
  rect(c,x,y+22,13,h-22,grad(c,y,h,'#b18367','#e4c496','#8c9f99'))
  rect(c,x+10,y+22,7,h-22,'#7a7573')
  c.beginPath()
  c.arc(x+(w+13)/2,y+54,(w-13)/2,Math.PI,2*Math.PI)
  c.strokeStyle='#a07862'
  c.lineWidth=12
  c.stroke()
  c.strokeStyle='#f9dbad'
  c.lineWidth=7
  c.stroke()
  for(let a=0;a<10;a++) {
    const t=a*Math.PI/10
    const dx=Math.cos(t),dy=Math.sin(t),r=(w-13)/2
    const cx=x+(w+13)/2
    line(c,[cx+dx*(r-3),y+54-dy*(r-3),cx+dx*(r+3),y+54-dy*(r+3)],'#92634f',1)
  }
  rect(c,x-2,y+53,18,4,'#f8d3a0')
  // Keystone and channel openings repeat at the span pitch rather than
  // following the mountains, keeping the distant horizon easy to read.
  const m=x+w/2+6
  poly(c,[m-5,y+16,m+6,y+16,m+3,y+28,m-3,y+28],'#fcce8b')
  for(let a=6;a<w;a+=12) {
    rect(c,x+a,y+2,7,8,'#805e4c')
    rect(c,x+a,y+10,8,2,'#ffda9f')
  }
  line(c,[x,y+14,x+w,y+14],'#e8b580',2)
  oval(c,x+9,y+h,26,3,'#cbead356')
}

export function aqueduct(c) {
  c.save()
  c.globalAlpha=.83
  for(let i=0;i<15;i++) arch(c,i*76-40,285,76,89)
  c.restore()
}
