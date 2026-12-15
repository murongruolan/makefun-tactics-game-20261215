import {paths,distance} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {forecast} from '../rules/positioning-flanks-elevation-and-cover.js'

export function planAttack(s,u) {
  // Evaluate the hypothetical firing position without moving the actor.
  // Holding a safe parapet is useful only if the target stays in range.
  const victims=s.units.filter(v=>v.hp && v.team!==u.team)
  let best=null
  const options=u.moved ? [[u.pos,{steps:[]}]] : paths(s,u)
  for(const [p,route] of options) {
    const t=s.tiles[p]
    const burns=route.steps.filter(q=>s.tiles[q].fire).length
    for(const v of victims) {
      const dist=distance(p,v.pos)
      const skills=u.boss?[u.awake?1:0]:u.skills.map((_,i)=>i)
      for(const i of skills) {
        const a=u.skills[i]
        if(u.cool[i] || !a.power) continue
        const strike=dist<=a.range
        const f=forecast(s,u,v,a,p)
        const expected=f.dmg*f.hit/100*(1+f.crit/200)
        const payoff=strike?24+expected+(f.lethal?10:0):-dist*3
        const cover=t.cover/22+(t.shade?1:0)+t.h*.75
        const risk=burns*13+(t.water?1:0)+(burns*3>=u.hp?100:0)
        const score=payoff+cover-risk+(strike && a.effect==='shock' && v.wet?5:0)
        if(!best || best.score<score) best={p,skill:i,target:strike?v.id:null,score}
      }
    }
  }
  return best
}
