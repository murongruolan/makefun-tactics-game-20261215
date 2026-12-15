import {dispatch} from './navigation.js'
import {pickFigure,pickTile} from '../visuals/readable-isometric-grid-and-elevation.js'

export function pointer(g) {
  // Translate CSS pixels directly to the logical board. The backing
  // surface may be several times larger on a HiDPI display, and the
  // available area may be letterboxed on either axis.
  const canvas=g.c.canvas
  function hit(e) {
    const r=canvas.getBoundingClientRect()
    const x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*800/r.height
    const b=g.buttons.find(b=>x>=b.x && y>=b.y && x<b.x+b.w && y<b.y+b.h)
    g.hoverButton=b?.id
    if(b) {
      canvas.style.cursor='pointer'
      return b.id
    }
    canvas.style.cursor='default'
    if(g.view!=='battle') return
    // Shift lets the cursor reach the stone behind a tall silhouette.
    const p=(e.shiftKey?pickTile:pickFigure)(g.s,x,y)
    g.hover=p
    if(p<0) return
    canvas.style.cursor='crosshair'
    return 'tile:'+p
  }
  canvas.addEventListener('pointermove',hit)
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0) return
    const id=hit(e)
    if(id) dispatch(g,id)
  })
  canvas.addEventListener('contextmenu',e=>{
    e.preventDefault()
    g.slot=0
    g.hover=-1
  })
}
