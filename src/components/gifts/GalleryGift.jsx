import { motion } from 'framer-motion'
import { CONFIG } from '../../content.js'
import CloseButton from '../ui/CloseButton.jsx'
import Photo from '../ui/Photo.jsx'

/**
 * Regalo 2 — Galería de fotos + mensaje de amor.
 */
export default function GalleryGift({ onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 backdrop-blur-sm px-4 py-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <CloseButton onClick={onClose} className="absolute top-4 right-4" />

      <motion.div
        className="pixel-box w-full max-w-md max-h-[82vh] flex flex-col p-5"
        initial={{ scale: 0.5, y: 60, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.6, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 17 }}
      >
        <h3 className="font-title text-[11px] text-rose-deep text-center mb-4">
          Nuestros recuerdos 💛
        </h3>

        <div className="nice-scroll overflow-y-auto pr-1">
          {/* Grid de fotos, entran en cascada */}
          <div className="grid grid-cols-2 gap-3">
            {CONFIG.galleryPhotos.map((src, i) => (
              <motion.div
                key={src + i}
                className="pixel-box-soft p-1.5"
                style={{ rotate: i % 2 === 0 ? '-1.5deg' : '1.5deg' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.25 + i * 0.12,
                  type: 'spring',
                  stiffness: 260,
                  damping: 15,
                }}
              >
                <Photo src={src} className="w-full aspect-square rounded" />
              </motion.div>
            ))}
          </div>

          {/* Mensaje de amor */}
          <motion.div
            className="pixel-box-soft p-4 mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + CONFIG.galleryPhotos.length * 0.12 }}
          >
            <p className="font-pixel text-base leading-relaxed text-ink whitespace-pre-wrap text-center">
              {CONFIG.loveMessage}
            </p>
            <p className="text-center text-xl mt-2">💗💛💜</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
