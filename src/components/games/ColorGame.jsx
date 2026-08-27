import { useState, useEffect } from 'react';
import P from '../../constants/palette';
import { COLOR_ANIMALS, COLOR_HEX } from '../../constants/gameData';
import { GameWrapper, Btn, Confetti } from '../shared';
import sounds from '../../sounds/SoundEngine';

export default function ColorGame({ onBack }) {
  const [phase, setPhase] = useState("learn");
  const [cur, setCur] = useState(0);
  const [score, setScore] = useState(0);
  const [sel, setSel] = useState(null);
  const [ans, setAns] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [animalAnim, setAnimalAnim] = useState(false);
  const q = COLOR_ANIMALS[cur];

  useEffect(() => { if (phase === "game") { setAnimalAnim(true); setTimeout(() => setAnimalAnim(false), 600); } }, [cur, phase]);

  const handleAns = (opt) => {
    if (ans) return;
    setSel(opt); setAns(true);
    opt === q.color ? sounds.correct() : sounds.wrong();
  };

  const next = () => {
    if (sel === q.color) setScore(s => s + 1);
    if (cur < COLOR_ANIMALS.length - 1) { setCur(c => c + 1); setSel(null); setAns(false); }
    else { if (score + (sel === q.color ? 1 : 0) >= 4) { sounds.win(); setShowConfetti(true); } setPhase("feedback"); }
  };

  const reset = () => { setCur(0); setScore(0); setSel(null); setAns(false); setShowConfetti(false); setPhase("game"); };

  if (phase === "learn") return (
    <GameWrapper module={2} phase="learn" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 8, animation: "bounceIn 0.6s ease-out both" }}>🎨</div>
        <h3 style={{ fontSize: 24, color: P.text, margin: "0 0 12px" }}>Reconocimiento de colores</h3>
        <p style={{ fontSize: 16, color: P.text, lineHeight: 1.7 }}>Vamos a aprender los colores de diferentes animalitos. ¡Observa bien!</p>
      </div>
      <Btn onClick={() => setPhase("instructions")} color={P.pink} icon="→">Siguiente</Btn>
    </GameWrapper>
  );

  if (phase === "instructions") return (
    <GameWrapper module={2} phase="instructions" onBack={onBack}>
      <h3 style={{ fontSize: 20, color: P.text, margin: "0 0 16px" }}>¿Cómo se juega?</h3>
      {["Verás un animalito en la pantalla","Debajo aparecerán varios colores","Selecciona el color correcto","Te diremos si acertaste"].map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, animation: `slideIn 0.4s ease-out ${i * 0.1}s both` }}>
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: P.pinkLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: P.pink, flexShrink: 0 }}>{i + 1}</span>
          <p style={{ fontSize: 16, color: P.text, margin: 0 }}>{t}</p>
        </div>
      ))}
      <Btn onClick={() => setPhase("example")} color={P.pink} icon="👀">Ver ejemplo</Btn>
    </GameWrapper>
  );

  if (phase === "example") return (
    <GameWrapper module={2} phase="example" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 12, animation: "bounceIn 0.6s both" }}>🐸</div>
        <p style={{ fontSize: 20, fontWeight: 700, color: P.text, margin: "0 0 16px" }}>¿De qué color es la Rana?</p>
        <div style={{ display: "inline-block", padding: "10px 28px", borderRadius: 14, background: P.greenLight, border: `3px solid ${P.green}`, fontWeight: 700, fontSize: 16, color: P.text }}>Verde ✓</div>
        <p style={{ fontSize: 15, color: P.textLight, marginTop: 16 }}>¡Correcto! La rana es verde 🐸✨</p>
      </div>
      <Btn onClick={reset} color={P.pink} icon="🎮">¡Jugar!</Btn>
    </GameWrapper>
  );

  if (phase === "feedback") {
    const finalScore = score;
    return (
      <GameWrapper module={2} phase="feedback" onBack={onBack}>
        <Confetti active={showConfetti} />
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 72, marginBottom: 12, animation: "bounceIn 0.6s both" }}>{finalScore >= 5 ? "🌟" : finalScore >= 3 ? "👏" : "💪"}</div>
          <h3 style={{ fontSize: 28, color: P.pink, margin: "0 0 8px" }}>{finalScore >= 5 ? "¡Perfecto!" : finalScore >= 3 ? "¡Muy bien!" : "¡Sigue practicando!"}</h3>
          <p style={{ fontSize: 17, color: P.text }}>Acertaste <strong>{finalScore} de {COLOR_ANIMALS.length}</strong> colores</p>
          <Btn onClick={reset} color={P.pink} icon="🔄">Jugar de nuevo</Btn>
        </div>
      </GameWrapper>
    );
  }

  return (
    <GameWrapper module={2} phase="game" onBack={onBack}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ fontSize: 14, fontWeight: 700, background: P.pinkLight, padding: "4px 14px", borderRadius: 10, color: P.text }}>{cur + 1}/{COLOR_ANIMALS.length}</span>
        <span style={{ fontSize: 14, fontWeight: 700, background: "#f0f0f0", padding: "4px 14px", borderRadius: 10, color: P.text }}>Aciertos: {score}</span>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 88, marginBottom: 8, animation: animalAnim ? "bounceIn 0.5s ease-out" : "float 3s ease-in-out infinite", position: "relative", display: "inline-block" }}>{q.animal}</div>
        <p style={{ fontSize: 22, fontWeight: 800, color: P.text, margin: "0 0 20px" }}>¿De qué color es el {q.name}?</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 320, margin: "0 auto" }}>
          {q.options.map((opt, i) => {
            let bg = "#f8f8f8", border = "#e0e0e0", extra = "";
            if (ans) {
              if (opt === q.color) { bg = P.greenLight; border = P.green; extra = " ✓"; }
              else if (opt === sel) { bg = "#fdd"; border = "#f88"; extra = " ✗"; }
            }
            return (
              <button key={opt} onClick={() => handleAns(opt)} style={{
                padding: 16, borderRadius: 16, background: bg, border: `3px solid ${border}`,
                fontSize: 15, fontWeight: 700, color: P.text, cursor: ans ? "default" : "pointer",
                animation: `popIn 0.3s ease-out ${i * 0.05}s both`,
                ...(ans && opt === sel && opt !== q.color ? { animation: "shake 0.4s ease-out" } : {}),
              }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: COLOR_HEX[opt], margin: "0 auto 8px", boxShadow: `0 2px 8px ${COLOR_HEX[opt]}44` }} />
                {opt}{extra}
              </button>
            );
          })}
        </div>
        {ans && (
          <div style={{ marginTop: 20, animation: "slideUp 0.3s ease-out both" }}>
            <p style={{ fontSize: 16, color: sel === q.color ? P.green : P.pink, fontWeight: 700 }}>
              {sel === q.color ? "¡Correcto! 🎉" : `Era ${q.color}. ¡La próxima será! 💪`}
            </p>
            <Btn onClick={next} color={P.pink} icon="→">Siguiente</Btn>
          </div>
        )}
      </div>
    </GameWrapper>
  );
}
