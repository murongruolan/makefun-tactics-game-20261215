import {battle} from '../core/battle.js'
import {command} from '../core/commands.js'
import {select} from '../core/walk-and-undo.js'

// The drill has a separate seed bank from the campaign. The capture uses
// drill 2 (battle seed 1360); other seeds are playable alternate outcomes.
// Execute the same three orders even when one of the earlier attacks misses.
export function aqueductDrill(map,seed) {
  if(map.name!=='Aqueduct & Brazier' || !map.plan[6].includes('P'))
    throw Error('Wrong terrain for the aqueduct replay')
  // Deployment slots: Arbalest, Aegis, Bombard, Alchemist.
  const s=battle(map,1358+seed,[1,0,4,5])
  const orders=[
    {actor:2,slot:2,target:57}, // Concussion into the south pillar
    {actor:3,slot:2,target:23}, // Fire Salts into the oil channel
    {actor:0,slot:2,target:41}  // Pin Volley at the shaded parapet
  ]
  for(const order of orders) {
    if(!select(s,order.actor) || !command(s,order.target,order.slot))
      throw Error('Invalid drill order for guard '+order.actor)
  }
  // Enter planning mode after all queued animations have settled. The
  // journal remains intact for inspection, just as in a live match.
  s.events=[]
  if(s.phase!==0) throw Error('No guard left to preview the next order')
  return s
}
