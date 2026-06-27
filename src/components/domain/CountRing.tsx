"use client";
import { motion } from "motion/react";

/** Floodlit ring that fills as players join (signature live element). */
export function CountRing({ filled, total, size = 56 }: { filled: number; total: number; size?: number }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const pct = filled / total;
  const full = filled >= total;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={4} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={full ? "var(--color-success)" : "var(--color-teal)"}
          strokeWidth={4} strokeLinecap="round" strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="absolute text-xs font-semibold tabular">
        {filled}<span className="text-faint">/{total}</span>
      </span>
      {!full && <span className="absolute inset-0 rounded-full animate-[floodlight_2.7s_ease-in-out_infinite] ring-1 ring-teal/20" />}
    </div>
  );
}
