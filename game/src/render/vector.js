export function poly(c,points,fill,stroke,w=1) {
  c.beginPath()
  c.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2) c.lineTo(points[i],points[i+1])
  if(fill) {
    c.closePath()
    c.fillStyle=fill
    c.fill()
  }
  if(stroke) {
    c.lineWidth=w
    c.strokeStyle=stroke
    c.stroke()
  }
}
export const line=(c,pts,col,w)=>poly(c,pts,null,col,w)
export function oval(c,x,y,rx,ry,fill,stroke,w=1) {
  c.beginPath()
  c.ellipse(x,y,rx,ry,0,0,Math.PI*2)
  if(fill) {
    c.fillStyle=fill
    c.fill()
  }
  if(stroke) {
    c.lineWidth=w
    c.strokeStyle=stroke
    c.stroke()
  }
}
export function rect(c,x,y,w,h,col) {
  c.fillStyle=col
  c.fillRect(x,y,w,h)
}
export function grad(c,y,h,...palette) {
  // Vertical stops are evenly spaced in local coordinates.
  const brush=c.createLinearGradient(0,y,0,y+h)
  palette.forEach((col,i)=>brush.addColorStop(i/(palette.length-1),col))
  return brush
}
export function noise(n) {
  // Stateless sampling keeps stone chips, leaves and distant waves
  // independent of frame rate, camera redraws and combat's die stream.
  const wave=Math.sin(n*12.9898+78.233)*43758.5453
  return wave-Math.floor(wave)
}
export const ink='#142438',gold='#ffdb81',paper='#fff1ce'
