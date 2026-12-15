import {gold,paper,line,ink} from '../render/vector.js'
import {attackCard} from './attack-forecast.js'

export function panel(g) {
  const {s,unit,skill,label,box,preview:v,c}=g
  if(v?.kind==='attack') return attackCard(g,v)
  if(v?.kind==='move' && v.shot) return attackCard(g,{...v,...v.shot,v:v.next})
  const foe=g.at(s,g.hover)
  const inspect=foe && foe.team!==unit.team
  const u=inspect?foe:unit
  const a=inspect?u.skills[u.awake?1:0]:skill
  box(1000,249,262,410)
  label(inspect?'ENEMY INTEL':v?.kind==='move'?'MOVE PREVIEW':'TACTICAL INTEL',1131,287,21,gold,'center')
  g.figure(u,1130,401,1.13)
  label(u.name,1131,430,23,paper,'center',true)
  label(u.hp+' HP    /    '+u.move+' MOVE',1131,458,17,'#a1dbf3','center')
  line(c,[1020,475,1241,475],'#85653f',1.5)
  label(a.name,1131,505,22,gold,'center')
  label('RANGE '+a.range+'    /    '+a.power+' DMG',1131,533,16,paper,'center')
  if(v?.route) {
    label('COST '+v.route.cost+' MOVE',1131,570,18,'#82e1fd','center')
    label('Click tile to march',1131,601,17,paper,'center')
  } else {
    const order=inspect && g.orders?.plans.get(u.id)
    label(inspect?'Out of range':v?'Click to confirm':'Hover a tile or foe',1131,578,17,'#88dff5','center')
    const plan=order?(order.target==null?'Intent: GUARD':'Threat: '+s.units[order.target].name):
      '1 move + 1 action'
    label(s.phase?'Resolving orders':plan,1131,605,16,paper,'center')
  }
  label('[H]  FIELD GUIDE',1131,638,15,gold,'center')
}
