import {bay} from './sapphire-bay.js'
import {city} from './ivory-city.js'
import {aqueduct} from './aqueduct.js'
import {slab} from './travertine.js'
import {ramparts} from './cliff.js'
import {water,falls} from './canal.js'
import {flowers,cypress} from './cypress.js'
import {pillar} from './limestone.js'
import {cover} from './stone-cover.js'
import {hazards} from './brazier.js'
import {dial} from './sun-disc.js'
import {layers,project} from '../visuals/readable-isometric-grid-and-elevation.js'
import {at} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {piece} from './company.js'
import {marker} from './health-and-status.js'
import {plotTrail,trajectory} from './trajectory.js'
import {shadowMarks} from '../ui/sundial-compass.js'
import {copperSky,embers} from './kiln-light.js'

function horizon(g) {
  const dusk=g.s.map.dusk
  if(!g.sky || g.dusk!==dusk) {
    g.dusk=dusk
    const canvas=document.createElement('canvas')
    canvas.width=1280*g.scale
    canvas.height=800*g.scale
    const c=canvas.getContext('2d')
    c.scale(g.scale,g.scale)
    bay(c,dusk)
    aqueduct(c)
    city(c)
    cypress(c,55,413,.92)
    cypress(c,92,413,.6)
    cypress(c,951,388,1.15)
    cypress(c,990,412,.91)
    if(dusk) copperSky(c)
    g.sky=canvas
  }
  g.c.drawImage(g.sky,0,0,1280,800)
}

export function battlefield(g) {
  const {s,c,unit,zones,preview,time}=g
  const order=layers(s)
  horizon(g)
  ramparts(c,s)
  falls(c,s,time)
  for(const t of order) {
    const [x,y]=project(s,t.p)
    slab(c,x,y,t,g.dusk)
    if(t.water) water(c,x,y,t,time)
    if(t.p===31 && !t.solid && !t.water) dial(c,x,y,s.hour)
    if(!s.outcome) g.wash(c,x,y,zones.get(t.p),unit.pos===t.p,g.hover===t.p)
    if(!t.solid && !t.water && !t.cover && !at(s,t.p) && t.p!==31 && t.h)
      g.label('E'+t.h,x,y+18,12,'#704229','center')
  }
  if(g.showShift && !s.outcome) shadowMarks(g)
  plotTrail(g)
  if(g.dusk) embers(c,time)
  const badges=[]
  for(const t of order) {
    const [x,y]=project(s,t.p)
    if(t.pillar) pillar(c,x,y,!!at(s,t.p-10))
    else if(t.solid) cypress(c,x,y,.93)
    else if(t.grass) flowers(c,x,y)
    if(t.cover) cover(c,x,y,t)
    if(t.fire || t.oil) hazards(c,t,x,y,time)
    const u=at(s,t.p)
    if(!u || u.id===g.walker?.id) continue
    const active=!s.outcome && u===unit
    const target=preview?.v===u && u.team!==unit.team
    piece(g,u,x,y,active,target)
    badges.push([u,x,y,active,target])
  }
  if(g.walker) {
    const {id,x,y}=g.walker
    piece(g,s.units[id],x,y,true,false)
  }
  if(!s.outcome) {
    trajectory(g)
    for(const args of badges) marker(g,...args)
  }
}
