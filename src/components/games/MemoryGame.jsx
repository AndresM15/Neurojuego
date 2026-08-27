import { useState, useEffect, useCallback } from 'react';
import P from '../../constants/palette';
import { ANIMALS } from '../../constants/gameData';
import { GameWrapper, Btn, Confetti, Sparkles } from '../shared';
import sounds from '../../sounds/SoundEngine';

export default function MemoryGame({ onBack }) {
  const [phase, setPhase] = useState("learn");
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [level, setLevel] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastMatch, setLastMatch] = useState(-1);
  const pairsCount = level === 1 ? 3 : level === 2 ? 4 : 6;

  const initGame = useCallback(() => {
    const selected = ANIMALS.slice(0, pairsCount);
    const deck = [...selected, ...selected]
      .sort(() => Math.random() - 0.5)
      .map((emoji, i) => ({ id: i, emoji }));
    setCards(deck); setFlipped([]); setMatched([]);
    setMoves(0); setShowConfetti(false); setLastMatch(-1);
  }, [pairsCount]);

  useEffect(() => { if (phase === "game") initGame(); }, [phase, initGame]);

  const handleFlip = (id) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
    sounds.pop();
    const nf = [...flipped, id];
    setFlipped(nf);
    if (nf.length === 2) {
      setMoves(m => m + 1);
      if (cards[nf[0]].emoji === cards[nf[1]].emoji) {
        sounds.correct();
        setTimeout(() => {
          const nm = [...matched, nf[0], nf[1]];
          setMatched(nm); setFlipped([]); setLastMatch(nf[0]);
          if (nm.length === cards.length) {
            sounds.win(); setShowConfetti(true);
            setTimeout(() => setPhase("feedback"), 1200);
          }
        }, 400);
      } else {
        sounds.wrong();
        setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  const cols = cards.length <= 6 ? 3 : 4;

  if (phase === "learn") return (
    <GameWrapper module={1} phase="learn" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 8, animation: "bounceIn 0.6s ease-out both" }}>🧠</div>
        <h3 style={{ fontSize: 24, color: P.text, margin: "0 0 12px", animation: "slideUp 0.5s ease-out 0.2s both" }}>Memoria visual</h3>
        <p style={{ fontSize: 16, color: P.text, lineHeight: 1.7, animation: "fadeIn 0.6s ease-out 0.3s both" }}>
          Vamos a ejercitar tu memoria encontrando parejas de animalitos iguales. ¡Recuerda dónde están escondidos!
        </p>
      </div>
      <Btn onClick={() => { sounds.whoosh(); setPhase("instructions"); }} color={P.green} icon="→" delay={0.2}>Siguiente</Btn>
    </GameWrapper>
  );

  if (phase === "instructions") return (
    <GameWrapper module={1} phase="instructions" onBack={onBack}>
      <h3 style={{ fontSize: 20, color: P.text, margin: "0 0 16px" }}>¿Cómo se juega?</h3>
      {["Verás varias cartas boca abajo","Toca una carta para ver el animalito","Toca otra carta para buscar su pareja","Si son iguales, ¡se quedan descubiertas!","Si no, se voltean. ¡Recuerda dónde estaban!"].map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, animation: `slideIn 0.4s ease-out ${i * 0.1}s both` }}>
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: P.greenLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: P.green, flexShrink: 0 }}>{i + 1}</span>
          <p style={{ fontSize: 16, color: P.text, margin: 0 }}>{t}</p>
        </div>
      ))}
      <Btn onClick={() => { sounds.whoosh(); setPhase("example"); }} color={P.green} icon="👀">Ver ejemplo</Btn>
    </GameWrapper>
  );

  if (phase === "example") return (
    <GameWrapper module={1} phase="example" onBack={onBack}>
      <div style={{ textAlign: "center" }}>
        <h3 style={{ fontSize: 20, color: P.text, margin: "0 0 16px" }}>Así funciona:</h3>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
          {["🐶","❓","🐱","❓"].map((e, i) => (
            <div key={i} style={{
              width: 68, height: 68, borderRadius: 16,
              background: e === "❓" ? `linear-gradient(135deg, ${P.green}, ${P.greenLight})` : "#fff",
              border: `3px solid ${P.greenLight}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: e === "❓" ? 24 : 32,
              animation: `popIn 0.4s ease-out ${i * 0.1}s both`,
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
            }}>{e}</div>
          ))}
        </div>
        <p style={{ fontSize: 15, color: P.textLight, lineHeight: 1.6 }}>
          Hay 2 pares escondidos. Voltea de a dos y busca las parejas iguales.
        </p>
      </div>
      <Btn onClick={() => { sounds.whoosh(); setPhase("game"); }} color={P.green} icon="🎮">¡Jugar!</Btn>
    </GameWrapper>
  );

  if (phase === "feedback") return (
    <GameWrapper module={1} phase="feedback" onBack={onBack}>
      <Confetti active={showConfetti} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 12, animation: "bounceIn 0.6s ease-out both" }}>🎉</div>
        <h3 style={{ fontSize: 28, color: P.green, margin: "0 0 8px", animation: "slideUp 0.5s ease-out 0.2s both" }}>
          {moves <= pairsCount + 2 ? "¡Increíble!" : moves <= pairsCount * 2 ? "¡Muy bien!" : "¡Buen trabajo!"}
        </h3>
        <p style={{ fontSize: 17, color: P.text, lineHeight: 1.6, animation: "fadeIn 0.5s ease-out 0.4s both" }}>
          Encontraste todos los pares en <strong>{moves}</strong> movimientos
          {moves <= pairsCount + 2 ? " 🌟 ¡Tu memoria es asombrosa!" : " 👏"}
        </p>
        {level < 3 && <Btn onClick={() => { setLevel(l => l + 1); setPhase("game"); }} color={P.primary} icon="⬆️" delay={0.2}>Siguiente nivel</Btn>}
        <Btn onClick={() => { setLevel(1); setPhase("game"); }} color={P.textLight} icon="🔄" delay={0.3} style={{ boxShadow: "none" }}>Repetir</Btn>
      </div>
    </GameWrapper>
  );

  return (
    <GameWrapper module={1} phase="game" onBack={onBack}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ fontSize: 14, color: P.textLight, fontWeight: 700, background: P.greenLight, padding: "4px 14px", borderRadius: 10 }}>Nivel {level}/3</span>
        <span style={{ fontSize: 14, color: P.textLight, fontWeight: 700, background: "#f0f0f0", padding: "4px 14px", borderRadius: 10 }}>Movimientos: {moves}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10, maxWidth: 400, margin: "0 auto" }}>
        {cards.map((c, i) => {
          const isVis = flipped.includes(i) || matched.includes(i);
          const justMatched = matched.includes(i) && lastMatch === i;
          return (
            <button key={i} onClick={() => handleFlip(i)} style={{
              width: "100%", aspectRatio: "1", borderRadius: 18,
              border: `3px solid ${matched.includes(i) ? P.green : P.greenLight}`,
              background: isVis ? "#fff" : `linear-gradient(135deg, ${P.green}, ${P.greenLight})`,
              fontSize: isVis ? 36 : 26, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: matched.includes(i) ? `0 0 20px ${P.green}44` : "0 4px 12px rgba(0,0,0,0.06)",
              animation: justMatched ? "popIn 0.4s ease-out" : flipped.includes(i) ? "cardFlip 0.3s ease-out" : `popIn 0.3s ease-out ${i * 0.03}s both`,
              position: "relative",
            }}>
              {isVis ? c.emoji : "❓"}
              {justMatched && <Sparkles active color={P.green} />}
            </button>
          );
        })}
      </div>
    </GameWrapper>
  );
}
