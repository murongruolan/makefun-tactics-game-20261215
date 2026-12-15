import {ink,gold,paper,line,rect} from '../render/vector.js'

const orders=[
  ['ORDER OF PLAY','Tab selects a unit. March on blue, act on orange. Red hatching marks enemy reach.'],
  ['ACTIONS','1 / 2 / 3 select an art. Click the target, or use arrows and Enter. Other arts rest one round.'],
  ['TIMING','Z undoes the last walk before acting. G guards. Space guards all remaining allies.'],
  ['TERRAIN','Climb one tier per step for +1 cost. A height advantage grants +15 hit and +2 damage.'],
  ['SUNDIAL','Shade: +15 evasion. Sun: +15 crit. Click the dial or press D to see next-round shade.'],
  ['FLANKS','Strike from the side or rear, or next to an ally in contact, for +35% damage.'],
  ['COVER','Ranged hit: half -25 / stone -40. Beyond four tiles: -5 per tile. Guard absorbs 2.'],
  ['CHAIN ARTS','Shove into pillars for rubble. Hook off a ledge beside an ally for a free riposte.'],
  ['ELEMENTS','Soak in canals to spread shock. Fire on oil burns the strip. Swap a foe into Overwatch.'],
  ['VICTORY','Clear every foe in 12 rounds. Earn stars for full survival and finishing within par.']
]

export function guide(g) {
  const {box,c,label,button}=g
  rect(c,0,0,1280,800,'#102030a1')
  box(85,55,1110,690)
  label('FIELD GUIDE',128,116,32,gold,'left',true)
  label('PAR   /   '+g.s.map.par+' ROUNDS',1149,112,18,paper,'right')
  orders.forEach(([title,body],i)=>{
    const y=172+i*48
    label(title,129,y,16,gold)
    label(body,303,y,18,paper)
  })
  button('log',124,659,212,56,'L   JOURNAL')
  button('sound',353,659,205,56,g.sound?'AUDIO ON':'AUDIO OFF')
  button('replay',574,659,213,56,'REPLAY')
  button('back',907,659,247,56,'BACK   /   ESC',true)
}
