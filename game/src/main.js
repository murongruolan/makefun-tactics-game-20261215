import {at,initiative} from './rules/sundial-order.js'
import './rules/high-ground-and-flanks.js'
import './rules/ability-chains.js'
import {terrainName} from './rules/shadow-clock.js'
import {inspect} from './feel/strike-forecast.js'
import {ready} from './feel/phase-bells.js'
import './feel/miss-readout.js'
import './visuals/citadel-projection.js'
import {silhouette} from './visuals/company-silhouettes.js'
import {ranges,wash} from './visuals/range-glass.js'
import {campaign} from './campaign/sixteen-battles.js'
import './campaign/company-roster.js'
import './campaign/obsidian-command.js'
import {ledger} from './ui/victory-ledger.js'
import * as audio from './audio/citadel-chimes.js'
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
