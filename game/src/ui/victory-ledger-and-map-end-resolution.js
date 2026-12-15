export function metrics(s) {
  const t=s.stats
  const accuracy=t.shots?Math.round(t.hits*100/t.shots)+'%':'—'
  const fallen=s.units.filter(u=>!u.hp)
  return [
    ['ROUNDS  /  PAR '+s.map.par,Math.min(12,s.round)],
    ['DMG DEALT',t.damage],['FOES ROUTED',fallen.filter(u=>u.team).length],
    ['COMBOS LANDED',t.combos],['PILLARS TOPPLED',t.pillars],
    ['FLANKS',t.flanks],['ACCURACY',accuracy],['LOSSES',fallen.filter(u=>!u.team).length]
  ]
}

export function ledger(g) {
  const {s,c,box,label,button,figure,stars}=g
  const won=s.outcome==='VICTORY', gold='#ffda82',ink='#202f44',ivory='#fff1c9'
  c.fillStyle='rgba(16,29,51,.27)'
  c.fillRect(0,0,1280,800)
  box(242,25,796,750,true)
  box(256,39,768,143)
  g.sun(c,344,111,42)
  g.sun(c,936,111,42)
  label(s.outcome,640,98,52,gold,'center',true)
  label(s.map.name.toUpperCase()+(won?' CLEARED':' LOST'),640,130,21,ivory,'center')
  stars(640,155,s.stars,16)
  label('TACTICAL LEDGER',640,219,24,ink,'center',true)
  metrics(s).forEach(([name,n],i)=>{
    const x=367+182*(i%4),y=270+75*Math.floor(i/4)
    label(n,x,y,36,'#933c24','center')
    label(name,x,y+22,15,ink,'center')
  })
  const squad=s.units.filter(u=>!u.team && u.hp)
  squad.forEach((u,i)=>figure(u,640+(i-(squad.length-1)/2)*100,467,1.03))
  if(!squad.length) label('The watch has fallen.',640,439,24,ink,'center',true)
  box(268,481,744,54)
  for(const [i,region] of ['TERRACE','AQUEDUCT','FOUNDRY','SPIRE'].entries()) {
    const reached=s.medals.slice(i*4,i*4+4).some(Boolean)
    label(region+(reached?'  ✓':''),367+i*182,515,18,reached?gold:'#9ab2bc','center')
  }
  if(won) {
    const heading=g.needChoice?'PICK A DOCTRINE TO CONTINUE':'CHOOSE A DOCTRINE'
    label(heading,640,569,22,g.needChoice?'#973218':ink,'center',true)
    g.doctrines.forEach(({id,title,note},i)=>{
      const x=269+i*379,active=s.reward===id
      button('doctrine:'+i,x,583,363,84,'',active)
      label('['+(i+1)+']  '+title,x+181,618,23,active?ink:gold,'center',true)
      label(note,x+181,647,17,active?ink:ivory,'center')
    })
  } else {
    label(s.round>12?'TIME EXPIRED':'SQUAD LOST',640,600,25,ink,'center',true)
    label('Change formation in the atlas or try again.',640,636,18,ink,'center')
  }
  const more=won && s.map.index<15
  button('replay',269,690,251,58,'REPLAY')
  button(more?'next':'atlas',536,690,476,58,more?'NEXT BATTLE':'CAMPAIGN',true,22)
}
