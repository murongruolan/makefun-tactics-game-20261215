export function ledger(g) {
  // Read the settled state without granting another medal on repaint.
  const {s,c,box,label,button,figure,stars}=g
  const won=s.outcome==='VICTORY', gold='#ffda82',ink='#202f44'
  c.fillStyle='rgba(16,29,51,.31)'
  c.fillRect(0,0,1280,800)
  box(325,87,630,634,true)
  box(339,101,602,168)
  label(won?'VICTORY':'DEFEAT',640,167,54,gold,'center',true)
  label(s.map.name.toUpperCase()+(won?' CLEARED':' LOST'),640,205,22,'#fff2cd','center')
  stars(640,238,s.stars,18)
  label('TACTICAL LEDGER',640,319,29,ink,'center',true)
  const rows=[['Rounds',Math.min(12,s.round)],['High ground',s.stats.high],
    ['Combos',s.stats.combos],['Flanks',s.stats.flanks]]
  rows.forEach(([name,n],i)=>{
    const x=425+143*i
    label(n,x,385,40,'#9e4826','center')
    label(name,x,416,18,ink,'center')
  })
  const squad=s.units.filter(u=>!u.team && u.hp)
  label('SURVIVORS   /   '+squad.length+' OF 4',640,470,18,ink,'center')
  squad.forEach((u,i)=>figure(u,640+(i-(squad.length-1)/2)*96,570,1.2))
  if(!squad.length) label('The watch has fallen.',640,538,24,ink,'center',true)
  button('replay',373,617,216,62,'REPLAY')
  button(won && s.map.index<15?'next':'atlas',607,617,302,62,
    won && s.map.index<15?'NEXT BATTLE':'CAMPAIGN',true)
}
