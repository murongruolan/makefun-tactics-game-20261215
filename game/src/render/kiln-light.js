import {rect,poly,grad,line,oval,noise} from './vector.js'

// Keep sunset light behind the playable pieces. In particular, avoid
// tinting the teal channel or the two teams' health strips.
export function copperSky(c) {
  rect(c,0,85,1280,620,grad(c,85,620,'#ea3c001a','#bc42184a','#530e294d'))
  for(const x of [61,945]) {
    const y=295
    poly(c,[x-15,y,x-8,y-105,x+9,y-105,x+17,y],'#6f3230')
    poly(c,[x-15,y,x-8,y-105,x-2,y-105,x-4,y],'#c06935')
    for(const h of [103,96,68,31]) line(c,[x-12,y-h,x+13,y-h],'#eda045',3)
    const fire=c.createRadialGradient(x,y-105,2,x,y-105,53)
    fire.addColorStop(0,'#fffba2')
    fire.addColorStop(1,'#ff710000')
    oval(c,x,y-105,53,53,fire)
    oval(c,x,y-106,13,3,'#ffef86')
  }
}

export function embers(c,time) {
  // Use separate banks at either side of the channel. The hottest
  // sparks move above the rooftops; the center stays clear for intents.
  for(let n=0;n<104;n++) {
    // Stable phase offsets hold still in paused replay views.
    const t=(time/44+noise(n)*358)%358
    const x=(n%2?858:0)+noise(3*n)*153+Math.cos(t/28)*10
    const y=540-t
    oval(c,x,y,3,4,'#ff64004f')
    oval(c,x,y,1,1.8,'#ffdc65')
    if(n%7===0) line(c,[x,y,x-1,y+6],'#ffc7566b',1.4)
  }
}
