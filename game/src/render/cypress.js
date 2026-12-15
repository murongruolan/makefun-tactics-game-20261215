import {poly,line,oval,noise} from './vector.js'

export function cypress(c,x,y,k=1) {
  c.save()
  c.translate(x,y)
  c.scale(k,k)
  oval(c,5,0,22,7,'#27364066')
  line(c,[0,0,0,-44],'#674331',7)
  poly(c,[-7,-12,-16,-34,-10,-68,0,-95,10,-71,17,-34,10,-17,2,-10],'#164041')
  for(let n=0;n<80;n++) {
    const h=noise(n)*77+13
    const width=4+11*Math.sin((h-12)/80*Math.PI)
    const a=(noise(n+5)-.51)*width*1.8
    const moss=a<0?(n%3?'#507535':'#94aa43'):(n%2?'#26593e':'#254b3a')
    oval(c,a,-h,width*.35,6,moss)
  }
  c.restore()
}

export function flowers(c,x,y) {
  // Low planters leave the tile's walking surface visible behind them.
  poly(c,[x-24,y-1,x+25,y-1,x+18,y+9,x-17,y+9],'#b35332','#784334',1.5)
  line(c,[x-20,y+5,x+19,y+5],'#f8b967',2)
  for(let i=0;i<35;i++) {
    const a=x+noise(i)*49-23,b=y+noise(i+5)*15-11
    oval(c,a,b,5,3,i%2?'#496c32':'#668333')
    if(i%3) oval(c,a-1,b-4,2.8,2.2,i%2?'#ff5162':'#ffb434')
  }
}

export function trailingVines(c,x,y,k) {
  for(let i=0;i<5;i++) {
    const a=x+i*6,b=y+i*3
    const h=8+noise(i+k)*35
    line(c,[a,b,a-3,b+h],'#305139',1.7)
    for(let t=0;t<h;t+=5)
      oval(c,a+(t%2?0:-3),b+t,3.8,3,t%2?'#90a73f':'#567237')
  }
}
