"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { GlassCard, Card, Eyebrow } from "@/components/ui/Card";
import { RankBadge, Badge } from "@/components/ui/RankBadge";
import { Avatar, Stat, Skeleton, EmptyState, SegmentedControl } from "@/components/ui/Misc";
import { Sheet } from "@/components/ui/Sheet";
import { CountRing } from "@/components/domain/CountRing";
import { useLocaleStore } from "@/stores/locale";
import { useToast } from "@/stores/toast";
import { Toaster } from "@/components/ui/Toaster";
import type { RankLevel } from "@/lib/domain/types";

const levels: RankLevel[] = ["open", "d", "c", "b", "a_plus"];

export default function Gallery() {
  const toggle = useLocaleStore((s) => s.toggle);
  const dir = useLocaleStore((s) => s.locale);
  const push = useToast((s) => s.push);
  const [seg, setSeg] = useState("a");
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-8 p-6">
      <div className="flex items-center justify-between">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold">Design gallery</h1>
        <Button size="sm" variant="secondary" onClick={toggle}>dir: {dir} (toggle RTL)</Button>
      </div>
      <p className="text-sm text-muted">Verify contrast, RTL parity, and reduced-motion here before shipping. Hidden in production.</p>

      <section className="space-y-3">
        <Eyebrow>Buttons</Eyebrow>
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="gold">Gold</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className="space-y-3">
        <Eyebrow>Badges & rank levels</Eyebrow>
        <div className="flex flex-wrap gap-2">
          {levels.map((l) => <RankBadge key={l} level={l} />)}
          <Badge tone="teal">teal</Badge><Badge tone="gold">gold</Badge><Badge tone="success">success</Badge><Badge tone="danger">danger</Badge>
        </div>
      </section>

      <section className="space-y-3">
        <Eyebrow>Surfaces</Eyebrow>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="p-4"><p className="text-sm">card-surface</p></Card>
          <GlassCard className="p-4"><p className="text-sm">glass</p></GlassCard>
          <div className="rounded-xl card-surface p-4 flex gap-4"><Stat label="Points" value="1,840" accent /><Stat label="Rating" value="4.4★" /></div>
        </div>
      </section>

      <section className="space-y-3">
        <Eyebrow>Controls</Eyebrow>
        <div className="flex flex-wrap items-center gap-4">
          <SegmentedControl value={seg} onChange={setSeg} options={[{ value: "a", label: "All" }, { value: "b", label: "Open" }]} />
          <CountRing filled={3} total={4} />
          <CountRing filled={4} total={4} />
          <Button size="sm" onClick={() => push("Toast looks good ✓", "success")}>Fire toast</Button>
          <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>Open sheet</Button>
        </div>
      </section>

      <section className="space-y-3">
        <Eyebrow>Avatars · skeleton · empty</Eyebrow>
        <div className="flex items-center gap-3">
          <Avatar src="https://i.pravatar.cc/80?img=12" alt="a" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Card><EmptyState title="Nothing here yet" hint="An empty state example." /></Card>
      </section>

      <Sheet open={open} onClose={() => setOpen(false)} title="Sheet preview">
        <p className="text-sm text-muted">Bottom sheet on mobile, dialog on desktop. Esc to close.</p>
        <Button full className="mt-4" onClick={() => setOpen(false)}>Done</Button>
      </Sheet>
      <Toaster />
    </div>
  );
}
