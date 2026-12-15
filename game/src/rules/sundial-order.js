export const width = 9
export const dx = (a,b) => b%width-a%width
export const dy = (a,b) => Math.floor(b/width)-Math.floor(a/width)
export const distance = (a,b) => Math.abs(dx(a,b))+Math.abs(dy(a,b))
export const at = (s,p) => s.units.find(u=>u.hp>0 && u.pos===p)
export const adjacent = (s,p) => [p-1,p+1,p-width,p+width]
  .filter(q=>s.tiles[q] && distance(p,q)===1)
export const inRange = (s,p,r) => s.tiles.filter(t=>distance(p,t.p)<=r)
export const initiative = s => s.units.filter(u=>u.hp>0)
  .sort((a,b)=>a.team-b.team || b.speed-a.speed || a.id-b.id)

// Keep the actual cheapest path for both the ghost trail and step resolution.
export function paths(s,u) {
  const budget = Math.max(1,u.move-(u.wet?1:0))
  const routes = new Map([[u.pos,{cost:0,steps:[]}]])
  const queue = [u.pos]
  while (queue.length) {
    const p = queue.shift(), route = routes.get(p)
    for (const q of adjacent(s,p)) {
      const tile = s.tiles[q], climb = tile.h-s.tiles[p].h
      if (tile.solid || at(s,q) || Math.abs(climb)>1) continue
      const cost = route.cost+1+Math.max(0,climb)+(tile.water?1:0)
      if (cost>budget || routes.get(q)?.cost<=cost) continue
      routes.set(q,{cost,steps:[...route.steps,q]})
      queue.push(q)
    }
  }
  return routes
}
