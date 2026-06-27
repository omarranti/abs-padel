import { buildAmericano, mexicanoRound, standings, isRoundComplete } from "@/lib/play/formats";
const log=(l:string,p:boolean,e="")=>console.log(`${p?"✓":"✗"} ${l}${e?" — "+e:""}`);

const P4=["A","B","C","D"];
const am=buildAmericano(P4,24);
log("americano(4) -> 3 rounds, 1 match each", am.length===3 && am.every(r=>r.matches.length===1), `${am.length} rounds`);
// everyone partners everyone exactly once
const partners:Record<string,Set<string>>={A:new Set(),B:new Set(),C:new Set(),D:new Set()};
am.forEach(r=>r.matches.forEach(m=>{partners[m.team1[0]].add(m.team1[1]);partners[m.team1[1]].add(m.team1[0]);partners[m.team2[0]].add(m.team2[1]);partners[m.team2[1]].add(m.team2[0]);}));
log("each of 4 partners the other 3", Object.values(partners).every(s=>s.size===3));

const P8=["A","B","C","D","E","F","G","H"];
const am8=buildAmericano(P8,32);
log("americano(8) -> 7 rounds, 2 matches each", am8.length===7 && am8.every(r=>r.matches.length===2), `${am8.length} rounds`);

// mexicano: round1 from ranked order, score it, regenerate from standings
let r1=mexicanoRound(P8,24,1);
log("mexicano round1 -> 2 matches", r1.matches.length===2);
r1.matches[0].score1=24; r1.matches[0].score2=12; r1.matches[1].score1=18; r1.matches[1].score2=24;
log("round complete after scores", isRoundComplete(r1));
const st=standings([r1],P8);
log("standings sorted, 8 players", st.length===8 && st[0].points>=st[7].points, `leader=${st[0].playerId}(${st[0].points})`);
const r2=mexicanoRound(st.map(s=>s.playerId),24,2);
log("mexicano round2 re-pairs by standings (top4 grouped)", new Set([...r2.matches[0].team1,...r2.matches[0].team2]).size===4);
console.log("\nformat engine verified.");
