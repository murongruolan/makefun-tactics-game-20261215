import {grad,rect,poly,oval,noise,line} from './vector.js'

function pavilion(c,x,y,w,h,roof) {
  // Anchor the base before drawing the roof and drum.
  c.save()
  c.translate(x,y)
  rect(c,0,-h,w,h,'#b58367')
  rect(c,0,-h,w*.68,h,'#ffe5b1')
  for(let i=0;i<3;i++) {
    const a=w*(.1+i*.18)
    oval(c,a,-h+14,w*.05,6,'#685758')
    rect(c,a-w*.05,-h+14,w*.1,8,'#685758')
  }
  if(roof) {
    rect(c,w*.45,-h-w*.72,2,w*.42,'#bd7531')
    oval(c,w*.45,-h-w*.72,3,3,'#ffdb67')
    oval(c,w*.45,-h,w*.44,w*.45,grad(c,-h-w*.5,w*.51,'#65bbb9','#157e90','#264766'))
    for(let i=1;i<=3;i++) oval(c,w*.45,-h,w*i*.095,w*.44,null,'#ffd295a6',1)
    rect(c,0,-h,w,20,'#f5cea1')
    for(let j=4;j<w-4;j+=10) {
      rect(c,j,-h+4,4,11,'#a56f53')
      rect(c,j,-h+4,1,11,'#754a3c')
    }
  } else poly(c,[-4,-h,w*.38,-h-11,w*.77,-h-11,w+4,-h],'#cd6040')
  line(c,[-3,-h,w+3,-h],'#ecaa5f',4)
  c.restore()
}

export function city(c) {
  for(const center of [18,925]) {
    poly(c,[center-160,380,center+145,353,center+66,412,center-46,399],'#467481')
    pavilion(c,center-32,350,90,131,true)
    for(let i=0;i<14;i++) {
      const x=center-135+noise(i+3)*245
      pavilion(c,x,355+i*2,25+noise(i)*33,50+noise(i+20)*46,i%4===1)
    }
  }
}
