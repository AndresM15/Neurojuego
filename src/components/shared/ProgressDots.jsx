export default function ProgressDots({ phases, current, color }) {
  const idx = phases.indexOf(current);

  return (
    <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24 }}>
      {phases.map((p, i) => (
        <div key={p} style={{
          width: i === idx ? 36 : 12,
          height: 12,
          borderRadius: 6,
          background: i <= idx ? color : `${color}33`,
          transition: "all 0.4s cubic-bezier(.4,0,.2,1)",
          animation: i === idx ? "pulse 1.5s ease-in-out infinite" : "none",
        }} />
      ))}
    </div>
  );
}
