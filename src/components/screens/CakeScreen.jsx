import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import Ambient from '../ui/Ambient.jsx'

/**
 * Pantalla 3 — Armado del pastel de zanahoria.
 * Las capas caen una a una con rebote, corona un corazón,
 * aparece "Feliz cumpleaños mi amor" + confeti, y luego el botón Empezar.
 */

// Capas del pastel de zanahoria (de abajo hacia arriba)
const LAYERS = [
  { w: 230, h: 44, color: '#c9813f', label: 'bizcocho' }, // bizcocho zanahoria
  { w: 230, h: 14, color: '#fff3dd', label: 'crema' },    // frosting
  { w: 190, h: 40, color: '#d68a45', label: 'bizcocho' },
  { w: 190, h: 14, color: '#fff3dd', label: 'crema' },
  { w: 150, h: 36, color: '#e0954e', label: 'bizcocho' },
  { w: 150, h: 16, color: '#fffaf0', label: 'crema' },
]

const DROP_INTERVAL = 0.55 // segundos entre capa y capa

function CakeLayer({ layer, index }) {
  return (
    <motion.div
      className="relative rounded-lg border-4 border-wood-dark/70"
      style={{ width: layer.w, height: layer.h, background: layer.color, marginTop: -4 }}
      initial={{ y: -300, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: 0.6 + index * DROP_INTERVAL,
        type: 'spring',
        stiffness: 260,
        damping: 13,
      }}
    >
      {/* Motitas de zanahoria en el bizcocho */}
      {layer.label === 'bizcocho' && (
        <>
          <span className="absolute left-[18%] top-[35%] w-2 h-1.5 bg-orange-600 rounded-full" />
          <span className="absolute left-[48%] top-[55%] w-2 h-1.5 bg-orange-600 rounded-full" />
          <span className="absolute left-[75%] top-[30%] w-2 h-1.5 bg-orange-600 rounded-full" />
        </>
      )}
      {/* Goteo de la crema */}
      {layer.label === 'crema' && (
        <div className="absolute -bottom-2 left-0 right-0 flex justify-around px-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="w-3 rounded-b-full"
              style={{ height: 8 + (i % 3) * 3, background: layer.color }}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default function CakeScreen({ onDone }) {
  const [phase, setPhase] = useState('building') // building → message → button
  const cakeDone = 0.6 + LAYERS.length * DROP_INTERVAL + 0.7 // fin del armado (s)

  useEffect(() => {
    const timers = [
      // Mensaje + confeti al terminar el pastel
      setTimeout(() => {
        setPhase('message')
        const opts = {
          particleCount: 90,
          spread: 75,
          colors: ['#f7a8c4', '#cdb4f6', '#ffe9a8', '#b8ecd0', '#f4b942'],
          disableForReducedMotion: true,
        }
        confetti({ ...opts, origin: { x: 0.2, y: 0.7 }, angle: 70 })
        confetti({ ...opts, origin: { x: 0.8, y: 0.7 }, angle: 110 })
        // Segunda tanda para que dure unos segundos
        setTimeout(() => confetti({ ...opts, origin: { x: 0.5, y: 0.8 }, angle: 90 }), 900)
        setTimeout(() => confetti({ ...opts, particleCount: 60, origin: { x: 0.5, y: 0.6 } }), 1800)
      }, cakeDone * 1000),
      // Botón "Empezar" después del confeti
      setTimeout(() => setPhase('button'), cakeDone * 1000 + 3200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [cakeDone])

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, var(--color-butter) 0%, var(--color-blush) 55%, var(--color-mint) 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Ambient heartCount={6} />

      {/* Mensaje principal */}
      <div className="h-20 flex items-center">
        <AnimatePresence>
          {phase !== 'building' && (
            <motion.h2
              className="font-title text-rose-deep pixel-outline text-center leading-relaxed"
              style={{ fontSize: 'clamp(1rem, 5vw, 1.6rem)', textShadow: '3px 3px 0 #fff' }}
              initial={{ scale: 0, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 13 }}
            >
              Feliz cumpleaños
              <br />
              mi amor 💗
            </motion.h2>
          )}
        </AnimatePresence>
      </div>

      {/* El pastel: plato + capas apiladas de abajo hacia arriba */}
      <div className="flex flex-col-reverse items-center mt-4">
        {/* Plato */}
        <div className="w-[270px] h-5 rounded-full bg-lavender border-4 border-wood-dark/60 -mt-1" />
        {LAYERS.map((layer, i) => (
          <CakeLayer key={i} layer={layer} index={i} />
        ))}
        {/* Corazón decorativo final (en vez de la zanahoria) */}
        <motion.div
          className="text-4xl mb-1"
          initial={{ y: -260, opacity: 0, scale: 0.4 }}
          animate={{ y: 0, opacity: 1, scale: [0.4, 1.35, 1] }}
          transition={{
            delay: 0.6 + LAYERS.length * DROP_INTERVAL,
            type: 'spring',
            stiffness: 240,
            damping: 11,
          }}
        >
          💗
        </motion.div>
      </div>

      {/* Botón Empezar — centro-derecha, con pulso */}
      <AnimatePresence>
        {phase === 'button' && (
          <motion.button
            onClick={onDone}
            className="pixel-btn absolute right-5 top-1/2 -translate-y-1/2 bg-gold text-white px-5 py-4 text-[11px]"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0, scale: [1, 1.07, 1] }}
            transition={{
              x: { type: 'spring', stiffness: 200, damping: 15 },
              scale: { duration: 1.4, repeat: Infinity, delay: 0.5 },
            }}
          >
            Empezar ▸
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
