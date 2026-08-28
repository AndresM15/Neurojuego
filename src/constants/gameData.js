// ═══════════════════════════════════════════
// Datos de cada juego
// ═══════════════════════════════════════════

export const ANIMALS = [
  "Perro","Gato","Conejo","Zorro","Rana","Oso","Panda","León",
  "Vaca","Cerdito","Mono","Unicornio","Pingüino","Tortuga","Mariposa","Abeja",
];

export const BG_COLORS = [
  "#6C63FF","#FF6B9D","#FF8C42","#4ECDC4","#FFD93D",
  "#A66CFF","#A5A0FF","#FFC2D1","#A8E6CF","#FFD4A8",
];

// ── Módulo 2: Colores ──
export const COLOR_ANIMALS = [
  { name: "Rana",     color: "Verde",    options: ["Verde","Rojo","Azul","Amarillo"] },
  { name: "Cerdito",  color: "Rosa",     options: ["Azul","Rosa","Verde","Naranja"] },
  { name: "Pollito",  color: "Amarillo", options: ["Morado","Rojo","Amarillo","Verde"] },
  { name: "Zorro",    color: "Naranja",  options: ["Naranja","Azul","Rosa","Verde"] },
  { name: "Oso",      color: "Café",     options: ["Gris","Verde","Café","Azul"] },
  { name: "Pingüino", color: "Negro",    options: ["Rosa","Negro","Amarillo","Rojo"] },
];

export const COLOR_HEX = {
  Verde: "#4ECDC4", Rojo: "#FF4444", Azul: "#6C63FF",
  Amarillo: "#FFD93D", Rosa: "#FF6B9D", Naranja: "#FF8C42",
  Morado: "#A66CFF", Café: "#8B6914", Gris: "#999", Negro: "#2D3047",
};

// ── Módulo 3: Patrones ──
export const PATTERNS = [
  { seq: ["Perro","Gato","Perro","Gato","Perro"], answer: "Gato", options: ["Gato","Rana","Perro","Zorro"] },
  { seq: ["Rana","Rana","Zorro","Rana","Rana"], answer: "Zorro", options: ["Perro","Rana","Zorro","Gato"] },
  { seq: ["Conejo","Oso","Panda","Conejo","Oso"], answer: "Panda", options: ["Conejo","Panda","Oso","León"] },
  { seq: ["León","Pingüino","Pingüino","León","Pingüino"], answer: "Pingüino", options: ["León","Vaca","Pingüino","Perro"] },
  { seq: ["Vaca","Cerdito","Mono","Vaca","Cerdito"], answer: "Mono", options: ["Cerdito","Mono","Vaca","Conejo"] },
];

// ── Módulo 4: Asociación ──
export const ASSOCIATIONS = [
  { name: "Perro",    q: "¿Dónde vive?", answer: "Casa",      options: ["Casa","Río","Selva","Nido"] },
  { name: "Rana",     q: "¿Dónde vive?", answer: "Laguna",    options: ["Desierto","Laguna","Nido","Cueva"] },
  { name: "Gato",     q: "¿Qué come?",   answer: "Pescado",   options: ["Hojas","Semillas","Pescado","Pasto"] },
  { name: "Conejo",   q: "¿Qué come?",   answer: "Zanahoria", options: ["Carne","Zanahoria","Pescado","Insectos"] },
  { name: "Pingüino", q: "¿Dónde vive?", answer: "Hielo",     options: ["Selva","Desierto","Hielo","Bosque"] },
];

// ── Módulo 5: Prepara la mochila ──
export const SCENARIOS = [
  {
    title: "¡Vamos al colegio!", animalName: "Conejito",
    correct: ["libros","lapiz","mochila","regla"], wrong: ["flotador","guitarra","peluche","surf"],
    allItems: ["libros","flotador","lapiz","guitarra","mochila","peluche","regla","surf"],
    labels: { libros:"Libros", lapiz:"Lápiz", mochila:"Mochila", regla:"Regla", flotador:"Flotador", guitarra:"Guitarra", peluche:"Peluche", surf:"Tabla de surf" },
  },
  {
    title: "¡Vamos a la playa!", animalName: "Perrito",
    correct: ["traje","protector","gafas","flotador"], wrong: ["libros","bufanda","paraguas","regla"],
    allItems: ["traje","libros","protector","bufanda","gafas","paraguas","flotador","regla"],
    labels: { traje:"Traje de baño", protector:"Protector solar", gafas:"Gafas de sol", flotador:"Flotador", libros:"Libros", bufanda:"Bufanda", paraguas:"Paraguas", regla:"Regla" },
  },
  {
    title: "¡Vamos al parque!", animalName: "Gatito",
    correct: ["balon","jugo","gorra","curita"], wrong: ["computador","libro","microscopio","violin"],
    allItems: ["balon","computador","jugo","libro","gorra","microscopio","curita","violin"],
    labels: { balon:"Balón", jugo:"Jugo", gorra:"Gorra", curita:"Curita", computador:"Computador", libro:"Libro grueso", microscopio:"Microscopio", violin:"Violín" },
  },
  {
    title: "¡Día de lluvia en casa!", animalName: "Pandita",
    correct: ["pinturas","cuentos","puzzle","crayones"], wrong: ["balon","surf","traje","protector"],
    allItems: ["pinturas","balon","cuentos","surf","puzzle","traje","crayones","protector"],
    labels: { pinturas:"Pinturas", cuentos:"Libro de cuentos", puzzle:"Rompecabezas", crayones:"Crayones", balon:"Balón", surf:"Tabla de surf", traje:"Traje de baño", protector:"Protector solar" },
  },
];
