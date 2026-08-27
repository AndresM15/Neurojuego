import P from '../../constants/palette';
import MODULES from '../../constants/modules';
import FloatingBG from './FloatingBG';
import Card from './Card';
import ProgressDots from './ProgressDots';
import sounds from '../../sounds/SoundEngine';

const PHASE_LABELS = {
  learn: "🎯 ¿Qué vamos a aprender?",
  instructions: "📝 Instrucciones",
  example: "👀 Ejemplo guiado",
  game: "🎮 ¡A jugar!",
  feedback: "⭐ Retroalimentación",
};

const PHASES = ["learn", "instructions", "example", "game", "feedback"];

export default function GameWrapper({ module, phase, children, onBack }) {
  const m = MODULES.find(mod => mod.id === module);

  return (
    <div style={{
      minHeight: "100vh", padding: "24px",
      background: `linear-gradient(135deg, ${P.bg} 0%, ${m.colorLight}44 50%, ${P.bg} 100%)`,
      backgroundSize: "200% 200%",
      animation: "gradientShift 8s ease infinite",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      position: "relative",
    }}>
      <FloatingBG count={10} />

      <div style={{ maxWidth: 640, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: 16, animation: "slideIn 0.4s ease-out both",
        }}>
          <button onClick={() => { sounds.whoosh(); onBack(); }} style={{
            background: "rgba(255,255,255,0.8)", backdropFilter: "blur(8px)",
            border: "none", color: P.primary, fontSize: 15, fontWeight: 700,
            cursor: "pointer", padding: "8px 16px", borderRadius: 12,
          }}>
            ← Módulos
          </button>
          <span style={{
            background: `linear-gradient(135deg, ${m.color}, ${m.colorLight})`,
            color: "#fff", fontSize: 14, fontWeight: 700,
            padding: "8px 18px", borderRadius: 20,
            animation: "wiggle 2s ease-in-out infinite",
          }}>
            {m.emoji} {m.title}
          </span>
        </div>

        {/* Progress */}
        <ProgressDots phases={PHASES} current={phase} color={m.color} />

        {/* Content card */}
        <Card>
          <p style={{
            fontSize: 13, fontWeight: 800, color: m.color,
            textTransform: "uppercase", letterSpacing: 1.5, margin: "0 0 12px",
            animation: "fadeIn 0.4s ease-out both",
          }}>
            {PHASE_LABELS[phase] || phase}
          </p>
          <div style={{ animation: "fadeIn 0.5s ease-out 0.2s both" }}>
            {children}
          </div>
        </Card>
      </div>
    </div>
  );
}
