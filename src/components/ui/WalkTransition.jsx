import { AnimatePresence, motion } from 'framer-motion'
import { CHARACTERS } from '../../characters.js'
import { AnimatedCharacter } from './CharacterSprite.jsx'

/**
 * Transición entre pantallas — pantalla de carga cozy:
 * una cortina pastel cubre la vista y, centrada en la pantalla,
 * ella camina sobre una barra de carga pixel que se va llenando,
 * con "Cargando..." animado debajo. A mitad de camino (pantalla
 * tapada) App cambia la escena.
 */

const BAR_W = 250      // ancho de la barra de carga
const FILL_TIME = 1.4  // segundos en llenarse (la transición dura 1.5s)

export default function WalkTransition({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, var(--color-lavender) 0%, var(--color-blush) 60%, var(--color-mint) 100%)',
          }}
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={{ clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        >
          {/* Destellos suaves alrededor */}
          <motion.span
            className="absolute text-lg"
            style={{ left: '18%', top: '38%' }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          >
            ✨
          </motion.span>
          <motion.span
            className="absolute text-base"
            style={{ right: '16%', top: '58%' }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.15, 0.8] }}
            transition={{ duration: 1.3, repeat: Infinity, delay: 0.4 }}
          >
            ✨
          </motion.span>

          {/* Barra de carga con ella caminando encima */}
          <div className="relative" style={{ width: BAR_W }}>
            {/* Ella camina empujando el relleno de la barra */}
            <motion.div
              className="absolute z-10"
              style={{ top: -50, translate: '-50%' }}
              initial={{ left: '4%' }}
              animate={{ left: '100%' }}
              transition={{ duration: FILL_TIME, ease: 'easeInOut' }}
            >
              <motion.span
                className="absolute -top-5 left-1/2 -translate-x-1/2 text-sm"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 0.7, repeat: Infinity }}
              >
                💗
              </motion.span>
              <AnimatedCharacter character={CHARACTERS.ella} size={42} walking />
            </motion.div>

            {/* Barra pixel: marco de madera + relleno rosa-dorado */}
            <div
              className="relative h-6 rounded-lg border-4 border-wood-dark bg-paper overflow-hidden"
              style={{ boxShadow: '0 5px 0 rgba(107,68,35,0.35), inset 0 3px 0 rgba(107,68,35,0.12)' }}
            >
              <motion.div
                className="absolute inset-y-0 left-0 rounded-r-sm"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #f7a8c4 0 10px, #f4b0a0 10px 20px, #f4b942 20px 30px, #f4b0a0 30px 40px)',
                  boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.55), inset 0 -3px 0 rgba(107,68,35,0.18)',
                }}
                initial={{ width: '4%' }}
                animate={{ width: '100%' }}
                transition={{ duration: FILL_TIME, ease: 'easeInOut' }}
              />
            </div>
          </div>

          {/* Cargando... con puntitos animados */}
          <p className="font-title text-[11px] text-wood-dark flex items-end gap-0.5">
            Cargando
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.15, 1, 0.15] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.22 }}
              >
                .
              </motion.span>
            ))}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
