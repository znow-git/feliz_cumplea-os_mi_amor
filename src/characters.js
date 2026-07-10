// ============================================================
//  PERSONAJES DEL PUEBLO — ÚNICO LUGAR PARA EDITAR SU APARIENCIA
// ============================================================
//  Los sprites se dibujan por capas leyendo estos valores:
//  cambiá un color o estilo acá y el personaje se actualiza solo.
//
//  Campos disponibles por personaje:
//
//  name        → nombre que aparece en el letrero al tocarlo
//  skin        → color de piel (hex)
//  hairColor   → color de cabello (hex)
//  hairStyle   → "liso" | "colocho" | "corto" | "largo" | "coleta" | "calvo"
//  outfit      → "vestido" | "camisa"
//  shirtColor  → color de camisa (o del vestido)
//  pantsColor  → color de pantalón (o del borde de la falda)
//  shoesColor  → color de calzado
//  build       → "normal" | "robusto"  (complexión)
//  scale       → altura/escala del sprite (1 = normal, 1.15 = alto…)
//  speed       → velocidad al caminar (menor = camina más lento)
//  protagonista→ true le pone un corazón flotante encima
//  accessories → { moño, lentes, barba, gorra }  (true/false)
//  accessoryColor → color del moño / gorra / colita de pelo
// ============================================================

export const CHARACTERS = {
  // 💗 Ella — la protagonista
  ella: {
    name: "Mia 💗",
    skin: "#ffd9b8",
    hairColor: "#452c20",
    hairStyle: "largo",
    outfit: "vestido",
    shirtColor: "#f7a8c4",
    pantsColor: "#e0679a",
    shoesColor: "#8a5a33",
    build: "normal",
    scale: 1.0,
    speed: 7,
    protagonista: true,
    accessories: { moño: true, lentes: false, barba: false, gorra: false },
    accessoryColor: "#f4b942",
  },

 
  yo: {
    name: "Dave",
    skin: "#ebc29a",
    hairColor: "#6c4a05",
    hairStyle: "colocho",
    outfit: "camisa",
    shirtColor: "#8ec7f0",
    pantsColor: "#5b7a99",
    shoesColor: "#4a3054",
    build: "normal",
    scale: 1, // más alto que el resto
    speed: 8,
    accessories: { moño: false, lentes: false, barba: false, gorra: false },
    accessoryColor: "#f4b942",
  },

  hermano: {
    name: "Diego", 
    skin: "#f0c8a0",
    hairColor: "#3b2a20",
    hairStyle: "corto",
    outfit: "camisa",
    shirtColor: "#b8ecd0",
    pantsColor: "#6b4423",
    shoesColor: "#2f3e46",
    build: "normal",
    scale: 1,
    speed: 9,
    accessories: { moño: false, lentes: true, barba: true, gorra: false },
    accessoryColor: "#e0679a",
  },

  papa: {
    name: "Papá",
    skin: "#eab887",
    hairColor: "#242424",
    hairStyle: "corto",
    outfit: "camisa",
    shirtColor: "#e8b45a",
    pantsColor: "#6b4423",
    shoesColor: "#3a2a20",
    build: "normal",
    scale: 1.08,
    speed: 5, // camina tranquilo
    accessories: { moño: false, lentes: false, barba: true, gorra: false },
    accessoryColor: "#f4b942",
  },

  mama: {
    name: "Mamá",
    skin: "#f5cfae",
    hairColor: "#39271b",
    hairStyle: "largo",
    outfit: "vestido",
    shirtColor: "#cdb4f6",
    pantsColor: "#9b7ede",
    shoesColor: "#6b4423",
    build: "normal",
    scale: 1.0,
    speed: 6,
    accessories: { moño: false, lentes: false, barba: false, gorra: false },
    accessoryColor: "#f4b942",
  },
}
