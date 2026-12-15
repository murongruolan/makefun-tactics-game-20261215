import {poly,line,oval,ink} from './vector.js'

export function bow(c,d) {
  // Draw the quiver first. The twin limbs and their separate strings
  // meet at one nocking point to distinguish this art from the lance.
  poly(c,[-21,-22,-26,-54,-13,-50,-6,-32],'#875634',ink,2)
  for(const a of [-23,-17]) {
    line(c,[a,-48,a-5,-61],ink,4)
    line(c,[a,-48,a-5,-61],'#faf4ce',2)
  }
  for(const i of [0,7]) {
    const b=[9+i,-49,22+i,-41,27+i,-27,22+i,-14,11+i,-4]
    line(c,b,ink,6)
    line(c,b,d.metal,3)
    line(c,[9+i,-49,-4+i,-26,11+i,-4],'#ffe9bc',1.6)
  }
  line(c,[-10,-22,42,-30],ink,5)
  line(c,[-10,-22,42,-30],d.trim,2.7)
  for(let a=-15;a<-6;a+=4) {
    line(c,[a,-26,a+3,-22,a,-18],d.metal,2)
  }
  poly(c,[47,-32,31,-36,34,-24],d.metal,ink,2)
  oval(c,8,-24,6,5,d.armor,ink,2)
}

export function sabre(c,d) {
  line(c,[-11,-9,20,-29],ink,8)
  line(c,[-11,-9,20,-29],d.metal,4)
  poly(c,[4,-22,24,-40,33,-59,39,-44,36,-32,23,-21,9,-17],
    '#ffffef',ink,2)
  poly(c,[10,-20,30,-35,34,-49,35,-35,24,-24],d.trim)
  line(c,[19,-25,27,-30,30,-37],'#fcfff9',1.5)
  for(let a=0;a<3;a++) {
    const x=-10+a*3,y=-10-a*2
    line(c,[x-1,y-2,x+2,y+2],d.cloth,2)
  }
  line(c,[0,-32,16,-12],ink,6)
  line(c,[0,-32,16,-12],d.metal,3)
}
