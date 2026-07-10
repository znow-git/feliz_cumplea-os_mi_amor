import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import Ambient from '../ui/Ambient.jsx'

/**
 * Pantalla 3 — Armado del pastel de zanahoria, por etapas:
 * plato → bizcocho (squash & stretch) → crema que se esparce →
 * más capas → cobertura con goteo → zanahorias que brotan →
 * borde de rositas → chispas + brillo → corazón que late →
 * "Feliz cumpleaños mi amor" + confeti → botón Empezar.
 */

/* ===== TIMELINE (segundos) — ajustá el ritmo desde acá ===== */
const T = {
  plate: 0.35,     // el plato se asienta
  layer1: 0.95,    // 1er bizcocho cae
  filling1: 1.75,  // crema se esparce
  layer2: 2.45,    // 2do bizcocho
  filling2: 3.2,   // más crema
  layer3: 3.85,    // 3er bizcocho
  frosting: 4.55,  // cobertura + goteo
  carrots: 5.35,   // zanahorias (de a una)
  border: 5.85,    // rositas del borde en ronda
  sprinkles: 6.15, // chispas espolvoreadas
  shine: 6.7,      // brillo que recorre el betún
  heart: 7.1,      // el corazón corona el pastel
  message: 8.0,    // mensaje + confeti
  button: 10.8,    // botón Empezar
}

// Caída con squash & stretch: se estira al caer y se aplasta al asentarse
const drop = (delay) => ({
  initial: { y: -300, scaleY: 1.15, scaleX: 0.92, opacity: 0 },
  animate: {
    y: [-300, 0, 0, 0],
    scaleY: [1.15, 0.68, 1.14, 1],
    scaleX: [0.92, 1.25, 0.93, 1],
    opacity: [1, 1, 1, 1],
  },
  transition: { delay, duration: 0.62, times: [0, 0.45, 0.72, 1], ease: 'easeOut' },
})

// Crema que se esparce de izquierda a derecha
const spread = (delay) => ({
  initial: { clipPath: 'inset(0 100% 0 0)' },
  animate: { clipPath: 'inset(0 0% 0 0)' },
  transition: { delay, duration: 0.5, ease: 'easeOut' },
})

// Goteo que crece hacia abajo
const dripGrow = (delay) => ({
  initial: { scaleY: 0 },
  animate: { scaleY: 1 },
  transition: { delay, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }, // easeOutBack
})

// Pop con rebote (zanahorias, rositas)
const pop = (delay) => ({
  initial: { scale: 0 },
  animate: { scale: [0, 1.35, 0.92, 1] },
  transition: { delay, duration: 0.45, times: [0, 0.55, 0.8, 1], ease: 'easeOut' },
})

/* ===== Piezas ===== */

// Envuelve cada pieza centrada horizontalmente en el pastel
const Centered = ({ bottom, z = 1, children }) => (
  <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom, zIndex: z }}>
    {children}
  </div>
)

// Bizcocho de zanahoria con motitas de zanahoria y nuez
function Sponge({ w, h, delay }) {
  return (
    <motion.div
      className="rounded-lg border-[3px] origin-bottom"
      style={{
        width: w,
        height: h,
        borderColor: 'rgba(107,68,35,0.75)',
        background:
          'radial-gradient(circle at 22% 38%, #e8722c 2.5px, transparent 3px), ' +
          'radial-gradient(circle at 58% 62%, #e8722c 2.5px, transparent 3px), ' +
          'radial-gradient(circle at 84% 34%, #8a5a33 2px, transparent 2.5px), ' +
          'radial-gradient(circle at 38% 74%, #8a5a33 2px, transparent 2.5px), ' +
          'linear-gradient(180deg, #dd9455 0%, #d08343 70%, #b96f33 100%)',
        backgroundSize: '52px 34px, 52px 34px, 52px 34px, 52px 34px, 100% 100%',
        boxShadow: 'inset 0 -6px 0 rgba(107,68,35,0.28)',
      }}
      {...drop(delay)}
    />
  )
}

// Crema de queso entre capas, con chorreo en los bordes
function Filling({ w, delay }) {
  return (
    <motion.div className="relative" style={{ width: w }} {...spread(delay)}>
      <div
        className="rounded-full"
        style={{ width: w, height: 14, background: '#fff6e8', boxShadow: 'inset 0 -3px 0 #f0ddc2' }}
      />
      {[14, 42, 74].map((left, i) => (
        <motion.span
          key={i}
          className="absolute rounded-b-full origin-top"
          style={{ left: `${left}%`, top: 10, width: 9, height: 11 + (i % 2) * 4, background: '#fff6e8' }}
          {...dripGrow(delay + 0.32 + i * 0.08)}
        />
      ))}
    </motion.div>
  )
}

// Zanahoria de mazapán pixel-art
function Carrot({ size = 20 }) {
  return (
    <svg viewBox="0 0 8 12" width={size} height={(size * 12) / 8} style={{ shapeRendering: 'crispEdges' }} aria-hidden>
      <rect x={2} y={0} width={1.6} height={2.4} fill="#4ca87a" transform="rotate(-18 2.8 1.2)" />
      <rect x={4.4} y={0} width={1.6} height={2.4} fill="#5fbd8b" transform="rotate(18 5.2 1.2)" />
      <rect x={3.2} y={0.4} width={1.6} height={2} fill="#4ca87a" />
      <rect x={2} y={2.2} width={4} height={3} rx={0.8} fill="#f0812e" />
      <rect x={2.5} y={5.2} width={3} height={3} rx={0.8} fill="#e8722c" />
      <rect x={3.1} y={8.2} width={1.8} height={2.6} rx={0.8} fill="#d96420" />
      <rect x={2.6} y={3.4} width={2.6} height={0.7} fill="#d96420" opacity={0.7} />
      <rect x={3} y={6.2} width={2} height={0.7} fill="#c25518" opacity={0.7} />
    </svg>
  )
}

export default function CakeScreen({ onDone }) {
  const [phase, setPhase] = useState('building') // building → message → button

  useEffect(() => {
    const timers = [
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
        setTimeout(() => confetti({ ...opts, origin: { x: 0.5, y: 0.8 }, angle: 90 }), 900)
        setTimeout(() => confetti({ ...opts, particleCount: 60, origin: { x: 0.5, y: 0.6 } }), 1800)
      }, T.message * 1000),
      setTimeout(() => setPhase('button'), T.button * 1000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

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
      <div className="h-20 flex items-center z-10">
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
              mi amor!! 💗
            </motion.h2>
          )}
        </AnimatePresence>
      </div>

      {/* ===== El pastel ===== */}
      <div className="relative mt-4" style={{ width: 280, height: 248 }}>
        {/* Plato: fade + asentamiento */}
        <Centered bottom={0}>
          <motion.div
            className="rounded-full border-[3px]"
            style={{ width: 272, height: 20, background: '#cdb4f6', borderColor: 'rgba(107,68,35,0.6)', boxShadow: 'inset 0 -4px 0 rgba(107,68,35,0.2)' }}
            initial={{ opacity: 0, y: -12, scaleX: 1.08 }}
            animate={{ opacity: 1, y: 0, scaleX: 1 }}
            transition={{ delay: T.plate, type: 'spring', stiffness: 320, damping: 13 }}
          />
        </Centered>

        {/* Capas de bizcocho y cremas */}
        <Centered bottom={14} z={2}><Sponge w={232} h={46} delay={T.layer1} /></Centered>
        <Centered bottom={54} z={3}><Filling w={214} delay={T.filling1} /></Centered>
        <Centered bottom={64} z={2}><Sponge w={198} h={42} delay={T.layer2} /></Centered>
        <Centered bottom={100} z={3}><Filling w={180} delay={T.filling2} /></Centered>
        <Centered bottom={110} z={2}><Sponge w={164} h={38} delay={T.layer3} /></Centered>

        {/* Cobertura final: se revela de arriba hacia abajo + goteo */}
        <Centered bottom={138} z={4}>
          <motion.div
            className="relative"
            style={{ width: 176 }}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 -40% 0)' }}
            transition={{ delay: T.frosting, duration: 0.55, ease: 'easeOut' }}
          >
            <div
              className="rounded-t-2xl rounded-b-md"
              style={{ width: 176, height: 24, background: '#fffaf0', boxShadow: 'inset 0 4px 0 #ffffff, inset 0 -3px 0 #f0ddc2' }}
            />
            {[8, 26, 46, 64, 82].map((left, i) => (
              <motion.span
                key={i}
                className="absolute rounded-b-full origin-top"
                style={{ left: `${left}%`, top: 20, width: 10, height: 13 + (i % 3) * 5, background: '#fffaf0' }}
                {...dripGrow(T.frosting + 0.4 + i * 0.07)}
              />
            ))}
          </motion.div>
        </Centered>

        {/* Zanahorias de mazapán: brotan de a una */}
        {[-48, 0, 48].map((x, i) => (
          <div key={i} className="absolute left-1/2 origin-bottom" style={{ bottom: 158, marginLeft: x - 10, zIndex: 5 }}>
            <motion.div className="origin-bottom" {...pop(T.carrots + i * 0.16)}>
              <Carrot />
            </motion.div>
          </div>
        ))}

        {/* Borde de rositas de betún, una por una */}
        {[-72, -48, -24, 0, 24, 48, 72].map((x, i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 rounded-full"
            style={{
              bottom: 152, marginLeft: x - 7, width: 14, height: 14, zIndex: 6,
              background: 'radial-gradient(circle at 35% 35%, #ffffff, #fff0d9 60%, #f0ddc2)',
              boxShadow: '0 1px 0 rgba(107,68,35,0.25)',
            }}
            {...pop(T.border + i * 0.07)}
          />
        ))}

        {/* Chispas espolvoreadas cayendo */}
        {[
          [-85, 60, '#f7a8c4'], [-40, 92, '#9b7ede'], [15, 70, '#5fbd8b'],
          [55, 96, '#f4b942'], [90, 58, '#e0679a'], [-15, 118, '#8ec7f0'],
        ].map(([x, bottom, color], i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 rounded-full"
            style={{ bottom, marginLeft: x, width: 5, height: 5, background: color, zIndex: 6 }}
            initial={{ y: -70, opacity: 0, rotate: 0 }}
            animate={{ y: 0, opacity: 1, rotate: 200 }}
            transition={{ delay: T.sprinkles + i * 0.06, duration: 0.5, ease: 'easeIn' }}
          />
        ))}

        {/* Brillo que recorre el betún */}
        <motion.div
          className="absolute inset-y-0 w-12 pointer-events-none"
          style={{
            zIndex: 7, rotate: '14deg',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
          }}
          initial={{ x: -140, opacity: 0 }}
          animate={{ x: 340, opacity: [0, 1, 1, 0] }}
          transition={{ delay: T.shine, duration: 0.9, ease: 'easeInOut' }}
        />

        {/* El corazón final: cae, rebota y late */}
        <Centered bottom={172} z={8}>
          <motion.div
            initial={{ y: -280, scale: 0.6, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ delay: T.heart, type: 'spring', stiffness: 260, damping: 10 }}
          >
            <motion.span
              className="block text-4xl drop-shadow"
              animate={{ scale: [1, 1.16, 1] }}
              transition={{ delay: T.heart + 0.7, duration: 0.9, repeat: Infinity }}
            >
              💗
            </motion.span>
          </motion.div>
          {/* Destello de corazoncitos al aterrizar */}
          {['💗', '💛', '🩷', '💜', '💚', '🧡'].map((h, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 text-base pointer-events-none"
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: Math.cos((i / 6) * Math.PI * 2) * 52,
                y: Math.sin((i / 6) * Math.PI * 2) * 44,
                scale: [0, 1.2, 0.9],
                opacity: [0, 1, 0],
              }}
              transition={{ delay: T.heart + 0.4, duration: 0.9, ease: 'easeOut' }}
            >
              {h}
            </motion.span>
          ))}
        </Centered>
      </div>

      {/* Botón Empezar — centro-derecha, con pulso */}
      <AnimatePresence>
        {phase === 'button' && (
          <motion.button
            onClick={onDone}
            className="pixel-btn absolute right-5 top-1/2 -translate-y-1/2 bg-gold text-white px-5 py-4 text-[11px] z-10"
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
