export function missLine(roll,info) {
  const penalties=info.mods.filter(m=>m.endsWith('%') && m.includes('-'))
  return ['MISS ('+roll+' vs '+info.hit+'%)',...penalties].join('  ·  ')
}

export function record(s,text,tone='light') {
  s.log.unshift({text,tone})
  if(s.log.length>20) s.log.pop()
}

export function miss(s,u,v,roll,info) {
  // Keep the original roll: rebuilding from current terrain after the
  // next turn would report the wrong shadow penalty.
  const line=missLine(roll,info)
  record(s,u.name+' > '+v.name+'   '+line,'bad')
  s.events.push({type:'miss',p:v.pos,text:line})
  s.lastMiss={p:v.pos,text:line}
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
