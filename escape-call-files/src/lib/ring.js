// Simple ringtone using WebAudio, so the demo needs no audio file for the ringing part.
let ctx = null
let timer = null

// Call from a click handler so the browser allows sound later.
export const primeAudio = () => {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx = ctx || new AC()
    if (ctx.state === 'suspended') ctx.resume()
  } catch (e) { /* no audio available */ }
}

const beep = () => {
  if (!ctx) return
  try {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = 440
    gain.gain.value = 0.08
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.4)
  } catch (e) { /* ignore */ }
}

export const startRing = () => {
  stopRing()
  beep()
  timer = setInterval(beep, 1200)
}

export const stopRing = () => {
  if (timer) clearInterval(timer)
  timer = null
}
