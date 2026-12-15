import {poly,line,oval,ink} from './vector.js'
import {sun} from './sun-disc.js'

export function shield(c,d) {
  // The shield is offset towards the front hand. Its upper edge sits
  // below the visor so a side-on guard is recognizable even at icon size.
  line(c,[-12,-22,-21,-39],ink,5)
  line(c,[-12,-22,-21,-39],d.metal,2)
  poly(c,[-10,-35,13,-42,28,-36,26,-13,12,-2,-9,-10],d.metal,ink,2.5)
  poly(c,[-6,-32,12,-38,24,-33,22,-15,12,-7,-5,-13],d.cloth,ink,1.4)
  poly(c,[-4,-31,10,-36,10,-10,-4,-15],d.trim)
  line(c,[11,-36,12,-8],d.metal,1.5)
  sun(c,10,-23,13)
  for(const [x,y] of [[-5,-16],[11,-8],[21,-16],[12,-37]]) {
    oval(c,x,y,1.6,1.6,'#795027')
    oval(c,x-.4,y-.6,1,1,'#fff6c0')
  }
  for(const a of [-5,22]) oval(c,a,-32,2,2,'#ffffd9')
}

export function lance(c,d) {
  line(c,[-13,0,41,-67],ink,7)
  line(c,[-13,0,41,-67],d.metal,3.5)
  for(let t=0;t<3;t++) {
    const x=-7+t*2,y=-8-t*2.5
    line(c,[x-1,y-2,x+2,y+1],d.cloth,1.8)
  }
  poly(c,[21,-42,28,-64,49,-79,42,-53,25,-44],'#f7f6dd',ink,2.2)
  poly(c,[23,-43,47,-76,38,-54],d.trim)
  line(c,[31,-54,42,-70],'#fffdf2',1.4)
  line(c,[18,-51,32,-38],ink,6)
  line(c,[18,-51,32,-38],d.metal,3)
  poly(c,[24,-42,17,-26,34,-31,39,-23,36,-37],d.trim,ink,1.8)
  oval(c,7,-23,6,5,d.armor,ink,2)
}
