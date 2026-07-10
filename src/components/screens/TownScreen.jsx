import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG } from '../../content.js'
import { CHARACTERS } from '../../characters.js'
import Ambient from '../ui/Ambient.jsx'
import Photo from '../ui/Photo.jsx'
import CloseButton from '../ui/CloseButton.jsx'
import { AnimatedCharacter } from '../ui/CharacterSprite.jsx'
import { Tree, Bush, Lamppost, Bench, Fence, Dog, Cat } from '../ui/TownDecor.jsx'
import Terrain from '../town/Terrain.jsx'
import {
  CasaCottage,
  Floristeria,
  Restaurante,
  Pasteleria,
  Cafeteria,
  Parque,
} from '../town/Buildings.jsx'

/**
 * Pantalla 6 — El pueblo, rediseñado como mundo orgánico:
 * terreno variado (pasto, camino serpenteante, río, huerto),
 * 6 lugares con arquitectura propia dispersos por el mapa,
 * el elenco de personajes deambulando y vida ambiental por
 * todos lados. Se recorre con scroll vertical (mobile-first).
 */

const WORLD_H = 1650 // alto del mundo en px (las posiciones % son sobre esto)

// Componente y posición de cada lugar (dispersos, no en grilla)
const PLACES = {
  casa: { C: CasaCottage, left: '2%', top: 20 },
  floristeria: { C: Floristeria, left: '48%', top: 158 },
  restaurante: { C: Restaurante, left: '42%', top: 462 },
  pasteleria: { C: Pasteleria, left: '4%', top: 782 },
  cafeteria: { C: Cafeteria, left: '47%', top: 996 },
  parque: { C: Parque, left: '4%', top: 1170 },
}

/* ===== Red de caminos (nodos sobre el camino serpenteante) ===== */
const NODES = [
  { x: 50, y: 1, nb: [1] },
  { x: 22, y: 11.8, nb: [0, 2] },  // frente a Su casa
  { x: 64, y: 18.2, nb: [1, 3] },  // frente a la Floristería
  { x: 50, y: 25, nb: [2, 4] },    // el puente
  { x: 42, y: 35.2, nb: [3, 5] },  // frente al Restaurante
  { x: 59, y: 43.3, nb: [4, 6] },  // el pozo
  { x: 54, y: 54.8, nb: [5, 7] },  // frente a la Pastelería
  { x: 43, y: 67.9, nb: [6, 8] },  // frente a la Cafetería
  { x: 64, y: 75.8, nb: [7, 9] },  // entrada del parque
  { x: 50, y: 88.5, nb: [8] },     // la plaza
]
const START_NODE = { ella: 5, yo: 3, hermano: 8, papa: 4, mama: 6 }

/**
 * Personaje que deambula tranquilo: camina hacia un nodo vecino,
 * se detiene un ratito (sin mover las piernas) y sigue.
 * Al tocarlo muestra un letrero con su nombre.
 */
function WanderingCharacter({ character, startNode }) {
  const [node, setNode] = useState(startNode)
  const [target, setTarget] = useState(null)
  const [flip, setFlip] = useState(false)
  const [showSign, setShowSign] = useState(false)

  const walking = target !== null

  useEffect(() => {
    if (walking) return
    const id = setTimeout(() => {
      const options = NODES[node].nb
      const next = options[Math.floor(Math.random() * options.length)]
      if (NODES[next].x !== NODES[node].x) setFlip(NODES[next].x < NODES[node].x)
      setTarget(next)
    }, 1500 + Math.random() * 2500)
    return () => clearTimeout(id)
  }, [walking, node])

  useEffect(() => {
    if (!showSign) return
    const id = setTimeout(() => setShowSign(false), 2200)
    return () => clearTimeout(id)
  }, [showSign])

  const dest = NODES[target ?? node]
  const from = NODES[node]
  const dist = Math.hypot(dest.x - from.x, (dest.y - from.y) * 2.2)

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{ translate: '-50% -100%', zIndex: character.protagonista ? 9 : 8 }}
      initial={{ left: `${from.x}%`, top: `${from.y}%` }}
      animate={{ left: `${dest.x}%`, top: `${dest.y}%` }}
      transition={{ duration: walking ? dist / (character.speed || 7) : 0, ease: 'linear' }}
      onAnimationComplete={() => {
        if (walking) {
          setNode(target)
          setTarget(null)
        }
      }}
      onClick={() => setShowSign(true)}
      role="button"
      aria-label={`Personaje: ${character.name}`}
    >
      {character.protagonista && (
        <motion.span
          className="absolute -top-5 left-1/2 -translate-x-1/2 text-sm pointer-events-none"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          💗
        </motion.span>
      )}

      <AnimatedCharacter character={character} size={38} walking={walking} flip={flip} />

      <AnimatePresence>
        {showSign && (
          <motion.div
            className="absolute -top-10 left-1/2 -translate-x-1/2 pixel-box-soft px-2.5 py-1 font-pixel font-semibold text-sm text-ink whitespace-nowrap z-30 pointer-events-none"
            initial={{ scale: 0, y: 8 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
          >
            {character.name}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ===== Detalles del mundo ===== */

// Pozo de agua del cruce de caminos
function Well({ style }) {
  return (
    <div className="absolute z-[7]" style={style} aria-hidden>
      <div
        className="w-2 h-2 mx-auto"
        style={{
          clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
          background: '#e0679a',
          width: 26,
          height: 12,
        }}
      />
      <div className="flex justify-between w-6 mx-auto -mt-0.5">
        <div className="w-1 h-4 bg-wood-dark" />
        <div className="w-1 h-4 bg-wood-dark" />
      </div>
      <div className="w-10 h-7 -mt-1 rounded-md border-2 border-[#6f757b] bg-[#9aa0a6]">
        <div className="w-6 h-2.5 mx-auto mt-1 rounded-full bg-[#4f9ed0]" />
      </div>
    </div>
  )
}

// Pajaritos cruzando el cielo
function Bird({ top, duration, delay }) {
  return (
    <motion.div
      className="absolute z-[6] pointer-events-none"
      style={{ top }}
      initial={{ left: '-8%' }}
      animate={{ left: '108%', y: [0, -8, 0, -6, 0] }}
      transition={{
        left: { duration, repeat: Infinity, ease: 'linear', delay },
        y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      <svg width="18" height="8" viewBox="0 0 18 8" aria-hidden>
        <path d="M1,6 Q5,1 9,6 Q13,1 17,6" stroke="#4a3054" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    </motion.div>
  )
}

// Árboles y arbustos sueltos rellenando el mapa
const LOOSE_DECOR = [
  { type: 'tree', variant: 'sakura', size: 52, left: '78%', top: 292, sway: true },
  { type: 'bush', left: '6%', top: 342 },
  { type: 'tree', variant: 'green', size: 58, left: '76%', top: 690, sway: true },
  { type: 'tree', variant: 'autumn', size: 46, left: '6%', top: 660 },
  { type: 'tree', variant: 'sakura', size: 50, left: '84%', top: 940, sway: true },
  { type: 'bush', left: '88%', top: 1160 },
  { type: 'tree', variant: 'green', size: 44, left: '86%', top: 1380, sway: true },
  { type: 'bush', left: '8%', top: 1450 },
]

const LOOSE_FLOWERS = [
  ['🌼', '30%', 250], ['🌷', '85%', 470], ['🌸', '12%', 750], ['🌻', '68%', 870],
  ['🌼', '90%', 1080], ['🌷', '55%', 1420], ['🌸', '26%', 1005],
]

export default function TownScreen({ onRestart }) {
  const [activePlace, setActivePlace] = useState(null)
  const [visited, setVisited] = useState([])

  const open = (place) => {
    setActivePlace(place)
    setVisited((v) => (v.includes(place.id) ? v : [...v, place.id]))
  }

  return (
    <motion.div
      className="absolute inset-0 overflow-y-auto overflow-x-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--color-sky) 0%, #cdeefb 70%, #b9e8d8 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Ambient heartCount={3} grass={false} fireflies={false} />

      <div className="relative flex flex-col items-center min-h-full">
        {/* Cielo: título y pajaritos */}
        <motion.h2
          className="font-title text-white pixel-outline text-center pt-9 px-5"
          style={{ fontSize: 'clamp(1rem, 5vw, 1.4rem)' }}
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
        >
          {CONFIG.town.title} 💛
        </motion.h2>
        <p className="font-pixel text-ink/80 text-base mt-2 mb-5 text-center px-5">
          Toca cada lugar para ver un recuerdo
        </p>

        {/* ===== El mundo ===== */}
        <div className="grass-bg relative w-full" style={{ height: WORLD_H }}>
          {/* Terreno: caminos, río, puente, huerto, rocas, molino */}
          <Terrain />

          {/* Pajaritos y perrito */}
          <Bird top={30} duration={26} delay={0} />
          <Bird top={620} duration={32} delay={9} />
          <motion.div
            className="absolute z-[6] pointer-events-none"
            style={{ top: '40.5%' }}
            initial={{ left: '-14%' }}
            animate={{ left: ['-14%', '108%'] }}
            transition={{ duration: 19, repeat: Infinity, ease: 'linear', delay: 2 }}
          >
            <Dog size={40} />
          </motion.div>

          {/* Vegetación suelta */}
          {LOOSE_DECOR.map((d, i) =>
            d.type === 'tree' ? (
              <div
                key={i}
                className={d.sway ? 'animate-tree-sway absolute' : 'absolute'}
                style={{ left: d.left, top: d.top, zIndex: 5, animationDelay: `${(i % 3) * 1.1}s` }}
              >
                <Tree size={d.size} variant={d.variant} />
              </div>
            ) : (
              <Bush key={i} className="absolute" style={{ left: d.left, top: d.top, zIndex: 5 }} />
            ),
          )}
          {LOOSE_FLOWERS.map(([f, left, top], i) => (
            <span key={i} className="absolute text-sm z-[5]" style={{ left, top }}>
              {f}
            </span>
          ))}

          {/* Pozo del cruce */}
          <Well style={{ left: '53%', top: 668 }} />

          {/* Mariposas y abejas */}
          <motion.span
            className="absolute text-lg z-[6] pointer-events-none"
            style={{ left: '14%', top: '16%' }}
            animate={{ x: [0, 34, 12, 48, 0], y: [0, -20, 8, -12, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          >
            🦋
          </motion.span>
          <motion.span
            className="absolute text-base z-[6] pointer-events-none"
            style={{ right: '12%', top: '62%' }}
            animate={{ x: [0, -30, -8, -42, 0], y: [0, 12, -16, 6, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          >
            🦋
          </motion.span>
          <motion.span
            className="absolute text-[11px] z-[6] pointer-events-none"
            style={{ left: '58%', top: 316 }}
            animate={{ x: [0, 10, -6, 12, 0], y: [0, -8, 4, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            🐝
          </motion.span>
          <motion.span
            className="absolute text-[11px] z-[6] pointer-events-none"
            style={{ left: '30%', top: 1260 }}
            animate={{ x: [0, -12, 6, -10, 0], y: [0, 6, -8, 4, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            🐝
          </motion.span>

          {/* ===== Los 6 lugares, cada uno con su arquitectura ===== */}
          {CONFIG.town.places.map((place, i) => {
            const meta = PLACES[place.id]
            if (!meta) return null
            const BuildingC = meta.C
            return (
              <div key={place.id} className="absolute" style={{ left: meta.left, top: meta.top }}>
                <BuildingC
                  index={i}
                  name={place.name}
                  ariaName={place.name}
                  visited={visited.includes(place.id)}
                  onOpen={() => open(place)}
                />
              </div>
            )
          })}

          {/* El elenco deambulando */}
          {Object.entries(CHARACTERS).map(([id, character]) => (
            <WanderingCharacter
              key={id}
              character={character}
              startNode={START_NODE[id] ?? 0}
            />
          ))}

          {/* ===== Plaza del pueblo (final del camino) ===== */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[88%] max-w-sm" style={{ bottom: 14 }}>
            <div className="cobble relative rounded-2xl border-4 border-wood-dark/25 px-4 pt-4 pb-5 flex flex-col items-center gap-2">
              <div className="absolute -top-8 left-3"><Lamppost /></div>
              <div className="absolute -top-8 right-3"><Lamppost /></div>
              <Fence posts={4} className="absolute -top-4 left-16" />
              <Fence posts={4} className="absolute -top-4 right-16" />
              <motion.div
                className="absolute -top-6 right-14 pointer-events-none"
                animate={{ x: [0, 16, 16, 0, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', times: [0, 0.25, 0.5, 0.75, 1] }}
              >
                <Cat size={26} />
              </motion.div>
              <Bench className="absolute -top-5 left-1/2 -translate-x-1/2" />

              <p className="font-pixel text-ink/75 text-sm mt-3">— Plaza del pueblo —</p>
              <motion.button
                onClick={onRestart}
                className="pixel-btn bg-lavender-deep text-white px-5 py-4 text-[10px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                ⟳ Volver a empezar
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal con la foto-recuerdo del lugar */}
      <AnimatePresence>
        {activePlace && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 backdrop-blur-sm px-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CloseButton
              onClick={() => setActivePlace(null)}
              className="absolute top-4 right-4"
            />
            <motion.div
              className="pixel-box w-full max-w-sm p-4 flex flex-col items-center gap-3"
              initial={{ scale: 0.5, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 210, damping: 16 }}
            >
              <h3 className="font-title text-[11px] text-rose-deep text-center">
                {activePlace.emoji} {activePlace.name}
              </h3>
              <div className="pixel-box-soft p-1.5 w-full">
                <Photo
                  src={activePlace.photo}
                  alt={activePlace.name}
                  className="w-full aspect-square rounded"
                />
              </div>
              <p className="font-pixel text-base text-ink text-center leading-relaxed">
                {activePlace.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
