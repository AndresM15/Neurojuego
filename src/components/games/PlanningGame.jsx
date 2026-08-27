import { useState } from 'react';
import P from '../../constants/palette';
import { SCENARIOS } from '../../constants/gameData';
import { GameWrapper, Btn, Confetti } from '../shared';
import sounds from '../../sounds/SoundEngine';

export default function PlanningGame({ onBack }) {
  const [phase, setPhase] = useState("learn");
  const [cur, setCur] = useState(0);
  const [selected, setSelected] = useState([]);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [itemAnims, setItemAnims] = useState({});
  const sc = SCENARIOS[cur];

  const toggleItem = (item) => {
    if (checked) return;
    sounds.pop();
    setSelected(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const check = () => {
    setChecked(true);
    const correctSelected = selected.filter(i => sc.correct.includes(i)).length;
    const wrongSelected = selected.filter(i => sc.wrong.includes(i)).length;
    const perfect = correctSelected === sc.correct.length && wrongSelected === 0;

    const anims = {};
    sc.allItems.forEach(item => {
      const isSel = selected.includes(item);
      const isCorrect = sc.correct.includes(item);
      if (isSel && isCorrect) anims[item] = "correct";
      else if (isSel && !isCorrect) anims[item] = "wrong";
      else if (!isSel && isCorrect) anims[item] = "missed";
      else anims[item] = "ok";
    });
    setItemAnims(anims);

    if (perfect) { sounds.win(); setScore(s => s + 1); setShowConfetti(true); }
    else { sounds.wrong(); }
  };

  const next = () => {
    if (cur < SCENARIOS.length - 1) {
      setCur(c => c + 1); setSelected([]); setChecked(false);
      setItemAnims({}); setShowConfetti(false);
    } else { setPhase("feedback"); }
  };

  const reset = () => {
    setCur(0); setSelected([]); setChecked(false); setScore(0);
    setShowConfetti(false); setItemAnims({}); setPhase("game");
  };

  if (phase === "learn") return (
    <GameWrapper module={5} phase="learn" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 8, animation: "bounceIn 0.6s both" }}>🎒</div>
        <h3 style={{ fontSize: 24, color: P.text, margin: "0 0 12px" }}>Planificación y decisiones</h3>
        <p style={{ fontSize: 16, color: P.text, lineHeight: 1.7 }}>
          Vamos a ayudar a los animalitos a preparar su mochila. Según a dónde vayan, debes elegir qué llevar y qué dejar. ¡Piensa bien!
        </p>
      </div>
      <Btn onClick={() => setPhase("instructions")} color="#C9A700" icon="→">Siguiente</Btn>
    </GameWrapper>
  );

  if (phase === "instructions") return (
    <GameWrapper module={5} phase="instructions" onBack={onBack}>
      <h3 style={{ fontSize: 20, color: P.text, margin: "0 0 16px" }}>¿Cómo se juega?</h3>
      {["Un animalito te dirá a dónde va","Verás varios objetos en la pantalla","Toca los que SÍ necesita llevar","Si tocas uno que no necesita, tócalo otra vez para quitarlo","Presiona \"Comprobar\" cuando estés listo"].map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, animation: `slideIn 0.4s ease-out ${i * 0.1}s both` }}>
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: P.yellowLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: "#C9A700", flexShrink: 0 }}>{i + 1}</span>
          <p style={{ fontSize: 16, color: P.text, margin: 0 }}>{t}</p>
        </div>
      ))}
      <Btn onClick={() => setPhase("example")} color="#C9A700" icon="👀">Ver ejemplo</Btn>
    </GameWrapper>
  );

  if (phase === "example") return (
    <GameWrapper module={5} phase="example" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 8, animation: "bounceIn 0.6s both" }}>🐰</div>
        <p style={{ fontSize: 18, fontWeight: 700, color: P.text, margin: "0 0 8px" }}>El conejito va al colegio 🏫</p>
        <p style={{ fontSize: 15, color: P.textLight, margin: "0 0 16px" }}>¿Qué necesita?</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 12 }}>
          {["📚","✏️","🎒"].map((e, i) => (
            <span key={i} style={{ padding: "10px 16px", borderRadius: 14, fontSize: 28, background: P.greenLight, border: `3px solid ${P.green}`, animation: `popIn 0.4s ease-out ${i * 0.1}s both` }}>{e}</span>
          ))}
        </div>
        <p style={{ fontSize: 15, color: P.green, fontWeight: 700 }}>✓ Libros, lápiz y mochila. ¡No necesita un flotador! 🏖️❌</p>
      </div>
      <Btn onClick={reset} color="#C9A700" icon="🎮">¡Jugar!</Btn>
    </GameWrapper>
  );

  if (phase === "feedback") return (
    <GameWrapper module={5} phase="feedback" onBack={onBack}>
      <Confetti active={score >= 3} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 12, animation: "bounceIn 0.6s both" }}>{score >= 3 ? "🌟" : score >= 2 ? "👏" : "💪"}</div>
        <h3 style={{ fontSize: 28, color: score >= 3 ? P.green : P.orange, margin: "0 0 8px" }}>
          {score >= 3 ? "¡Excelente planificador!" : score >= 2 ? "¡Muy bien!" : "¡Sigue practicando!"}
        </h3>
        <p style={{ fontSize: 17, color: P.text }}>Preparaste <strong>{score} de {SCENARIOS.length}</strong> mochilas perfectamente</p>
        <Btn onClick={reset} color="#C9A700" icon="🔄">Jugar de nuevo</Btn>
      </div>
    </GameWrapper>
  );

  return (
    <GameWrapper module={5} phase="game" onBack={onBack}>
      <Confetti active={showConfetti} />
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 700, background: P.yellowLight, padding: "4px 14px", borderRadius: 10 }}>{cur + 1}/{SCENARIOS.length}</span>
        <span style={{ fontSize: 14, fontWeight: 700, background: "#f0f0f0", padding: "4px 14px", borderRadius: 10 }}>Perfectas: {score}</span>
      </div>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 52, animation: "float 3s ease-in-out infinite", display: "inline-block" }}>{sc.animal}</span>
          <span style={{ fontSize: 40, animation: "bounceIn 0.5s ease-out both" }}>{sc.emoji}</span>
        </div>
        <p style={{ fontSize: 22, fontWeight: 800, color: P.text, margin: "4px 0 4px" }}>{sc.title}</p>
        <p style={{ fontSize: 15, color: P.textLight }}>Ayuda al {sc.animalName} a elegir qué llevar</p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: P.yellowLight, padding: "6px 16px", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#C9A700", marginTop: 8 }}>
          🎒 Seleccionados: {selected.length}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 380, margin: "0 auto" }}>
        {sc.allItems.map((item, i) => {
          const isSel = selected.includes(item);
          const anim = itemAnims[item];
          let bg = "#f8f8f8", border = "#e0e0e0", badge = null;
          if (!checked && isSel) { bg = P.yellowLight; border = P.yellow; }
          if (checked) {
            if (anim === "correct") { bg = P.greenLight; border = P.green; badge = "✓"; }
            else if (anim === "wrong") { bg = "#fdd"; border = "#f88"; badge = "✗"; }
            else if (anim === "missed") { bg = "#fff3e0"; border = P.orange; badge = "!"; }
          }

          return (
            <button key={item} onClick={() => toggleItem(item)} style={{
              padding: "14px 10px", borderRadius: 18, background: bg,
              border: `3px solid ${border}`, cursor: checked ? "default" : "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
              animation: checked && anim === "wrong" ? "shake 0.4s ease-out" : checked && anim === "correct" ? "popIn 0.4s ease-out" : `popIn 0.3s ease-out ${i * 0.04}s both`,
              boxShadow: isSel && !checked ? `0 4px 16px ${P.yellow}44` : "0 2px 8px rgba(0,0,0,0.04)",
              position: "relative",
            }}>
              {badge && (
                <span style={{
                  position: "absolute", top: -8, right: -8, width: 24, height: 24, borderRadius: "50%",
                  background: anim === "correct" ? P.green : anim === "wrong" ? "#f88" : P.orange,
                  color: "#fff", fontSize: 14, fontWeight: 800,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  animation: "popIn 0.3s ease-out both",
                }}>{badge}</span>
              )}
              <span style={{ fontSize: 36 }}>{item}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: P.text }}>{sc.labels[item]}</span>
              {isSel && !checked && (
                <span style={{
                  position: "absolute", top: -6, right: -6, width: 22, height: 22, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${P.yellow}, ${P.yellowLight})`,
                  color: "#fff", fontSize: 14, fontWeight: 800,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  animation: "popIn 0.2s ease-out both", boxShadow: `0 2px 8px ${P.yellow}66`,
                }}>✓</span>
              )}
            </button>
          );
        })}
      </div>

      <div style={{ textAlign: "center", marginTop: 20 }}>
        {!checked && (
          <Btn onClick={check} color="#C9A700" icon="✓" style={{ opacity: selected.length === 0 ? 0.5 : 1, pointerEvents: selected.length === 0 ? "none" : "auto" }}>
            Comprobar mochila
          </Btn>
        )}
        {checked && (
          <div style={{ animation: "slideUp 0.4s ease-out both" }}>
            {showConfetti ? (
              <p style={{ fontSize: 16, color: P.green, fontWeight: 700, margin: "0 0 8px" }}>🎉 ¡Mochila perfecta! El {sc.animalName} está listo</p>
            ) : (
              <div>
                <p style={{ fontSize: 15, color: P.pink, fontWeight: 700, margin: "0 0 4px" }}>¡Casi! Revisa los objetos marcados 💪</p>
                <p style={{ fontSize: 13, color: P.textLight, margin: "0 0 8px" }}>✓ = correcto · ✗ = no lo necesita · ! = te faltó este</p>
              </div>
            )}
            <Btn onClick={next} color="#C9A700" icon="→">
              {cur < SCENARIOS.length - 1 ? "Siguiente situación" : "Ver resultados"}
            </Btn>
          </div>
        )}
      </div>
    </GameWrapper>
  );
}
