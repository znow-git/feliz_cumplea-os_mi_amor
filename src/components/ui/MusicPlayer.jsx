import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../../content.js'

/**
 * Música de fondo para toda la experiencia — un único <audio> montado
 * en App, así no se corta ni reinicia al cambiar de pantalla.
 *
 * Los navegadores bloquean el autoplay con sonido hasta que hay una
 * interacción del usuario, así que arranca en el primer toque/click
 * en cualquier parte de la app (la propia pantalla de bienvenida ya
 * es "toca para continuar"). La preferencia de silencio se recuerda
 * en localStorage.
 */

const MUTE_KEY = 'cumple-music-muted'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [muted, setMuted] = useState(() => localStorage.getItem(MUTE_KEY) === '1')
  const [started, setStarted] = useState(false)

  // Volumen configurado en content.js
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = CONFIG.music.volume ?? 0.4
  }, [])

  // Arranca la música en la primera interacción del usuario
  useEffect(() => {
    if (muted) return
    const tryStart = () => {
      const audio = audioRef.current
      if (!audio) return
      audio.play().then(() => setStarted(true)).catch(() => {})
    }
    const events = ['pointerdown', 'keydown']
    events.forEach((ev) => document.addEventListener(ev, tryStart, { once: true }))
    return () => events.forEach((ev) => document.removeEventListener(ev, tryStart))
  }, [muted])

  const toggleMute = () => {
    setMuted((m) => {
      const next = !m
      localStorage.setItem(MUTE_KEY, next ? '1' : '0')
      const audio = audioRef.current
      if (audio) {
        if (next) {
          audio.pause()
        } else {
          audio.play().then(() => setStarted(true)).catch(() => {})
        }
      }
      return next
    })
  }

  return (
    <>
      <audio ref={audioRef} src={CONFIG.music.src} loop preload="auto" />

      <button
        onClick={toggleMute}
        aria-label={muted ? 'Activar música' : 'Silenciar música'}
        className="pixel-btn fixed bottom-4 left-4 z-[60] w-11 h-11 flex items-center justify-center bg-paper text-base"
      >
        {muted || !started ? '🔇' : '🎵'}
      </button>
    </>
  )
}
