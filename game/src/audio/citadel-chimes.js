let ctx
let enabled=true
export function unlock() {
  if(!window.AudioContext) return
  ctx??=new AudioContext()
  if(ctx.state==='suspended') ctx.resume()
}
export function mute() {
  enabled=!enabled
  return enabled
}
function tone(hz,end,len,level,wave,delay=0) {
  const t=ctx.currentTime+delay
  const osc=ctx.createOscillator(), gain=ctx.createGain()
  osc.type=wave
  osc.frequency.setValueAtTime(hz,t)
  osc.frequency.exponentialRampToValueAtTime(end,t+len)
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime(level,t+.008)
  gain.gain.exponentialRampToValueAtTime(.0001,t+len)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t+len)
}
export function play(type) {
  if(!enabled || !ctx) return
  if(type==='step') tone(155,55,.12,.13,'triangle')
  else if(type==='shot') tone(360,1700,.19,.04,'sine')
  else if(type==='hit') {
    tone(150,32,.27,.24,'triangle')
    tone(780,183,.13,.06,'sawtooth')
  } else if(type==='miss') tone(420,108,.28,.06,'sine')
  else if(type==='phase' || type==='VICTORY' || type==='DEFEAT') {
    const chord=type==='DEFEAT'?[440,330,220]:type==='phase'?[523,784]:[392,523,659,784,1046]
    chord.forEach((n,i)=>tone(n,n,.7,.075,'triangle',i*.12))
  } else tone(820,990,.105,.03,'sine')
}
