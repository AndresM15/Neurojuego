import { useState } from 'react';
import P from '../../constants/palette';
import { ASSOCIATIONS } from '../../constants/gameData';
import { GameWrapper, Btn, Confetti } from '../shared';
import sounds from '../../sounds/SoundEngine';

export default function AssociationGame({ onBack }) {
  const [phase, setPhase] = useState("learn");
  const [cur, setCur] = useState(0);
  const [score, setScore] = useState(0);
  const [sel, setSel] = useState(null);
  const [ans, setAns] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const q = ASSOCIATIONS[cur];

  const handleAns = (opt) => { if (ans) return; setSel(opt); setAns(true); opt === q.answer ? sounds.correct() : sounds.wrong(); };

  const next = () => {
    const ns = score + (sel === q.answer ? 1 : 0);
    setScore(ns);
    if (cur < ASSOCIATIONS.length - 1) { setCur(c => c + 1); setSel(null); setAns(false); }
    else { if (ns >= 4) { sounds.win(); setShowConfetti(true); } setPhase("feedback"); }
  };

  const reset = () => { setCur(0); setScore(0); setSel(null); setAns(false); setShowConfetti(false); setPhase("game"); };

  if (phase === "learn") return (
    <GameWrapper module={4} phase="learn" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 8, animation: "bounceIn 0.6s both" }}>📖</div>
        <h3 style={{ fontSize: 24, color: P.text, margin: "0 0 12px" }}>Asociación y lenguaje</h3>
        <p style={{ fontSize: 16, color: P.text, lineHeight: 1.7 }}>Vamos a relacionar animalitos con su mundo: dónde viven y qué comen.</p>
      </div>
      <Btn onClick={() => setPhase("instructions")} color={P.purple} icon="→">Siguiente</Btn>
    </GameWrapper>
  );

  if (phase === "instructions") return (
    <GameWrapper module={4} phase="instructions" onBack={onBack}>
      <h3 style={{ fontSize: 20, color: P.text, margin: "0 0 16px" }}>¿Cómo se juega?</h3>
      {["Verás un animalito con una pregunta","Lee las opciones con atención","Selecciona la respuesta correcta"].map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, animation: `slideIn 0.4s ease-out ${i * 0.1}s both` }}>
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: P.purpleLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: P.purple, flexShrink: 0 }}>{i + 1}</span>
          <p style={{ fontSize: 16, color: P.text, margin: 0 }}>{t}</p>
        </div>
      ))}
      <Btn onClick={() => setPhase("example")} color={P.purple} icon="👀">Ver ejemplo</Btn>
    </GameWrapper>
  );

  if (phase === "example") return (
    <GameWrapper module={4} phase="example" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 8, animation: "bounceIn 0.6s both" }}>🐦</div>
        <p style={{ fontSize: 20, fontWeight: 700 }}>¿Dónde vive el Pájaro?</p>
        <p style={{ fontSize: 17, color: P.green, fontWeight: 700, marginTop: 12 }}>🌳 ¡En un nido, en los árboles! ✨</p>
      </div>
      <Btn onClick={reset} color={P.purple} icon="🎮">¡Jugar!</Btn>
    </GameWrapper>
  );

  if (phase === "feedback") return (
    <GameWrapper module={4} phase="feedback" onBack={onBack}>
      <Confetti active={showConfetti} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 12, animation: "bounceIn 0.6s both" }}>{score >= 4 ? "🌟" : "👏"}</div>
        <h3 style={{ fontSize: 28, color: P.purple, margin: "0 0 8px" }}>{score >= 4 ? "¡Experto!" : "¡Buen trabajo!"}</h3>
        <p style={{ fontSize: 17, color: P.text }}>Acertaste <strong>{score} de {ASSOCIATIONS.length}</strong></p>
        <Btn onClick={reset} color={P.purple} icon="🔄">Jugar de nuevo</Btn>
      </div>
    </GameWrapper>
  );

  return (
    <GameWrapper module={4} phase="game" onBack={onBack}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ fontSize: 14, fontWeight: 700, background: P.purpleLight, padding: "4px 14px", borderRadius: 10 }}>{cur + 1}/{ASSOCIATIONS.length}</span>
        <span style={{ fontSize: 14, fontWeight: 700, background: "#f0f0f0", padding: "4px 14px", borderRadius: 10 }}>Aciertos: {score}</span>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 80, marginBottom: 8, animation: "float 3s ease-in-out infinite" }}>{q.animal}</div>
        <p style={{ fontSize: 22, fontWeight: 800, color: P.text, margin: "0 0 20px" }}>{q.q.replace("?", "")} el {q.name}?</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 320, margin: "0 auto" }}>
          {q.options.map((opt, i) => {
            let bg = "#f8f8f8", border = "#e0e0e0";
            if (ans) {
              if (opt === q.answer) { bg = P.greenLight; border = P.green; }
              else if (opt === sel && opt !== q.answer) { bg = "#fdd"; border = "#f88"; }
            }
            return (
              <button key={opt} onClick={() => handleAns(opt)} style={{
                padding: 16, borderRadius: 16, background: bg, border: `3px solid ${border}`,
                fontSize: 16, fontWeight: 700, color: P.text, cursor: ans ? "default" : "pointer",
                animation: `popIn 0.3s ease-out ${i * 0.05}s both`,
                ...(ans && opt === sel && opt !== q.answer ? { animation: "shake 0.4s ease-out" } : {}),
              }}>{opt}</button>
            );
          })}
        </div>
        {ans && (
          <div style={{ marginTop: 16, animation: "slideUp 0.3s ease-out both" }}>
            <p style={{ fontSize: 16, color: sel === q.answer ? P.green : P.pink, fontWeight: 700 }}>
              {sel === q.answer ? "¡Correcto! 🎉" : `La respuesta era: ${q.answer} 💪`}
            </p>
            <Btn onClick={next} color={P.purple} icon="→">Siguiente</Btn>
          </div>
        )}
      </div>
    </GameWrapper>
  );
}
