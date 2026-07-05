import { useMemo } from "react";

type Sparkle = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
};

function build(count: number): Sparkle[] {
  // Deterministic-ish spread — bias positions toward left/right edges.
  const arr: Sparkle[] = [];
  for (let i = 0; i < count; i++) {
    const edgeBias = i % 2 === 0 ? Math.random() * 22 : 78 + Math.random() * 22;
    arr.push({
      left: `${edgeBias}%`,
      size: 2 + Math.random() * 3,
      duration: 14 + Math.random() * 14,
      delay: -Math.random() * 20,
      opacity: 0.2 + Math.random() * 0.2,
      drift: (Math.random() - 0.5) * 40,
    });
  }
  return arr;
}

export function Sparkles({ count = 8 }: { count?: number }) {
  const sparkles = useMemo(() => build(count), [count]);
  return (
    <div
      aria-hidden="true"
      className="sparkles-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {sparkles.map((s, i) => (
        <span
          key={i}
          className="sparkle absolute top-0 block rounded-full bg-ring-blue"
          style={{
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            // @ts-expect-error CSS var
            "--drift": `${s.drift}px`,
            boxShadow: `0 0 ${s.size * 2}px rgba(147, 197, 253, 0.6)`,
          }}
        />
      ))}
    </div>
  );
}