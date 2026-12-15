import {battlefield} from '../render/battlefield.js'
import {readOrders} from '../render/legion-intent.js'
import {timeline} from './initiative-bar.js'
import {rangeKey} from './range-key.js'
import {panel} from './inspection.js'
import {objective} from './objective.js'
import {dock} from './action-dock.js'
import {feedback} from '../feel/impact-and-callouts.js'
import {guide} from './field-guide.js'
import {atlas} from './campaign-atlas.js'
import {journal} from './journal.js'
import {badges} from './board-badges.js'

export function compose(g) {
  // Rebuild hit regions with each paint. Modal views replace the board
  // controls instead of layering active buttons underneath the dialog.
  const {s}=g
  g.buttons=[]
  g.unit=s.units[s.active]
  g.skill=g.unit.skills[g.slot]||g.unit.skills[0]
  if(g.view==='atlas') return atlas(g)
  // The current skill determines both the painted range and the forecast.
  g.zones=g.ranges(s,g.unit,g.skill)
  g.preview=g.anim || s.outcome || s.phase?null:g.inspect(s,g.unit,g.hover,g.skill)
  g.orders=readOrders(g)
  battlefield(g)
  if(g.view==='ledger') return g.ledger(g)
  badges(g)
  timeline(g)
  objective(g)
  rangeKey(g)
  dock(g)
  panel(g)
  feedback(g)
  if(g.view==='guide' || g.view==='log') {
    g.buttons=[]
    if(g.view==='log') journal(g)
    else guide(g)
  }
}
