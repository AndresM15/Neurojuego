import P from '../../constants/palette';

export default function Confetti({ active }) {
  if (!active) return null;

  const pieces = Array.from({ length: 40 }, (_, i) => ({
    left: Math.random() * 100,
    color: [P.green, P.pink, P.yellow, P.orange, P.purple, P.primary][i % 6],
    delay: Math.random() * 0.8,
    dur: 1.5 + Math.random() * 2,
    size: 6 + Math.random() * 8,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 100 }}>
      {pieces.map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${p.left}%`,
          top: -10,
          width: p.size,
          height: p.size * 1.4,
          background: p.color,
          borderRadius: i % 3 === 0 ? "50%" : "2px",
          animation: `confettiFall ${p.dur}s ease-in ${p.delay}s forwards`,
        }} />
      ))}
    </div>
  );
}
