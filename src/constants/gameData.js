// ═══════════════════════════════════════════
// Datos de cada juego
// ═══════════════════════════════════════════

// Emojis de animalitos para el juego de memoria
export const ANIMALS = [
  "🐶","🐱","🐰","🦊","🐸","🐻","🐼","🦁",
  "🐮","🐷","🐵","🦄","🐧","🐢","🦋","🐝",
];

// Emojis decorativos del fondo
export const BG_EMOJIS = ["🐾","⭐","🌸","🍃","💫","🌈","✨","🎀","🌻","🦴"];

// ── Módulo 2: Colores ──
export const COLOR_ANIMALS = [
  { animal: "🐸", name: "Rana",     color: "Verde",    options: ["Verde","Rojo","Azul","Amarillo"] },
  { animal: "🐷", name: "Cerdito",  color: "Rosa",     options: ["Azul","Rosa","Verde","Naranja"] },
  { animal: "🐤", name: "Pollito",  color: "Amarillo", options: ["Morado","Rojo","Amarillo","Verde"] },
  { animal: "🦊", name: "Zorro",    color: "Naranja",  options: ["Naranja","Azul","Rosa","Verde"] },
  { animal: "🐻", name: "Oso",      color: "Café",     options: ["Gris","Verde","Café","Azul"] },
  { animal: "🐧", name: "Pingüino", color: "Negro",    options: ["Rosa","Negro","Amarillo","Rojo"] },
];

export const COLOR_HEX = {
  Verde: "#4ECDC4", Rojo: "#FF4444", Azul: "#6C63FF",
  Amarillo: "#FFD93D", Rosa: "#FF6B9D", Naranja: "#FF8C42",
  Morado: "#A66CFF", Café: "#8B6914", Gris: "#999", Negro: "#2D3047",
};

// ── Módulo 3: Patrones ──
export const PATTERNS = [
  { seq: ["🐶","🐱","🐶","🐱","🐶"], answer: "🐱", options: ["🐱","🐸","🐶","🦊"] },
  { seq: ["🐸","🐸","🦊","🐸","🐸"], answer: "🦊", options: ["🐶","🐸","🦊","🐱"] },
  { seq: ["🐰","🐻","🐼","🐰","🐻"], answer: "🐼", options: ["🐰","🐼","🐻","🦁"] },
  { seq: ["🦁","🐧","🐧","🦁","🐧"], answer: "🐧", options: ["🦁","🐮","🐧","🐶"] },
  { seq: ["🐮","🐷","🐵","🐮","🐷"], answer: "🐵", options: ["🐷","🐵","🐮","🐰"] },
];

// ── Módulo 4: Asociación ──
export const ASSOCIATIONS = [
  { animal: "🐶", name: "Perro",    q: "¿Dónde vive?", answer: "Casa",      options: ["Casa","Río","Selva","Nido"] },
  { animal: "🐸", name: "Rana",     q: "¿Dónde vive?", answer: "Laguna",    options: ["Desierto","Laguna","Nido","Cueva"] },
  { animal: "🐱", name: "Gato",     q: "¿Qué come?",   answer: "Pescado",   options: ["Hojas","Semillas","Pescado","Pasto"] },
  { animal: "🐰", name: "Conejo",   q: "¿Qué come?",   answer: "Zanahoria", options: ["Carne","Zanahoria","Pescado","Insectos"] },
  { animal: "🐧", name: "Pingüino", q: "¿Dónde vive?", answer: "Hielo",     options: ["Selva","Desierto","Hielo","Bosque"] },
];

// ── Módulo 5: Prepara la mochila ──
export const SCENARIOS = [
  {
    title: "¡Vamos al colegio!", emoji: "🏫", animal: "🐰", animalName: "Conejito",
    correct: ["📚","✏️","🎒","📐"], wrong: ["🏖️","🎸","🧸","🏄"],
    allItems: ["📚","🏖️","✏️","🎸","🎒","🧸","📐","🏄"],
    labels: { "📚":"Libros","✏️":"Lápiz","🎒":"Mochila","📐":"Regla","🏖️":"Flotador","🎸":"Guitarra","🧸":"Peluche","🏄":"Tabla de surf" },
  },
  {
    title: "¡Vamos a la playa!", emoji: "🏖️", animal: "🐶", animalName: "Perrito",
    correct: ["🩱","🧴","🕶️","🏊"], wrong: ["📚","🧣","☂️","📐"],
    allItems: ["🩱","📚","🧴","🧣","🕶️","☂️","🏊","📐"],
    labels: { "🩱":"Traje de baño","🧴":"Protector solar","🕶️":"Gafas de sol","🏊":"Flotador","📚":"Libros","🧣":"Bufanda","☂️":"Paraguas","📐":"Regla" },
  },
  {
    title: "¡Vamos al parque!", emoji: "🌳", animal: "🐱", animalName: "Gatito",
    correct: ["⚽","🧃","🧢","🩹"], wrong: ["💻","📖","🔬","🎻"],
    allItems: ["⚽","💻","🧃","📖","🧢","🔬","🩹","🎻"],
    labels: { "⚽":"Balón","🧃":"Jugo","🧢":"Gorra","🩹":"Curita","💻":"Computador","📖":"Libro grueso","🔬":"Microscopio","🎻":"Violín" },
  },
  {
    title: "¡Día de lluvia en casa!", emoji: "🌧️", animal: "🐼", animalName: "Pandita",
    correct: ["🎨","📖","🧩","🖍️"], wrong: ["⚽","🏄","🩱","🧴"],
    allItems: ["🎨","⚽","📖","🏄","🧩","🩱","🖍️","🧴"],
    labels: { "🎨":"Pinturas","📖":"Libro de cuentos","🧩":"Rompecabezas","🖍️":"Crayones","⚽":"Balón","🏄":"Tabla de surf","🩱":"Traje de baño","🧴":"Protector solar" },
  },
];
