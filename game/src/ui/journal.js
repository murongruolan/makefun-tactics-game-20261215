import {rect,ink,paper,gold,line} from '../render/vector.js'
import {sun} from '../render/sun-disc.js'

export function journal(g) {
  const {box,label,button,c,s}=g
  rect(c,0,0,1280,800,'#12253990')
  box(112,76,1056,641,true)
  box(125,89,1030,88)
  sun(c,176,134,33)
  label('TACTICAL JOURNAL',228,146,31,gold,'left',true)
  label('LATEST FIRST',1118,142,17,paper,'right')
  if(!s.log.length) label('No orders issued yet.',640,359,23,ink,'center',true)
  const page=g.older?11:0
  s.log.slice(page,page+11).forEach(({text,tone},i)=>{
    const y=217+i*38
    const col=tone==='bad'?'#902627':tone==='gold'?'#855016':ink
    line(c,[156,y+10,1125,y+10],'#71432140',1)
    label(String(page+i+1).padStart(2,'0'),163,y,16,'#845c37')
    label(text,213,y,17,col)
  })
  label('Round '+s.round+'   /   '+s.map.name,163,658,21,ink,'left',true)
  const {damage,flanks,high,combos}=s.stats
  label(damage+' DMG    /    '+high+' HEIGHT    /    '+flanks+' FLANK    /    '+combos+' COMBO',
    163,685,16,'#6a3b2c')
  // Older records remain available when the most recent attack
  // triggered a cascade of reactions in the same phase.
  if(s.log.length>11)
    button('older',704,629,204,54,g.older?'NEWER':'OLDER')
  button('back',924,629,200,54,'CLOSE')
}
