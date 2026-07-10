import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Ambient from '../ui/Ambient.jsx'
import { CHARACTERS } from '../../characters.js'
import { AnimatedCharacter } from '../ui/CharacterSprite.jsx'

/**
 * Pantalla 5 — Cierre.
 * "Disfruta tu cumpleaños" + corazones subiendo y el personaje
 * despidiéndose. A los 5 segundos aparece el botón-mapa que
 * lleva al pueblito interactivo.
 */
export default function FinalScreen({ onMap }) {
  const [wave, setWave] = useState(true)
  const [showMap, setShowMap] = useState(false)

  // El personaje "saluda" alternando el brazo
  useEffect(() => {
    const id = setInterval(() => setWave((w) => !w), 450)
    return () => clearInterval(id)
  }, [])

  // El botón del mapa aparece a los 5 segundos
  useEffect(() => {
    const id = setTimeout(() => setShowMap(true), 5000)
    return () => clearTimeout(id)
  }, [])

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center gap-10 px-6 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #ffb7d5 0%, var(--color-lavender) 55%, var(--color-sky) 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Muchos corazones subiendo para el gran final */}
      <Ambient heartCount={18} clouds={false} />

      <motion.h2
        className="font-title text-butter pixel-outline text-center leading-relaxed"
        style={{ fontSize: 'clamp(1.1rem, 5.5vw, 1.7rem)' }}
        initial={{ scale: 0, rotate: -6 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 12, delay: 0.3 }}
      >
        Disfruta tu
        <br />
        cumpleaños 🎂
      </motion.h2>

      {/* Personaje despidiéndose sobre el pasto */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: [0, -6, 0], opacity: 1 }}
        transition={{
          opacity: { delay: 0.8 },
          y: { duration: 2, repeat: Infinity, delay: 1 },
        }}
        className="relative z-10"
      >
        <AnimatedCharacter character={CHARACTERS.ella} size={76} walking={false} waving={wave} />
        <motion.span
          className="absolute -top-6 -right-5 text-2xl"
          animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 12, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          💗
        </motion.span>
      </motion.div>

      <motion.p
        className="font-pixel text-white text-lg text-center drop-shadow-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        Te amo, hoy y siempre ✨
      </motion.p>

      {/* Botón-mapa hacia el pueblito (aparece a los 5s) */}
      <AnimatePresence>
        {showMap && (
          <motion.button
            onClick={onMap}
            className="pixel-btn absolute bottom-10 bg-butter px-4 py-3 flex items-center gap-2 z-20"
            initial={{ opacity: 0, y: 40, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.06, 1] }}
            transition={{
              y: { type: 'spring', stiffness: 220, damping: 14 },
              scale: { duration: 1.4, repeat: Infinity, delay: 0.5 },
            }}
            aria-label="Abrir el mapa del pueblito"
          >
            {/* Mapita pixel desplegado */}
            <span className="relative w-9 h-7 block">
              <span className="absolute inset-0 bg-paper border-2 border-wood-dark rounded-sm" />
              <span className="absolute inset-y-0 left-1/3 w-0.5 bg-wood-light" />
              <span className="absolute inset-y-0 left-2/3 w-0.5 bg-wood-light" />
              <span className="absolute left-1 top-1 w-2 h-2 bg-mint-deep rounded-sm" />
              <span className="absolute right-1 bottom-1 text-[9px] leading-none">📍</span>
            </span>
            <span className="font-title text-[9px] text-wood-dark">Ver el mapa</span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
