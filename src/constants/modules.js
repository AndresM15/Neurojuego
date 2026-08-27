import P from './palette';

// ═══════════════════════════════════════════
// Configuración de los 5 módulos de NeuroJuega
// ═══════════════════════════════════════════

const MODULES = [
  {
    id: 1,
    emoji: "🧠",
    title: "Memoria",
    desc: "Empareja los animalitos",
    color: P.green,
    colorLight: P.greenLight,
    skill: "Memoria visual y concentración",
  },
  {
    id: 2,
    emoji: "🎨",
    title: "Colores",
    desc: "¿De qué color es?",
    color: P.pink,
    colorLight: P.pinkLight,
    skill: "Reconocimiento de colores",
  },
  {
    id: 3,
    emoji: "🧩",
    title: "Razonamiento",
    desc: "¿Qué sigue?",
    color: P.orange,
    colorLight: P.orangeLight,
    skill: "Patrones y lógica",
  },
  {
    id: 4,
    emoji: "📖",
    title: "Asociación",
    desc: "Une las pistas",
    color: P.purple,
    colorLight: P.purpleLight,
    skill: "Lenguaje y comprensión",
  },
  {
    id: 5,
    emoji: "🎒",
    title: "Planificación",
    desc: "Prepara la mochila",
    color: P.yellow,
    colorLight: P.yellowLight,
    skill: "Autonomía y toma de decisiones",
  },
];

export default MODULES;
