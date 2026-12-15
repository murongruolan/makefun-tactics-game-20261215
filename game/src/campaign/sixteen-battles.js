export const regions=['Terrace Gardens','Aqueduct Spans','Brass Foundry','Sundial Spire']
export const sites=[
  'Terrace Citadel','Cypress Steps','Villa of Winds','Ivory Forum',
  'Aqueduct & Brazier','Floodgates','Twin Locks','Tide Palace',
  'Slag Causeway','Bellows Court','Copper Vault','Ember Throne',
  'Meridian Walk','Mirror Gallery','Noon Bridge','Sundial Spire'
]

export function campaign(packs) {
  if(packs.length!==4 || packs.some(pack=>pack.length!==4))
    throw Error('Incomplete campaign')
  // Regional commanders occupy the first deployment slot in each finale.
  // Other patrols rotate by site to bring new threats to familiar terrain.
  return packs.flat().map(([plan,allies,foes,dial],index)=>{
    const region=index>>2, boss=index%4===3
    const enemies=foes.map((p,i)=>({
      p,kind:boss && !i?14+region:(index*3+i*3)%14,warden:index===4 && i===1
    }))
    return {
      index,region,plan,allies,enemies,dial,boss,name:sites[index],
      dusk:region===1 || region===2,
      par:(boss || index===4?6:4)+Math.floor(region/2)
    }
  })
}

export function medal(s) {
  if(s.outcome!=='VICTORY') return
  const i=s.map.index
  s.medals[i]=Math.max(s.medals[i]||0,s.stars)
}

export function nextSite(medals) {
  const first=sites.findIndex((_,i)=>!medals[i])
  return first<0?15:first
}
