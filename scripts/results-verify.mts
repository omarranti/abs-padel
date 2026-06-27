import { repo } from "@/lib/data";
import { YOU_ID } from "@/lib/data/seed/players";
const log=(l:string,p:boolean,e="")=>console.log(`${p?"✓":"✗"} ${l}${e?" — "+e:""}`);

const pend = repo.results.pendingFor(YOU_ID);
log("two results await your confirmation", pend.length===2, `${pend.length} pending`);
const subm = repo.results.submittedBy(YOU_ID);
log("one result you submitted is waiting", subm.length===1);
const histBefore = repo.results.history(YOU_ID).length;
log("past-due result auto-confirmed into history", histBefore>=2, `${histBefore} in history`);

const you = repo.players.get(YOU_ID)!;
const relBefore = you.peerRatingCount;
await repo.results.confirm(pend[0].id);
const relAfter = repo.players.get(YOU_ID)!.peerRatingCount;
log("confirm raises rated-match count (reliability)", relAfter>relBefore, `${relBefore} -> ${relAfter}`);
log("confirmed result leaves pending queue", repo.results.pendingFor(YOU_ID).length===1);

const s = await repo.results.submit({confirmerId:"p5",winnerSide:"submitter",score:"6-3 6-2",context:"Open match · Test"});
log("submit creates a pending awaiting opponent", s.ok && repo.results.submittedBy(YOU_ID).length===2);
console.log("\nresults engine verified.");
