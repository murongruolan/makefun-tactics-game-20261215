import {deploy,chooseDoctrine} from '../core/progress.js'
import {order} from './battle-orders.js'
import {draft} from '../ui/campaign-atlas.js'

export function dispatch(g,id) {
  g.exhibit=false
  const [action,key]=id.split(':'),n=Number(key)
  const {s}=g
  g.audio.unlock()
  g.audio.play('ui')
  if(action==='dial') {
    g.showShift=!g.showShift
    return
  }
  if(action==='doctrine') {
    if(chooseDoctrine(g,n)) g.needChoice=false
    return
  }
  if(g.view==='ledger' && s.stars && !s.reward && ['next','atlas'].includes(action)) {
    g.needChoice=true
    return
  }
  if(action==='sound') {
    g.sound=g.audio.mute()
    return
  }
  if(action==='back') {
    g.view=s.outcome?'ledger':'battle'
    g.site=s.map.index
    g.party=[...s.party]
  } else if(action==='atlas') draft(g)
  else if(action==='guide' || action==='log') {
    g.older=false
    g.view=action
  } else if(action==='older') g.older=!g.older
  else if(action==='map') g.site=n
  else if(action==='party') {
    if(g.party.includes(n)) g.party=g.party.filter(a=>a!==n)
    else if(g.party.length<4) g.party.push(n)
    else {
      // A full squad needs an explicit vacancy before a new pick.
      // Let the user know why this click did not replace a guard.
      g.partyHint='Remove a numbered guard before recruiting another.'
      return
    }
    g.partyHint=null
  } else if(action==='deploy' && g.party.length===4) deploy(g,g.site,g.party)
  else if(action==='replay') deploy(g,s.map.index,s.party)
  else if(action==='next' && s.map.index<15) deploy(g,s.map.index+1,s.party)
  else if(g.view==='battle') order(g,action,n)
}
