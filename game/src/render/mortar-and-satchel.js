import {poly,line,oval,ink} from './vector.js'

export function mortar(c,d) {
  // Work along the bore axis, then rotate the finished brass silhouette.
  c.save()
  c.translate(16,-26)
  c.rotate(-.54)
  poly(c,[-18,-12,11,-14,23,-18,23,18,11,14,-18,12,-23,4,-23,-4],
    '#bc6633',ink,2.6)
  line(c,[-20,-6,15,-9],'#f9ae43',7)
  for(const x of [-12,9]) {
    line(c,[x,-13,x,13],ink,6)
    line(c,[x,-13,x,13],d.metal,3)
  }
  oval(c,22,0,10,18,d.metal,ink,2)
  oval(c,24,0,6,12,ink)
  oval(c,23,1,3,6,'#eb6124')
  for(const a of [-9,9]) {
    oval(c,-12,a,2.1,2.1,'#70412e')
    oval(c,-12,a-.5,1.3,1.3,'#fff5ae')
    oval(c,9,a,2,2,'#70412e')
    oval(c,9,a-.5,1,1,'#fff5ae')
  }
  c.restore()
}

export function satchel(c,d) {
  oval(c,-12,-19,14,15,'#a34a21',ink,2)
  line(c,[-22,-14,-5,-18],d.metal,5)
  poly(c,[-21,-23,-11,-16,-4,-27],'#ec893a','#4f3629',1.3)
  oval(c,-11,-17,2,2,'#fff097')
  line(c,[-11,-18,10,-34],'#df903d',4)
  poly(c,[12,-18,21,-30,19,-41,28,-43,29,-33,39,-24,36,-13,17,-11],
    '#e99f26',ink,2.2)
  line(c,[17,-38,30,-41],ink,4)
  line(c,[18,-25,31,-28],'#fef5bf',4)
  oval(c,27,-19,7,5,'#843622')
  poly(c,[22,-45,17,-58,25,-54,30,-66,34,-50,29,-45],'#ff7229','#ffdc46',2)
}
