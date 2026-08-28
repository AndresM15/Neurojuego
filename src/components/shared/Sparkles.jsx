import P from '../../constants/palette';

export default function Sparkles({ active, color = P.yellow }) {
  if (!active) return null;

  return (
    <div style={{ position: "absolute", inset: -20, pointerEvents: "none" }}>
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <span key={i} style={{
            position: "absolute",
            left: `${50 + Math.cos(angle) * 40}%`,
            top: `${50 + Math.sin(angle) * 40}%`,
            fontSize: 16,
            color,
            animation: `sparkle 0.8s ease-out ${i * 0.05}s forwards`,
          }}>
            <span style={{ display: "block", width: 8, height: 8, borderRadius: "50%", background: color }} />
          </span>
        );
      })}
    </div>
  );
}
