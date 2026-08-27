import P from '../../constants/palette';
import MODULES from '../../constants/modules';
import { FloatingBG } from '../shared';
import sounds from '../../sounds/SoundEngine';

export default function ModuleSelect({ onSelect, onBack }) {
  return (
    <div style={{
      minHeight: "100vh", padding: "32px 24px",
      background: `linear-gradient(135deg, ${P.bg} 0%, #E8E0FF 50%, ${P.bg} 100%)`,
      backgroundSize: "200% 200%", animation: "gradientShift 8s ease infinite",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      position: "relative",
    }}>
      <FloatingBG count={12} />

      <div style={{ maxWidth: 600, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <button onClick={() => { sounds.whoosh(); onBack(); }} style={{
          background: "rgba(255,255,255,0.8)", backdropFilter: "blur(8px)",
          border: "none", color: P.primary, fontSize: 15, fontWeight: 700,
          cursor: "pointer", marginBottom: 20, padding: "8px 16px", borderRadius: 12,
          animation: "slideIn 0.3s ease-out both",
        }}>← Inicio</button>

        <div style={{ animation: "bounceIn 0.5s ease-out both" }}>
          <h2 style={{ fontSize: 34, fontWeight: 900, color: P.text, margin: "0 0 4px" }}>
            Elige un módulo{" "}
            <span style={{ animation: "wiggle 1.5s ease-in-out infinite", display: "inline-block" }}>🐾</span>
          </h2>
          <p style={{ fontSize: 15, color: P.textLight, margin: "0 0 28px" }}>
            Selecciona el juego que quieras explorar
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {MODULES.map((m, i) => (
            <button key={m.id} onClick={() => { sounds.pop(); onSelect(m.id); }}
              style={{
                background: P.card, border: `2px solid ${m.colorLight}`,
                borderRadius: 20, padding: "22px 24px",
                display: "flex", alignItems: "center", gap: 18,
                cursor: "pointer", textAlign: "left",
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                animation: `slideUp 0.5s cubic-bezier(.4,0,.2,1) ${i * 0.08}s both`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = m.color;
                e.currentTarget.style.boxShadow = `0 8px 30px ${m.color}22`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = m.colorLight;
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.04)";
              }}
            >
              <div style={{
                width: 64, height: 64, borderRadius: 18,
                background: `linear-gradient(135deg, ${m.color}, ${m.colorLight})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 30, flexShrink: 0,
                boxShadow: `0 4px 16px ${m.color}33`,
                animation: `float ${3 + i * 0.3}s ease-in-out infinite`,
              }}>{m.emoji}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 11, fontWeight: 800, color: m.color, textTransform: "uppercase", letterSpacing: 1.5, margin: "0 0 2px" }}>
                  Módulo {m.id}
                </p>
                <p style={{ fontSize: 18, fontWeight: 800, color: P.text, margin: "0 0 4px" }}>
                  {m.title}: {m.desc}
                </p>
                <p style={{ fontSize: 13, color: P.textLight, margin: 0 }}>✨ {m.skill}</p>
              </div>
              <span style={{ fontSize: 20, color: m.color, fontWeight: 700 }}>▸</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
