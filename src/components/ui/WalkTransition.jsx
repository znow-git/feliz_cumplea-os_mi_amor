import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PixelCharacter from './PixelCharacter.jsx'

/**
 * Transición entre pantallas: una cortina pastel cubre la vista
 * mientras el personaje cruza caminando de izquierda a derecha.
 * A mitad de camino (pantalla tapada) App cambia la escena.
 */
export default function WalkTransition({ active }) {
  const [frame, setFrame] = useState(0)

  // Alterna los 2 frames de caminata mientras la transición está activa
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setFrame((f) => (f === 0 ? 1 : 0)), 140)
    return () => clearInterval(id)
  }, [active])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, var(--color-lavender) 0%, var(--color-blush) 60%, var(--color-mint) 100%)',
          }}
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={{ clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        >
          {/* Caminito de tierra */}
          <div className="absolute bottom-[26%] left-0 right-0 h-3 bg-wood-light/60 rounded-full mx-6" />

          {/* Personaje cruzando */}
          <motion.div
            className="absolute bottom-[27%]"
            initial={{ x: '-20vw' }}
            animate={{ x: '110vw' }}
            transition={{ duration: 1.5, ease: 'linear' }}
          >
            <PixelCharacter frame={frame} size={64} />
          </motion.div>

          {/* Corazoncitos que deja al pasar */}
          <motion.div
            className="absolute bottom-[38%] text-xl"
            initial={{ x: '-22vw', opacity: 0 }}
            animate={{ x: '105vw', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.5, ease: 'linear' }}
          >
            💗
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
