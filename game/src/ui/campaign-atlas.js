import {route} from './atlas-route.js'
import {orders} from './terrain-seals.js'
import {doctrines} from '../core/progress.js'
import {roster} from './squad-roster.js'
import {sun} from '../render/sun-disc.js'
import {ink,gold,paper,grad,rect,noise,oval} from '../render/vector.js'

export function atlas(g) {
  const {label,c,box,button}=g
  rect(c,0,0,1280,800,grad(c,0,810,'#c08750','#ffebbd','#dca85e'))
  for(let i=0;i<2300;i++)
    oval(c,noise(i)*1280,noise(i+1)*800,1+i%4,1,'#54291211')
  box(28,18,1223,70)
  sun(c,72,53,27)
  label('CAMPAIGN ATLAS',115,65,33,gold,'left',true)
  const active=doctrines.find(d=>d.id===(g.s.reward||g.s.doctrine))
  if(active) {
    rect(c,527,33,392,40,'#355265')
    sun(c,554,53,16)
    label('DOCTRINE   /   '+active.title.toUpperCase(),732,60,18,gold,'center')
  } else label('S U N D I A L    /    C I T A D E L',706,61,18,paper,'center')
  const n=g.s.medals.filter(Boolean).length
  label(n+' / 16 CLEARED',1216,61,19,gold,'right')
  route(g)
  roster(g)
  label(g.partyHint||'BRIEFING   /   '+g.maps[g.site].name.toUpperCase(),36,732,20,ink)
  label(orders[g.site],36,762,15,'#71432d')
  button('back',694,706,195,66,'BACK')
  button('deploy',907,706,344,66,g.party.length===4?'DEPLOY   /   '+(g.site+1):'PICK '+(4-g.party.length)+' MORE',true)
}

// The deployment screen only edits a draft. Leaving without deploying
// must not change the live squad, even during a paused enemy phase.
export function draft(g) {
  g.partyHint=null
  g.view='atlas'
  g.site=g.s.map.index
  g.party=[...g.s.party]
}
