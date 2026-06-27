/**
 * Signature element: an accurate top-down padel court (20m x 10m, 2:1).
 * Markings: glass-wall perimeter, net across the centre, two service lines 3m
 * from each back wall, and the centre service line spanning only the service area.
 * Lines draw in via CSS (respects reduced-motion); floodlights ignite at the posts.
 *
 * Geometry (viewBox 400x220): court 352x176 at (24,22). Scale 1m = 17.6px.
 *   net x=200 (centre) · service lines x=77 / x=323 (3m in) · centre line y=110.
 */
export function PadelCourt({
  className,
  animate = false,
  glow = true,
}: {
  className?: string;
  animate?: boolean;
  glow?: boolean;
}) {
  const draw = (len: number, dur: number, delay: number): React.CSSProperties =>
    animate
      ? { strokeDasharray: len, strokeDashoffset: len, animation: `court-draw ${dur}s ${delay}s var(--ease-out-expo) forwards`, opacity: 0 }
      : {};

  const posts: [number, number][] = [
    [24, 22], [376, 22], [24, 198], [376, 198],
  ];

  return (
    <svg viewBox="0 0 400 220" fill="none" className={className} aria-hidden>
      <defs>
        <radialGradient id="pc-flood" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#16e0c8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#16e0c8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pc-surface" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f9e8e" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#2f6bff" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* floodlights at the four corner posts */}
      {glow &&
        posts.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="44"
            fill="url(#pc-flood)"
            style={animate ? { transformOrigin: `${cx}px ${cy}px`, animation: `ignite 1s ${0.2 + i * 0.12}s ease-out forwards`, opacity: 0 } : { opacity: 0.6 }}
          />
        ))}

      {/* playing surface */}
      <rect x="24" y="22" width="352" height="176" rx="4" fill="url(#pc-surface)" />

      {/* glass-wall perimeter (10m x 20m) */}
      <rect x="24" y="22" width="352" height="176" rx="4" stroke="#16e0c8" strokeWidth="2.5" strokeOpacity="0.9" style={draw(1056, 1.8, 0.1)} />

      {/* corner posts */}
      {posts.map(([cx, cy], i) => (
        <rect key={i} x={cx - 2.5} y={cy - 2.5} width="5" height="5" rx="1" fill="#16e0c8" fillOpacity="0.8" />
      ))}

      {/* net across the centre, with posts */}
      <line x1="200" y1="22" x2="200" y2="198" stroke="#f2f5f7" strokeWidth="2" strokeOpacity="0.85" strokeDasharray="3 3" style={animate ? { animation: "ignite 0.7s 0.9s ease-out forwards", opacity: 0 } : {}} />
      <circle cx="200" cy="22" r="3" fill="#f2f5f7" />
      <circle cx="200" cy="198" r="3" fill="#f2f5f7" />

      {/* service lines: 3m from each back wall */}
      <line x1="77" y1="22" x2="77" y2="198" stroke="#16e0c8" strokeWidth="1.6" strokeOpacity="0.6" style={draw(176, 1.2, 0.5)} />
      <line x1="323" y1="22" x2="323" y2="198" stroke="#16e0c8" strokeWidth="1.6" strokeOpacity="0.6" style={draw(176, 1.2, 0.5)} />

      {/* centre service line: spans only the service area (between the two service lines) */}
      <line x1="77" y1="110" x2="323" y2="110" stroke="#16e0c8" strokeWidth="1.6" strokeOpacity="0.5" style={draw(246, 1.2, 0.7)} />
    </svg>
  );
}
