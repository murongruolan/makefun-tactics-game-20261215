import {rect,poly,ink,gold,paper,line} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'

export function objective(g) {
  const {s,c,label,box}=g
  const alive=s.units.filter(u=>u.team && u.hp).length
  const total=s.map.enemies.length
  box(1000,112,262,122)
  label('BATTLE '+String(s.map.index+1).padStart(2,'0')+'   /   16',1020,142,16,gold)
  label(s.map.name,1020,175,s.map.name.length>16?20:24,paper,'left',true)
  label('Defeat all foes',1020,211,18,paper)
  label((total-alive)+' / '+total,1242,212,20,'#ff9575','right')
  // Give the band rotation a visible clock on the command strip. This
  // counts shadow orientations, not rounds remaining in the battle.
  if(s.round>1) {
    box(17,112,184,47)
    sun(c,44,136,17)
    label('DIAL  '+(s.hour+1)+' / 6',73,142,17,gold)
  }
  if(s.map.boss && s.units[4].hp) {
    const boss=s.units[4]
    box(17,171,197,46)
    label(boss.awake?boss.rage:boss.name+'   /   I',113,200,17,paper,'center')
  }
  const t=s.tiles[g.hover]||s.tiles[g.unit.pos]
  const x=19,y=611
  if(s.lastMiss && g.time<g.missUntil) return
  box(x,y,292,50)
  if(!t.shade) sun(c,x+28,y+25,17)
  else poly(c,[x+15,y+26,x+29,y+10,x+43,y+26,x+29,y+40],'#739bbd')
  label('E'+t.h+'   /   '+g.terrainName(t),x+52,y+31,16,paper)
}
