import {medal,nextSite} from '../campaign/four-region-sixteen-map-campaign.js'
import {battle} from './battle.js'

const key='sundial-citadel:1'
const allowed=(i,max)=>Number.isInteger(i) && i>=0 && i<max
export const doctrines=[
  {id:'lenses',title:'Gilded Lenses',note:'+10% HIT in direct sun'},
  {id:'ram',title:'Heavy Ram',note:'+2 pillar topple AoE'}
]

export function progress() {
  const clean={medals:[],site:0,party:[1,0,2,3]}
  try {
    const data=JSON.parse(localStorage.getItem(key))
    if(!data || !Array.isArray(data.medals) || !Array.isArray(data.party)) return clean
    if(data.party.length!==4 || new Set(data.party).size!==4) return clean
    if(!data.party.every(i=>allowed(i,8))) return clean
    const medals=data.medals.slice(0,16).map(n=>allowed(n,4)?n:0)
    const doctrine=doctrines.find(d=>d.id===data.doctrine)?.id||null
    return {medals,site:nextSite(medals),party:data.party,doctrine}
  } catch {
    return clean
  }
}

export function finish(g) {
  const s=g.s
  medal(s)
  g.audio.play(s.outcome)
  g.view='ledger'
  save(g)
}

export function chooseDoctrine(g,index) {
  if(g.view!=='ledger' || g.s.outcome!=='VICTORY' || !doctrines[index]) return false
  g.s.reward=doctrines[index].id
  save(g)
  return true
}

function save(g) {
  const {s}=g
  if(g.shot || !s.stars) return
  try {
    localStorage.setItem(key,JSON.stringify({
      medals:s.medals,party:s.party,doctrine:s.reward||s.doctrine
    }))
  } catch {
    // Private browsing may deny storage; in-memory progression still works.
  }
}

export function deploy(g,i,party) {
  const doctrine=g.s.reward||g.s.doctrine
  g.s=battle(g.maps[i],g.seed,party,g.s.medals,doctrine)
  g.needChoice=false
  g.showShift=false
  g.site=i
  g.party=[...party]
  g.view='battle'
  g.anim=g.toast=null
  g.slot=0
  g.hover=-1
  g.missUntil=0
  g.s.events.push({type:'phase',text:'PLAYER PHASE'})
}
