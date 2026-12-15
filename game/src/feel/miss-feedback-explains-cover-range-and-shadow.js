import {paths,distance} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {forecast} from '../rules/positioning-flanks-elevation-and-cover.js'
import {inShadow,sunPhase} from '../rules/terrain-elevation-pillars-and-sun-shadows.js'

export function missLine(roll,info) {
  const penalties=info.mods.filter(m=>m.endsWith('%') && m.includes('-'))
  return ['MISS ('+roll+' vs '+info.hit+'%)',...penalties].join('  ·  ')
}

export function record(s,text,tone='light') {
  s.log.unshift({text,tone})
  if(s.log.length>20) s.log.pop()
}

export function miss(s,u,v,roll,info,skill) {
  // Keep the original roll: rebuilding from current terrain after the
  // next turn would report the wrong shadow penalty.
  const line=missLine(roll,info)
  record(s,u.name+' > '+v.name+'   '+line,'bad')
  s.lastMiss={p:v.pos,text:line,tip:coaching(s,u,v,skill,info)}
  s.events.push({type:'miss',...s.lastMiss})
}

export function makeDamage(s,source) {
  return (v,amount,reason)=>{
    if(!v.hp) return
    const was=v.hp
    v.hp=Math.max(0,v.hp-amount)
    if(source && !source.team && v.team) s.stats.damage+=was-v.hp
    const text=reason+'  -'+(was-v.hp)
    record(s,v.name+'   '+text+(v.hp?'':'   /   FALLEN'),v.team?'gold':'bad')
    s.events.push({type:'hit',p:v.pos,text,fallen:!v.hp,id:v.id})
    if(v.boss && v.hp && !v.awake && v.hp<=v.max/2) {
      v.awake=true
      v.move++
      v.guard=true
      record(s,v.name+' : PHASE II / '+v.rage,'bad')
      s.events.push({type:'phase',text:'PHASE II   /   '+v.rage})
    }
  }
}

export function coaching(s,u,v,skill,info) {
  // Compare legal firing squares for this art. Do not recommend stepping
  // through fire, a second walk, or a shot beyond the weapon's range.
  let best=info, pos=u.pos
  if(!u.moved) for(const [p,route] of paths(s,u)) {
    if(distance(p,v.pos)>skill.range || route.steps.some(q=>s.tiles[q].fire)) continue
    const f=forecast(s,u,v,skill,p)
    if(f.hit>best.hit || f.hit===best.hit && f.dmg>best.dmg) {
      best=f
      pos=p
    }
  }
  const cell=String.fromCharCode(65+pos%9)+(1+Math.floor(pos/9))
  const tile=s.tiles[pos]
  if(pos!==u.pos) return 'FROM '+cell+' E'+tile.h+(tile.shade?' SHADE':' SUN')+
    ' → '+best.hit+'% HIT'+(best.lethal?' · LETHAL':'')
  if(info.shade && !inShadow(v.pos,sunPhase(s,1).hour)) return 'NEXT ROUND: SHADOW LIFTS'
  if(info.cover) return 'ADJACENT STRIKES IGNORE COVER'
  return info.flank?'KEEP THE FLANK FOR +35% DMG':'ENGAGE A SECOND SIDE FOR +35% DMG'
}
