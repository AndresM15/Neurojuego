import { useState, useEffect } from 'react';
import P from '../../constants/palette';
import MODULES from '../../constants/modules';
import { FloatingBG, Card, Btn } from '../shared';

function InfoRow({ icon, label, text, delay = 0 }) {
  return (
    <div style={{ marginBottom: 18, animation: `slideIn 0.5s ease-out ${0.3 + delay}s both` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 18 }}>{icon}</span>
        <p style={{ fontSize: 13, fontWeight: 800, color: P.primary, textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>{label}</p>
      </div>
      <p style={{ fontSize: 15, color: P.text, margin: 0, lineHeight: 1.6, paddingLeft: 30 }}>{text}</p>
    </div>
  );
}

export default function WelcomeScreen({ onStart }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { setTimeout(() => setReady(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 30%, #FF6B9D 60%, #FF8C42 100%)",
      backgroundSize: "300% 300%", animation: "gradientShift 10s ease infinite",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "24px",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      <FloatingBG count={20} />

      <div style={{ textAlign: "center", maxWidth: 540, position: "relative", zIndex: 1 }}>
        <div style={{ position: "relative", display: "inline-block", marginBottom: 12 }}>
          <div style={{
            fontSize: 80,
            animation: ready ? "bounceIn 0.8s cubic-bezier(.4,0,.2,1) both" : "none",
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.15))",
          }}>🐾</div>
          <span style={{ position: "absolute", top: -8, right: -16, fontSize: 28, animation: "float 2s ease-in-out 0.5s infinite" }}>✨</span>
          <span style={{ position: "absolute", top: 4, left: -20, fontSize: 22, animation: "floatSlow 3s ease-in-out 1s infinite" }}>⭐</span>
        </div>

        <h1 style={{
          fontSize: 56, fontWeight: 900, color: "#fff", margin: "0 0 4px",
          letterSpacing: -2, textShadow: "0 4px 30px rgba(0,0,0,0.2)",
          animation: ready ? "bounceIn 0.8s ease-out 0.2s both" : "none",
        }}>NeuroJuega</h1>

        <p style={{
          fontSize: 15, color: "rgba(255,255,255,0.85)", fontWeight: 600,
          margin: "0 0 32px", letterSpacing: 3, textTransform: "uppercase",
          animation: ready ? "slideUp 0.6s ease-out 0.4s both" : "none",
        }}>Aprende jugando con animalitos</p>

        <Card delay={0.5}>
          <InfoRow delay={0} icon="🎯" label="¿Qué es?"
            text="Una plataforma educativa de juegos cognitivos con temática de animalitos, diseñada para que cada niño aprenda a su propio ritmo." />
          <InfoRow delay={0.1} icon="👧🧒" label="¿Para quién?"
            text="Niños de educación básica, especialmente aquellos con neurodivergencia o que necesitan estrategias de aprendizaje más visuales e interactivas." />
          <InfoRow delay={0.2} icon="🌟" label="Objetivo"
            text="Fortalecer habilidades de memoria, atención, razonamiento, lenguaje y planificación mediante juegos divertidos." />

          <div style={{ marginTop: 20, animation: "slideUp 0.5s ease-out 0.6s both" }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: P.textLight, textTransform: "uppercase", letterSpacing: 1.5, margin: "0 0 12px" }}>
              5 Módulos disponibles
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {MODULES.map((m, i) => (
                <span key={m.id} style={{
                  background: `linear-gradient(135deg, ${m.colorLight}, ${m.colorLight}88)`,
                  color: P.text, fontSize: 13, fontWeight: 700,
                  padding: "8px 16px", borderRadius: 20,
                  animation: `popIn 0.4s ease-out ${0.7 + i * 0.08}s both`,
                  display: "inline-flex", alignItems: "center", gap: 4,
                }}>
                  {m.emoji} {m.title}
                </span>
              ))}
            </div>
          </div>

          <Btn onClick={onStart} color={P.primary} icon="🐾" delay={0.3}>
            ¡Iniciar aventura!
          </Btn>
        </Card>
      </div>
    </div>
  );
}
