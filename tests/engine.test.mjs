import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {gardens} from '../game/src/maps/terrace-gardens.js'
import {spans} from '../game/src/maps/aqueduct-spans.js'
import {foundry} from '../game/src/maps/brass-foundry.js'
import {spire} from '../game/src/maps/sundial-spire.js'
import {campaign,medal,nextSite} from '../game/src/campaign/four-region-sixteen-map-campaign.js'
import {corps} from '../game/src/campaign/eight-classes-twenty-four-abilities.js'
import {legion,enemy} from '../game/src/campaign/obsidian-legion.js'
import {planAttack} from '../game/src/campaign/enemy-ai-tactical-planner-and-bosses.js'
import {battle} from '../game/src/core/battle.js'
import {command,endTurn,pass} from '../game/src/core/commands.js'
import {undoMove,select} from '../game/src/core/walk-and-undo.js'
import {simulate,decision,intent} from '../game/src/ai/execute-plan.js'
import {chooseDoctrine,deploy,progress} from '../game/src/core/progress.js'
import {metrics} from '../game/src/ui/victory-ledger-and-map-end-resolution.js'
import {inspect} from '../game/src/feel/move-and-attack-damage-hit-preview.js'
import {nextPhase,settle} from '../game/src/feel/clean-turn-order-and-phase-resolution.js'
import {makeDamage,missLine,coaching} from '../game/src/feel/miss-feedback-explains-cover-range-and-shadow.js'
import {paths,distance,adjacent,initiative} from '../game/src/rules/grid-units-moves-ranges-and-turn-order.js'
import {sunlight,readStone,sunPhase,inShadow} from '../game/src/rules/terrain-elevation-pillars-and-sun-shadows.js'
import {forecast} from '../game/src/rules/positioning-flanks-elevation-and-cover.js'
import {project,pickTile} from '../game/src/visuals/readable-isometric-grid-and-elevation.js'
import {scenario} from '../game/src/shots/scenarios.js'

const maps=campaign([gardens,spans,foundry,spire])

function arena(art=0) {
  const party=[art,...[0,1,2,3].filter(k=>k!==art)].slice(0,4)
  const s=battle(maps[0],1,party)
  s.tiles=readStone(Array(8).fill('.........'))
  s.units.forEach((u,i)=>{u.pos=[30,0,1,2,31,70,71,69][i]})
  const [u,a,b,c,v,w]=s.units
  v.hp=v.max=40
  s.active=0
  return {s,u,a,b,c,v,w}
}

test('weighted walk respects edges, climb, occupancy and canals',()=>{
  const {s,u,v}=arena()
  assert(!adjacent(s,8).includes(9))
  s.tiles[21].solid=true
  s.tiles[29].h=2
  s.tiles[39].water=true
  const r=paths(s,u)
  assert(!r.has(v.pos))
  assert(!r.has(21))
  assert(!r.has(29))
  assert.equal(r.get(39).cost,2)
  s.tiles[29].h=1
  assert.equal(paths(s,u).get(29).cost,2)
  assert.deepEqual(r.get(48).steps,[39,48])
})

test('undo refunds movement and hazard damage, not completed attacks',()=>{
  const {s,u}=arena(1)
  s.tiles[39].fire=1
  assert(command(s,39))
  assert.equal(u.hp,u.max-3)
  assert(undoMove(s))
  assert.equal(s.units[0].hp,u.max)
  assert.equal(s.units[0].pos,30)
  assert(command(s,31))
  assert.equal(undoMove(s),false)
})

test('height, full and half cover, rear and engaged flanks',()=>{
  const {s,u,v,a}=arena(1)
  v.pos=33
  const f=()=>forecast(s,u,v,u.skills[0])
  assert.equal(f().hit,85)
  assert.equal(f().dmg,7)
  s.tiles[u.pos].h=2
  assert.equal(f().hit,100)
  assert.equal(f().dmg,9)
  s.tiles[v.pos].cover=25
  assert.equal(f().hit,75)
  s.tiles[v.pos].cover=40
  assert.equal(f().hit,60)
  v.face=1
  assert.equal(f().dmg,12)
  v.face=-1
  a.pos=34
  assert(f().flank)
  assert.equal(f().dmg,12)
})

test('six different shadow projections rotate back to dawn',()=>{
  const {s,u,v}=arena(1)
  const seen=[]
  for(let round=1;round<=7;round++) {
    s.round=round
    sunlight(s)
    seen.push(s.tiles.filter(t=>t.shade).map(t=>t.p).join())
  }
  assert.equal(new Set(seen).size,6)
  assert.equal(seen[0],seen[6])
  s.tiles[u.pos].shade=true
  s.tiles[v.pos].shade=true
  const f=forecast(s,u,v,u.skills[0])
  assert.equal(f.crit,5)
  assert.equal(f.hit,70)
})

test('tactics opener preview is the action actually resolved',()=>{
  const {s}=scenario(maps,'?shot=tactics&seed=1')
  const u=s.units[s.active]
  const state=structuredClone(s)
  const p=inspect(s,u,41,u.skills[0])
  assert.deepEqual(s,state)
  assert.deepEqual([p.hit,p.dmg,p.lethal,p.high,p.flank],[85,12,true,true,true])
  assert(command(s,41))
  assert.equal(p.v.hp,0)
  assert.equal(s.stats.damage,p.dmg)
})

test('illegal targets preserve activation and RNG',()=>{
  const {s}=arena()
  const copy=structuredClone(s)
  assert.equal(command(s,70),false)
  assert.equal(command(s,900),false)
  assert.equal(command(s,31,8),false)
  assert.deepEqual(s,copy)
})

for(const [art,[name,,,speed,list]] of corps.entries()) {
  for(const [i,[skillName,fx]] of list.entries()) {
    test(name+' / '+skillName+' spends one action and applies '+fx,()=>{
      const {s,u,v,w}=arena(art)
      assert.equal(u.speed,speed)
      const a=u.skills[i]
      w.pos=32
      if(fx==='shove') w.pos=40
      if(fx==='hook') v.pos=33
      if(fx==='heal') u.hp-=9
      if(fx==='shock') v.wet=1
      const p=a.ally && fx!=='swap'?u.pos:v.pos
      assert(command(s,p,i))
      assert(u.done)
      assert.equal(u.cool[i],a.cooldown)
      assert.notEqual(s.active,u.id)
      if(a.power) assert(v.hp<v.max)
      if(fx==='shove') assert.equal(v.pos,32)
      if(fx==='guard') assert(u.guard)
      if(fx==='fire') assert(s.tiles[31].fire)
      if(fx==='watch') assert(u.watch)
      if(fx==='pin') assert(v.stun)
      if(fx==='leap') assert.notEqual(u.pos,30)
      if(fx==='oil') assert(s.tiles[31].oil)
      if(fx==='rally') assert(u.boost)
      if(fx==='swap') assert.deepEqual([u.pos,v.pos],[31,30])
      if(fx==='heal') assert.equal(u.hp,u.max-2)
      if(['shock','pierce','sweep','blast'].includes(fx)) assert(w.hp<w.max)
    })
  }
}

test('a pillar collapses into walkable half-cover and damages neighbors',()=>{
  const {s,v,w}=arena()
  Object.assign(s.tiles[32],{solid:true,pillar:true})
  w.pos=41
  assert(command(s,31))
  assert.equal(v.hp,30)
  assert.equal(w.hp,w.max-4)
  assert(s.tiles[32].rubble && !s.tiles[32].solid)
  assert.equal(s.tiles[32].cover,25)
})

test('canal shove slows and conducts the following fork bolt',()=>{
  const {s,v,a,w}=arena()
  s.tiles[32].water=true
  w.pos=33
  a.pos=22
  assert(command(s,31))
  assert.equal(v.pos,32)
  assert.equal(v.wet,2)
  assert(Math.max(...[...paths(s,v).values()].map(r=>r.cost))<v.move)
  assert(select(s,a.id))
  assert(command(s,32,1))
  assert.equal(w.hp,w.max-4)
})

test('oil strip ignites from an unoccupied edge and burns the middle',()=>{
  const {s,a,v}=arena(5)
  const bow=s.units.find(p=>p.art===1)
  bow.pos=13
  assert(command(s,31,1))
  assert(select(s,bow.id))
  assert(command(s,32))
  assert(s.tiles.slice(30,33).every(t=>t.fire===3 && !t.oil))
  assert.equal(v.hp,37)
})

test('hook drops two tiers and opens an allied riposte',()=>{
  const {s,u,a,v}=arena(2)
  a.pos=40
  v.pos=34
  s.tiles[34].h=2
  const f=inspect(s,u,34,u.skills[0])
  assert.equal(f.impact.fall,6)
  assert(command(s,34))
  assert.equal(v.pos,31)
  assert.equal(v.hp,40-f.dmg-6-5)
  assert(s.log.some(row=>row.text.includes('FLANK RIPOSTE')))
})

test('Chrono Swap triggers a single reserved Overwatch reaction',()=>{
  const {s,u,c,v}=arena()
  c.pos=29
  assert(command(s,u.pos,1))
  assert(select(s,c.id))
  assert(command(s,v.pos,1))
  assert.equal(v.hp,34)
  assert(!u.watch)
  assert.equal(s.stats.combos,1)
})

test('real replay reports the missed roll and the cover and shadow penalties',()=>{
  const {s}=scenario(maps,'?shot=combo&seed=2')
  assert.match(s.lastMiss.text,/MISS \(78 vs 60%\).*STONE COVER -40%.*SHADOW -15%/)
  assert(s.log[0].text.includes(s.lastMiss.text))
  assert(s.tiles[58].rubble)
  assert(s.tiles.slice(23,26).every(t=>t.fire))
  assert.match(missLine(91,{hit:80,mods:['RANGE -5%']}),/RANGE -5%/)
})

test('victory is reproducible and medal progression respects best stars',()=>{
  const {s}=scenario(maps,'?shot=victory&seed=4')
  assert.equal(s.outcome,'VICTORY')
  assert.equal(s.stars,3)
  medal(s)
  s.stars=1
  medal(s)
  assert.equal(s.map.name,'Aqueduct & Brazier')
  assert.equal(s.medals[4],3)
  assert.equal(nextSite(s.medals),5)
  assert.equal(s.map.par,6)
  assert.deepEqual(metrics(s).map(row=>row[1]),[4,64,5,3,2,4,'92%',0])
  assert.equal(s.stats.hits,12)
  assert.equal(s.stats.shots,13)
})

test('all six dial predictions match the next live round on every map',()=>{
  for(const map of maps) {
    const s=battle(map)
    const first=sunPhase(s)
    for(let i=0;i<6;i++) {
      const next=sunPhase(s,1)
      assert.notEqual(next.name,sunPhase(s).name)
      const shade=s.tiles.map(t=>inShadow(t.p,next.hour))
      nextPhase(s)
      nextPhase(s)
      assert.deepEqual(sunPhase(s),next)
      assert.deepEqual(s.tiles.map(t=>t.shade),shade)
    }
    assert.deepEqual(sunPhase(s),first)
  }
  assert.equal(sunPhase(battle(maps[0])).name,'DAWN (E)')
  assert.equal(sunPhase(battle(maps[4])).name,'DUSK (W)')
})

test('intent chip predicts an enemy decision without touching the battle',()=>{
  const {s,v}=arena()
  const copy=structuredClone(s)
  const prediction=intent(s,v)
  assert.deepEqual(s,copy)
  const plan=planAttack(s,v)
  assert.equal(prediction.target,plan.target)
  assert.equal(prediction.from,plan.p)
  assert.equal(prediction.dmg,forecast(s,v,s.units[plan.target],v.skills[plan.skill],plan.p).dmg)
  assert.match(prediction.caption,/BLAST \d+/)
  v.stun=true
  v.pos=8
  assert.equal(intent(s,v).caption,'GUARD')
})

test('miss coaching names a reachable firing square and recomputes its hit',()=>{
  const {s}=scenario(maps,'?shot=combo&seed=2')
  const u=s.units[0],v=s.units[4],skill=u.skills[2]
  const [,column,row,percent]=s.lastMiss.tip.match(/FROM ([A-I])([1-8]) .*?→ (\d+)% HIT/)
  const p=(+row-1)*9+column.charCodeAt(0)-65
  assert(paths(s,u).has(p))
  assert(distance(p,v.pos)<=skill.range)
  assert.equal(forecast(s,u,v,skill,p).hit,+percent)
  assert(+percent>60)
  u.moved=true
  assert(!coaching(s,u,v,skill,forecast(s,u,v,skill)).startsWith('FROM'))
})

test('normal damage plus terrain chain predicts remaining HP and the KO pill',()=>{
  const {s}=scenario(maps,'?shot=combo&seed=2')
  const u=s.units[s.active]
  const p=inspect(s,u,41,u.skills[0])
  assert.deepEqual([p.v.hp,p.dmg,p.impact.topple,p.remaining],[17,6,4,7])
  assert(command(s,41))
  assert.equal(p.v.hp,p.remaining)
  const early=battle(maps[0])
  const archer=early.units[early.active]
  const f=inspect(early,archer,41,archer.skills[0])
  assert.deepEqual([f.base,f.remaining,f.lethal],[85,0,true])
})

test('Forge Warden front armor is directional and changes art at half HP',()=>{
  const s=battle(maps[4]),boss=s.units.find(u=>u.boss)
  assert.equal(boss.name,'Forge Warden')
  assert.equal(planAttack(s,boss).skill,0)
  const u=s.units[0]
  const front=forecast(s,u,boss,u.skills[0],boss.pos-1)
  const rear=forecast(s,u,boss,u.skills[0],boss.pos+1)
  assert(front.mods.includes('FRONT PLATE -4 DMG'))
  assert(rear.flank && rear.dmg>front.dmg)
  makeDamage(s,u)(boss,6,'STRIKE')
  assert(boss.awake)
  assert.equal(planAttack(s,boss).skill,1)
})

test('Tide Palace checkpoint represents seven cleared sites and an active doctrine',()=>{
  const g=scenario(maps,'?shot=campaign&seed=3')
  assert.equal(nextSite(g.s.medals),7)
  assert.equal(g.site,7)
  assert.equal(g.s.map.name,'Tide Palace')
  assert(g.s.map.boss && g.s.medals[3])
  assert.equal(g.s.doctrine,'lenses')
})

test('Gilded Lenses carries forward into sunlight but not shade or hostile turns',()=>{
  const g={...scenario(maps,'?shot=victory&seed=4'),maps}
  assert(chooseDoctrine(g,0))
  deploy(g,5,g.s.party)
  assert.equal(g.s.doctrine,'lenses')
  const {s,u,v}=arena(1)
  s.doctrine=g.s.doctrine
  assert.equal(forecast(s,u,v,u.skills[0]).hit,95)
  assert.equal(forecast(s,v,u,v.skills[0]).hit,85)
  s.tiles[u.pos].shade=true
  assert.equal(forecast(s,u,v,u.skills[0]).hit,85)
  assert(!chooseDoctrine(g,1))
})

test('Heavy Ram replaces lenses and applies +2 to every topple victim',()=>{
  const g={...scenario(maps,'?shot=victory&seed=4'),maps}
  assert(chooseDoctrine(g,0))
  assert(chooseDoctrine(g,1))
  assert(!chooseDoctrine(g,2))
  deploy(g,5,g.s.party)
  assert.equal(g.s.doctrine,'ram')
  const {s,u,v,w}=arena()
  s.doctrine=g.s.doctrine
  Object.assign(s.tiles[32],{solid:true,pillar:true})
  w.pos=41
  const p=inspect(s,u,31,u.skills[0])
  assert.equal(p.impact.topple,6)
  assert(command(s,31))
  assert.equal(w.hp,w.max-6)
  assert.equal(v.hp,p.remaining)
  assert.equal(s.stats.pillars,1)
})

test('doctrines survive reload; exhibition rewards do not touch campaign saves',()=>{
  const saved=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  const data=new Map()
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    setItem:(k,v)=>data.set(k,v),getItem:k=>data.get(k)
  }})
  try {
    const g=scenario(maps,'?shot=victory&seed=4')
    chooseDoctrine(g,0)
    assert.equal(data.size,0)
    g.shot=null
    chooseDoctrine(g,1)
    const next=scenario(maps,'',progress())
    assert.equal(next.s.map.index,5)
    assert.equal(next.s.doctrine,'ram')
  } finally {
    if(saved) Object.defineProperty(globalThis,'localStorage',saved)
    else delete globalThis.localStorage
  }
})

test('defeat, time limit and phase reset are terminal or reversible as appropriate',()=>{
  const {s}=arena()
  endTurn(s)
  assert.equal(s.phase,1)
  assert(s.units[0].guard)
  nextPhase(s)
  assert(!s.units[0].guard)
  s.round=12
  endTurn(s)
  nextPhase(s)
  assert.equal(s.outcome,'DEFEAT')
  assert(!command(s,31))
  const b=battle(maps[1])
  b.units.filter(u=>!u.team).forEach(u=>u.hp=0)
  assert(settle(b))
  assert.equal(b.outcome,'DEFEAT')
})

test('eight unique classes and fourteen enemy types plus four phase bosses',()=>{
  assert.equal(new Set(corps.map(row=>row[0])).size,8)
  assert.equal(new Set(corps.flatMap(row=>row[4].map(a=>a[0]))).size,24)
  assert.equal(new Set(legion.map(row=>row[0])).size,18)
  for(let i=0;i<18;i++) {
    const a=enemy(i,0)
    assert.equal(a.boss,i>=14)
    assert(a.skills[0].power>0 && a.skills[0].range>0)
    if(!a.boss) continue
    const s=battle(maps[4*(i-14)+3])
    const boss=s.units[4]
    makeDamage(s,s.units[0])(boss,Math.ceil(boss.hp/2),'TEST')
    assert(boss.awake)
    assert.equal(planAttack(s,boss).skill,1)
  }
})

test('campaign has sixteen different plans and four bosses',()=>{
  assert.equal(new Set(maps.map(m=>m.plan.join())).size,16)
  assert.equal(maps.filter(m=>m.boss).length,4)
})

for(const map of maps) {
  test(map.name+' / valid deployment, AI planning, full battle',()=>{
    const s=battle(map,4)
    assert.equal(s.tiles.length,72)
    assert(map.plan.every(row=>row.length===9))
    assert(s.units.every(u=>s.tiles[u.pos] && !s.tiles[u.pos].solid))
    assert.equal(initiative(s).length,s.units.length)
    for(const t of s.tiles) {
      const [x,y]=project(s,t.p)
      assert.equal(pickTile(s,x,y),t.p)
    }
    const foe=s.units[4]
    const plan=planAttack(s,foe)
    assert(paths(s,foe).has(plan.p))
    if(plan.target!==null)
      assert(distance(plan.p,s.units[plan.target].pos)<=foe.skills[plan.skill].range)
    simulate(s)
    assert(['VICTORY','DEFEAT'].includes(s.outcome))
    assert.equal(s.outcome==='VICTORY',s.units.every(u=>!u.team || !u.hp))
    assert(s.round<=13)
    const repeat=simulate(battle(map,4))
    assert.deepEqual(s.stats,repeat.stats)
    assert.equal(s.outcome,repeat.outcome)
  })
}

test('offline distribution and source budget',()=>{
  const files=readdirSync('game',{recursive:true}).map(p=>'game/'+p).filter(p=>statSync(p).isFile())
  const modules=files.filter(p=>p.endsWith('.js'))
  assert(modules.length>=76 && modules.length<=84)
  assert(files.reduce((n,p)=>n+statSync(p).size,0)<=156000)
  for(const file of files) {
    const text=readFileSync(file,'utf8')
    assert.doesNotMatch(text,/https?:\/\/|<(input|select|textarea)\b|\bfetch\(/i)
    if(file.endsWith('.js')) assert(statSync(file).size>=1200 && statSync(file).size<=3800,file)
  }
})
