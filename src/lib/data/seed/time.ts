/** Build ISO timestamps whose Asia/Dubai wall-clock is the given hour/min. */
function dubaiYMD(dayOffset = 0) {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit",
  });
  const base = new Date(Date.now() + dayOffset * 86400000);
  const [y, m, d] = fmt.format(base).split("-").map(Number);
  return { y, m, d };
}

/** Dubai is UTC+4 (no DST). */
export function dubaiISO(dayOffset: number, hour: number, min = 0): string {
  const { y, m, d } = dubaiYMD(dayOffset);
  return new Date(Date.UTC(y, m - 1, d, hour - 4, min)).toISOString();
}

export function weeksAgoISO(weeks: number): string {
  return new Date(Date.now() - weeks * 7 * 86400000).toISOString();
}

export function plus52Weeks(iso: string): string {
  return new Date(new Date(iso).getTime() + 52 * 7 * 86400000).toISOString();
}
