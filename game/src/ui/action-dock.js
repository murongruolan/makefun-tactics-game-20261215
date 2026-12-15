import {grad,ink,paper,gold,rect,line} from '../render/vector.js'
import {glyph,hints} from './ability-icons.js'

export function dock(g) {
  const {c,unit:u,label,button,s}=g
  rect(c,0,676,1280,124,grad(c,676,124,'#213c52','#0e1e32'))
  line(c,[0,676,1280,676],gold,3)
  g.portrait(u,60,737,40,true)
  label(u.name,117,717,24,paper,'left',true)
  label(u.hp+'/'+u.max+' HP',117,745,18,'#85dfef')
  label('MOVE  '+(u.moved?0:Math.max(1,u.move-(u.wet?1:0))),117,772,17,gold)
  u.skills.forEach((a,i)=>{
    const x=268+i*188,y=690
    const active=g.slot===i
    const fg=active?ink:paper
    button('slot:'+i,x,y,178,96,'',active)
    glyph(c,x+28,y+29,a)
    label(a.name,x+51,y+35,16,fg)
    const info=u.cool[i]?'READY IN '+u.cool[i]:hints[a.effect]
    label(info,x+89,y+62,15,active?'#744128':'#9fe6fe','center')
    label('['+(i+1)+']   RANGE '+a.range,x+89,y+83,14,fg,'center')
  })
  button('undo',837,691,120,43,'Z  UNDO',false,16)
  button('wait',837,743,120,43,'G  GUARD',false,16)
  button('atlas',966,691,117,43,'M  ATLAS',false,16)
  button('guide',966,743,117,43,'H  HELP',false,16)
  button('end',1093,691,171,95,'',true)
  label('END TURN',1179,737,23,ink,'center')
  label('[ SPACE ]',1179,764,15,'#754624','center')
}
