import {paths,distance,at} from '../rules/grid-units-moves-ranges-and-turn-order.js'
import {diamond} from './readable-isometric-grid-and-elevation.js'

export function ranges(s,u,skill) {
  const zones=new Map()
  if(!u || u.done || s.outcome) return zones
  const walk=u.moved || skill.ground?new Map():paths(s,u)
  for(const t of s.tiles) {
    if(t.solid || t.p===u.pos) continue
    const v=at(s,t.p)
    const near=distance(t.p,u.pos)<=skill.range
    // On dual-purpose tiles show what a click actually does: a fire
    // technique ignites an empty slick instead of walking into it.
    if(near && t.oil && skill.effect==='fire') zones.set(t.p,'aim')
    else if(walk.has(t.p)) zones.set(t.p,'walk')
    else if(near && (!v || v.team!==u.team || skill.ally)) zones.set(t.p,'aim')
  }
  return zones
}

export function wash(c,x,y,zone,selected,hover) {
  if(!zone && !selected && !hover) return
  const blue=zone==='walk'
  diamond(c,x,y,2)
  c.fillStyle=selected?'#fff18c80':blue?'rgba(23,157,255,.28)':'rgba(255,97,41,.26)'
  c.fill()
  c.strokeStyle=hover?'#ffffee':selected?'#ffe847':blue?'#168add':'#f87336'
  c.lineWidth=selected||hover?3.5:1.6
  c.stroke()
  if(blue && !hover) {
    c.fillStyle='#127db6'
    diamond(c,x,y,49)
    c.fill()
  }
}
