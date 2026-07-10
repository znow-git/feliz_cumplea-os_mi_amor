import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG } from '../../content.js'
import CloseButton from '../ui/CloseButton.jsx'

/**
 * Regalo 1 — La carta.
 * Sobre que se abre → carta "Una carta para ti" con la fecha en la
 * esquina; al tocar la fecha la carta se expande y el mensaje se
 * escribe con efecto máquina de escribir.
 */

// Hook simple de typewriter (en cartas largas escribe de a 2 letras
// por tick para que no tarde una eternidad en completarse)
function useTypewriter(text, active, speed = 30) {
  const [count, setCount] = useState(0)
  const step = text.length > 600 ? 2 : 1
  useEffect(() => {
    if (!active) return
    setCount(0)
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id)
          return c
        }
        return Math.min(text.length, c + step)
      })
    }, speed)
    return () => clearInterval(id)
  }, [text, active, speed, step])
  return { shown: text.slice(0, count), done: count >= text.length }
}

export default function LetterGift({ onClose }) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const { shown, done } = useTypewriter(CONFIG.letter.text, expanded)

  // El sobre se abre solo tras un instante
  useEffect(() => {
    const id = setTimeout(() => setEnvelopeOpen(true), 700)
    return () => clearTimeout(id)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 backdrop-blur-sm px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <CloseButton onClick={onClose} className="absolute top-4 right-4" />

      <AnimatePresence mode="wait">
        {!expanded ? (
          /* ---- Sobre + carta pequeña ---- */
          <motion.div
            key="envelope"
            className="relative w-full max-w-xs h-80"
            initial={{ scale: 0.4, y: 80, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 1.15, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          >
            {/* Carta que sale del sobre al abrirse */}
            <motion.div
              className="pixel-box-soft absolute left-6 right-6 bottom-4 px-4 pt-4 pb-10 z-[5]"
              initial={{ y: 30 }}
              animate={{ y: envelopeOpen ? -120 : 30 }}
              transition={{ type: 'spring', stiffness: 130, damping: 14, delay: 0.5 }}
            >
              {/* Fecha tocable, esquina superior derecha */}
              <button
                onClick={() => setExpanded(true)}
                className="absolute top-2 right-2 font-title text-[8px] bg-butter border-2 border-wood-dark rounded px-2 py-1.5 text-wood-dark animate-soft-pulse"
              >
                {/* {CONFIG.letter.date} ✦ */} Abrir
              </button>
              <p className="font-pixel text-lg text-ink text-center mt-8">
                Una carta para ti 💌
              </p>
              <p className="font-pixel text-xs text-ink/50 text-center mt-2">
                (10-07-2026)
              </p>
            </motion.div>

            {/* Cuerpo del sobre (delante de la carta) */}
            <div className="absolute inset-x-0 bottom-0 h-32 z-10 rounded-b-lg border-4 border-wood-dark bg-rose overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-3xl"> ❤️ </div>
              {/* pliegues del sobre */}
              <div className="absolute inset-0" style={{
                background:
                  'linear-gradient(115deg, rgba(255,255,255,0.35) 0%, transparent 40%), linear-gradient(-115deg, rgba(255,255,255,0.35) 0%, transparent 40%)',
              }} />
            </div>

            {/* Solapa: bisagra en el borde superior del sobre; al abrirse
                gira hacia arriba y queda detrás de la carta */}
            <motion.div
              className="absolute inset-x-0 bottom-16 h-16 origin-top pointer-events-none"
              style={{ zIndex: envelopeOpen ? 1 : 20 }}
              initial={false}
              animate={{ rotateX: envelopeOpen ? 180 : 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <div
                className="w-full h-full border-4 border-wood-dark bg-rose-deep"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />
            </motion.div>
          </motion.div>
        ) : (
          /* ---- Carta expandida con typewriter ---- */
          <motion.div
            key="expanded"
            className="pixel-box w-full max-w-md max-h-[78vh] flex flex-col p-5 relative"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 190, damping: 16 }}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">💌</span>
              <span className="font-title text-[8px] bg-butter border-2 border-wood-dark rounded px-2 py-1.5 text-wood-dark">
                {/* {CONFIG.letter.date} */}
                10-07-2026
              </span>
            </div>
            <div className="nice-scroll overflow-y-auto pr-1">
              <p className="font-pixel text-base leading-relaxed text-ink whitespace-pre-wrap">
                {shown}
                {!done && <span className="typewriter-cursor">▌</span>}
              </p>
            </div>
            {done && (
              <motion.p
                className="text-center text-xl mt-3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 12 }}
              >
                
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
