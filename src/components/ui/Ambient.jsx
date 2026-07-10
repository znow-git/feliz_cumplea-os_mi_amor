import { useMemo } from 'react'

/**
 * Capa de ambiente animado que se pone detrás de cada pantalla:
 * nubes en parallax, corazones flotando, luciérnagas y pasto meciéndose.
 * Todo con CSS puro para que sea liviano en el celular.
 */

// Generador simple determinístico (los elementos no "saltan" entre renders)
function pseudoRandom(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function Cloud({ style }) {
  return (
    <div className="absolute animate-drift" style={style} aria-hidden>
      <div className="relative opacity-80">
        <div className="w-16 h-8 bg-white rounded-full" />
        <div className="absolute -top-3 left-4 w-10 h-8 bg-white rounded-full" />
        <div className="absolute -top-1 left-9 w-8 h-6 bg-white rounded-full" />
      </div>
    </div>
  )
}

export default function Ambient({
  hearts = true,
  fireflies = true,
  clouds = true,
  grass = true,
  heartCount = 8,
}) {
  const rnd = useMemo(() => {
    const r = pseudoRandom(42)
    return {
      hearts: Array.from({ length: heartCount }, (_, i) => ({
        left: `${r() * 92 + 2}%`,
        delay: `${r() * 10}s`,
        duration: `${9 + r() * 8}s`,
        size: `${14 + r() * 14}px`,
        emoji: ['💗', '💛', '💜', '🩷'][i % 4],
      })),
      fireflies: Array.from({ length: 10 }, () => ({
        left: `${r() * 94 + 2}%`,
        top: `${40 + r() * 50}%`,
        delay: `${r() * 6}s`,
        duration: `${4 + r() * 5}s`,
      })),
      clouds: Array.from({ length: 3 }, (_, i) => ({
        top: `${4 + i * 9}%`,
        animationDuration: `${45 + r() * 40}s`,
        animationDelay: `${-r() * 60}s`,
        transform: `scale(${0.7 + r() * 0.8})`,
      })),
      grass: Array.from({ length: 26 }, () => ({
        height: `${10 + r() * 16}px`,
        duration: `${2 + r() * 2}s`,
        delay: `${r() * 2}s`,
        hue: r(),
      })),
    }
  }, [heartCount])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {clouds && rnd.clouds.map((c, i) => <Cloud key={i} style={c} />)}

      {hearts &&
        rnd.hearts.map((h, i) => (
          <span
            key={i}
            className="absolute bottom-0 animate-float-up"
            style={{
              left: h.left,
              fontSize: h.size,
              animationDelay: h.delay,
              animationDuration: h.duration,
            }}
          >
            {h.emoji}
          </span>
        ))}

      {fireflies &&
        rnd.fireflies.map((f, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-butter animate-firefly"
            style={{
              left: f.left,
              top: f.top,
              boxShadow: '0 0 8px 3px rgba(255, 233, 168, 0.9)',
              animationDelay: f.delay,
              animationDuration: f.duration,
            }}
          />
        ))}

      {grass && (
        <div className="absolute bottom-0 left-0 right-0 h-10">
          <div className="absolute inset-x-0 bottom-0 h-6 bg-mint-deep/80" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-1">
            {rnd.grass.map((g, i) => (
              <div
                key={i}
                className="w-1.5 rounded-t-full animate-sway"
                style={{
                  height: g.height,
                  background: g.hue > 0.5 ? 'var(--color-mint-deep)' : '#4ca87a',
                  animationDuration: g.duration,
                  animationDelay: g.delay,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
