export const heraldry=[
  ['#1959a0','#54c9fc','#ffdf86'],
  ['#156578','#51efde','#fff3b3'],
  ['#3146a1','#8199ff','#ffcd58'],
  ['#6345aa','#ddb9ff','#fff1a7'],
  ['#175580','#68b2de','#ffa741'],
  ['#287572','#92eccb','#ffb432'],
  ['#14449d','#34cbff','#fff4dd'],
  ['#095799','#92cbfc','#ffd04c']
]

export function colors(u) {
  const [cloth,trim,metal]=heraldry[u.art]
  if(u.armor) return {cloth:'#291634',trim:'#b55f14',metal:'#ffd753',
    armor:'#191627',shade:'#432537'}
  return u.team ? {
    cloth:u.boss?'#651843':'#a01f34',
    trim:u.boss?'#ff90a1':'#ff5340',
    metal:u.boss?'#ffda54':'#f3bb85',armor:'#302937',shade:'#531831'
  }:{cloth,trim,metal,armor:'#17457a',shade:'#122845'}
}

export function silhouette(c,u,x,y,k,parts,pose=0) {
  // All eight paper dolls share a sole at (0,0) and a grip at (14,-21).
  // Mirror the entire stack so the front hand always stays on its tool;
  // initiative portraits use the same parts clipped inside a medallion.
  c.save()
  c.translate(x,y)
  const flip=(u.face===9 || u.face===-1)?-1:1
  const scale=k*(u.boss?1.22:1)
  c.scale(flip*scale,scale)
  c.lineJoin='round'
  c.lineCap='round'
  const dye=colors(u)
  parts.cloak(c,u,dye)
  c.translate(0,pose)
  parts.body(c,u,dye)
  parts.helm(c,u,dye)
  parts.gear[u.art](c,dye,u)
  c.restore()
}
