import {grad,poly,line,rect,oval,noise} from './vector.js'

export function bay(c,dusk) {
  const sky=dusk?['#a23b50','#f97938','#ffcf64']:['#4dacc8','#bce3de','#ffdfac']
  rect(c,0,0,1280,800,grad(c,80,248,...sky))
  const xSun=dusk?236:266,ySun=dusk?236:189
  const sun=c.createRadialGradient(xSun,ySun,34,xSun,ySun,198)
  sun.addColorStop(0,'#fff8c9')
  if(dusk) sun.addColorStop(.46,'#ffa122a8')
  sun.addColorStop(1,'#fff3b100')
  rect(c,0,0,600,400,sun)
  oval(c,xSun,ySun,46,46,dusk?'#ffed9b':'#fff7d4')
  for(const [a,b] of [[118,206],[141,191],[173,222],[823,157],[842,165]]) {
    line(c,[a-8,b-3,a-3,b-2,a,b+1,a+3,b-2,a+8,b-4],'#455e72',1.7)
  }
  oval(c,xSun,ySun,56,56,null,'#fff6ae83',1.2)
  oval(c,xSun,ySun,63,63,null,'#fff1c944',1)
  for(let i=0;i<26;i++) {
    const x=noise(i+55)*1100,y=148+noise(i)*106
    poly(c,[x-99,y,x-22,y-5,x+2,y-12,x+20,y-9,x+26,y-16,x+47,y-13,x+60,y-5,x+128,y],
      dusk?'#ffbb5b8f':'#fffae68a')
  }
  for(let d=0;d<3;d++) {
    const peaks=[0,336]
    for(let x=0;x<1340;x+=32)
      peaks.push(x,224+d*25+noise(x+d)*45-Math.cos(x/77)*25)
    const hills=dusk?['#d97545','#ac5144','#67354a']:['#a9c5bd','#7aa4ac','#538699']
    poly(c,[...peaks,1340,350],hills[d])
  }
  const sea=dusk?['#ffcd65','#c25c32','#853447','#352239']:['#85d4cf','#2b9fb1','#155676','#132f4b']
  rect(c,0,330,1280,470,grad(c,330,390,...sea))
  for(let i=0;i<1450;i++) {
    const x=noise(i)*1130,y=noise(i+65)*385+331
    line(c,[x,y,x+noise(i+67)*32,y-1],dusk?'#ffbb5655':i%4?'#afeacc40':'#09406d30',1+i%2)
  }
}
