import {project} from '../visuals/citadel-projection.js'
import {chainLabels} from '../render/topple-trace.js'
import {gold,ink,paper,line} from '../render/vector.js'

// Keep the preview and miss above the health strip whenever possible.
// A higher-priority message reserves its rectangle before intents place.
export function badges(g) {
  const {s,c,label,preview}=g
  const units=s.units.filter(u=>u.hp)
  const occupied=units.map(u=>{
    const [x,y]=project(s,u.pos)
    return {x,y:y-(u.boss?126:u.art===7?100:83),w:u.boss?88:62,u,b:y+7}
  })
  function tag(p,text,hue,size=14,sub='',bias=0) {
    const [a,b]=project(s,p)
    const top=occupied.find(r=>r.u?.pos===p)?.y??b-76
    c.font='bold '+size+'px "Segoe UI",Arial'
    const w=Math.ceil(c.measureText(text).width)+16,h=sub?47:size+12
    const offsets=[bias,0,36+w/2,-36-w/2]
    for(const dy of [0,31,-32,-65,60,-98,89]) for(const dx of offsets) {
      const x=Math.max(w/2+8,Math.min(984-w/2,a+dx))
      const y=top-h-5+dy
      if(y<100 || y+h>600 || (x-w/2<260 && y<195)) continue
      if(occupied.some(r=>Math.abs(r.x-x)<(r.w+w)/2+3 && y<r.b+3 && y+h>r.y-3)) continue
      occupied.push({x,w,y,b:y+h})
      const l=x-w/2
      if(dx && !sub && Math.abs(dy)<32 && (size>13 || text.startsWith('MISS')))
        line(c,[a,top,Math.max(l+10,Math.min(l+w-10,a)),y+h-3],gold,2)
      c.beginPath()
      c.roundRect(l,y,w,h,sub?8:h/2)
      c.fillStyle=hue
      c.fill()
      c.strokeStyle=gold
      c.lineWidth=1.5
      c.stroke()
      label(text,x,y+size+5,size,paper,'center')
      if(sub) label(sub,x,y+39,13,gold,'center')
      return true
    }
  }
  const miss=s.lastMiss && g.time<g.missUntil?s.lastMiss:null
  if(miss) {
    const why=miss.text.split('  ·  ')[1]
    const text=why?'MISS · '+why:'MISS'
    if(!tag(miss.p,text,'#912b23',13)) tag(miss.p,'MISS','#912b23',16)
  }
  if(preview?.kind==='attack' && preview.p!==miss?.p) {
    const v=preview
    const text=v.v.hp+' → '+v.remaining+' HP'+(v.lethal?' · KO!':'')
    const [x]=project(s,v.p),[origin]=project(s,g.unit.pos)
    tag(v.p,text,v.lethal?'#92291c':ink,18, '',Math.sign(x-origin)*72)
  }
  const foes=units.filter(u=>u.team)
  for(const u of foes.filter(u=>u.boss)) {
    const trait=u.awake?'II · '+u.rage:u.armor?'I · ARMORED FRONT':'I · SUN GUARD'
    tag(u.pos,'BOSS · '+u.name.toUpperCase(),'#512039',15,trait)
  }
  chainLabels(g,occupied)
  if(!g.orders) return
  // Reserve the dashed lanes last: only the small intent chips should yield.
  for(const path of g.traces) for(let i=0;i<path.length;i+=4) {
    const x=path[i],y=path[i+1]
    occupied.push({x,y:y-4,b:y+4,w:10})
  }
  for(const u of foes) {
    if(!u.boss && u!==preview?.v && u.pos!==miss?.p)
      tag(u.pos,g.orders.plans.get(u.id).caption,'#542432',13)
  }
}
