import {paths,distance,at} from '../rules/sundial-order.js'
import {diamond} from './citadel-projection.js'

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

// Clip to the current diamond, whether on the field or in the brass key.
export function hatch(c,x,y,key=false) {
  c.save()
  c.clip()
  c.beginPath()
  const r=key?18:54,step=key?7:20
  for(let i=-2;i<=2;i++) {
    c.moveTo(x+i*step-r,y+r)
    c.lineTo(x+i*step+r,y-r)
  }
  c.strokeStyle=key?'#ff7271':'rgba(239,68,68,0.35)'
  c.lineWidth=key?2.4:1.8
  c.stroke()
  c.restore()
}

export function wash(c,x,y,zone,selected,hover,threat) {
  const blue=zone==='walk'
  if(zone || selected || hover) {
    diamond(c,x,y,3)
    c.fillStyle=selected?'#fff18c80':!zone?'#fff4be44':
      blue?'rgba(56,189,248,0.30)':'rgba(249,115,22,0.28)'
    c.fill()
    if(zone) {
      c.save()
      c.clip()
      c.lineWidth=9
      c.strokeStyle=blue?'#00baff55':'#ff750066'
      c.stroke()
      c.restore()
    }
    c.strokeStyle=blue?'#0959899c':'#ad401288'
    c.lineWidth=3.6
    c.stroke()
    c.strokeStyle=hover?'#ffffee':selected?'#ffe847':blue?'#38bdf8':'#fb923c'
    c.lineWidth=selected||hover?3.5:1.8
    c.stroke()
  }
  if(threat) {
    diamond(c,x,y,7)
    hatch(c,x,y)
  }
  if(blue && !hover) {
    diamond(c,x,y,49)
    c.fillStyle='#0b76ab'
    c.fill()
  } else if(zone==='aim' && !hover) {
    c.beginPath()
    c.ellipse(x,y,8,4.5,0,0,Math.PI*2)
    c.strokeStyle='#b54413'
    c.lineWidth=2
    c.stroke()
  }
}
