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
  girlfriendName: "TODO", // TODO: escribir su nombre

  // Contraseña del teclado numérico (solo dígitos).
  // Puede ser una fecha (ej. "1409"), un aniversario, etc.
  password: "1234", // TODO: cambiar la contraseña real

  // ---------- Pantalla 1: Bienvenida ----------
  welcomePhoto: "/photos/nosotros-1.jpg",

  // ---------- Pantalla 2: Contraseña ----------
  // Fotos decorativas alrededor del teclado
  passcodePhotos: ["/photos/nosotros-2.jpg", "/photos/nosotros-3.jpg"],

  // ---------- Regalo 1: La carta ----------
  letter: {
    date: "TODO: fecha a mostrar", // ej. "14 · 09 · 2024"
    // TODO: escribir aquí el mensaje de la carta
    text: `TODO: escribir aquí el mensaje completo de la carta.

Puede tener varios párrafos.
Se escribe letra por letra con efecto máquina de escribir.`,
  },

  // ---------- Regalo 2: Galería + mensaje de amor ----------
  galleryPhotos: [
    "/photos/nosotros-4.jpg",
    "/photos/nosotros-5.jpg",
    "/photos/nosotros-6.jpg",
    "/photos/nosotros-7.jpg",
  ],
  // TODO: escribir el mensaje de amor / feliz cumpleaños
  loveMessage: `TODO: escribir el mensaje de amor / feliz cumpleaños`,

  // ---------- Regalo 3: Canción dedicada ----------
  song: {
    image: "/photos/portada-cancion.jpg",
    link: "https://open.spotify.com/", // TODO: link real de la canción (Spotify/YouTube)
    title: "Nuestra canción", // TODO: título a mostrar
  },
}
