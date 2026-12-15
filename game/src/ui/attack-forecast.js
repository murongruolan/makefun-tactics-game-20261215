import {gold,ink,line,rect,paper,poly,grad} from '../render/vector.js'

export function attackCard(g,v) {
  const {label,box,c,s,skill}=g
  box(1000,249,262,410)
  label(v.kind==='move'?'AFTER MOVE':'ATTACK PREVIEW',1131,285,20,gold,'center')
  line(c,[1018,300,1244,300],'#8a774e',1)
  g.portrait(v.v,1046,337,24)
  label(v.v.name,1084,335,22,paper)
  label(v.v.hp+' / '+v.v.max+' HP',1084,358,16,'#ff9f79')
  const xs=[1049,1133,1212]
  const colors=['#73eaff','#ffc868',paper]
  for(const [i,title] of ['HIT','DMG','CRIT'].entries()) {
    const n=[v.hit+'%',v.dmg,v.crit+'%'][i]
    label(n,xs[i],409,i===2?28:31,colors[i],'center')
    label(title,xs[i],433,16,paper,'center')
  }
  line(c,[1020,448,1240,448],'#a38051',1)
  let y=476
  const extras=[]
  if(v.impact) {
    const {pillar,fall,dest}=v.impact
    if(pillar!==null) extras.push('TOPPLE +4 AOE')
    else if(fall) extras.push('FALL +'+fall+' DMG')
    else if(s.tiles[dest].water) extras.push('CANAL / SOAK')
    else extras.push(skill.effect==='hook'?'PULL':'KNOCKBACK')
  }
  if(s.tiles[v.v.pos].oil && skill.effect==='fire') extras.push('IGNITE +3')
  if(v.v.wet && skill.effect==='shock') extras.push('CONDUCT +4')
  for(const m of [...extras,...v.mods].slice(0,4)) {
    const col=m.includes('-')?'#ffa284':'#8ceac5'
    label(m,1131,y,17,col,'center')
    y+=26
  }
  const badge=v.lethal?'LETHAL':v.impact?'DISPLACE':'IN RANGE'
  const color=v.lethal?'#ab3227':'#245c72'
  poly(c,[1020,580,1241,580,1232,620,1029,620],color,gold,1.6)
  label(badge,1131,608,22,paper,'center')
  label(v.kind==='move'?'CLICK TO MOVE':'CLICK TO CONFIRM',1131,644,13,gold,'center')
}
