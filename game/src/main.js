import {at,initiative} from './rules/grid-units-moves-ranges-and-turn-order.js'
import './rules/positioning-flanks-elevation-and-cover.js'
import './rules/unit-abilities-combine-into-tactical-chains.js'
import {terrainName} from './rules/terrain-elevation-pillars-and-sun-shadows.js'
import {inspect} from './feel/move-and-attack-damage-hit-preview.js'
import {ready} from './feel/clean-turn-order-and-phase-resolution.js'
import './feel/miss-feedback-explains-cover-range-and-shadow.js'
import './visuals/readable-isometric-grid-and-elevation.js'
import {silhouette} from './visuals/distinct-unit-class-silhouettes.js'
import {ranges,wash} from './visuals/translucent-range-overlay-never-hides-board.js'
import {campaign} from './campaign/four-region-sixteen-map-campaign.js'
import './campaign/eight-classes-twenty-four-abilities.js'
import './campaign/enemy-ai-tactical-planner-and-bosses.js'
import {ledger} from './ui/victory-ledger-and-map-end-resolution.js'
import * as audio from './audio/procedural-tactical-foley-and-chimes.js'
import {gardens} from './maps/terrace-gardens.js'
import {spans} from './maps/aqueduct-spans.js'
import {foundry} from './maps/brass-foundry.js'
import {spire} from './maps/sundial-spire.js'
import {scenario} from './shots/scenarios.js'
import {finish,progress,doctrines} from './core/progress.js'
import {sun} from './render/sun-disc.js'
import {decision} from './ai/execute-plan.js'
import {updateQueue} from './feel/animation-queue.js'
import {parts} from './render/company.js'
import {furniture} from './ui/brass-frame.js'
import {medallions} from './ui/medallions.js'
import {compose} from './ui/composition.js'
import {keyboard} from './input/keyboard.js'
import {pointer} from './input/pointer.js'

const maps=campaign([gardens,spans,foundry,spire])
const c=document.querySelector('#game').getContext('2d',{alpha:false})
const scale=Math.min(3,Math.max(1,devicePixelRatio))
c.canvas.width=Math.round(scale*1280)
c.canvas.height=Math.round(scale*800)
c.scale(scale,scale)
c.lineJoin='round'

const g={c,maps,scale,at,initiative,terrainName,inspect,ready,wash,ranges,audio,
  ledger,doctrines,sun,sound:true,time:0,buttons:[],...scenario(maps,location.search,progress())}
g.party=[...g.s.party]
g.exhibit=!!g.shot
if(g.exhibit) g.time=720
g.figure=(u,x,y,k,bob)=>silhouette(c,u,x,y,k,parts,bob)
furniture(g)
medallions(g)
keyboard(g)
pointer(g)

let last=0
function loop(now) {
  if(g.view==='battle' && !g.exhibit) {
    g.time+=Math.min(66,now-last)
    updateQueue(g)
    if(!g.anim) {
      if(g.s.outcome) finish(g)
      else if(g.s.phase) {
        g.slot=0
        decision(g.s)
      }
    }
  }
  last=now
  compose(g)
  requestAnimationFrame(loop)
}
loop(0)
