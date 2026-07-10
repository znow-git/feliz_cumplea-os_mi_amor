# 🎂 Cumple Sorpresa

Experiencia web interactiva de cumpleaños estilo videojuego cozy/pixel-art
(paleta pastel, tipografía pixel, cajas de madera, personaje pixel original).
Pensada para abrirse desde el celular escaneando un QR.

## Correr localmente

```bash
npm install
npm run dev
```

- App principal: `http://localhost:5173/`
- Generador de QR: `http://localhost:5173/generar-qr/`

> Tip: si querés reiniciar la experiencia desde cero (borra el progreso
> guardado), abrí `http://localhost:5173/?reset`.

## 1. Agregar tus fotos

Copiá tus fotos a `public/photos/` con los nombres que ya están
referenciados (ver `public/photos/LEEME.txt`), o usá los nombres que
quieras y actualizá las rutas en `src/content.js`.
Mientras falte una foto la app muestra un placeholder — nada se rompe.

## 2. Editar el contenido

**Todo** el contenido editable vive en un solo archivo: [`src/content.js`](src/content.js)

- `girlfriendName` — su nombre
- `password` — la contraseña del teclado numérico (solo dígitos; la
  cantidad de puntos se ajusta sola al largo)
- `letter.date` y `letter.text` — la fecha y el texto de la carta
  (los `TODO` están marcados)
- `loveMessage` — el mensaje de amor de la galería
- `song.link`, `song.title`, `song.image` — la canción dedicada
- `town.places` — los lugares del pueblito interactivo (nombre, foto y
  texto de cada recuerdo; podés agregar o quitar lugares)

La **apariencia de los personajes del pueblo** (ella, vos y su familia)
se edita en [`src/characters.js`](src/characters.js): piel, color y
estilo de pelo, ropa, calzado, altura, complexión y accesorios
(moño, lentes, barba, gorra) de cada uno.

## 3. Desplegar y generar el QR

1. Creá un repo en GitHub y subí el proyecto:
   ```bash
   git init && git add -A && git commit -m "cumple sorpresa"
   git remote add origin https://github.com/TU_USUARIO/cumple-sorpresa.git
   git push -u origin main
   ```
2. Entrá a [vercel.com](https://vercel.com) (o Netlify), importá el repo
   y desplegá — detecta Vite solo, sin configuración extra. Te da una URL
   pública tipo `https://cumple-sorpresa.vercel.app`.
3. Abrí `https://TU-URL/generar-qr/`, pegá la URL pública, generá el QR
   y descargá el PNG. El QR es cuadrado con corrección de errores nivel H
   y marco de corazones alrededor (los módulos no se tocan, así escanea
   bien). **Probalo desde otro celular antes de compartirlo.**

## Estructura

```
src/
  content.js            ← ÚNICO archivo a editar con tu contenido
  App.jsx               ← máquina de pantallas + progreso en localStorage
  components/
    screens/            ← Bienvenida, Contraseña, Pastel, Regalos, Cierre
    gifts/              ← Carta, Galería, Canción
    ui/                 ← ambiente animado, personaje pixel, transiciones
generar-qr/             ← utilidad para el QR estilizado
public/photos/          ← tus fotos
```

Notas:
- El progreso (pantalla actual y regalos abiertos) se guarda en
  `localStorage`; recargar no pierde el avance. `?reset` lo borra.
- No incluye música de fondo; si querés agregarla después, Howler.js +
  un botón de mute es el camino sugerido.
