"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PadelCourt } from "./PadelCourt";

const KEY = "abs_intro_seen";

/** Cinematic floodlit-court entry. Shows on session entry; skippable; reduced-motion safe. */
export function Intro() {
  // Default visible so it renders on first paint; hidden immediately if already seen this session.
  const [show, setShow] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) {
      setShow(false);
      return;
    }
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(KEY, "1");
    setShow(false);
  };

  useEffect(() => {
    if (show && !reduced && sessionStorage.getItem(KEY) == null) {
      const t = setTimeout(dismiss, 3800);
      return () => clearTimeout(t);
    }
  }, [show, reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "radial-gradient(1200px 700px at 50% 30%, #0d1a22, #060a0e 70%)" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <div className="pointer-events-none absolute -top-1/4 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-teal/15 blur-[120px] animate-drift" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-[40vh] w-[40vh] rounded-full bg-blue/10 blur-[120px] animate-drift" />

          <button onClick={dismiss} className="absolute end-5 top-5 z-10 text-xs uppercase tracking-[0.2em] text-faint hover:text-text">
            Skip
          </button>

          <div className="relative w-[min(90vw,640px)]">
            <PadelCourt animate={!reduced} className="w-full drop-shadow-[0_0_40px_rgba(22,224,200,0.15)]" />
            {!reduced && (
              <span className="absolute left-[42%] top-[46%] h-2.5 w-2.5 rounded-full bg-teal shadow-[0_0_12px_rgba(22,224,200,0.9)] animate-ball" />
            )}
          </div>

          <div className="animate-fade-up mt-10 text-center" style={{ animationDelay: reduced ? "0ms" : "1500ms" }}>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight md:text-6xl">
              ABS <span className="text-teal">PADEL</span>
            </h1>
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-muted">the home of padel in dubai</p>
          </div>

          <button
            onClick={dismiss}
            className="animate-fade-up mt-9 rounded-full bg-teal px-7 py-3 text-sm font-semibold text-[#04201c] shadow-[0_6px_28px_rgba(22,224,200,0.35)]"
            style={{ animationDelay: reduced ? "0ms" : "2300ms" }}
          >
            Enter
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
