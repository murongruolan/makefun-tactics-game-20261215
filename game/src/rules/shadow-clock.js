const bearings=['DAWN (E)','RISE (SE)','NOON (S)','LOW (SW)','DUSK (W)','GLOW (NW)']

// The western kilns use the same six shadow lanes, offset to sunset.
// The following round is predicted without advancing the live field.
export function sunPhase(s,offset=0) {
  const hour=(s.round-1+s.map.dial+offset)%6
  const phase=(hour+(s.map.dusk?4:0))%6
  return {hour,phase,name:bearings[phase]}
}

export function inShadow(p,hour) {
  const x=p%9,y=Math.floor(p/9)
  const lane=[x,y+x,y,y-x,x-2*y,x+2*y][hour]
  return (lane+30+hour)%5===0
}

export function sunlight(s) {
  s.hour=sunPhase(s).hour
  for(const t of s.tiles) t.shade=inShadow(t.p,s.hour)
}

// The stored elevations never change when shade rotates. A cover token
// belongs to the tile it protects rather than to its screen-space wall.
// Upper-case B, C, D are terrace variants of low wall and tall parapet.
export function coverName(t) {
  if(t.rubble) return 'RUBBLE · HALF COVER'
  const wall=['STONE WALL','HIGH TERRACE','UPPER PARAPET'][t.h]
  return wall+(t.cover===40?' · FULL COVER':' · HALF COVER')
}

export function readStone(plan) {
  return plan.join('').split('').map((c,p)=>{
    const h='1BC'.includes(c)?1:'2D'.includes(c)?2:0
    return {
      p,h,solid:'P#'.includes(c),pillar:c==='P',water:c==='~',
      cover:'FCD'.includes(c)?40:'bBr'.includes(c)?25:0,
      rubble:c==='r',oil:c==='o',fire:c==='*'?3:0,
      shade:false,grass:c==='g'
    }
  })
}

export function vantage(t) {
  if(t.water) return 'CANAL BASIN'
  return t.shade?['LOWER SHADE','SHADED LEDGE','UPPER SHADE'][t.h]:
    ['SUNLIT COURT','SUNLIT LEDGE','SUNLIT CREST'][t.h]
}

export function terrainName(t) {
  if(t.water) return 'CANAL BASIN · SOAKED'
  if(t.pillar) return 'LIMESTONE PILLAR'
  if(t.solid) return 'CYPRESS GROVE'
  if(t.fire) return 'BURNING OIL · 3 DMG'
  if(t.oil) return 'OIL SLICK · FLAMMABLE'
  if(t.cover) return coverName(t)
  const name=t.h?vantage(t):t.shade?'TERRACE SHADE':'SUNLIT TERRACE'
  return name+(t.shade?' · +15% EVA':' · +15% CRIT')
}
