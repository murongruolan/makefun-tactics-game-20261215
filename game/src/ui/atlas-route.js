import {rect,poly,oval,ink,paper,gold,line} from '../render/vector.js'
import {regions} from '../campaign/four-region-sixteen-map-campaign.js'
import {chart} from './atlas-landscape.js'
import {seal} from './terrain-seals.js'

function node(i) {
  const r=i>>2,j=r%2?3-i%4:i%4
  return [120+j*153,216+r*128+Math.sin(j*3.7+r)*5]
}

export function route(g) {
  const {c,label,box,s}=g
  box(28,102,648,581,true)
  label('FOUR REGIONS   /   SIXTEEN BATTLES',352,132,19,ink,'center',true)
  chart(c)
  const pts=g.maps.flatMap((m,i)=>node(i))
  line(c,pts,'#4c372d',6)
  c.save()
  c.setLineDash([7,5])
  line(c,pts,paper,3)
  c.restore()
  for(const [r,title] of regions.entries()) {
    const y=147+r*128
    rect(c,191,y,310,29,'#143147')
    seal(c,209,y+14,r)
    label(title.toUpperCase(),346,y+21,17,gold,'center')
  }
  g.maps.forEach((m,i)=>{
    const [x,y]=node(i),boss=m.boss
    const hue=boss?'#a12e28':s.medals[i]?'#14715f':ink
    const selected=i===g.site
    if(selected) {
      oval(c,x,y,30,30,'#ffd95b',ink,2)
      oval(c,x,y,25,25,ink,'#fff7bf',2)
    }
    oval(c,x,y,21,21,hue,selected?'#fff7bc':gold,2)
    label(i+1,x,y+7,19,paper,'center')
    if(boss) {
      poly(c,[x-15,y-18,x-18,y-31,x-6,y-26,x,y-37,x+6,y-26,x+18,y-31,x+15,y-18],
        gold,ink,1.5)
      const done=s.medals[i]
      rect(c,x+20,y-11,done?61:48,22,done?'#165e4d':hue)
      label(done?'CLEARED':'BOSS',x+(done?50:44),y+5,done?12:14,paper,'center')
    }
    const color=selected?'#ffdb7d':ink
    rect(c,x-73,y+23,146,25,color)
    label(m.name,x,y+41,m.name.length>15?13:15,selected?ink:paper,'center')
    if(s.medals[i]) {
      rect(c,x-70,y-14,49,29,'#17493e')
      g.stars(x-46,y,s.medals[i],7)
      oval(c,x-46,y-21,9,9,'#124339',gold,1)
      label('✓',x-46,y-16,15,gold,'center')
    }
    g.zone('map:'+i,x-73,y-23,146,70)
  })
}
