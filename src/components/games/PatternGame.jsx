import { useState } from 'react';
import P from '../../constants/palette';
import { PATTERNS } from '../../constants/gameData';
import { GameWrapper, Btn, Confetti } from '../shared';
import sounds from '../../sounds/SoundEngine';

export default function PatternGame({ onBack }) {
  const [phase, setPhase] = useState("learn");
  const [cur, setCur] = useState(0);
  const [score, setScore] = useState(0);
  const [sel, setSel] = useState(null);
  const [ans, setAns] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const q = PATTERNS[cur];

  const handleAns = (opt) => { if (ans) return; setSel(opt); setAns(true); opt === q.answer ? sounds.correct() : sounds.wrong(); };

  const next = () => {
    const ns = score + (sel === q.answer ? 1 : 0);
    setScore(ns);
    if (cur < PATTERNS.length - 1) { setCur(c => c + 1); setSel(null); setAns(false); }
    else { if (ns >= 4) { sounds.win(); setShowConfetti(true); } setPhase("feedback"); }
  };

  const reset = () => { setCur(0); setScore(0); setSel(null); setAns(false); setShowConfetti(false); setPhase("game"); };

  if (phase === "learn") return (
    <GameWrapper module={3} phase="learn" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 8, animation: "bounceIn 0.6s both" }}>🧩</div>
        <h3 style={{ fontSize: 24, color: P.text, margin: "0 0 12px" }}>Patrones y secuencias</h3>
        <p style={{ fontSize: 16, color: P.text, lineHeight: 1.7 }}>Vamos a descubrir patrones entre animalitos. ¡Piensa qué viene después!</p>
      </div>
      <Btn onClick={() => setPhase("instructions")} color={P.orange} icon="→">Siguiente</Btn>
    </GameWrapper>
  );

  if (phase === "instructions") return (
    <GameWrapper module={3} phase="instructions" onBack={onBack}>
      <h3 style={{ fontSize: 20, color: P.text, margin: "0 0 16px" }}>¿Cómo se juega?</h3>
      {["Verás una fila de animalitos con un patrón","Observa el orden en que aparecen","Elige cuál animalito sigue en la secuencia"].map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, animation: `slideIn 0.4s ease-out ${i * 0.1}s both` }}>
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: P.orangeLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: P.orange, flexShrink: 0 }}>{i + 1}</span>
          <p style={{ fontSize: 16, color: P.text, margin: 0 }}>{t}</p>
        </div>
      ))}
      <Btn onClick={() => setPhase("example")} color={P.orange} icon="👀">Ver ejemplo</Btn>
    </GameWrapper>
  );

  if (phase === "example") return (
    <GameWrapper module={3} phase="example" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", fontSize: 40, marginBottom: 16, flexWrap: "wrap" }}>
          {["🐶","🐱","🐶","🐱"].map((e, i) => (
            <span key={i} style={{ animation: `popIn 0.3s ease-out ${i * 0.1}s both`, background: "#fff", borderRadius: 14, padding: "8px 10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>{e}</span>
          ))}
          <span style={{ color: P.orange, animation: "pulse 1.5s ease-in-out infinite", background: P.orangeLight, borderRadius: 14, padding: "8px 10px" }}>❓</span>
        </div>
        <p style={{ fontSize: 16, color: P.textLight }}>Perro, gato, perro, gato... ¿Qué sigue? <strong>🐶 ¡Perro!</strong></p>
      </div>
      <Btn onClick={reset} color={P.orange} icon="🎮">¡Jugar!</Btn>
    </GameWrapper>
  );

  if (phase === "feedback") return (
    <GameWrapper module={3} phase="feedback" onBack={onBack}>
      <Confetti active={showConfetti} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 12, animation: "bounceIn 0.6s both" }}>{score >= 4 ? "🌟" : score >= 2 ? "👏" : "💪"}</div>
        <h3 style={{ fontSize: 28, color: P.orange, margin: "0 0 8px" }}>{score >= 4 ? "¡Brillante!" : "¡Buen trabajo!"}</h3>
        <p style={{ fontSize: 17, color: P.text }}>Acertaste <strong>{score} de {PATTERNS.length}</strong> patrones</p>
        <Btn onClick={reset} color={P.orange} icon="🔄">Jugar de nuevo</Btn>
      </div>
    </GameWrapper>
  );

  return (
    <GameWrapper module={3} phase="game" onBack={onBack}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ fontSize: 14, fontWeight: 700, background: P.orangeLight, padding: "4px 14px", borderRadius: 10 }}>{cur + 1}/{PATTERNS.length}</span>
        <span style={{ fontSize: 14, fontWeight: 700, background: "#f0f0f0", padding: "4px 14px", borderRadius: 10 }}>Aciertos: {score}</span>
      </div>
      <p style={{ fontSize: 20, fontWeight: 800, color: P.text, textAlign: "center", margin: "0 0 16px" }}>¿Qué animalito sigue?</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", fontSize: 42, marginBottom: 24, flexWrap: "wrap" }}>
        {q.seq.map((e, i) => (
          <span key={i} style={{ background: "#fff", borderRadius: 14, padding: "6px 10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", animation: `popIn 0.3s ease-out ${i * 0.06}s both` }}>{e}</span>
        ))}
        <span style={{ background: P.orangeLight, borderRadius: 14, padding: "6px 10px", animation: "pulse 1.5s ease-in-out infinite" }}>❓</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 280, margin: "0 auto" }}>
        {q.options.map((opt, i) => {
          let bg = "#f8f8f8", border = "#e0e0e0";
          if (ans) {
            if (opt === q.answer) { bg = P.greenLight; border = P.green; }
            else if (opt === sel) { bg = "#fdd"; border = "#f88"; }
          }
          return (
            <button key={opt} onClick={() => handleAns(opt)} style={{
              padding: 16, borderRadius: 18, background: bg, border: `3px solid ${border}`,
              fontSize: 40, cursor: ans ? "default" : "pointer",
              animation: `popIn 0.3s ease-out ${i * 0.05}s both`,
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              ...(ans && opt === sel && opt !== q.answer ? { animation: "shake 0.4s ease-out" } : {}),
            }}>{opt}</button>
          );
        })}
      </div>
      {ans && (
        <div style={{ textAlign: "center", marginTop: 16, animation: "slideUp 0.3s ease-out both" }}>
          <p style={{ fontSize: 16, color: sel === q.answer ? P.green : P.pink, fontWeight: 700 }}>
            {sel === q.answer ? "¡Correcto! 🎉" : `Era ${q.answer}. ¡Observa el patrón! 💪`}
          </p>
          <Btn onClick={next} color={P.orange} icon="→">Siguiente</Btn>
        </div>
      )}
    </GameWrapper>
  );
}
