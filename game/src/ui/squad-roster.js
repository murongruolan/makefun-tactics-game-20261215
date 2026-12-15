import {
  poly,
  line,
  rect,
  grad,
  paper,
  ink,
  gold,
} from '../render/vector.js'
import {
  corps,
} from '../campaign/company-roster.js'

export function roster(g) {
  // Numbers are deployment positions, not levels. Removing an earlier
  // pick renumbers the later guards and changes which of them starts
  // on the high terrace when the new squad takes the field.
  const {c,label,box,party,figure}=g
  box(694,102,557,581)
  label('SQUAD ROSTER',714,134,22,gold,'left',true)
  label('8 CLASSES   /   24 ARTS',1231,133,15,paper,'right')
  corps.forEach(([name,hp,mv,spd,skills],i)=>{
    const y=147+i*65,slot=party.indexOf(i)
    const chosen=slot>=0
    rect(c,708,y,529,62,chosen?grad(c,y,65,'#386883','#23435e'):'#193145')
    rect(c,708,y,4,62,chosen?'#ffcf64':'#71878b')
    g.figure({art:i,team:0,face:1},750,y+58,.72)
    label(name,792,y+25,20,chosen?gold:paper)
    label(hp+' HP   /   '+mv+' MOV',1182,y+24,14,'#aeeaf2','right')
    label(skills.map(a=>a[0]).join('   /   '),792,y+48,15,paper)
    const x=1207,b=y+30
    poly(c,[x-15,b,x,b-16,x+15,b,x,b+16],chosen?gold:ink,gold)
    label(chosen?slot+1:'+',x,b+6,17,chosen?ink:paper,'center')
    g.zone('party:'+i,708,y,529,62)
  })
}
