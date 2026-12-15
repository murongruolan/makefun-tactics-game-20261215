import {battle} from '../core/battle.js'
import {command,pass} from '../core/commands.js'
import {select} from '../core/walk-and-undo.js'
import {decision,simulate} from '../ai/execute-plan.js'
import {medal} from '../campaign/four-region-sixteen-map-campaign.js'

// Player input only: guard, optional walk, target cell, art index.
// The legion takes its own turns, including the Warden's second phase.
const expedition=[
  [2,null,57,2],[3,null,23,2],[1,null,41,0],[0,null,41,2],
  [0,30,23,0],[2,48,52,1],[3,31,13,0],[1],
  [3,33,52,0],[0,36,11,2],[2,null,11,0],[1],
  [0,30,11,1],[2,39,11,1],[3,13,11,0]
]

export function aqueductVictory(map,seed) {
  const s=battle(map,seed*8,[1,0,4,5],[3,2,3,3])
  if(seed===4) {
    for(const [actor,walk,p,slot] of expedition) {
      while(s.phase && !s.outcome) decision(s)
      if(s.outcome) break
      if(!select(s,actor)) throw Error('Invalid replay actor '+actor)
      if(p===undefined) pass(s)
      else {
        if(walk!=null && !command(s,walk)) throw Error('Invalid replay path '+walk)
        if(!command(s,p,slot)) throw Error('Invalid replay target '+p)
      }
      s.events=[]
    }
  }
  // Other seeds let the planner explore alternate outcomes on this map.
  simulate(s)
  medal(s)
  return s
}
