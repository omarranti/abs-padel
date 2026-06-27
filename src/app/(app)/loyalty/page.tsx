"use client";
import { repo } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/stores/toast";
import { relativeTime } from "@/lib/format";
import { useT } from "@/stores/locale";

const rewards = [
  { label: "AED 50 court credit", pts: 500 },
  { label: "Free open match entry", pts: 750 },
  { label: "AED 100 court credit", pts: 900 },
  { label: "20% tournament discount", pts: 1200 },
  { label: "Padel gear voucher", pts: 2000 },
  { label: "Premium · 1 month", pts: 3000 },
];
const tiers = ["Bronze", "Silver", "Gold", "Platinum"];

export default function LoyaltyPage() {
  const { locale } = useT();
  const push = useToast((s) => s.push);
  const acct = repo.loyalty.get();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader eyebrow="Rewards" title="ABS points" />
      <div className="mb-6 rounded-2xl glass p-6 text-center">
        <p className="font-[family-name:var(--font-display)] text-4xl font-semibold text-teal tabular">{acct.balance.toLocaleString()}</p>
        <p className="text-sm text-muted">points available</p>
        <div className="mt-4 flex items-center justify-center gap-2">
          {tiers.map((tr) => (
            <span key={tr} className={`rounded-full px-3 py-1 text-xs ${tr === acct.tier ? "bg-gold/20 text-gold font-semibold" : "bg-white/5 text-faint"}`}>{tr}</span>
          ))}
        </div>
      </div>

      <h2 className="mb-3 font-medium">Redeem</h2>
      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {rewards.map((r) => {
          const can = acct.balance >= r.pts;
          return (
            <div key={r.label} className="flex items-center justify-between rounded-xl card-surface p-4">
              <div>
                <p className="text-sm font-medium">{r.label}</p>
                <p className="text-xs text-muted tabular">{r.pts.toLocaleString()} pts</p>
              </div>
              <Button size="sm" variant={can ? "primary" : "secondary"} disabled={!can} onClick={() => push("Reward redeemed 🎁", "success")}>{can ? "Redeem" : "Locked"}</Button>
            </div>
          );
        })}
      </div>

      <h2 className="mb-3 font-medium">Recent activity</h2>
      <div className="space-y-2">
        {acct.history.map((h) => (
          <div key={h.id} className="flex items-center justify-between rounded-xl card-surface p-3.5">
            <div><p className="text-sm">{h.label}</p><p className="text-xs text-faint">{relativeTime(h.at, locale)}</p></div>
            <span className="font-semibold text-success tabular">+{h.points}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
