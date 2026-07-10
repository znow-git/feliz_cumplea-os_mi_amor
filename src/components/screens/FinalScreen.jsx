import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Ambient from '../ui/Ambient.jsx'
import PixelCharacter from '../ui/PixelCharacter.jsx'

/**
 * Pantalla 5 — Cierre.
 * "Disfruta tu cumpleaños" + corazones subiendo y el personaje
 * despidiéndose con la mano.
 */
export default function FinalScreen() {
  const [wave, setWave] = useState(true)

  // El personaje "saluda" alternando el brazo
  useEffect(() => {
    const id = setInterval(() => setWave((w) => !w), 450)
    return () => clearInterval(id)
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
        <PixelCharacter waving={wave} size={84} />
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
    </motion.div>
  )
}
