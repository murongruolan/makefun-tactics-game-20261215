import {rect,poly,grad,line,ink,gold,paper} from '../render/vector.js'

function cut(c,x,y,w,h,k,fill,edge,thick=1) {
  poly(c,[x+k,y,x+w-k,y,x+w,y+k,x+w,y+h-k,x+w-k,y+h,
    x+k,y+h,x,y+h-k,x,y+k],fill,edge,thick)
}

export function furniture(g) {
  const c=g.c
  g.label=(text,x,y,size=16,color=paper,align='left',serif=false)=>{
    c.fillStyle=color
    c.textAlign=align
    c.font=(serif?'bold ':'700 ')+size+'px '+(serif?'Georgia,serif':'"Segoe UI",Arial,sans-serif')
    c.fillText(text,x,y)
  }
  g.box=(x,y,w,h,light=false)=>{
    const fill=light?grad(c,y,h,'#efc688','#ffebbb','#eed197'):
      grad(c,y,h,'#233e52','#10253a','#172b3d')
    cut(c,x-2,y+3,w+4,h,13,'#0b1b2d88')
    cut(c,x,y,w,h,11,fill,'#482e1d',4)
    cut(c,x,y,w,h,11,null,'#efbd62',2.6)
    cut(c,x+5,y+5,w-10,h-10,8,null,light?'#9f653f':'#bc955955')
    for(const a of [x+8,x+w-8]) for(const b of [y+8,y+h-8])
      poly(c,[a,b-3,a+3,b,a,b+3,a-3,b],gold)
  }
  g.zone=(id,x,y,w,h)=>g.buttons.push({id,x,y,w,h})
  g.button=(id,x,y,w,h,text,lit=false,size=19)=>{
    const hover=id===g.hoverButton
    const fill=lit?grad(c,y,h,'#ffe399','#e9a344'):hover?'#326181':'#1d3d55'
    cut(c,x,y,w,h,7,fill,hover?'#fff9d0':'#ca9d52',hover?3:1.6)
    cut(c,x+4,y+4,w-8,h-8,4,null,lit?'#a66636':'#ffdfaa2e')
    g.label(text,x+w/2,y+h/2+size*.34,size,lit?ink:paper,'center')
    g.zone(id,x,y,w,h)
  }
}
