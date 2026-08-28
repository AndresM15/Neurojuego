import { useMemo } from 'react';
import { BG_COLORS } from '../../constants/gameData';

export default function FloatingBG({ count = 15 }) {
  const items = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      color: BG_COLORS[i % BG_COLORS.length],
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 8 + Math.random() * 14,
      delay: Math.random() * 4,
      dur: 3 + Math.random() * 4,
    })),
  [count]);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {items.map((it, i) => (
        <span key={i} style={{
          position: "absolute",
          left: `${it.left}%`,
          top: `${it.top}%`,
          width: it.size,
          height: it.size,
          borderRadius: "50%",
          background: it.color,
          opacity: 0.16,
          animation: `${i % 2 === 0 ? "float" : "floatSlow"} ${it.dur}s ease-in-out ${it.delay}s infinite`,
        }} />
      ))}
    </div>
  );
}
