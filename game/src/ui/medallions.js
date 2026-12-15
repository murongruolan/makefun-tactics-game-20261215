import {oval,poly,ink,gold,grad,line} from '../render/vector.js'

export function medallions(g) {
  const {c}=g
  g.stars=(x,y,n,r)=>{
    for(let i=0;i<3;i++) {
      const points=[],a=x+(i-1)*r*2.5
      for(let j=0;j<10;j++) {
        const angle=Math.PI*.2*j,rad=j%2?r*.48:r
        points.push(a+rad*Math.sin(angle),y-rad*Math.cos(angle))
      }
      poly(c,points,i<n?'#ffc63c':'#5b5a51',i<n?'#fff4ac':'#957752',1.4)
    }
  }
  g.portrait=(u,x,y,r,lit=false)=>{
    // Clip the same world figure rather than keeping a second portrait
    // sheet. The boss scale is removed so every face shares an eyeline.
    const team=u.team?'#ee5346':'#4cbeff'
    const fill=u.team?['#32223b','#ac332a']:['#122b58','#2d90cc']
    oval(c,x,y,r+3,r+3,ink,lit?gold:'#0d1924',lit?3:1)
    oval(c,x,y,r,r,grad(c,y-r,r*2,...fill),lit?gold:team,2)
    c.save()
    c.clip()
    const k=r*.033
    g.figure({...u,face:u.team?-1:1},x,y+41*k,k/(u.boss?1.22:1))
    c.restore()
    if(u.boss) {
      // Crowns sit outside the circular clip.
      poly(c,[x-12,y-r+3,x-15,y-r-9,x-4,y-r-4,x,y-r-13,
        x+4,y-r-4,x+15,y-r-9,x+12,y-r+3],gold,ink,1.6)
    }
    if(lit) poly(c,[x-9,y+r,x+9,y+r,x,y+r+10],gold,ink)
  }
}
