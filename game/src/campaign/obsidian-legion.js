import {techniques} from './eight-classes-twenty-four-abilities.js'

export const legion=[
  ['Decurion',4,12,3,'blast',5,3],
  ['Sapper',5,9,4,'fire',5,3],
  ['Lictor',0,14,3,'shove',6,1],
  ['Cinder',5,10,4,'fire',5,4],
  ['Pikeman',2,11,4,'pierce',6,2],
  ['Scourge',6,9,5,'cut',6,1],
  ['Reaver',6,11,5,'sweep',5,1],
  ['Fusilier',1,10,3,'pin',4,4],
  ['Collector',3,12,4,'hook',4,3],
  ['Herald',7,12,3,'pierce',5,3],
  ['Stormglass',3,11,4,'shock',5,4],
  ['Catapult',4,13,2,'blast',5,5],
  ['Bulwark',0,16,3,'shove',5,2],
  ['Skyrider',2,10,6,'leap',5,2],
  ['Vesper',2,26,3,'hook',6,3,'IRON TEMPEST','sweep'],
  ['Nerion',3,29,4,'pin',6,4,'TIDAL ARC','shock'],
  ['Scoria',4,32,3,'blast',6,4,'FURNACE','fire'],
  ['Zenith',7,36,4,'pierce',7,3,'ECLIPSE','blast']
]

export function enemy(kind,region) {
  // Bosses replace their primary art permanently on crossing half life.
  const [name,art,life,move,effect,power,range,rage,second]=legion[kind]
  const list=[[effect.toUpperCase(),effect,power,range,85]]
  if(rage) list.push([rage,second,power+2,range+1,100])
  const skills=techniques(list)
  if(rage) skills[1].cooldown=0
  return {name,art,move,hp:life+region,speed:12-kind%7,team:1,skills,
    boss:!!rage,rage,face:-1,kind}
}

// The second patrol on the aqueduct fields a promoted Sapper. Its
// frontal plate can be bypassed by a crossfire or a rear approach.
export function forgeWarden() {
  const skills=techniques([
    ['Coal Tide','fire',5,3,85],
    ['Molten Rain','blast',7,4,100]
  ])
  skills[1].cooldown=0
  return {...enemy(1,1),name:'Forge Warden',art:0,hp:12,skills,
    armor:4,boss:true,rage:'MOLTEN RAIN'}
}
