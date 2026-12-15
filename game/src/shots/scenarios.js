import {battle} from '../core/battle.js'
import {aqueductVictory} from './aqueduct-victory.js'
import {aqueductDrill} from './aqueduct-drill.js'

// Replays use independent progress so an exhibition never overwrites a save.
export function scenario(maps,query,save) {
  // Archive expeditions use a private campaign checkpoint and execute
  // orders through normal combat resolution before opening their ledger.
  // In normal play the first uncompleted site comes from local progress.
  const params=new URLSearchParams(query)
  const shot=params.get('shot')
  const seed=Number(params.get('seed'))||1
  const options={shot,view:'battle',hover:41,slot:0,site:0,seed}
  switch(shot) {
    case 'victory':
      return {...options,site:4,s:aqueductVictory(maps[4],seed),view:'ledger'}
    case 'combo':
      return {...options,site:4,s:aqueductDrill(maps[4],seed),missUntil:5500}
    case 'campaign':
      return {...options,site:7,s:battle(maps[7],seed,[1,0,2,3],[3,3,2,3,3,2,3],'lenses'),view:'atlas'}
    case 'tactics':
      return {...options,s:battle(maps[0],seed)}
    default: {
      const s=battle(maps[save.site],seed,save.party,save.medals,save.doctrine)
      return {...options,shot:null,site:save.site,s,hover:save.site?-1:41}
    }
  }
}
