import { useMemo } from "react";

const HEART_ITEMS = [
  { char: "💗", color: "#f48fb1" },
  { char: "💖", color: "#f06292" },
  { char: "💕", color: "#f8bbd0" },
  { char: "♥", color: "#e57399" },
  { char: "♥", color: "#f4a6be" },
];

const FloatingHearts = ({ dense = false }) => {
  const particles = useMemo(() => {
    const count = dense ? 34 : 18;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: (i * 37 + 11) % 96 + 2,
      delay: ((i * 1.3) % 9).toFixed(1),
      duration: (dense ? 7 + (i % 5) * 1.4 : 11 + (i % 6) * 2).toFixed(1),
      size: 12 + (i % 4) * 5,
      item: HEART_ITEMS[i % HEART_ITEMS.length],
    }));
  }, [dense]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-heart absolute -bottom-10 select-none"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}px`,
            color: p.item.color,
          }}
        >
          {p.item.char}
        </span>
      ))}
    </div>
  );
};

export default FloatingHearts;
