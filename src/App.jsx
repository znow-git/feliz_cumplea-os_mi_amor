import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/screens/WelcomeScreen.jsx'
import PasscodeScreen from './components/screens/PasscodeScreen.jsx'
import CakeScreen from './components/screens/CakeScreen.jsx'
import GiftsScreen from './components/screens/GiftsScreen.jsx'
import FinalScreen from './components/screens/FinalScreen.jsx'
import TownScreen from './components/screens/TownScreen.jsx'
import WalkTransition from './components/ui/WalkTransition.jsx'
import MusicPlayer from './components/ui/MusicPlayer.jsx'

// Orden de las pantallas de la experiencia
const SCREENS = ['welcome', 'passcode', 'cake', 'gifts', 'final', 'town']
const STORAGE_KEY = 'cumple-progreso-v1'

// Carga el progreso guardado (para no perder el avance si se recarga)
function loadProgress() {
  // ?reset en la URL borra el progreso (útil para probar desde cero)
  if (new URLSearchParams(window.location.search).has('reset')) {
    localStorage.removeItem(STORAGE_KEY)
    window.history.replaceState({}, '', window.location.pathname)
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved && SCREENS.includes(saved.screen)) return saved
  } catch { /* progreso corrupto: se ignora */ }
  return { screen: 'welcome', openedGifts: [] }
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress)
  const [walking, setWalking] = useState(false)

  // Persistir progreso mínimo en localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  // Cambia de pantalla con la transición del personaje caminando
  const goTo = useCallback((screen) => {
    setWalking(true)
    // A mitad de la caminata (pantalla cubierta) se cambia la escena
    setTimeout(() => setProgress((p) => ({ ...p, screen })), 700)
    setTimeout(() => setWalking(false), 1500)
  }, [])

  // Reinicia toda la experiencia desde la bienvenida (con transición)
  const restart = useCallback(() => {
    setWalking(true)
    setTimeout(() => setProgress({ screen: 'welcome', openedGifts: [] }), 700)
    setTimeout(() => setWalking(false), 1500)
  }, [])

  const markGiftOpened = useCallback((giftId) => {
    setProgress((p) =>
      p.openedGifts.includes(giftId)
        ? p
        : { ...p, openedGifts: [...p.openedGifts, giftId] },
    )
  }, [])

  // Atajo de desarrollo: window.__cumple.goto('cake') en la consola
  useEffect(() => {
    if (import.meta.env.DEV) window.__cumple = { goto: goTo }
  }, [goTo])

  const { screen, openedGifts } = progress

  return (
    <div className="fixed inset-0 overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {screen === 'welcome' && (
          <WelcomeScreen key="welcome" onDone={() => goTo('passcode')} />
        )}
        {screen === 'passcode' && (
          <PasscodeScreen key="passcode" onDone={() => goTo('cake')} />
        )}
        {screen === 'cake' && (
          <CakeScreen key="cake" onDone={() => goTo('gifts')} />
        )}
        {screen === 'gifts' && (
          <GiftsScreen
            key="gifts"
            openedGifts={openedGifts}
            onGiftOpened={markGiftOpened}
            onDone={() => goTo('final')}
          />
        )}
        {screen === 'final' && (
          <FinalScreen key="final" onMap={() => goTo('town')} />
        )}
        {screen === 'town' && <TownScreen key="town" onRestart={restart} />}
      </AnimatePresence>

      {/* Cortina + personaje caminando entre pantallas */}
      <WalkTransition active={walking} />

      {/* Música de fondo + botón de silenciar (persiste en toda la app) */}
      <MusicPlayer />
    </div>
  )
}
