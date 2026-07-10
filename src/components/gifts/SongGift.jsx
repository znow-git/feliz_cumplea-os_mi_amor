import { motion } from 'framer-motion'
import { CONFIG } from '../../content.js'
import CloseButton from '../ui/CloseButton.jsx'
import Photo from '../ui/Photo.jsx'

/**
 * Regalo 3 — Canción dedicada.
 * Portada + botón que abre el link (Spotify/YouTube) en otra pestaña.
 */
export default function SongGift({ onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 backdrop-blur-sm px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <CloseButton onClick={onClose} className="absolute top-4 right-4" />

      <motion.div
        className="pixel-box w-full max-w-xs p-5 flex flex-col items-center gap-4"
        initial={{ scale: 0.5, rotate: -6, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0.6, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16 }}
      >
        <h3 className="font-title text-[11px] text-lavender-deep text-center">
          {/* Una canción para ti 🎵 */}
          Así suena lo que siento por ti
        </h3>

        {/* Portada girando suave, como un disco */}
        <motion.div
          className="pixel-box-soft p-2 rounded-full overflow-hidden"
          animate={{ rotate: [0, 3, 0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Photo
            src={CONFIG.song.image}
            alt="Portada de la canción"
            className="w-44 h-44 rounded-full"
          />
        </motion.div>

        <p className="font-pixel text-lg text-ink text-center">{CONFIG.song.title}</p>

        {/* Notas musicales flotando */}
        <div className="relative w-full h-0">
          {['🎶', '🎵', '💗'].map((n, i) => (
            <motion.span
              key={i}
              className="absolute text-xl"
              style={{ left: `${20 + i * 28}%` }}
              animate={{ y: [0, -22, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5 }}
            >
              {n}
            </motion.span>
          ))}
        </div>

        <a
          href={CONFIG.song.link}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn bg-mint-deep text-white px-5 py-3.5 text-[10px] mt-4 text-center no-underline"
        >
          ▶ Escuchar
        </a>
      </motion.div>
    </motion.div>
  )
}
