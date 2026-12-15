export const rx=54, ry=30
// Two risers must stay below a half-diamond so an E2 tile never
// covers the selectable center of the E0 tile directly behind it.
export const riser=14
export function project(s,p) {
  const x=p%9,y=Math.floor(p/9)
  return [490+(x-y)*rx,163+(x+y)*ry-s.tiles[p].h*riser]
}

export function diamond(c,x,y,inset=0) {
  const a=rx-inset,b=ry-inset*.56
  c.beginPath()
  c.moveTo(x-a,y)
  c.lineTo(x,y-b)
  c.lineTo(x+a,y)
  c.lineTo(x,y+b)
  c.closePath()
}

export function depth(p) {
  return p%9+Math.floor(p/9)
}

export function layers(s) {
  return [...s.tiles].sort((a,b)=>depth(a.p)-depth(b.p))
}

export function pickTile(s,x,y) {
  // Back-to-front drawing can overlap a lower floor with the edge of a
  // terrace. Walk that order backwards and test the actual raised diamond,
  // not the hypothetical footprint it would have on the bottom plane.
  // A click in a shared seam thus belongs to the visible foreground cell.
  for(const t of layers(s).reverse()) {
    const [a,b]=project(s,t.p)
    if(Math.abs(a-x)/rx+Math.abs(b-y)/ry<=1) return t.p
  }
  return -1
}

export function pickFigure(s,x,y) {
  const candidates=s.units.filter(u=>u.hp).sort((a,b)=>depth(b.pos)-depth(a.pos))
  for(const u of candidates) {
    const [a,b]=project(s,u.pos)
    if(Math.abs(x-a)<20 && y>b-58 && y<b+5) return u.pos
  }
  return pickTile(s,x,y)
}
