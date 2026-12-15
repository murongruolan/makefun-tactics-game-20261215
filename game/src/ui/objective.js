import {poly,gold,paper,line} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'
import {compass} from './sundial-compass.js'

export function objective(g) {
  const {s,c,label,box}=g
  const alive=s.units.filter(u=>u.team && u.hp).length
  const total=s.map.enemies.length
  box(1000,112,262,122)
  label('BATTLE '+String(s.map.index+1).padStart(2,'0')+'   /   16',1020,142,16,gold)
  label(s.map.name,1020,175,s.map.name.length>16?20:24,paper,'left',true)
  label('Defeat all foes',1020,211,18,paper)
  label((total-alive)+' / '+total,1242,212,20,'#ff9575','right')
  compass(g)
  if(s.doctrine && !g.showShift && g.hoverButton!=='dial') {
    box(16,203,221,41)
    label(s.doctrine==='ram'?'RAM  /  +2 TOPPLE':'LENSES  /  +10% SUN',126,230,15,gold,'center')
  }
  const t=s.tiles[g.hover]||s.tiles[g.unit.pos]
  const raised=t.h && !t.solid && !t.water
  const x=19,y=raised?590:611
  if(s.lastMiss && g.time<g.missUntil) return
  box(x,y,326,661-y)
  if(!t.shade) sun(c,x+28,y+25,17)
  else {
    poly(c,[x+15,y+25,x+29,y+10,x+43,y+25,x+29,y+40],'#52789f','#a0e3ff',1.5)
    poly(c,[x+15,y+25,x+29,y+10,x+29,y+40],'#9ac4db')
    line(c,[x+15,y+25,x+43,y+25],'#b2ecff',1.2)
  }
  const terrain=g.terrainName(t)
  label(terrain,x+53,y+31,terrain.length>25?14:15,paper)
  if(raised) label('+15% HIT  /  +2 DMG VS LOWER FOES',x+53,y+53,13,gold)
}
