import {line,poly,oval,ink,gold} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'

export const hints={
  shove:'Push 1 tile',watch:'React R5',guard:'Armor +2',
  fire:'Ignite oil',shock:'Arc if wet',pin:'Root 1 turn',
  hook:'Pull 3 tiles',pierce:'Pierce line',leap:'Vault in',
  swap:'Trade places',heal:'Heal 7 HP',rally:'Aura +2',
  blast:'Splash 4',oil:'Oil strip',cut:'Heavy hit',sweep:'Sweep 2'
}

export function glyph(c,x,y,a) {
  // Symbols mirror the effect family; the explicit hint below each
  // icon distinguishes techniques that share a family.
  const fx=a.effect
  c.save()
  c.translate(x,y)
  oval(c,0,0,17,17,ink,gold,1)
  if(fx==='fire') sun(c,0,0,15)
  else if(fx==='shock') poly(c,[6,-13,-9,1,0,0,-4,14,10,-3,3,-2],gold)
  else if(a.ally) {
    if(fx==='heal') {
      line(c,[-10,0,10,0],gold,5)
      line(c,[0,-10,0,10],gold,5)
    } else poly(c,[-10,-8,0,-12,10,-8,9,4,0,12,-9,4],gold)
  } else if(fx==='shove' || fx==='hook') {
    if(fx==='hook') c.rotate(Math.PI)
    for(const i of [-6,2]) line(c,[i-2,-9,i+6,0,i-2,9],gold,3)
  } else {
    line(c,[-9,9,10,-10],gold,3)
    poly(c,[10,-10,0,-8,8,0],gold)
    line(c,[-10,2,-2,10],gold,3)
  }
  c.restore()
}
