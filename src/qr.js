import QRCodeStyling from 'qr-code-styling'

/**
 * Generador del QR de entrada a la sorpresa.
 * - QR cuadrado normal (los módulos NO se deforman → escanea bien)
 * - Corrección de errores nivel H
 * - Puntos redondeados y colores pastel con buen contraste
 * - Marco decorativo de corazones dibujado ALREDEDOR del QR
 */

const QR_SIZE = 640
const MARGIN = 110 // espacio alrededor para el marco de corazones

const urlInput = document.getElementById('url')
const btnGenerar = document.getElementById('generar')
const btnDescargar = document.getElementById('descargar')
const resultado = document.getElementById('resultado')

let finalCanvas = null

// Dibuja un corazón pixel-art en el canvas
function drawPixelHeart(ctx, x, y, px, color) {
  const shape = [
    [0, 1, 1, 0, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ]
  ctx.fillStyle = color
  shape.forEach((row, ry) =>
    row.forEach((v, rx) => {
      if (v) ctx.fillRect(x + rx * px, y + ry * px, px, px)
    }),
  )
}

async function generar() {
  const url = urlInput.value.trim()
  if (!url) {
    urlInput.focus()
    urlInput.style.borderColor = '#e0679a'
    return
  }

  const qr = new QRCodeStyling({
    width: QR_SIZE,
    height: QR_SIZE,
    type: 'canvas',
    data: url,
    margin: 12,
    qrOptions: { errorCorrectionLevel: 'H' }, // nivel H: aguanta decoración
    dotsOptions: { type: 'rounded', color: '#7c3f63' }, // rosa oscuro: contraste suficiente
    cornersSquareOptions: { type: 'extra-rounded', color: '#9b7ede' },
    cornersDotOptions: { type: 'dot', color: '#e0679a' },
    backgroundOptions: { color: '#fffdf5' },
  })

  const blob = await qr.getRawData('png')
  const qrImg = await createImageBitmap(blob)

  // Lienzo final: fondo pastel + QR + marco de corazones alrededor
  const total = QR_SIZE + MARGIN * 2
  const canvas = document.createElement('canvas')
  canvas.width = total
  canvas.height = total + 70 // espacio extra abajo para el texto
  const ctx = canvas.getContext('2d')

  // Fondo degradado pastel
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height)
  grad.addColorStop(0, '#ffd9e8')
  grad.addColorStop(1, '#cdb4f6')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Tarjeta blanca redondeada detrás del QR
  ctx.fillStyle = '#fffdf5'
  ctx.beginPath()
  ctx.roundRect(MARGIN - 24, MARGIN - 24, QR_SIZE + 48, QR_SIZE + 48, 28)
  ctx.fill()
  ctx.lineWidth = 8
  ctx.strokeStyle = '#6b4423'
  ctx.stroke()

  // El QR (intacto, sin deformar)
  ctx.drawImage(qrImg, MARGIN, MARGIN, QR_SIZE, QR_SIZE)

  // Marco de corazones alrededor (fuera de la zona de módulos)
  const colors = ['#e0679a', '#9b7ede', '#f4b942', '#5fbd8b']
  const px = 6
  const heartW = 7 * px
  const step = 90
  for (let i = 0, x = 30; x < canvas.width - heartW - 10; x += step, i++) {
    drawPixelHeart(ctx, x, 18, px, colors[i % colors.length]) // arriba
    drawPixelHeart(ctx, x, total - 60, px, colors[(i + 2) % colors.length]) // abajo
  }
  for (let i = 0, y = 110; y < total - 120; y += step, i++) {
    drawPixelHeart(ctx, 20, y, px, colors[(i + 1) % colors.length]) // izquierda
    drawPixelHeart(ctx, canvas.width - heartW - 20, y, px, colors[(i + 3) % colors.length]) // derecha
  }

  // Texto abajo
  ctx.fillStyle = '#4a3054'
  ctx.font = '600 34px "Pixelify Sans", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('Escaneame 💗', canvas.width / 2, total + 40)

  resultado.innerHTML = ''
  resultado.appendChild(canvas)
  finalCanvas = canvas
  btnDescargar.style.display = 'block'
}

btnGenerar.addEventListener('click', generar)
btnDescargar.addEventListener('click', () => {
  if (!finalCanvas) return
  const a = document.createElement('a')
  a.download = 'qr-cumple.png'
  a.href = finalCanvas.toDataURL('image/png')
  a.click()
})
