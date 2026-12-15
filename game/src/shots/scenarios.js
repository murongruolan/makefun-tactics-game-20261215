import {battle} from '../core/battle.js'
import {simulate} from '../ai/execute-plan.js'
import {aqueductDrill} from './aqueduct-drill.js'

// Replays use independent progress so an exhibition never overwrites a save.
export function scenario(maps,query,save) {
  // The victory expedition brings the faster Dervish to the final
  // deployment slot. Its result is not forced: any balance change that
  // alters the outcome will also change the ledger and replay tests.
  // In normal play the first uncompleted site comes from local progress.
  const params=new URLSearchParams(query)
  const shot=params.get('shot')
  const seed=Number(params.get('seed'))||1
  const options={shot,view:'battle',hover:41,slot:0,site:0,seed}
  switch(shot) {
    case 'victory':
      return {...options,s:simulate(battle(maps[0],seed,[1,0,2,6])),view:'ledger'}
    case 'combo':
      return {...options,site:4,s:aqueductDrill(maps[4],seed),missUntil:5500}
    case 'campaign':
      return {...options,s:battle(maps[0],seed),view:'atlas'}
    case 'tactics':
      return {...options,s:battle(maps[0],seed)}
    default: {
      const s=battle(maps[save.site],seed,save.party,save.medals)
      return {...options,shot:null,site:save.site,s,hover:save.site?-1:41}
    }
  }
}
