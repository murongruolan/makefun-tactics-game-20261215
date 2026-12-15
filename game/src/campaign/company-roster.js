export const corps=[
  ['Aegis',20,4,5,[
    ['Shield Bash','shove',6,1,100],
    ['Overwatch','watch',0,0,100],
    ['Bastion','guard',0,3,100]]],
  ['Arbalest',14,5,9,[
    ['Solar Shot','fire',7,5,85],
    ['Fork Bolt','shock',6,4,90],
    ['Pin Volley','pin',5,5,100]]],
  ['Skylance',16,5,8,[
    ['Gale Hook','hook',5,4,95],
    ['Lance','pierce',8,2,95],
    ['Sky Vault','leap',5,3,100]]],
  ['Horologist',13,4,4,[
    ['Time Fray','pin',5,4,95],
    ['Chrono Swap','swap',0,5,100],
    ['Rewind','heal',0,4,100]]],
  ['Bombard',17,3,2,[
    ['Brass Shell','blast',6,5,85],
    ['Fire Arc','fire',8,4,95],
    ['Concussion','shove',6,4,90]]],
  ['Alchemist',15,5,6,[
    ['Spark','shock',6,3,100],
    ['Oil Flask','oil',0,4,100],
    ['Fire Salts','fire',7,3,100]]],
  ['Dervish',15,6,10,[
    ['Sun Sabre','cut',8,1,100],
    ['Crescent','sweep',7,1,100],
    ['Sirocco','hook',6,3,95]]],
  ['Standard',18,4,3,[
    ['Sun Spear','pierce',6,3,95],
    ['Rally','rally',0,0,100],
    ['Dawn Ward','heal',0,3,100]]]
]

export function techniques(list) {
  return list.map(([name,effect,power,range,aim],i)=>({
    name,effect,power,range,aim,cooldown:i?2:0,
    ally:['heal','watch','swap','rally','guard'].includes(effect),
    ground:effect==='oil'
  }))
}
