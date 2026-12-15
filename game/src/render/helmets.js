import {poly,line,oval,grad,ink} from './vector.js'

export function helm(c,u,d) {
  const {armor,cloth,metal,trim}=d
  const glint=u.team?'#ff7054':'#bcffff'
  const hood=[1,3,5,6].includes(u.art)
  if(!hood || u.boss) {
    poly(c,[2,-54,-4,-65,-16,-64,-27,-56,-25,-64,-19,-71,-4,-74,7,-68,10,-56],
      cloth,ink,2.4)
    line(c,[-23,-64,-11,-70,-1,-70,7,-64],trim,3)
    oval(c,1,-59,7,5,metal,ink,1.7)
  }
  oval(c,0,-46,17,15,hood?cloth:armor,ink,2.3)
  if(hood) {
    poly(c,[-17,-47,-14,-57,-4,-65,10,-60,17,-50,-1,-52],cloth)
    line(c,[-17,-47,-14,-57,-4,-65,10,-60,17,-50],ink,2.2)
    line(c,[-13,-52,-4,-61,5,-59],trim,2)
  }
  poly(c,[-8,-47,5,-51,16,-47,14,-35,7,-30,-5,-33],ink)
  line(c,[-15,-44,3,-51,16,-47,17,-44],metal,3.4)
  line(c,[-4,-43,2,-41],glint,2.6)
  line(c,[10,-41,14,-43],glint,2.5)
  if(!hood) {
    poly(c,[1,-56,6,-60,8,-48,7,-35,4,-34,2,-47],metal,'#5a3f36',1)
    poly(c,[-14,-44,-7,-46,-3,-33,-11,-30],metal,ink,1.4)
  } else {
    line(c,[-8,-36,6,-33,14,-36],trim,3.5)
    if(u.art===6) line(c,[-13,-48,-28,-52,-35,-45,-44,-46],trim,4)
  }
  if(u.art===2 || u.boss) {
    poly(c,[-9,-44,-24,-50,-30,-65,-14,-56,-20,-66,-7,-56],
      '#fff6d6',ink,2)
    line(c,[-24,-58,-11,-49],metal,3)
  }
  if(u.boss) {
    poly(c,[-13,-53,-20,-78,-8,-66,0,-84,8,-64,19,-76,14,-53],
      '#ffb72a',ink,2)
    oval(c,1,-63,4,6,'#dd3548',metal,2)
  }
}
