import {dx,dy,distance,adjacent,at} from './grid-units-moves-ranges-and-turn-order.js'

export function facing(p,q) {
  const x=dx(p,q), y=dy(p,q)
  return Math.abs(x)>=Math.abs(y) ? Math.sign(x) : Math.sign(y)*9
}

export function forecast(s,u,v,skill,from=u.pos) {
  const p=v.pos, tile=s.tiles[p], high=s.tiles[from].h>tile.h
  const range=distance(from,p)
  const assist=adjacent(s,p).some(q=>{
    const a=at(s,q)
    return a && a!==u && a.team===u.team
  })
  const flank=assist || facing(p,from)!==v.face
  const cover=range>1 ? tile.cover || 0 : 0
  const shade=tile.shade ? 15 : 0
  const far=Math.max(0,range-4)*5
  const hit=Math.max(5,Math.min(100,skill.aim+(high?15:0)-cover-shade-far))
  const crit=(skill.crit||5)+(s.tiles[from].shade?0:15)
  const power=skill.power+(high?2:0)+(u.boost?2:0)
  const dmg=skill.power ? Math.max(1,Math.round(power*(flank?1.35:1))-(v.guard?2:0)) : 0
  const mods=[
    high && 'HIGH GROUND +15%',
    flank && 'FLANK +35%',
    cover && (cover===40?'STONE COVER -40%':'HALF COVER -25%'),
    shade && 'SHADOW -15%',
    far && 'RANGE -'+far+'%',
    v.guard && 'GUARD -2 DMG',
    u.boost && 'BANNER +2 DMG'
  ].filter(Boolean)
  return {hit,crit,dmg,high,flank,cover,shade,mods,range,lethal:dmg>=v.hp}
}
