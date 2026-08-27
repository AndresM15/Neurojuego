# 🐾 NeuroJuega

Plataforma educativa interactiva de juegos cognitivos con temática de animalitos, diseñada para niños con neurodivergencia.

## 📁 Estructura del proyecto

```
neurojuega/
├── index.html                    # Punto de entrada HTML
├── package.json                  # Dependencias y scripts
├── vite.config.js                # Configuración de Vite
├── README.md
│
└── src/
    ├── main.jsx                  # Entry point de React
    ├── App.jsx                   # Componente principal (routing)
    │
    ├── constants/                # Datos y configuración
    │   ├── palette.js            # Paleta de colores
    │   ├── modules.js            # Config de los 5 módulos
    │   └── gameData.js           # Datos de cada juego
    │
    ├── sounds/
    │   └── SoundEngine.js        # Motor de sonido (Tone.js)
    │
    ├── styles/
    │   └── animations.css        # Animaciones CSS globales
    │
    └── components/
        ├── shared/               # Componentes reutilizables
        │   ├── index.js          # Barrel export
        │   ├── FloatingBG.jsx    # Fondo animado decorativo
        │   ├── Confetti.jsx      # Efecto confetti al ganar
        │   ├── Sparkles.jsx      # Efecto brillos
        │   ├── Btn.jsx           # Botón animado con sonido
        │   ├── Card.jsx          # Contenedor tipo tarjeta
        │   ├── ProgressDots.jsx  # Indicador de progreso
        │   └── GameWrapper.jsx   # Wrapper de cada juego
        │
        ├── screens/              # Pantallas principales
        │   ├── WelcomeScreen.jsx # Pantalla de bienvenida
        │   └── ModuleSelect.jsx  # Selección de módulos
        │
        └── games/                # Un archivo por juego
            ├── MemoryGame.jsx    # Módulo 1: Empareja animalitos
            ├── ColorGame.jsx     # Módulo 2: ¿De qué color es?
            ├── PatternGame.jsx   # Módulo 3: ¿Qué sigue?
            ├── AssociationGame.jsx # Módulo 4: Une las pistas
            └── PlanningGame.jsx  # Módulo 5: Prepara la mochila
```

## 🚀 Cómo correrlo

### Requisitos previos
- **Node.js** versión 18 o superior → [Descárgalo aquí](https://nodejs.org/)
- **npm** (viene incluido con Node.js)

### Pasos

1. **Descomprime** la carpeta `neurojuega` en tu computador

2. **Abre una terminal** (CMD, PowerShell, o Terminal) y entra a la carpeta:
   ```bash
   cd ruta/donde/descomprimiste/neurojuega
   ```

3. **Instala las dependencias:**
   ```bash
   npm install
   ```

4. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

5. **Abre el navegador** en [http://localhost:3000](http://localhost:3000)

¡Listo! El juego se abrirá automáticamente en tu navegador.

### Para generar la versión de producción
```bash
npm run build
```
Los archivos generados quedarán en la carpeta `dist/`.

## 🎮 Módulos

| # | Módulo | Juego | Habilidad |
|---|--------|-------|-----------|
| 1 | Memoria | Empareja los animalitos | Memoria visual |
| 2 | Colores | ¿De qué color es? | Reconocimiento de colores |
| 3 | Razonamiento | ¿Qué sigue? | Patrones y lógica |
| 4 | Asociación | Une las pistas | Lenguaje y comprensión |
| 5 | Planificación | Prepara la mochila | Autonomía y decisiones |

## 🛠️ Tecnologías

- **React 18** — Interfaz de usuario
- **Vite** — Build tool ultra rápido
- **Tone.js** — Efectos de sonido
- **CSS Animations** — Animaciones fluidas

## 👥 Créditos

Proyecto universitario — Universidad Autónoma de Manizales (UAM)
