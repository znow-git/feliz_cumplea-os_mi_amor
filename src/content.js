// ============================================================
//  CONTENIDO EDITABLE — ÚNICO LUGAR PARA PERSONALIZAR TODO
// ============================================================
//  Editá este archivo y nada más. Las fotos van en /public/photos/
//  (los nombres de archivo de abajo deben coincidir con los tuyos).
//  Si una foto no existe todavía, la app muestra un placeholder
//  bonito automáticamente — no se rompe nada.
// ============================================================

export const CONFIG = {
  // Nombre de tu novia (se usa en varios textos)
  girlfriendName: "Mia", // TODO: escribir su nombre

  // Contraseña del teclado numérico (solo dígitos).
  // Puede ser una fecha (ej. "1409"), un aniversario, etc.
  password: ["0010", "1234", "2204", "1007", "0710", "0000", "1111", "2222", "3333", "4444", "5555", "6666", "7777", "8888", "9999"],

  // ---------- Pantalla 1: Bienvenida ----------
  welcomePhoto: "/photos/holaa.jpeg",

  // ---------- Pantalla 2: Contraseña ----------
  // Fotos decorativas alrededor del teclado
  passcodePhotos: ["/photos/WhatsApp Image 2026-07-09 at 22.36.04 (3).jpeg", "/photos/WhatsApp Image 2026-07-09 at 22.36.01.jpeg"],

  // ---------- Regalo 1: La carta ----------
  letter: {
    date: "TODO: fecha a mostrar", // ej. "14 · 09 · 2024"
    // TODO: escribir aquí el mensaje de la carta
    text: `Feliz cumpleaños mi amor! 🎉🎂

Hoy es un día muy especial y quiero aprovecharlo para decirte lo mucho que significas para mí, desde el momento en que nos conocimos mi vida cambió para mejor, tu sonrisa ilumina mis días y tu amor me da fuerzas para seguir adelante

Todavía me acuerdo de lo nervioso que estaba en nuestra primera cita, y mira todo lo que hemos vivido desde entonces, cada risa, cada abrazo y cada plan juntos se ha vuelto mi parte favorita de la vida

Quiero que sepas que cada momento a tu lado es un regalo que atesoro profundamente, eres mi compañera, mi amor y mi mejor amiga, y nunca habrán palabras suficientes para expresar lo agradecido que estoy por tenerte en mi vida

Me encanta todo de ti, tu forma de reír, tu ternura, la paz que siento cuando estamos juntos, contigo hasta los días más simples se sienten especiales

Hoy celebro que exista la persona más linda que conozco, y te prometo seguir cuidándote, apoyándote en tus sueños y haciéndote sonreír todos los días que vienen

Espero que este día esté lleno de alegría y amor, que se cumpla todo lo que deseas, y que la vida te devuelva aunque sea un poquito de toda la felicidad que tú me das a mí

Te amo demasiado ❤️

— Dave`,
  },

  // ---------- Regalo 2: Galería + mensaje de amor ----------
  galleryPhotos: [
    "/photos/WhatsApp Image 2026-07-09 at 22.54.33.jpeg",
    "/photos/WhatsApp Image 2026-07-09 at 22.36.03 (1).jpeg",
    "/photos/WhatsApp Image 2026-07-09 at 22.59.36.jpeg",
    "/photos/WhatsApp Image 2026-07-09 at 22.35.58 (1).jpeg",
  ],
  // TODO: escribir el mensaje de amor / feliz cumpleaños
  loveMessage: `Mi amor:

Todo empezó junto a ese ramo de flores. Ese día estaba tan nervioso por conocerte, pero desde el momento en que te vi supe que no queria estar con nadie más, contigo es con quien quería pasar todos mis días.

Después vino esa vez que te quedaste dormida en el carro. Era la primera vez que te veía dormida, y te mirabas tan tierna que no pude evitar tomarte una foto. Ahí entendí que lo que mas quería era tenerte cerca.

Y llegó el día en que te pedí que fueras mi novia. Estaba feliz y nervioso, pero tambien seguro porque ya no quería esperar más para formalizar lo que mi corazón tenía decidido desde nuestra primera cita, que quería pasar mi vida a tu lado.

Nuestro primer mes juntos, me haces sentir tan feliz y amado, y no hay nada que me haga más feliz que verte sonreír. Por cierto, te ves tan linda siempre con las flores, esas fotos terminan siendo mis favoritas.

Cada foto es un pedacito de todo lo que hemos vivido, y de todo lo que nos falta por vivir. Gracias por ser mi compañera de vida y mi lugar favorito.

Feliz cumpleaños mi amor. Te amo hoy, mañana y siempre ❤️`,

  // ---------- Regalo 3: Canción dedicada ----------
  song: {
    image: "/photos/portada-cancion.png",
    link: "https://open.spotify.com/intl-es/track/05xgON7xWm3yN1yarMHdBv?si=59cfb4aad0174cf8", // TODO: link real de la canción (Spotify/YouTube)

    // title: "Así suena lo que siento por ti",
  },

  // ---------- Música de fondo (suena durante toda la experiencia) ----------
  // Poné tu archivo en /public/music/ y escribí el nombre acá.
  // Formato recomendado: mp3, ~2-4 min, que haga loop sin corte brusco.
  music: {
    src: "/music/fondo.mp3", // TODO: agregar el archivo de música
    volume: 0.35,
  },

  // ---------- Pueblito interactivo (aparece después del cierre) ----------
  // Cada lugar de la ciudad muestra una foto al tocarlo.
  // Podés cambiar nombres, fotos y textos; también agregar o quitar
  // lugares (el "style" define los colores del edificio:
  // casa | floristeria | restaurante | pasteleria | cafeteria | parque)
  town: {
    title: "Nuestro pueblito",
    places: [
      {
        id: "casa",
        style: "casa",
        name: "casa",
        emoji: "🏠",
        photo: "/photos/casa.jpeg",
        caption: "Junto a nuestro hijo",
      },
      {
        id: "floristeria",
        style: "floristeria",
        name: "Floristería",
        emoji: "🌷",
        photo: "/photos/floristeria.jpeg",
        caption: "Mi delirio con sus lirios",
      },
      {
        id: "restaurante",
        style: "restaurante",
        name: "Restaurante",
        emoji: "🍝",
        photo: "/photos/restaurante.jpeg",
        caption: "Soy alto para darte sombra y para que mis labios siempre busquen los tuyos jajaja",
      },
      {
        id: "pasteleria",
        style: "pasteleria",
        name: "Pastelería",
        emoji: "🧁",
        photo: "/photos/pasteleria.jpeg",
        caption: "Nuestro hobby: comer, comer y comer",
      },
      {
        id: "cafeteria",
        style: "cafeteria",
        name: "Cafetería",
        emoji: "☕",
        photo: "/photos/cafeteria.jpeg",
        caption: "Somos fans del té chai de vainilla <3",
      },
      {
        id: "parque",
        style: "parque",
        name: "Parque",
        emoji: "🌳",
        photo: "/photos/parque.jpeg",
        caption: "Siempre juntos ❤️",
      },
    ],
  },
}
