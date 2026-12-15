import {gardenOrders} from '../maps/terrace-gardens.js'
import {spanOrders} from '../maps/aqueduct-spans.js'
import {foundryOrders} from '../maps/brass-foundry.js'
import {spireOrders} from '../maps/sundial-spire.js'
import {poly,line,oval,ink,gold} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'

export const orders=[...gardenOrders,...spanOrders,...foundryOrders,...spireOrders]

export function seal(c,x,y,region) {
  // Vineyard, canal, crucible and solar crest repeat the region's
  // dominant terrain. Emboss the edge with two little brass bosses.
  c.save()
  c.translate(x,y)
  oval(c,0,0,13,13,ink,gold,1.4)
  oval(c,0,0,10.5,10.5,null,'#956d3b',.7)
  line(c,[-2,11,2,11],gold,1)
  line(c,[-2,-11,2,-11],gold,1)
  oval(c,0,-12,1.1,1.1,'#fff9c1')
  for(const side of [-1,1]) {
    oval(c,side*12,0,1.8,1.8,'#ab712a')
    oval(c,side*12,-.5,1,1,'#fff7b4')
  }
  if(!region) {
    poly(c,[-8,5,-6,-3,5,-10,7,-2,4,5,-4,7],'#95d97f')
    line(c,[-7,9,3,-4],gold,1.4)
  } else if(region===1) {
    for(const k of [-5,1,7])
      line(c,[-9,k,-5,k-2,0,k,5,k-2,9,k],'#84ebff',2)
  } else if(region===2) {
    poly(c,[-6,7,-8,-4,-3,-1,0,-11,7,1,5,7,1,9],'#ff7a38')
    poly(c,[-4,7,0,-3,3,6,1,8],gold)
  } else sun(c,0,0,11)
  c.restore()
}
