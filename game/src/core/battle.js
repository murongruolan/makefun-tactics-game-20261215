import {readStone,sunlight} from '../rules/terrain-elevation-pillars-and-sun-shadows.js'
import {corps,techniques} from '../campaign/eight-classes-twenty-four-abilities.js'
import {enemy,forgeWarden} from '../campaign/obsidian-legion.js'
import {ready} from '../feel/clean-turn-order-and-phase-resolution.js'

function hero(art) {
  const [name,hp,move,speed,list]=corps[art]
  return {name,art,hp,move,speed,team:0,face:1,skills:techniques(list)}
}

export function battle(map,seed=1,party=[1,0,2,3],medals=[],doctrine=null) {
  if(party.length!==4 || new Set(party).size!==4 || party.some(i=>!corps[i]))
    throw Error('Deploy four distinct guards')
  const units=[]
  function deploy(u,pos) {
    units.push({...u,pos,id:units.length,max:u.hp,cool:u.skills.map(()=>0),
      moved:false,done:false,wet:0,boost:0,guard:false,watch:false})
  }
  map.allies.forEach((p,i)=>deploy(hero(party[i]),p))
  map.enemies.forEach(({p,kind,warden})=>deploy(warden?forgeWarden():enemy(kind,map.region),p))
  if(new Set(units.map(u=>u.pos)).size!==units.length)
    throw Error('Deployment overlap: '+map.name)
  const s={map,seed,party,medals,doctrine,tiles:readStone(map.plan),units,
    events:[],log:[],phase:0,round:1,stars:0,outcome:null,
    stats:{flanks:0,high:0,combos:0,damage:0,pillars:0,shots:0,hits:0}}
  s.active=ready(s)[0].id
  sunlight(s)
  return s
}
