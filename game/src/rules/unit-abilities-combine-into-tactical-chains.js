import {distance,adjacent,at} from './grid-units-moves-ranges-and-turn-order.js'
import {facing} from './positioning-flanks-elevation-and-cover.js'

export function displacement(s,u,v,effect) {
  const pull=effect==='hook'
  let dest=v.pos, pillar=null
  for(let i=0;i<(pull?3:1);i++) {
    const q=dest+facing(pull?dest:u.pos,pull?u.pos:dest)
    if(!s.tiles[q] || distance(q,dest)!==1 || at(s,q)) break
    if(s.tiles[q].solid) {
      if(s.tiles[q].pillar) pillar=q
      break
    }
    if(s.tiles[q].h>s.tiles[dest].h+1) break
    dest=q
  }
  const fall=Math.max(0,s.tiles[v.pos].h-s.tiles[dest].h)*3
  const topple=pillar===null?0:!u.team && s.doctrine==='ram'?6:4
  const ally=effect==='hook' && fall && s.units.find(a=>
    a!==u && a.team===u.team && a.hp>0 && distance(a.pos,dest)===1)
  return {dest,pillar,fall,topple,riposte:ally?5:0}
}

export function knock(s,u,v,effect,damage) {
  const {dest,pillar,fall,topple,riposte}=displacement(s,u,v,effect)
  if(pillar!==null) {
    Object.assign(s.tiles[pillar],{pillar:false,solid:false,rubble:true,cover:25})
    v.pos=dest
    for(const p of adjacent(s,pillar)) {
      const victim=at(s,p)
      if(victim) damage(victim,topple,'TOPPLE')
    }
    if(!u.team) {
      s.stats.combos++
      s.stats.pillars++
    }
  }
  v.pos=dest
  if(s.tiles[dest].water) v.wet=2
  if(fall) damage(v,fall,'FALL')
  if(riposte && v.hp>0) {
    damage(v,riposte,'FLANK RIPOSTE')
    if(!u.team) s.stats.combos++
  }
}
