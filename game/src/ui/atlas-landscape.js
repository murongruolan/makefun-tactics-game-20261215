import {poly,oval,line,grad,noise,ink,rect} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'

function coast(c,x,y,r,w) {
  const shore=[]
  for(let i=0;i<60;i++) {
    const f=i*Math.PI/30,k=1+noise(i+x)*.2
    shore.push(x+Math.cos(f)*r*k,y+Math.sin(f)*w*k)
  }
  poly(c,shore,'#adbeda','#eee5ab',8)
  poly(c,shore,grad(c,y-w,w*2,'#c29351','#e2c27c','#b2ae6b'),'#96643d',2)
}

export function chart(c) {
  // Confine the coastline and paper graticule to the inner cartouche.
  c.save()
  c.beginPath()
  c.rect(41,145,622,525)
  c.clip()
  rect(c,41,145,622,525,grad(c,145,525,'#226778','#69b6ac','#267d91'))
  for(let y=143;y<670;y+=19) {
    for(let x=42;x<660;x+=24) line(c,[x,y,x+8,y+3,x+16,y],'#c2ffdf55',1.2)
  }
  coast(c,123,386,178,278)
  coast(c,527,186,172,105)
  coast(c,496,608,244,166)
  for(let i=0;i<70;i++) {
    const x=noise(i)*586+58,y=noise(i+80)*498+163
    if(x>292 && y>292 && y<443) continue
    poly(c,[x-14,y,x,y-24,x+14,y],'#8253286e')
    poly(c,[x-14,y,x,y-24,x+1,y],'#fff0bc80')
  }
  for(let x=42;x<670;x+=52) line(c,[x,145,x,670],'#704c3620',1)
  for(let y=145;y<675;y+=52) line(c,[40,y,670,y],'#704c3620',1)
  sun(c,619,185,30,'#ffedb7')
  c.restore()
}
