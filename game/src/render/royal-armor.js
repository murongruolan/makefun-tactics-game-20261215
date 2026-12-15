import {poly,line,oval,ink} from './vector.js'

// The cloak is planted at the feet while the upper body breathes.

export function cloak(c,u,d) {
  const long=u.art===3 || u.art===7
  poly(c,[-5,-37,-18,-33,-22,-19,-31,-7,-21,-10,-24,-4,-9,-8,1,-4,9,-24],
    d.cloth,ink,2.4)
  line(c,[-10,-34,-17,-22,-24,-12,-15,-16,-19,-9,-5,-14],d.trim,2.4)
  if(long) poly(c,[-14,-27,-20,-2,0,1,14,-2,10,-29],d.cloth,ink,2.3)
  for(const a of [-10,7]) {
    oval(c,a,-9,6,9,d.armor,ink,2)
    oval(c,a+3,-3,8,4,'#513536',ink,2)
    line(c,[a-4,-8,a+4,-7],d.metal,2.4)
  }
}

export function body(c,u,d) {
  const b=u.art===0?18:14
  poly(c,[-b,-31,-10,-39,9,-37,b,-24,11,-15,16,-8,-3,-10,-15,-7,-11,-20],
    d.cloth,ink,2.6)
  line(c,[-13,-10,-4,-14,2,-10,13,-11],d.trim,2.4)
  line(c,[-11,-20,0,-18,11,-21],d.metal,4)
  poly(c,[-5,-19,0,-23,5,-19,0,-15],d.metal,ink,1)
  oval(c,0,-19,1.5,1.5,d.trim)
  line(c,[-10,-16,-12,-11],d.metal,1.5)
  line(c,[9,-17,11,-12],d.metal,1.5)
  poly(c,[-9,-33,4,-35,13,-31,10,-24,2,-21,-6,-25],d.armor,d.metal,1.4)
  line(c,[-6,-28,2,-24,9,-28],d.trim,1.5)
  for(const a of [-13,13]) {
    oval(c,a,-28,8,8,d.armor,ink,2)
    line(c,[a-6,-29,a-2,-34,a+4,-33,a+7,-29],d.metal,2.6)
    oval(c,a+2,-21,5,5,'#b5683b',ink,2)
  }
}
