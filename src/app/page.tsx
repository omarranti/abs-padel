"use client";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Intro } from "@/components/brand/Intro";
import { PadelCourt } from "@/components/brand/PadelCourt";

const features = [
  { t: "Real availability", d: "Live court inventory across Dubai. No stale slots, no double-booking." },
  { t: "Transparent split-pay", d: "Share a court with up to 3 partners. Everyone sees their exact share." },
  { t: "A real national ranking", d: "Earn points in tournaments. Your best 52 weeks count. No fake numbers." },
];

export default function Landing() {
  return (
    <main className="relative mx-auto min-h-dvh max-w-6xl overflow-hidden px-5 py-6">
      <Intro />
      <header className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal/15 font-[family-name:var(--font-display)] text-sm font-bold text-teal">AP</span>
          <span className="font-[family-name:var(--font-display)] font-semibold">ABS Padel</span>
        </div>
        <Link href="/home"><Button size="sm" variant="secondary">Enter app</Button></Link>
      </header>

      <section className="relative flex flex-col items-center justify-center py-20 text-center md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-teal/15 blur-[120px]" />
        {/* signature court behind the hero */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 mx-auto w-[min(92vw,720px)] -translate-y-1/2 opacity-20">
          <PadelCourt className="w-full" glow />
        </div>
        <div className="relative z-10 flex flex-col items-center">
        <p className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-teal animate-[floodlight_2.7s_ease-in-out_infinite]" /> Now live across Dubai
        </p>
        <h1 className="animate-fade-up max-w-3xl font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl" style={{ animationDelay: "60ms" }}>
          The home of <span className="text-teal">padel</span> in Dubai.
        </h1>
        <p className="animate-fade-up mt-6 max-w-xl text-lg text-muted" style={{ animationDelay: "120ms" }}>
          Book a court, find a match at your level, and climb the national ranking. One app, built for the way Dubai plays.
        </p>
        <div className="animate-fade-up mt-9 flex gap-3" style={{ animationDelay: "180ms" }}>
          <Link href="/home"><Button size="lg">Open ABS Padel</Button></Link>
          <Link href="/courts"><Button size="lg" variant="secondary">Find a court</Button></Link>
        </div>
        </div>
      </section>

      <section className="grid gap-4 pb-20 md:grid-cols-3">
        {features.map((f, i) => (
          <div key={f.t} className="animate-fade-up rounded-2xl card-surface p-6" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-teal/12 text-teal">{["⚡", "💸", "🏆"][i]}</div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">{f.t}</h3>
            <p className="mt-1 text-sm text-muted">{f.d}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-line/60 py-8 text-center text-xs text-faint">ABS Padel · Dubai, UAE · Prototype</footer>
    </main>
  );
}
