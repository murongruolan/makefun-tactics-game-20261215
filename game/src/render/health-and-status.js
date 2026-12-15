import {rect,ink,poly,line,gold,paper} from './vector.js'

export function marker(g,u,x,y,selected,target) {
  // Reserve extra headroom for a crown or the gilded standard.
  // Status bars are composited after the projectile trace. Otherwise a
  // steep arc can slice through the numeric HP readout on the high side.
  const {c,s,label}=g
  const h=u.boss?124:u.art===7?98:81
  const a=x-27,b=y-h
  const team=u.team?'#ff4a44':'#47cef9'
  const frame=selected?gold:target?'#ffd48d':ink
  rect(c,a-2,b-2,58,16,frame)
  rect(c,a,b,54,12,ink)
  rect(c,a+2,b+2,36,8,'#4c3940')
  rect(c,a+2,b+2,36*u.hp/u.max,8,team)
  for(let i=1;i<4;i++) rect(c,a+2+i*9,b+2,1,8,'#17274088')
  label(u.hp,x+19,b+10.5,12,'white','center')
  if(selected) {
    poly(c,[x-10,b-17,x+10,b-17,x,b-5],gold,ink,1.8)
  }
  const status=u.watch?'EYE':u.wet?'WET':u.guard?'DEF':u.stun?'PIN':u.boost?'UP':''
  if(status) {
    rect(c,x-45,b+13,29,14,ink)
    label(status,x-30,b+24,11,gold,'center')
  }
  // A small check on spent units survives the palette shift and is
  // still legible if the two opposing base colors look similar.
  if(u.done && u.team===s.phase) {
    rect(c,a-14,b-1,14,14,ink)
    line(c,[a-12,b+5,a-8,b+9,a-3,b+2],gold,2)
  }
}
