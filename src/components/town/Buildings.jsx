import { motion } from 'framer-motion'
import { Tree, Bench, Lamppost, Fence } from '../ui/TownDecor.jsx'

/**
 * Los 6 lugares del pueblo, cada uno con arquitectura propia:
 * cottage, floristería con toldo, restaurante con terraza,
 * pastelería con techo de glaseado, cafetería con lucecitas
 * y el parque como zona verde abierta.
 */

/* ---------- Piezas compartidas ---------- */

const Shadow = ({ w = '90%' }) => (
  <div
    className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 h-3 rounded-full bg-black/15 blur-[2px]"
    style={{ width: w }}
  />
)

// Ventana iluminada con marco de madera
const LitWindow = ({ style, w = 20, h = 18 }) => (
  <div
    className="absolute border-2 border-wood-dark rounded-sm overflow-hidden"
    style={{ width: w, height: h, background: '#ffe9a8', boxShadow: '0 0 8px 2px rgba(255,233,168,0.55)', ...style }}
  >
    <div className="absolute inset-y-0 left-1/2 w-0.5 -ml-[1px] bg-wood-dark/70" />
    <div className="absolute inset-x-0 top-1/2 h-0.5 -mt-[1px] bg-wood-dark/70" />
  </div>
)

// Puffs de humo/vapor (chimeneas y café)
const Smoke = ({ style, small = false }) => (
  <div className="absolute pointer-events-none" style={style} aria-hidden>
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="animate-puff absolute rounded-full bg-white/80"
        style={{
          width: small ? 7 : 10,
          height: small ? 7 : 10,
          left: i * (small ? 3 : 4) - 4,
          animationDelay: `${i * 0.85}s`,
        }}
      />
    ))}
  </div>
)

// Letrero con el nombre del lugar
const Label = ({ children }) => (
  <span className="font-pixel font-semibold text-sm text-ink bg-paper/90 border-2 border-wood-dark rounded px-2 mt-1.5 whitespace-nowrap">
    {children}
  </span>
)

// Envoltorio clickeable con entrada animada y reacción al tocar
function Place({ index, onOpen, visited, name, children, ariaName }) {
  return (
    <motion.button
      onClick={onOpen}
      className="relative flex flex-col items-center focus:outline-none z-10"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.25 + index * 0.14, type: 'spring', stiffness: 220, damping: 16 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.93 }}
      aria-label={`Visitar: ${ariaName}`}
    >
      {children}
      {visited && (
        <span className="animate-sparkle absolute -top-3 -right-2 text-xl drop-shadow z-20">💗</span>
      )}
      <Label>{name}</Label>
    </motion.button>
  )
}

/* ---------- 1. Su casa: cottage con chimenea y jardincito ---------- */
export function CasaCottage(props) {
  return (
    <Place {...props}>
      <div className="relative" style={{ width: 150, height: 134 }}>
        <Shadow />
        {/* Chimenea + humo */}
        <div className="absolute rounded-sm bg-wood-dark" style={{ left: 104, top: 0, width: 15, height: 28 }} />
        <Smoke style={{ left: 106, top: -16 }} />
        {/* Techo a dos aguas con tejas */}
        <div
          className="absolute"
          style={{
            left: -4, top: 6, width: 158, height: 50,
            clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
            background: '#6b4423',
          }}
        />
        <div
          className="absolute"
          style={{
            left: 0, top: 12, width: 150, height: 44,
            clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
            background: 'repeating-linear-gradient(180deg, #e0679a 0 8px, #c9557f 8px 11px)',
          }}
        />
        {/* Pared */}
        <div
          className="absolute border-4 border-wood-dark rounded-b-md"
          style={{ left: 13, top: 54, width: 124, height: 66, background: '#fff3df' }}
        >
          {/* Puerta arqueada */}
          <div
            className="absolute bottom-0 border-2 border-wood-dark rounded-t-full"
            style={{ left: 16, width: 22, height: 34, background: '#a06a3c' }}
          >
            <span className="absolute right-1.5 top-1/2 w-1 h-1 rounded-full bg-butter" />
          </div>
          <LitWindow style={{ right: 14, top: 12 }} w={26} h={22} />
        </div>
        {/* Buzón */}
        <div className="absolute" style={{ left: -6, bottom: 4 }}>
          <div className="w-6 h-4 rounded-sm bg-rose-deep border-2 border-wood-dark" />
          <div className="w-1.5 h-7 bg-wood-dark mx-auto" />
        </div>
        {/* Jardincito */}
        <span className="absolute text-xs" style={{ left: 52, bottom: -4 }}>🌷🌼🌸</span>
      </div>
    </Place>
  )
}

/* ---------- 2. Floristería: ancha y baja, toldo a rayas ---------- */
export function Floristeria(props) {
  return (
    <Place {...props}>
      <div className="relative" style={{ width: 172, height: 104 }}>
        <Shadow />
        {/* Cuerpo ancho y bajo */}
        <div
          className="absolute bottom-0 border-4 border-wood-dark rounded-md"
          style={{ left: 0, width: 172, height: 72, background: '#eefaf2' }}
        />
        {/* Banda del techo */}
        <div
          className="absolute border-4 border-wood-dark rounded-t-md"
          style={{ left: -4, top: 22, width: 180, height: 16, background: '#4ca87a' }}
        />
        {/* Toldo a rayas */}
        <div
          className="absolute border-2 border-wood-dark/60 rounded-b-sm"
          style={{
            left: 2, top: 38, width: 168, height: 14,
            background: 'repeating-linear-gradient(90deg, #5fbd8b 0 14px, #fffdf5 14px 28px)',
            borderBottom: '3px dashed rgba(107,68,35,0.5)',
          }}
        />
        {/* Puerta */}
        <div
          className="absolute bottom-0 border-2 border-wood-dark rounded-t-md"
          style={{ left: 74, width: 24, height: 32, background: '#6b4423' }}
        />
        {/* Ventanas con cajones de flores */}
        <LitWindow style={{ left: 14, bottom: 26 }} w={34} h={20} />
        <LitWindow style={{ right: 14, bottom: 26 }} w={34} h={20} />
        <div className="absolute border-2 border-wood-dark rounded-sm" style={{ left: 12, bottom: 16, width: 40, height: 10, background: '#a06a3c' }} />
        <div className="absolute border-2 border-wood-dark rounded-sm" style={{ right: 12, bottom: 16, width: 40, height: 10, background: '#a06a3c' }} />
        <span className="absolute text-[10px]" style={{ left: 16, bottom: 22 }}>🌷🌼🌷</span>
        <span className="absolute text-[10px]" style={{ right: 16, bottom: 22 }}>🌸🌻🌸</span>
        {/* Letrero colgante */}
        <div className="animate-swing absolute" style={{ left: -14, top: 30 }}>
          <div className="w-1 h-5 bg-wood-dark mx-auto" />
          <div className="w-8 h-8 bg-paper border-2 border-wood-dark rounded flex items-center justify-center text-sm">🌷</div>
        </div>
        {/* Macetas en la entrada */}
        <span className="absolute text-sm" style={{ right: -10, bottom: -3 }}>🪴</span>
      </div>
    </Place>
  )
}

/* ---------- 3. Restaurante: grande, puerta doble y terraza ---------- */
export function Restaurante(props) {
  return (
    <Place {...props}>
      <div className="relative" style={{ width: 186, height: 148 }}>
        <Shadow />
        {/* Techo plano con alero */}
        <div
          className="absolute border-4 border-wood-dark rounded-md"
          style={{ left: -6, top: 14, width: 198, height: 18, background: '#8a5a33' }}
        />
        {/* Letrero sobre el techo */}
        <div
          className="absolute border-2 border-wood-dark rounded bg-paper px-2 py-0.5 text-sm font-pixel font-bold text-ink"
          style={{ left: 58, top: -8 }}
        >
          🍴
        </div>
        {/* Cuerpo grande */}
        <div
          className="absolute border-4 border-wood-dark rounded-b-md"
          style={{ left: 4, top: 30, width: 178, height: 96, background: '#fff2cf' }}
        >
          {/* Cornisa dorada */}
          <div className="absolute top-0 inset-x-0 h-2.5" style={{ background: '#f4b942' }} />
          {/* Puerta doble */}
          <div className="absolute bottom-0 flex" style={{ left: 66 }}>
            <div className="border-2 border-wood-dark rounded-t-md" style={{ width: 17, height: 36, background: '#a06a3c' }} />
            <div className="border-2 border-wood-dark rounded-t-md -ml-0.5" style={{ width: 17, height: 36, background: '#a06a3c' }} />
          </div>
          {/* Ventanales iluminados */}
          <LitWindow style={{ left: 10, bottom: 14 }} w={40} h={26} />
          <LitWindow style={{ right: 10, bottom: 14 }} w={40} h={26} />
        </div>
        {/* Terraza: sombrilla + mesita */}
        <div className="absolute" style={{ right: -26, bottom: -2 }}>
          <div
            className="rounded-t-full border-2 border-wood-dark"
            style={{
              width: 44, height: 20,
              background: 'repeating-linear-gradient(90deg, #f7a8c4 0 9px, #fffdf5 9px 18px)',
            }}
          />
          <div className="w-1.5 h-9 bg-wood-dark mx-auto -mt-1" />
          <div className="w-9 h-2.5 rounded-full bg-wood mx-auto border border-wood-dark -mt-1" />
          <div className="flex justify-between w-12 -mt-0.5 mx-auto">
            <div className="w-2.5 h-2.5 rounded-sm bg-wood-light border border-wood-dark" />
            <div className="w-2.5 h-2.5 rounded-sm bg-wood-light border border-wood-dark" />
          </div>
        </div>
      </div>
    </Place>
  )
}

/* ---------- 4. Pastelería: techo de glaseado y vitrina ---------- */
export function Pasteleria(props) {
  return (
    <Place {...props}>
      <div className="relative" style={{ width: 162, height: 136 }}>
        <Shadow />
        {/* Cupcake gigante como letrero */}
        <div
          className="absolute z-10 w-9 h-9 rounded-full bg-paper border-2 border-wood-dark flex items-center justify-center text-lg"
          style={{ left: 62, top: -14 }}
        >
          🧁
        </div>
        {/* Techo redondeado tipo glaseado con goteo */}
        <div
          className="absolute border-4 border-wood-dark"
          style={{ left: 0, top: 10, width: 162, height: 40, background: '#cdb4f6', borderRadius: '80px 80px 8px 8px' }}
        />
        {[18, 46, 76, 106, 134].map((x, i) => (
          <div
            key={i}
            className="absolute rounded-b-full"
            style={{ left: x, top: 46, width: 12, height: 12 + (i % 2) * 5, background: '#cdb4f6' }}
          />
        ))}
        {/* Cuerpo */}
        <div
          className="absolute border-4 border-wood-dark rounded-b-md"
          style={{ left: 8, top: 48, width: 146, height: 70, background: '#fff5fa' }}
        >
          {/* Toldito rosa */}
          <div
            className="absolute"
            style={{
              left: 6, top: 8, width: 90, height: 9,
              background: 'repeating-linear-gradient(90deg, #f7a8c4 0 10px, #fffdf5 10px 20px)',
              borderBottom: '2px dashed rgba(107,68,35,0.5)',
            }}
          />
          {/* Vitrina con pasteles */}
          <div
            className="absolute border-2 border-wood-dark rounded-sm flex items-center justify-center gap-0.5 text-[12px]"
            style={{ left: 6, top: 19, width: 90, height: 26, background: '#ffe9a8', boxShadow: '0 0 8px 2px rgba(255,233,168,0.55)' }}
          >
            🍰🧁🍪
          </div>
          {/* Puerta */}
          <div
            className="absolute bottom-0 border-2 border-wood-dark rounded-t-md"
            style={{ right: 12, width: 24, height: 34, background: '#a06a3c' }}
          />
        </div>
      </div>
    </Place>
  )
}

/* ---------- 5. Cafetería: pizarra, lucecitas y taza humeante ---------- */
export function Cafeteria(props) {
  return (
    <Place {...props}>
      <div className="relative" style={{ width: 152, height: 122 }}>
        <Shadow />
        {/* Techo inclinado */}
        <div
          className="absolute"
          style={{
            left: -4, top: 0, width: 160, height: 34,
            clipPath: 'polygon(0 100%, 8% 18%, 100% 0, 100% 100%)',
            background: '#8a5a33',
          }}
        />
        {/* Taza humeante como letrero */}
        <div className="absolute z-10" style={{ left: 8, top: -18 }}>
          <Smoke small style={{ left: 8, top: -8 }} />
          <div className="relative w-7 h-5 bg-paper border-2 border-wood-dark rounded-b-lg rounded-t-sm">
            <span className="absolute -right-2 top-0.5 w-2.5 h-2.5 border-2 border-wood-dark rounded-full" />
          </div>
        </div>
        {/* Cuerpo */}
        <div
          className="absolute border-4 border-wood-dark rounded-b-md"
          style={{ left: 6, top: 30, width: 140, height: 74, background: '#f9ead2' }}
        >
          {/* Lucecitas colgantes */}
          <div className="absolute top-1.5 inset-x-2 border-b border-wood-dark/40 flex justify-around">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="animate-twinkle w-1.5 h-1.5 rounded-full bg-butter translate-y-1"
                style={{ boxShadow: '0 0 6px 2px rgba(255,233,168,0.85)', animationDelay: `${i * 0.3}s` }}
              />
            ))}
          </div>
          {/* Puerta */}
          <div
            className="absolute bottom-0 border-2 border-wood-dark rounded-t-md"
            style={{ left: 14, width: 22, height: 32, background: '#6b4423' }}
          />
          <LitWindow style={{ right: 12, bottom: 16 }} w={30} h={22} />
        </div>
        {/* Pizarra de menú */}
        <div className="absolute -rotate-6" style={{ left: -14, bottom: 0 }}>
          <div className="w-9 h-11 rounded-sm border-2 border-wood-dark flex flex-col items-center justify-center gap-1" style={{ background: '#3f5747' }}>
            <span className="block w-5 h-0.5 bg-white/80 rounded" />
            <span className="block w-4 h-0.5 bg-white/60 rounded" />
            <span className="block w-5 h-0.5 bg-white/60 rounded" />
          </div>
        </div>
        {/* Mesita redonda con sillas */}
        <div className="absolute" style={{ right: -22, bottom: -2 }}>
          <div className="w-9 h-3 rounded-full bg-wood border border-wood-dark" />
          <div className="w-1.5 h-5 bg-wood-dark mx-auto" />
          <div className="absolute -left-4 bottom-0 w-3 h-3 rounded-sm bg-wood-light border border-wood-dark" />
          <div className="absolute -right-4 bottom-0 w-3 h-3 rounded-sm bg-wood-light border border-wood-dark" />
        </div>
      </div>
    </Place>
  )
}

/* ---------- 6. El parque: zona verde con estanque ---------- */
export function Parque(props) {
  return (
    <Place {...props}>
      <div className="relative" style={{ width: 218, height: 190 }}>
        {/* Pradera del parque */}
        <div
          className="absolute inset-0 rounded-[28px]"
          style={{ background: '#b6e8c3', border: '4px solid rgba(76,168,122,0.45)' }}
        />
        {/* Caminito de piedra */}
        {[
          [104, 160], [116, 138], [130, 116], [142, 94],
        ].map(([x, y], i) => (
          <span key={i} className="absolute w-3.5 h-2.5 rounded-full bg-[#c3c8cd] border border-[#9aa0a6]" style={{ left: x, top: y }} />
        ))}
        {/* Estanque con ondas y patito */}
        <div className="absolute" style={{ right: 14, top: 84, width: 88, height: 52 }}>
          <div className="absolute inset-0 rounded-full border-4" style={{ background: '#7ec3e8', borderColor: '#5aa7d4' }} />
          <span className="animate-ripple absolute rounded-full border-2 border-white/70" style={{ left: 16, top: 12, width: 20, height: 12 }} />
          <span className="animate-ripple absolute rounded-full border-2 border-white/60" style={{ right: 14, bottom: 10, width: 14, height: 9, animationDelay: '1.4s' }} />
          <motion.span
            className="absolute text-sm"
            style={{ left: 8, top: 8 }}
            animate={{ x: [0, 26, 26, 0, 0], scaleX: [1, 1, -1, -1, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', times: [0, 0.4, 0.5, 0.9, 1] }}
          >
            🦆
          </motion.span>
        </div>
        {/* Árboles grandes meciéndose */}
        <div className="animate-tree-sway absolute" style={{ left: 8, top: 0 }}>
          <Tree size={64} variant="green" />
        </div>
        <div className="animate-tree-sway absolute" style={{ left: 62, top: 26, animationDelay: '1.2s' }}>
          <Tree size={48} variant="sakura" />
        </div>
        {/* Banca y farolito */}
        <Bench className="absolute" style={{ left: 24, bottom: 26 }} />
        <div className="absolute" style={{ right: 26, bottom: 20 }}><Lamppost /></div>
        {/* Cerca baja y flores silvestres */}
        <Fence posts={4} className="absolute" style={{ left: 10, bottom: 4 }} />
        <span className="absolute text-xs" style={{ left: 88, top: 34 }}>🌼</span>
        <span className="absolute text-xs" style={{ left: 150, top: 50 }}>🌷</span>
        <span className="absolute text-xs" style={{ left: 60, bottom: 40 }}>🌸</span>
        <span className="absolute text-xs" style={{ right: 6, top: 40 }}>🌻</span>
      </div>
    </Place>
  )
}
