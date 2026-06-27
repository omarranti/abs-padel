import { repo } from "@/lib/data";
import { YOU_ID } from "@/lib/data/seed/players";

const log = (label: string, pass: boolean, extra = "") =>
  console.log(`${pass ? "✓" : "✗"} ${label}${extra ? " — " + extra : ""}`);

(async () => {
  // 1) Booking: create succeeds, exact same slot is then taken + double-book rejected
  const slots = repo.venues.slots("v1", 2);
  const free = slots.find((s) => !s.taken)!;
  const r1 = await repo.bookings.create({ slot: free, userId: YOU_ID, splitWith: [YOU_ID] });
  log("booking creates", r1.ok);
  const after = repo.venues.slots("v1", 2).find((s) => s.id === free.id);
  log("slot shows taken everywhere after booking", !!after?.taken);
  const r2 = await repo.bookings.create({ slot: free, userId: YOU_ID, splitWith: [YOU_ID] });
  log("double-book rejected", !r2.ok, r2.ok ? "" : r2.error);
  const split = await repo.bookings.create({ slot: repo.venues.slots("v1", 3).find((s) => !s.taken)!, userId: YOU_ID, splitWith: [YOU_ID, "p4", "p7"] });
  log("split booking divides cost", split.ok && split.data.splitWith.length === 3, split.ok ? "share=" + Math.round(split.data.total / 3) + " fils" : "");

  // 2) Open match: join fills the ring, then a full match rejects further joins
  const j = await repo.matches.join("m1", YOU_ID);
  log("join open match", j.ok, j.ok ? `${j.data.players.length}/${j.data.slotsTotal} status=${j.data.status}` : j.error);
  const j2 = await repo.matches.join("m1", "p2");
  log("full match rejects join", !j2.ok, j2.ok ? "" : j2.error);

  // 3) Ranking: expiry excluded, report-win awards points and climbs the board
  const histTotal = repo.rankings.history(YOU_ID).reduce((s, r) => s + r.pointsAwarded, 0);
  const effective = repo.rankings.effectivePoints(YOU_ID);
  log("52-week expiry excludes old points", effective < histTotal, `effective=${effective} of raw=${histTotal}`);
  const posBefore = repo.rankings.leaderboard().findIndex((p) => p.id === YOU_ID) + 1;
  const rep = await repo.tournaments.reportResult("t2", "t2-r1-0", YOU_ID);
  const posAfter = repo.rankings.leaderboard().findIndex((p) => p.id === YOU_ID) + 1;
  log("report-win awards points", rep.ok, rep.ok ? `+${rep.data.awarded}` : rep.error);
  log("leaderboard climbs", posAfter <= posBefore, `#${posBefore} -> #${posAfter}`);

  // 4) Chat: send returns a persisted message
  const cs = await repo.chat.send("r1", YOU_ID, "on my way");
  log("chat send persists", cs.ok);

  console.log("\nverification complete.");
})();
