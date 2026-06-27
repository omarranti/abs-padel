"use client";
import { AnimatePresence, motion } from "motion/react";
import { useToast } from "@/stores/toast";
import { cn } from "@/lib/cn";

export function Toaster() {
  const { toasts, dismiss } = useToast();
  const tone: Record<string, string> = {
    success: "border-success/40 text-success",
    error: "border-danger/40 text-danger",
    info: "border-white/15 text-text",
  };
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 sm:bottom-6 z-[60] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={() => dismiss(t.id)}
            className={cn("glass pointer-events-auto rounded-full border px-5 py-3 text-sm font-medium shadow-lg", tone[t.tone])}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
