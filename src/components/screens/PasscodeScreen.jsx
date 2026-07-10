import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG } from '../../content.js'
import Ambient from '../ui/Ambient.jsx'
import Photo from '../ui/Photo.jsx'

/**
 * Pantalla 2 — Adivina la contraseña.
 * Teclado numérico estilo iPhone con puntos que se llenan,
 * shake si es incorrecta y explosión de corazones al acertar.
 */

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫']

export default function PasscodeScreen({ onDone }) {
  const passwords = Array.isArray(CONFIG.password) ? CONFIG.password.map(String) : [String(CONFIG.password)]
  const passwordLength = passwords[0].length
  const [entered, setEntered] = useState('')
  const [shakes, setShakes] = useState(0) // key para re-disparar el shake
  const [wrong, setWrong] = useState(false)
  const [success, setSuccess] = useState(false)

  const press = (key) => {
    if (success) return
    if (key === '⌫') {
      setEntered((e) => e.slice(0, -1))
      return
    }
    if (key === '' || entered.length >= passwordLength) return

    const next = entered + key
    setEntered(next)

    if (next.length === passwordLength) {
      if (passwords.includes(next)) {
        setSuccess(true)
        setTimeout(onDone, 1400) // deja ver el destello antes de pasar
      } else {
        setWrong(true)
        setShakes((s) => s + 1)
        setTimeout(() => {
          setEntered('')
          setWrong(false)
        }, 500)
      }
    }
  }

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, var(--color-lavender) 0%, var(--color-blush) 60%, var(--color-mint) 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Ambient heartCount={5} />

      {/* Fotos decorativas inclinadas de fondo */}
      {/* <div className="absolute top-6 left-3 rotate-[-8deg] pixel-box p-1.5 opacity-90">
        <Photo src={CONFIG.passcodePhotos[0]} className="w-20 h-20 rounded" />
      </div>
      <div className="absolute top-10 right-3 rotate-[7deg] pixel-box p-1.5 opacity-90">
        <Photo src={CONFIG.passcodePhotos[1]} className="w-20 h-20 rounded" />
      </div> */}

      <h2
        className="font-title text-white pixel-outline text-center mt-16"
        style={{ fontSize: 'clamp(0.9rem, 4.5vw, 1.4rem)' }}
      >
        Adivina la contraseña
      </h2>

      {/* Puntos del PIN (con shake si falla) */}
      <motion.div
        key={shakes}
        className="flex gap-4 my-1"
        animate={shakes > 0 ? { x: [0, -12, 12, -9, 9, -4, 4, 0] } : {}}
        transition={{ duration: 0.45 }}
      >
        {Array.from({ length: passwordLength }, (_, i) => (
          <div
            key={i}
            className="w-4 h-4 rounded-full border-2 transition-colors duration-150"
            style={{
              borderColor: 'var(--color-wood-dark)',
              background: wrong
                ? 'var(--color-rose-deep)'
                : i < entered.length
                  ? 'var(--color-ink)'
                  : 'transparent',
            }}
          />
        ))}
      </motion.div>

      {/* Teclado 3x4 estilo iPhone */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-[280px]">
        {KEYS.map((key, i) =>
          key === '' ? (
            <div key={i} />
          ) : (
            <motion.button
              key={i}
              onClick={() => press(key)}
              whileTap={{ scale: 0.9 }}
              className="pixel-btn bg-paper aspect-square rounded-full flex items-center justify-center text-xl font-pixel font-bold text-ink"
              style={{ borderRadius: '9999px' }}
              aria-label={key === '⌫' ? 'Borrar' : key}
            >
              {key}
            </motion.button>
          ),
        )}
      </div>

      {/* Éxito: destello + corazones */}
      <AnimatePresence>
        {success && (
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0] }}
              transition={{ duration: 0.7 }}
            />
            {['💗', '💛', '💜', '🩷', '💚', '💗', '💛', '🩷'].map((h, i) => (
              <motion.span
                key={i}
                className="absolute text-4xl"
                initial={{ x: 0, y: 0, scale: 0 }}
                animate={{
                  x: Math.cos((i / 8) * Math.PI * 2) * 130,
                  y: Math.sin((i / 8) * Math.PI * 2) * 130,
                  scale: [0, 1.4, 1],
                  opacity: [1, 1, 0],
                }}
                transition={{ duration: 1.1, delay: 0.15 }}
              >
                {h}
              </motion.span>
            ))}
            <motion.p
              className="font-title text-rose-deep pixel-outline text-xl"
              style={{ textShadow: 'none' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 12 }}
            >
              ¡Correcto!
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
