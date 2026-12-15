import {dispatch} from './navigation.js'
import {distance} from '../rules/grid-units-moves-ranges-and-turn-order.js'

export function keyboard(g) {
  const actions={'1':'slot:0','2':'slot:1','3':'slot:2',' ':'end',
    g:'wait',h:'guide',l:'log',z:'undo',tab:'cycle',m:'atlas',v:'sound',d:'dial'}
  const arrows={arrowup:-9,arrowdown:9,arrowleft:-1,arrowright:1}
  window.addEventListener('keydown',e=>{
    if(e.altKey || e.ctrlKey || e.metaKey) return
    const k=e.key.toLowerCase()
    if(e.repeat && !(k in arrows)) return
    if(k==='escape') {
      if(g.view==='battle') {
        g.slot=0
        g.hover=-1
      } else dispatch(g,'back')
      return
    }
    if(g.view==='atlas' && k==='enter') return dispatch(g,'deploy')
    if(g.view==='ledger') {
      if(k==='1' || k==='2') dispatch(g,'doctrine:'+(Number(k)-1))
      if(k==='enter') dispatch(g,g.s.stars && g.s.map.index<15?'next':'atlas')
      if(k==='r') dispatch(g,'replay')
      return
    }
    if(g.view!=='battle') return
    if(k in arrows) {
      // Move along the board axes, not screen axes, and never let an
      // arrow cross a row seam into the opposite side of the field.
      e.preventDefault()
      const p=g.hover<0?g.s.units[g.s.active].pos:g.hover
      const q=p+arrows[k]
      if(g.s.tiles[q] && distance(p,q)===1) g.hover=q
    } else if(k==='enter') dispatch(g,'tile:'+g.hover)
    else if(k in actions) {
      e.preventDefault()
      dispatch(g,actions[k])
    }
  })
}
