import { useState } from 'react'

/**
 * Foto con lazy-loading y placeholder automático.
 * Si la imagen no existe todavía en /public/photos/, muestra un
 * marco pastel con un corazón — así la app nunca se ve rota.
 */
export default function Photo({ src, alt = 'Foto nuestra', className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-blush ${className}`}
        aria-label={alt}
      >
        <span className="text-3xl">💛</span>
        <span className="font-pixel text-xs text-rose-deep mt-1 px-2 text-center">
          Foto aquí
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
