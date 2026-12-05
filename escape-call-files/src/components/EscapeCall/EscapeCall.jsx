import React, { useEffect, useRef, useState } from 'react'
import { LANGS, PERSONAS, CALLER_NAMES, SCRIPTS } from '../../data/escape'
import { primeAudio, startRing, stopRing } from '../../lib/ring'
import './EscapeCall.css'

// All labels live here (English · Amharic), so this file needs nothing else from your app.
const L = {
  title: 'Escape call · የማምለጫ ጥሪ',
  language: 'Language · ቋንቋ',
  caller: 'Who is calling? · ማን ይደውላል?',
  delay: 'Call arrives in · ጥሪው የሚመጣው በ',
  now: 'Right now · አሁኑኑ',
  seconds: 'seconds · ሰከንድ',
  trigger: 'Trigger call · ጥሪ ጀምር',
  close: 'Close · ዝጋ',
  arriving: 'Call arriving in · ጥሪ በመምጣት ላይ',
  cancel: 'Cancel · ሰርዝ',
  incoming: 'Incoming call · ገቢ ጥሪ',
  decline: 'Decline · አትቀበል',
  answer: 'Answer · አንሳ',
  end: 'End call · ጥሪ ጨርስ',
  noAudio: 'No recording for this language yet. Showing captions only. · ለዚህ ቋንቋ ገና ቅጂ የለም። ጽሑፍ ብቻ ይታያል።',
}

const DELAYS = [0, 5, 15, 30]
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export const EscapeCall = ({ onClose }) => {
  const [lang, setLang] = useState('am')
  const [persona, setPersona] = useState('brother')
  const [delay, setDelay] = useState(0)
  const [phase, setPhase] = useState('setup') // setup | countdown | ringing | incall
  const [left, setLeft] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [note, setNote] = useState('')
  const audioRef = useRef(null)

  const stopVoice = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }

  // countdown before the call arrives
  useEffect(() => {
    if (phase !== 'countdown') return
    if (left <= 0) { setPhase('ringing'); return }
    const id = setTimeout(() => setLeft((l) => l - 1), 1000)
    return () => clearTimeout(id)
  }, [phase, left])

  // ringtone while ringing
  useEffect(() => {
    if (phase !== 'ringing') return
    startRing()
    return () => stopRing()
  }, [phase])

  // call duration timer
  useEffect(() => {
    if (phase !== 'incall') return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [phase])

  // stop all sound if the screen closes
  useEffect(() => () => { stopRing(); stopVoice() }, [])

  const trigger = () => {
    primeAudio() // must run inside the click so the browser allows sound later
    setNote('')
    if (delay > 0) { setLeft(delay); setPhase('countdown') } else setPhase('ringing')
  }

  // 1) recorded clip  2) browser voice  3) captions only
  const speak = () => {
    const info = LANGS.find((l) => l.id === lang)
    if (!('speechSynthesis' in window)) { setNote(L.noAudio); return }
    const prefix = info.speech.split('-')[0]
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(prefix))
    if (!voice) { setNote(L.noAudio); return }
    const u = new SpeechSynthesisUtterance(SCRIPTS[lang][persona])
    u.voice = voice
    u.lang = voice.lang
    window.speechSynthesis.speak(u)
  }

  const playVoice = () => {
    let fell = false
    const fallback = () => { if (!fell) { fell = true; speak() } }
    const audio = new Audio(`/audio/${lang}_${persona}.mp3`)
    audioRef.current = audio
    audio.onerror = fallback
    audio.play().catch(fallback)
  }

  const answer = () => {
    setSeconds(0)
    setPhase('incall')
    playVoice()
  }

  const finish = () => {
    stopRing()
    stopVoice()
    onClose()
  }

  const caller = CALLER_NAMES[lang][persona]

  return (
    <div className="ec-overlay">
      <div className="ec-phone">
        {phase === 'setup' && (
          <div className="ec-setup">
            <h2>{L.title}</h2>
            <label>{L.language}</label>
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              {LANGS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
            </select>
            <label>{L.caller}</label>
            <select value={persona} onChange={(e) => setPersona(e.target.value)}>
              {PERSONAS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
            <label>{L.delay}</label>
            <select value={delay} onChange={(e) => setDelay(Number(e.target.value))}>
              {DELAYS.map((d) => <option key={d} value={d}>{d === 0 ? L.now : `${d} ${L.seconds}`}</option>)}
            </select>
            <button className="ec-primary" onClick={trigger}>{L.trigger}</button>
            <button className="ec-link" onClick={finish}>{L.close}</button>
          </div>
        )}

        {phase === 'countdown' && (
          <div className="ec-setup ec-center">
            <h2>{L.arriving}</h2>
            <div className="ec-big-number">{left}</div>
            <button className="ec-link" onClick={finish}>{L.cancel}</button>
          </div>
        )}

        {(phase === 'ringing' || phase === 'incall') && (
          <div className="ec-call">
            <div className="ec-top">
              <div className="ec-status">{phase === 'ringing' ? L.incoming : fmt(seconds)}</div>
              <div className="ec-avatar">{caller.slice(0, 1)}</div>
              <div className="ec-name">{caller}</div>
              <div className="ec-number">+251 9•• ••• •••</div>
            </div>

            {phase === 'incall' && (
              <div className="ec-captions">
                <p>{SCRIPTS[lang][persona]}</p>
                {note && <p className="ec-note">{note}</p>}
              </div>
            )}

            <div className="ec-buttons">
              {phase === 'ringing' && (
                <>
                  <button className="ec-round ec-decline" onClick={finish}>{L.decline}</button>
                  <button className="ec-round ec-accept" onClick={answer}>{L.answer}</button>
                </>
              )}
              {phase === 'incall' && (
                <button className="ec-round ec-decline ec-wide" onClick={finish}>{L.end}</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
