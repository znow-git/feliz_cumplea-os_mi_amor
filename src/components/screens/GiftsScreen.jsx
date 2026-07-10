import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Ambient from '../ui/Ambient.jsx'
import LetterGift from '../gifts/LetterGift.jsx'
import GalleryGift from '../gifts/GalleryGift.jsx'
import SongGift from '../gifts/SongGift.jsx'

/**
 * Pantalla 4 — Selección de regalos.
 * Tres cajas con bounce idle; cada una abre su regalo en un modal.
 * Las ya abiertas quedan marcadas (estilo "logro desbloqueado").
 * Con las 3 vistas aparece el botón Continuar.
 */

const GIFTS = [
  { id: 'letter', label: 'La carta', box: '🎀', color: 'var(--color-rose)' },
  { id: 'gallery', label: 'Recuerdos', box: '💛', color: 'var(--color-lavender)' },
  { id: 'song', label: 'Una canción', box: '🎵', color: 'var(--color-mint)' },
]

function GiftBox({ gift, index, opened, onOpen }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        onClick={onOpen}
        className="relative pixel-btn w-24 h-24 flex items-center justify-center"
        style={{ background: gift.color }}
        // Bounce idle, desfasado por caja
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.3 }}
        whileTap={{ scale: 0.85, rotate: -4 }}
        aria-label={`Abrir regalo: ${gift.label}`}
      >
        {/* Caja de regalo dibujada: tapa + moño */}
        <div className="absolute inset-x-2 top-2 h-6 rounded bg-white/50" />
        <div className="absolute inset-y-2 left-1/2 -ml-1.5 w-3 bg-white/70 rounded" />
        <span className="text-4xl relative z-10 mt-3">{gift.box}</span>

        {/* Logro desbloqueado: check + brillo */}
        {opened && (
          <>
            <span className="animate-sparkle absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gold border-4 border-wood-dark flex items-center justify-center text-white text-xs z-20">
              ✓
            </span>
            <motion.span
              className="absolute inset-0 rounded-md pointer-events-none"
              style={{ boxShadow: '0 0 18px 5px rgba(244,185,66,0.65)' }}
              animate={{ opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </>
        )}
      </motion.button>
      <span className="font-pixel font-semibold text-ink text-sm">{gift.label}</span>
    </div>
  )
}

export default function GiftsScreen({ openedGifts, onGiftOpened, onDone }) {
  const [activeGift, setActiveGift] = useState(null)
  const allOpened = GIFTS.every((g) => openedGifts.includes(g.id))

  const open = (id) => {
    setActiveGift(id)
    onGiftOpened(id)
  }
  const close = () => setActiveGift(null)

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, var(--color-sky) 0%, var(--color-lavender) 50%, var(--color-blush) 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Ambient heartCount={6} />

      <div className="text-center">
        <motion.h2
          className="font-title text-white pixel-outline"
          style={{ fontSize: 'clamp(1rem, 5vw, 1.5rem)' }}
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
        >
          Preparé esto para ti
        </motion.h2>
        <motion.p
          className="font-pixel text-ink text-lg mt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Elige uno 💛
        </motion.p>
      </div>

      {/* Las 3 cajas */}
      <div className="flex flex-wrap items-start justify-center gap-6">
        {GIFTS.map((gift, i) => (
          <GiftBox
            key={gift.id}
            gift={gift}
            index={i}
            opened={openedGifts.includes(gift.id)}
            onOpen={() => open(gift.id)}
          />
        ))}
      </div>

      {/* Continuar cuando ya vio los 3 regalos */}
      <div className="h-14">
        <AnimatePresence>
          {allOpened && !activeGift && (
            <motion.button
              onClick={onDone}
              className="pixel-btn bg-gold text-white px-6 py-4 text-[11px]"
              initial={{ opacity: 0, y: 30, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: [1, 1.06, 1] }}
              exit={{ opacity: 0 }}
              transition={{ scale: { duration: 1.4, repeat: Infinity, delay: 0.4 } }}
            >
              Continuar ▸
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Modales de regalos */}
      <AnimatePresence>
        {activeGift === 'letter' && <LetterGift key="letter" onClose={close} />}
        {activeGift === 'gallery' && <GalleryGift key="gallery" onClose={close} />}
        {activeGift === 'song' && <SongGift key="song" onClose={close} />}
      </AnimatePresence>
    </motion.div>
  )
}
