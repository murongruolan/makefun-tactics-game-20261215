import {oval,line,poly,ink} from './vector.js'
import {sun} from './sun-disc.js'

export function glass(c,d) {
  line(c,[16,-3,24,-64],ink,6)
  line(c,[16,-3,24,-64],d.metal,3)
  c.save()
  c.translate(25,-57)
  c.rotate(.13)
  oval(c,0,0,15,17,d.cloth,ink,2)
  for(const side of [-1,1]) {
    poly(c,[-10,side*13,10,side*13,8,side*6,0,0,-8,side*6],
      d.trim,'#fcffe2',2)
    line(c,[-12,side*14,12,side*14],ink,6)
    line(c,[-12,side*14,12,side*14],d.metal,3)
  }
  oval(c,0,0,4,4,'#ffffff')
  // Hourglass dust pools below the neck, leaving the top transparent.
  poly(c,[-7,10,0,5,8,10],d.metal)
  oval(c,0,-6,2,2,'#fffbea')
  line(c,[-12,-10,-12,10],d.metal,1.4)
  line(c,[12,-10,12,10],d.metal,1.4)
  c.restore()
}

export function banner(c,d) {
  // A split tail keeps the standard distinct in the portrait crop.
  line(c,[12,-1,19,-77],ink,7)
  line(c,[12,-1,19,-77],d.metal,3)
  poly(c,[19,-68,38,-70,54,-63,51,-39,40,-47,31,-43,16,-48],d.cloth,ink,2.5)
  line(c,[21,-66,39,-67,51,-62],d.metal,2.5)
  sun(c,34,-57,11)
  for(const n of [0,1,2]) {
    line(c,[44+n*3,-53,43+n*3,-46+n],d.metal,1.4)
  }
  line(c,[19,-69,20,-77],d.trim,2)
  poly(c,[19,-86,25,-76,19,-71,13,-77],d.metal,ink,1.6)
}
