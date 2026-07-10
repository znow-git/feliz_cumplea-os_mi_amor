/**
 * Botón X (esquina superior derecha) para cerrar modales de regalos.
 */
export default function CloseButton({ onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      aria-label="Cerrar"
      className={`pixel-btn bg-rose text-white w-11 h-11 flex items-center justify-center text-sm z-20 ${className}`}
    >
      ✕
    </button>
  )
}
