/**
 * Personaje pixel-art original (una chica con vestido rosa) dibujado
 * a mano con rects de SVG — sin assets del juego real.
 * `frame` alterna las piernas para simular la caminata,
 * `waving` levanta un brazo para saludar/despedirse.
 */
export default function PixelCharacter({ frame = 0, waving = false, size = 72, flip = false }) {
  const P = ({ x, y, w = 1, h = 1, c }) => (
    <rect x={x} y={y} width={w} height={h} fill={c} />
  )
  const HAIR = '#6b4423'
  const SKIN = '#ffd9b8'
  const DRESS = '#f7a8c4'
  const DRESS2 = '#e0679a'
  const SHOE = '#8a5a33'

  return (
    <svg
      viewBox="0 0 12 16"
      width={size}
      height={(size * 16) / 12}
      style={{
        imageRendering: 'pixelated',
        shapeRendering: 'crispEdges',
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden
    >
      {/* Pelo */}
      <P x={3} y={0} w={6} h={2} c={HAIR} />
      <P x={2} y={1} w={8} h={2} c={HAIR} />
      <P x={2} y={3} w={2} h={3} c={HAIR} />
      <P x={8} y={3} w={2} h={3} c={HAIR} />
      {/* Cara */}
      <P x={4} y={2} w={4} h={3} c={SKIN} />
      <P x={4} y={3} c="#4a3054" />
      <P x={7} y={3} c="#4a3054" />
      <P x={4} y={4} w={1} h={1} c="#ffb3c6" />
      <P x={7} y={4} w={1} h={1} c="#ffb3c6" />
      {/* Moño dorado */}
      <P x={8} y={0} w={2} h={1} c="#f4b942" />
      {/* Cuerpo / vestido */}
      <P x={4} y={5} w={4} h={2} c={DRESS} />
      <P x={3} y={7} w={6} h={3} c={DRESS} />
      <P x={2} y={10} w={8} h={2} c={DRESS2} />
      {/* Brazos */}
      {waving ? (
        <>
          <P x={2} y={5} w={1} h={2} c={SKIN} /> {/* brazo levantado */}
          <P x={2} y={4} w={1} h={1} c={SKIN} />
          <P x={9} y={6} w={1} h={3} c={SKIN} />
        </>
      ) : (
        <>
          <P x={2} y={6} w={1} h={3} c={SKIN} />
          <P x={9} y={6} w={1} h={3} c={SKIN} />
        </>
      )}
      {/* Piernas: 2 frames de caminata */}
      {frame === 0 ? (
        <>
          <P x={4} y={12} w={1} h={2} c={SKIN} />
          <P x={7} y={12} w={1} h={2} c={SKIN} />
          <P x={3} y={14} w={2} h={1} c={SHOE} />
          <P x={7} y={14} w={2} h={1} c={SHOE} />
        </>
      ) : (
        <>
          <P x={5} y={12} w={1} h={2} c={SKIN} />
          <P x={6} y={13} w={1} h={1} c={SKIN} />
          <P x={4} y={14} w={2} h={1} c={SHOE} />
          <P x={6} y={13} w={2} h={1} c={SHOE} />
        </>
      )}
    </svg>
  )
}
