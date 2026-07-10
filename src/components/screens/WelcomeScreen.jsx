import { motion } from 'framer-motion'
import { CONFIG } from '../../content.js'
import Ambient from '../ui/Ambient.jsx'
import Photo from '../ui/Photo.jsx'

/**
 * Pantalla 1 — Bienvenida.
 * Pantalla de inicio de "videojuego": foto centrada, título con letras
 * que rebotan al aparecer y toda la pantalla clickeable.
 */

const TITLE_LINE_1 = 'Feliz'
const TITLE_LINE_2 = 'Cumpleaños'

// Cada letra entra con rebote, en cascada
const letterAnim = (i) => ({
  initial: { y: -60, opacity: 0, scale: 0.3 },
  animate: { y: 0, opacity: 1, scale: 1 },
  transition: {
    delay: 0.35 + i * 0.07,
    type: 'spring',
    stiffness: 320,
    damping: 14,
  },
})

function BouncyTitle() {
  let i = 0
  return (
    <h1
      className="font-title text-butter pixel-outline text-center leading-loose"
      style={{ fontSize: 'clamp(1.4rem, 7vw, 2.6rem)' }}
    >
      {[TITLE_LINE_1, TITLE_LINE_2].map((line, li) => (
        <span key={li} className="block">
          {line.split('').map((ch) => (
            <motion.span key={i} className="inline-block" {...letterAnim(i++)}>
              {ch}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export default function WelcomeScreen({ onDone }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6 cursor-pointer"
      style={{
        background:
          'linear-gradient(180deg, var(--color-sky) 0%, var(--color-blush) 45%, var(--color-butter) 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onDone}
      role="button"
      aria-label="Toca para continuar"
    >
      <Ambient heartCount={10} />

      {/* Brillo detrás del título */}
      <motion.div
        className="absolute w-72 h-72 rounded-full bg-butter/50 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <BouncyTitle />

      {/* Foto nuestra en marco de madera */}
      <motion.div
        className="pixel-box p-2 rotate-[-2deg]"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: -2 }}
        transition={{ delay: 1.3, type: 'spring', stiffness: 200, damping: 15 }}
      >
        <Photo
          src={CONFIG.welcomePhoto}
          alt="Nosotros"
          className="w-52 h-52 rounded-md"
        />
        <div className="text-center text-2xl -mt-4 relative z-10">💛</div>
      </motion.div>

      {/* Indicador "toca para continuar" */}
      <motion.p
        className="font-title text-[10px] text-ink/80 animate-soft-pulse tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        ▸ toca para continuar ◂
      </motion.p>
    </motion.div>
  )
}
