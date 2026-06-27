"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { Eyebrow } from "@/components/ui/Card";
import { Badge } from "@/components/ui/RankBadge";
import { Button } from "@/components/ui/Button";
import { PadelCourt } from "@/components/brand/PadelCourt";
import { useToast } from "@/stores/toast";

const shots = [
  { label: "Accuracy", value: 78 },
  { label: "Power", value: 64 },
  { label: "Spin", value: 71 },
  { label: "Net play", value: 83 },
  { label: "Movement", value: 69 },
];

// hot zones over the court (percent positions)
const zones = [
  { x: 28, y: 70, r: 90, c: "rgba(22,224,200,0.55)" },
  { x: 70, y: 35, r: 70, c: "rgba(200,168,98,0.45)" },
  { x: 50, y: 55, r: 60, c: "rgba(47,107,255,0.4)" },
];

export default function AnalyticsPage() {
  const push = useToast((s) => s.push);
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Phase 2 · preview"
        title="AI Performance"
        subtitle="Record a match, get shot-by-shot analysis on your profile"
        action={<Badge tone="teal">Coming soon</Badge>}
      />

      {/* record CTA */}
      <div className="mb-6 flex items-center gap-4 rounded-2xl glass p-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal/15 text-2xl">🎥</span>
        <div className="flex-1">
          <p className="font-[family-name:var(--font-display)] font-semibold">Record your next match</p>
          <p className="text-sm text-muted">Court-mounted cameras at ABS venues capture every point. Tap to enable analysis on your booking.</p>
        </div>
        <Button size="sm" onClick={() => push("AI analysis will be enabled on your next booked court", "success")}>Enable</Button>
      </div>

      {/* sample analyzed match */}
      <Eyebrow>Last analyzed match · sample</Eyebrow>
      <div className="mt-3 space-y-5">
        {/* heatmap */}
        <div className="rounded-2xl card-surface p-5">
          <p className="mb-3 text-sm font-medium">Positional heatmap</p>
          <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-xl">
            <PadelCourt glow={false} className="w-full" />
            <div className="pointer-events-none absolute inset-0">
              {zones.map((z, i) => (
                <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl" style={{ left: `${z.x}%`, top: `${z.y}%`, width: z.r, height: z.r, background: z.c }} />
              ))}
            </div>
          </div>
          <p className="mt-2 text-xs text-muted">You covered the left back glass well. 64% of your winners came from the net.</p>
        </div>

        {/* shot breakdown */}
        <div className="rounded-2xl card-surface p-5">
          <p className="mb-4 text-sm font-medium">Shot breakdown</p>
          <div className="space-y-3">
            {shots.map((s) => (
              <div key={s.label}>
                <div className="mb-1 flex justify-between text-xs"><span className="text-muted">{s.label}</span><span className="tabular font-medium">{s.value}</span></div>
                <div className="h-2 rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue to-teal" style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* strengths / weaknesses */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl card-surface p-5">
            <p className="mb-2 text-sm font-medium text-success">Strengths</p>
            <ul className="space-y-1.5 text-sm text-muted">
              <li>↑ Net positioning and volleys</li>
              <li>↑ Consistent first serve</li>
              <li>↑ Court coverage on the backhand side</li>
            </ul>
          </div>
          <div className="rounded-2xl card-surface p-5">
            <p className="mb-2 text-sm font-medium text-warning">Work on</p>
            <ul className="space-y-1.5 text-sm text-muted">
              <li>↓ Bandeja depth under pressure</li>
              <li>↓ Recovery after the lob</li>
              <li>↓ Power on the off-wall return</li>
            </ul>
          </div>
        </div>

        {/* AI summary */}
        <div className="rounded-2xl glass p-5">
          <Eyebrow>AI match summary</Eyebrow>
          <p className="mt-2 text-sm leading-relaxed text-text">
            &ldquo;A controlled, net-first game. You won the points you finished early, but lost rhythm when pushed deep by the lob.
            Drill the bandeja and your recovery step. Suggested: book a session with a B+ coach to sharpen transition play.&rdquo;
          </p>
          <Button size="sm" variant="secondary" className="mt-3" onClick={() => push("Personalized drills added to your plan", "success")}>Get my drills</Button>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-faint">AI Performance is a phase-2 feature. The data model and video pipeline are scaffolded today so this ships without re-architecture.</p>
    </div>
  );
}
