import {cloak,body} from './royal-armor.js'
import {helm} from './helmets.js'
import {bow,sabre} from './bow-and-sabre.js'
import {shield,lance} from './shield-and-lance.js'
import {mortar,satchel} from './mortar-and-satchel.js'
import {glass,banner} from './glass-and-banner.js'
import {oval,ink,gold,poly,line} from './vector.js'

export const parts={cloak,body,helm,gear:[shield,bow,lance,glass,mortar,satchel,sabre,banner]}

export function piece(g,u,x,y,lit,target) {
  const {c,time}=g
  const rim=u.team?'#ff5345':'#46cfff'
  oval(c,x+5,y+4,32,12,'#3a243878')
  oval(c,x,y,28,12,ink,lit?gold:rim,3)
  oval(c,x,y-2,23,9,u.team?'#982531':'#0460a6')
  // An arrow on the base gives the facing used by the flank calculation.
  const dx=u.face===-1 || u.face===9?-1:1,dy=u.face<0?-1:1
  poly(c,[x+dx*27,y+dy*13,x+dx*15,y+dy*11,x+dx*22,y+dy*5],rim,ink,1.5)
  if(lit || target) {
    const glow=target?'#ff4621':'#fff36b'
    oval(c,x,y,34,16,null,glow,3)
    for(const d of [-1,1])
      poly(c,[x+d*32,y,x+d*43,y-6,x+d*43,y+6],glow,ink)
  }
  const bob=Math.sin(time*.0035+u.id)*1.3
  c.save()
  if(u.done && !g.s.outcome && u.team===g.s.phase) c.globalAlpha=.7
  g.figure(u,x,y,1.04,bob)
  c.restore()
}
