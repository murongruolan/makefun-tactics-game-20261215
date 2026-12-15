import {medal,nextSite} from '../campaign/four-region-sixteen-map-campaign.js'
import {battle} from './battle.js'

const key='sundial-citadel:1'
const allowed=(i,max)=>Number.isInteger(i) && i>=0 && i<max

export function progress() {
  const clean={medals:[],site:0,party:[1,0,2,3]}
  try {
    const data=JSON.parse(localStorage.getItem(key))
    if(!data || !Array.isArray(data.medals) || !Array.isArray(data.party)) return clean
    if(data.party.length!==4 || new Set(data.party).size!==4) return clean
    if(!data.party.every(i=>allowed(i,8))) return clean
    const medals=data.medals.slice(0,16).map(n=>allowed(n,4)?n:0)
    return {medals,site:nextSite(medals),party:data.party}
  } catch {
    return clean
  }
}

export function finish(g) {
  const s=g.s
  medal(s)
  g.audio.play(s.outcome)
  g.view='ledger'
  if(g.shot || !s.stars) return
  try {
    localStorage.setItem(key,JSON.stringify({medals:s.medals,party:s.party}))
  } catch {
    // Private browsing may deny storage; in-memory progression still works.
  }
}

export function deploy(g,i,party) {
  g.s=battle(g.maps[i],g.seed,party,g.s.medals)
  g.site=i
  g.party=[...party]
  g.view='battle'
  g.anim=g.toast=null
  g.slot=0
  g.hover=-1
  g.missUntil=0
  g.s.events.push({type:'phase',text:'PLAYER PHASE'})
}
