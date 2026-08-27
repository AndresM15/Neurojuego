import { useMemo } from 'react';
import { BG_EMOJIS } from '../../constants/gameData';

export default function FloatingBG({ count = 15 }) {
  const items = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      emoji: BG_EMOJIS[i % BG_EMOJIS.length],
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 14 + Math.random() * 22,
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
          fontSize: it.size,
          opacity: 0.12,
          animation: `${i % 2 === 0 ? "float" : "floatSlow"} ${it.dur}s ease-in-out ${it.delay}s infinite`,
        }}>
          {it.emoji}
        </span>
      ))}
    </div>
  );
}
