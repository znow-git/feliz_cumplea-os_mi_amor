/**
 * Terreno del pueblo — una sola capa SVG que se estira sobre el mundo
 * (viewBox 390×1650): camino principal serpenteante, ramales, río con
 * brillos animados, puente de madera, huerto arado, rocas y un molino
 * con aspas girando. Todo original, dibujado a mano.
 */

// Camino principal: serpentea de arriba a abajo pasando por cada lugar
const MAIN_PATH =
  'M195,-10 C195,60 70,90 85,195 ' +
  'C100,260 235,240 250,300 ' +
  'C265,360 195,355 195,412 ' +
  'C195,465 160,500 165,580 ' +
  'C170,650 220,660 230,715 ' +
  'C240,775 225,840 210,905 ' +
  'C200,970 160,1040 170,1120 ' +
  'C175,1180 250,1185 250,1250 ' +
  'C250,1330 195,1370 195,1460 L195,1630'

// Río que cruza el pueblo en diagonal suave
const RIVER_PATH = 'M-12,402 C60,386 130,432 195,412 C265,392 325,432 402,406'

export default function Terrain() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 390 1650"
      preserveAspectRatio="none"
      aria-hidden
    >
      {/* ===== Caminos de tierra ===== */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* borde oscuro del camino */}
        <path d={MAIN_PATH} stroke="#a8804f" strokeWidth={38} opacity={0.5} />
        {/* relleno */}
        <path d={MAIN_PATH} stroke="#e3c391" strokeWidth={30} />
        {/* piedritas del camino */}
        <path d={MAIN_PATH} stroke="#cfa76f" strokeWidth={5} strokeDasharray="3 34" />
        <path d={MAIN_PATH} stroke="#f0d9ae" strokeWidth={4} strokeDasharray="3 47" strokeDashoffset={18} />

        {/* Ramales cortos hacia las puertas */}
        <path d="M84,192 L56,168" stroke="#e3c391" strokeWidth={16} />
        <path d="M250,296 L250,268" stroke="#e3c391" strokeWidth={16} />
        <path d="M167,577 L242,614" stroke="#e3c391" strokeWidth={16} />
        <path d="M211,902 L162,908" stroke="#e3c391" strokeWidth={16} />
        <path d="M171,1117 L226,1104" stroke="#e3c391" strokeWidth={16} />
        <path d="M249,1247 L222,1264" stroke="#e3c391" strokeWidth={16} />
      </g>

      {/* ===== Río ===== */}
      <g fill="none" strokeLinecap="round">
        <path d={RIVER_PATH} stroke="#4f9ed0" strokeWidth={48} />
        <path d={RIVER_PATH} stroke="#7ec3e8" strokeWidth={38} />
        {/* brillos que fluyen */}
        <path
          d={RIVER_PATH}
          stroke="#d6f0ff"
          strokeWidth={4}
          strokeDasharray="16 26"
          style={{ animation: 'flow 4s linear infinite' }}
        />
        <path
          d={RIVER_PATH}
          stroke="#ffffff"
          strokeWidth={2.5}
          strokeDasharray="8 40"
          strokeDashoffset={22}
          opacity={0.8}
          style={{ animation: 'flow 6s linear infinite' }}
        />
      </g>

      {/* ===== Puente de madera sobre el río ===== */}
      <g>
        <rect x={170} y={368} width={50} height={82} rx={6} fill="#a06a3c" />
        {/* tablones */}
        {[378, 392, 406, 420, 434].map((y) => (
          <rect key={y} x={172} y={y} width={46} height={3} fill="#8a5a33" />
        ))}
        {/* barandas */}
        <rect x={166} y={366} width={6} height={86} rx={3} fill="#6b4423" />
        <rect x={218} y={366} width={6} height={86} rx={3} fill="#6b4423" />
      </g>

      {/* ===== Huerto arado (parche de cultivo) ===== */}
      <g transform="translate(28,490)">
        <rect x={0} y={0} width={112} height={104} rx={8} fill="#a97747" />
        <rect x={0} y={0} width={112} height={104} rx={8} fill="none" stroke="#8a5a33" strokeWidth={4} />
        {/* surcos */}
        {[14, 32, 50, 68, 86].map((y) => (
          <rect key={y} x={8} y={y} width={96} height={7} rx={3.5} fill="#8a5a33" opacity={0.55} />
        ))}
        {/* brotecitos */}
        {[
          [18, 12], [48, 13], [80, 11], [30, 48], [64, 49], [92, 47], [20, 84], [56, 85], [86, 83],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <rect x={-1} y={-6} width={2} height={6} fill="#4ca87a" />
            <rect x={-4} y={-8} width={3.5} height={3.5} rx={1.75} fill="#5fbd8b" />
            <rect x={0.5} y={-9} width={3.5} height={3.5} rx={1.75} fill="#7fd3a4" />
          </g>
        ))}
      </g>

      {/* ===== Rocas dispersas ===== */}
      {[
        [40, 330, 13], [62, 338, 9], [330, 660, 12], [312, 672, 8], [352, 884, 11], [34, 1052, 10], [70, 1420, 9],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.72} fill="#9aa0a6" />
          <ellipse cx={x - r * 0.25} cy={y - r * 0.3} rx={r * 0.45} ry={r * 0.3} fill="#c3c8cd" />
        </g>
      ))}

      {/* ===== Molino de fondo (esquina superior derecha) ===== */}
      <g transform="translate(316,26)">
        {/* torre */}
        <polygon points="18,110 50,110 43,30 25,30" fill="#c98d55" stroke="#6b4423" strokeWidth={3} />
        <rect x={22} y={26} width={24} height={10} rx={4} fill="#8a5a33" />
        {/* ventanita */}
        <rect x={29} y={62} width={10} height={12} rx={2} fill="#ffe9a8" stroke="#6b4423" strokeWidth={2} />
        {/* aspas girando */}
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: 'spin-blades 11s linear infinite',
          }}
        >
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 34 30)`}>
              <rect x={31.5} y={-8} width={5} height={34} rx={2.5} fill="#fffdf5" stroke="#6b4423" strokeWidth={2} />
            </g>
          ))}
          <circle cx={34} cy={30} r={4} fill="#6b4423" />
        </g>
      </g>
    </svg>
  )
}
