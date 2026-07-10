/**
 * Sistema de sprites del elenco — dibuja cada personaje por capas
 * (piel → cabello según estilo → ropa → accesorios → piernas)
 * leyendo dinámicamente su configuración de src/characters.js.
 * Pixel-art original en SVG, grilla de 14×17.
 */

const px = { imageRendering: 'pixelated', shapeRendering: 'crispEdges' }

// Aclara (amt > 0) u oscurece (amt < 0) un color hex
function shade(hex, amt) {
  const n = hex.replace('#', '')
  const ch = [0, 2, 4].map((i) =>
    Math.max(0, Math.min(255, parseInt(n.slice(i, i + 2), 16) + amt)),
  )
  return `#${ch.map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

const P = ({ x, y, w = 1, h = 1, c, o = 1, r = 0 }) => (
  <rect x={x} y={y} width={w} height={h} fill={c} fillOpacity={o} rx={r} />
)

/* ---------- Capa: cabello (según estilo) ---------- */
function Hair({ style, color, skin, accessoryColor }) {
  const dark = shade(color, -30)
  const light = shade(color, 40)
  const top = <P x={3} y={1} w={8} h={2} c={color} />

  switch (style) {
    case 'calvo':
      return (
        <>
          {/* Coronilla pelada + tufitos a los lados */}
          <P x={4} y={1} w={6} h={1} c={skin} />
          <P x={3} y={2} w={1} h={2} c={color} />
          <P x={10} y={2} w={1} h={2} c={color} />
        </>
      )
    case 'corto':
      return (
        <>
          {top}
          <P x={3} y={3} w={1} h={1} c={color} />
          <P x={10} y={3} w={1} h={1} c={color} />
          <P x={4} y={1} w={2} h={0.6} c={light} />
        </>
      )
    case 'liso':
      return (
        <>
          {top}
          <P x={3} y={3} w={1} h={3} c={color} />
          <P x={10} y={3} w={1} h={3} c={color} />
          <P x={4} y={1} w={2} h={0.6} c={light} />
        </>
      )
    case 'largo':
      return (
        <>
          {top}
          {/* Mechones largos hasta los hombros */}
          <P x={3} y={3} w={1} h={6} c={color} />
          <P x={10} y={3} w={1} h={6} c={color} />
          <P x={3} y={8} w={1} h={1} c={dark} />
          <P x={10} y={8} w={1} h={1} c={dark} />
          <P x={4} y={1} w={2} h={0.6} c={light} />
          <P x={8} y={1.4} w={1.4} h={0.6} c={light} />
        </>
      )
    case 'coleta':
      return (
        <>
          {top}
          <P x={3} y={3} w={1} h={2} c={color} />
          <P x={10} y={3} w={1} h={2} c={color} />
          {/* Colita atada al costado */}
          <P x={11} y={1} w={1} h={1} c={color} />
          <P x={11} y={2} w={0.8} h={0.8} c={accessoryColor} />
          <P x={11} y={3} w={1} h={3} c={color} />
          <P x={11} y={6} w={1} h={1} c={dark} />
          <P x={4} y={1} w={2} h={0.6} c={light} />
        </>
      )
    case 'colocho':
      return (
        <>
          {/* Base con volumen + rulos que sobresalen */}
          <rect x={3} y={0.8} width={8} height={2.6} rx={1.2} fill={color} />
          <rect x={3.6} y={-0.1} width={1.5} height={1.5} rx={0.75} fill={color} />
          <rect x={6.2} y={-0.3} width={1.6} height={1.6} rx={0.8} fill={color} />
          <rect x={8.9} y={-0.1} width={1.5} height={1.5} rx={0.75} fill={color} />
          <rect x={2.2} y={1.6} width={1.4} height={1.4} rx={0.7} fill={color} />
          <rect x={10.4} y={1.6} width={1.4} height={1.4} rx={0.7} fill={color} />
          <rect x={2.4} y={3} width={1.2} height={1.2} rx={0.6} fill={dark} />
          <rect x={10.4} y={3} width={1.2} height={1.2} rx={0.6} fill={dark} />
          <rect x={4.4} y={0.4} width={1.2} height={0.7} rx={0.35} fill={light} />
        </>
      )
    default:
      return top
  }
}

/* ---------- Sprite completo (un frame) ---------- */
export function CharacterSprite({ character, frame = 0, waving = false }) {
  const c = character
  const acc = c.accessories || {}
  const robust = c.build === 'robusto'
  const dress = c.outfit === 'vestido'

  const skinDark = shade(c.skin, -45)
  const shirtLight = shade(c.shirtColor, 45)
  const shirtDark = shade(c.shirtColor, -35)

  // Complexión: el torso robusto es más ancho
  const tx = robust ? 3 : 4
  const tw = robust ? 8 : 6
  const armL = robust ? 2 : 3
  const armR = robust ? 11 : 10

  // Piernas: con camisa van del color del pantalón; con vestido, piel
  const legC = dress ? c.skin : c.pantsColor

  return (
    <svg viewBox="0 0 14 17" width="100%" height="100%" style={px} aria-hidden>
      {/* ===== Cabeza ===== */}
      <P x={4} y={2} w={6} h={5} c={c.skin} />
      <Hair style={c.hairStyle} color={c.hairColor} skin={c.skin} accessoryColor={c.accessoryColor} />

      {/* Ojos + sonrisa */}
      <P x={5} y={4} c="#4a3054" />
      <P x={8} y={4} c="#4a3054" />
      <P x={6} y={6.1} w={2} h={0.5} c={skinDark} />
      {/* Cachetitos (si no hay barba encima) */}
      {!acc.barba && (
        <>
          <P x={4} y={5} c="#ffb3c6" o={0.7} />
          <P x={9} y={5} c="#ffb3c6" o={0.7} />
        </>
      )}

      {/* ===== Ropa ===== */}
      {dress ? (
        <>
          {/* Vestido acampanado con cuello y ruedo */}
          <P x={4} y={7} w={6} h={3} c={c.shirtColor} />
          <P x={3} y={10} w={8} h={2} c={c.shirtColor} />
          <P x={3} y={12} w={8} h={1} c={c.pantsColor} />
          <P x={5} y={7} w={4} h={1} c={shirtLight} />
          {/* Corazoncito en el pecho (protagonista) */}
          {c.protagonista && (
            <>
              <P x={6.2} y={8.4} w={0.7} h={0.7} c={shirtDark} r={0.35} />
              <P x={7.1} y={8.4} w={0.7} h={0.7} c={shirtDark} r={0.35} />
              <P x={6.5} y={8.9} w={1} h={0.8} c={shirtDark} r={0.2} />
            </>
          )}
        </>
      ) : (
        <>
          {/* Camisa + pantalón */}
          <P x={tx} y={7} w={tw} h={4} c={c.shirtColor} />
          <P x={tx} y={7} w={tw} h={1} c={shirtLight} />
          <P x={tx} y={11} w={tw} h={2} c={c.pantsColor} />
        </>
      )}

      {/* ===== Brazos (mangas cortas) ===== */}
      <P x={armL} y={7} w={1} h={4} c={c.skin} />
      <P x={armL} y={7} w={1} h={2} c={c.shirtColor} />
      {waving ? (
        <>
          <P x={armR} y={4} w={1} h={1} c={c.skin} />
          <P x={armR} y={5} w={1} h={2} c={c.skin} />
        </>
      ) : (
        <>
          <P x={armR} y={7} w={1} h={4} c={c.skin} />
          <P x={armR} y={7} w={1} h={2} c={c.shirtColor} />
        </>
      )}

      {/* ===== Piernas y calzado (2 frames de caminata) ===== */}
      {frame === 0 ? (
        <>
          <P x={5} y={13} w={1} h={2} c={legC} />
          <P x={8} y={13} w={1} h={2} c={legC} />
          <P x={4} y={15} w={2} h={1} c={c.shoesColor} />
          <P x={8} y={15} w={2} h={1} c={c.shoesColor} />
        </>
      ) : (
        <>
          <P x={6} y={13} w={1} h={2} c={legC} />
          <P x={8} y={13} w={1} h={1.4} c={legC} />
          <P x={5} y={15} w={2} h={1} c={c.shoesColor} />
          <P x={7.6} y={14.2} w={2} h={1} c={c.shoesColor} />
        </>
      )}

      {/* ===== Accesorios ===== */}
      {acc['moño'] && (
        <>
          <P x={8.6} y={0.1} w={1} h={1} c={c.accessoryColor} r={0.2} />
          <P x={10} y={0.4} w={1} h={1} c={c.accessoryColor} r={0.2} />
          <P x={9.5} y={0.4} w={0.7} h={0.7} c={shade(c.accessoryColor, -40)} r={0.35} />
        </>
      )}
      {acc.gorra && (
        <>
          <rect x={3} y={0.2} width={8} height={2} rx={1} fill={c.accessoryColor} />
          <P x={2.4} y={2} w={9.2} h={0.8} c={shade(c.accessoryColor, -35)} r={0.4} />
        </>
      )}
      {acc.lentes && (
        <g stroke="#4a3054" strokeWidth={0.4} fill="none">
          <rect x={4.3} y={3.5} width={2.3} height={1.8} rx={0.5} />
          <rect x={7.4} y={3.5} width={2.3} height={1.8} rx={0.5} />
          <line x1={6.6} y1={4.3} x2={7.4} y2={4.3} />
        </g>
      )}
      {acc.barba && (
        <>
          <P x={5} y={5.4} w={4} h={0.7} c={c.hairColor} />
          <P x={4} y={5} w={1} h={2} c={c.hairColor} />
          <P x={9} y={5} w={1} h={2} c={c.hairColor} />
          <P x={4} y={6.4} w={6} h={0.8} c={c.hairColor} />
          <P x={5} y={7} w={4} h={0.8} c={shade(c.hairColor, -25)} />
        </>
      )}
    </svg>
  )
}

/* ---------- Personaje animado (caminata por CSS, sin re-renders) ---------- */
export function AnimatedCharacter({
  character,
  size = 38,
  walking = true,
  waving = false,
  flip = false,
  className = '',
  style,
}) {
  const w = size * (character.scale ?? 1)
  const h = (w * 17) / 14
  const base = {
    width: w,
    height: h,
    transform: flip ? 'scaleX(-1)' : undefined,
    ...style,
  }

  if (!walking) {
    return (
      <div className={className} style={base} aria-hidden>
        <CharacterSprite character={character} frame={0} waving={waving} />
      </div>
    )
  }
  return (
    <div className={`relative ${className}`} style={base} aria-hidden>
      <div className="absolute inset-0 sprite-a">
        <CharacterSprite character={character} frame={0} waving={waving} />
      </div>
      <div className="absolute inset-0 sprite-b">
        <CharacterSprite character={character} frame={1} waving={waving} />
      </div>
    </div>
  )
}
