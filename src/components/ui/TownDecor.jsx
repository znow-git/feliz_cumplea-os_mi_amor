/**
 * Decoración y habitantes del pueblito — todo pixel-art original
 * dibujado con rects de SVG y CSS. Los sprites animados usan dos
 * frames apilados (.sprite-a / .sprite-b) que alternan con CSS puro.
 */

const px = { imageRendering: 'pixelated', shapeRendering: 'crispEdges' }
const P = ({ x, y, w = 1, h = 1, c }) => (
  <rect x={x} y={y} width={w} height={h} fill={c} />
)

/* ---------- Vegetación ---------- */

export function Tree({ size = 52, variant = 'green', className = '', style }) {
  const c =
    variant === 'sakura'
      ? { dark: '#e589b1', mid: '#f7a8c4', light: '#ffd9e8' }
      : variant === 'autumn'
        ? { dark: '#e08a3c', mid: '#f4b942', light: '#ffe9a8' }
        : { dark: '#4ca87a', mid: '#5fbd8b', light: '#b8ecd0' }
  return (
    <svg viewBox="0 0 16 20" width={size} height={(size * 20) / 16} style={{ ...px, ...style }} className={className} aria-hidden>
      {/* Tronco */}
      <P x={7} y={13} w={2} h={5} c="#8a5a33" />
      <P x={6} y={17} w={4} h={1} c="#6b4423" />
      {/* Copa (racimos) */}
      <rect x={2} y={4} width={12} height={8} rx={3.5} fill={c.mid} />
      <rect x={4} y={1} width={8} height={6} rx={3} fill={c.mid} />
      <rect x={1} y={7} width={7} height={6} rx={3} fill={c.dark} />
      <rect x={8} y={8} width={7} height={5} rx={2.5} fill={c.dark} />
      {/* Brillitos */}
      <P x={5} y={3} w={2} h={1} c={c.light} />
      <P x={10} y={5} w={1} h={1} c={c.light} />
      <P x={4} y={8} w={1} h={1} c={c.light} />
    </svg>
  )
}

export function Bush({ size = 30, className = '', style }) {
  return (
    <svg viewBox="0 0 14 8" width={size} height={(size * 8) / 14} style={{ ...px, ...style }} className={className} aria-hidden>
      <rect x={0} y={2} width={8} height={6} rx={3} fill="#5fbd8b" />
      <rect x={6} y={0} width={8} height={8} rx={3.5} fill="#4ca87a" />
      <P x={3} y={3} c="#ffd9e8" />
      <P x={9} y={2} c="#f7a8c4" />
      <P x={11} y={5} c="#ffe9a8" />
    </svg>
  )
}

/* ---------- Mobiliario urbano ---------- */

export function Lamppost({ className = '', style }) {
  return (
    <div className={`flex flex-col items-center ${className}`} style={style} aria-hidden>
      <div
        className="w-4 h-4 rounded-full bg-butter border-2 border-wood-dark"
        style={{ boxShadow: '0 0 12px 5px rgba(255,233,168,0.8)' }}
      />
      <div className="w-1.5 h-14 bg-wood-dark" />
      <div className="w-4 h-1.5 bg-wood-dark rounded" />
    </div>
  )
}

export function Bench({ className = '', style }) {
  return (
    <div className={`flex flex-col items-center ${className}`} style={style} aria-hidden>
      <div className="w-12 h-1.5 bg-wood rounded-t border border-wood-dark" />
      <div className="w-12 h-2 bg-wood-light border border-wood-dark rounded-sm" />
      <div className="flex justify-between w-10">
        <div className="w-1 h-2.5 bg-wood-dark" />
        <div className="w-1 h-2.5 bg-wood-dark" />
      </div>
    </div>
  )
}

export function Fence({ posts = 4, className = '', style }) {
  return (
    <div className={`flex items-end gap-1 ${className}`} style={style} aria-hidden>
      {Array.from({ length: posts }, (_, i) => (
        <div key={i} className="w-1.5 h-5 bg-wood-light border border-wood-dark rounded-t-sm" />
      ))}
    </div>
  )
}

/* ---------- Animales ---------- */

// Perrito blanco con manchas naranjas (vista lateral, 2 frames)
function DogFrame({ frame }) {
  return (
    <svg viewBox="0 0 17 11" width="100%" height="100%" style={px} aria-hidden>
      {/* Cola (arriba / abajo según frame) */}
      {frame === 0 ? (
        <>
          <P x={0} y={2} w={1} h={2} c="#fff" />
          <P x={1} y={3} w={1} h={2} c="#f0a35e" />
        </>
      ) : (
        <>
          <P x={0} y={4} w={2} h={1} c="#fff" />
          <P x={1} y={5} w={1} h={1} c="#f0a35e" />
        </>
      )}
      {/* Cuerpo */}
      <P x={2} y={4} w={9} h={4} c="#fff" />
      <P x={3} y={4} w={3} h={2} c="#f0a35e" />
      <P x={8} y={6} w={2} h={2} c="#f0a35e" />
      {/* Cabeza + hocico */}
      <P x={10} y={2} w={4} h={4} c="#fff" />
      <P x={14} y={3} w={2} h={2} c="#fff" />
      <P x={10} y={1} w={2} h={2} c="#f0a35e" />
      {/* Ojo y nariz */}
      <P x={13} y={3} c="#4a3054" />
      <P x={16} y={3} c="#4a3054" />
      {/* Patas (alternan) */}
      {frame === 0 ? (
        <>
          <P x={3} y={8} w={1} h={2} c="#fff" />
          <P x={5} y={8} w={1} h={2} c="#fff" />
          <P x={8} y={8} w={1} h={2} c="#fff" />
          <P x={10} y={8} w={1} h={2} c="#fff" />
        </>
      ) : (
        <>
          <P x={2} y={8} w={1} h={2} c="#fff" />
          <P x={6} y={8} w={1} h={2} c="#fff" />
          <P x={7} y={8} w={1} h={2} c="#fff" />
          <P x={11} y={8} w={1} h={2} c="#fff" />
        </>
      )}
    </svg>
  )
}

// Gatito negro con blanco (sentado, la cola se mueve)
function CatFrame({ frame }) {
  return (
    <svg viewBox="0 0 12 12" width="100%" height="100%" style={px} aria-hidden>
      {/* Orejas */}
      <P x={2} y={0} c="#2b2233" />
      <P x={5} y={0} c="#2b2233" />
      {/* Cabeza */}
      <P x={2} y={1} w={4} h={3} c="#2b2233" />
      <P x={3} y={3} w={2} h={1} c="#fff" />
      <P x={3} y={2} c="#ffe9a8" />
      <P x={5} y={2} c="#ffe9a8" />
      {/* Cuerpo sentado + pecho blanco */}
      <P x={2} y={4} w={4} h={5} c="#2b2233" />
      <P x={3} y={5} w={2} h={3} c="#fff" />
      {/* Patitas blancas */}
      <P x={2} y={9} w={4} h={1} c="#fff" />
      {/* Cola: levantada / apoyada */}
      {frame === 0 ? (
        <>
          <P x={7} y={4} w={1} h={5} c="#2b2233" />
          <P x={8} y={3} w={1} h={2} c="#fff" />
        </>
      ) : (
        <>
          <P x={7} y={7} w={1} h={2} c="#2b2233" />
          <P x={8} y={8} w={2} h={1} c="#fff" />
        </>
      )}
    </svg>
  )
}

// Apila los 2 frames de un sprite y los alterna con CSS puro
function TwoFrame({ Sprite, w, h, flip = false, className = '', style }) {
  return (
    <div
      className={`relative ${className}`}
      style={{ width: w, height: h, transform: flip ? 'scaleX(-1)' : undefined, ...style }}
      aria-hidden
    >
      <div className="absolute inset-0 sprite-a"><Sprite frame={0} /></div>
      <div className="absolute inset-0 sprite-b"><Sprite frame={1} /></div>
    </div>
  )
}

export function Dog({ size = 44, flip, className = '', style }) {
  return (
    <TwoFrame Sprite={DogFrame} w={size} h={(size * 11) / 17} flip={flip} className={className} style={style} />
  )
}

export function Cat({ size = 30, flip, className = '', style }) {
  return (
    <TwoFrame Sprite={CatFrame} w={size} h={size} flip={flip} className={className} style={style} />
  )
}
