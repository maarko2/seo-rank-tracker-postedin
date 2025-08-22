export function synthHistory({ days = 14, base = 12, domains = ["tu-sitio.cl","competidor-a.cl","competidor-b.cl"], jitter = 5 }) {
  const today = new Date();
  return Array.from({ length: days }).map((_, i) => {
    const d = new Date(today); d.setDate(d.getDate() - (days - 1 - i));
    const date = d.toISOString().slice(0,10);
    const row = { date };
    domains.forEach((dom, idx) => {
      const trend = idx === 0 ? -Math.floor(i/4) : Math.floor(i/5) * (idx === 1 ? 1 : -1);
      const noise = Math.floor((Math.random() - 0.5) * 2 * jitter);
      row[dom] = Math.max(1, Math.min(90, base + trend + noise + idx*3));
    });
    return row;
  });
}

export function latestAndDelta(history, domain) {
  const n = history.length;
  if (!n) return { position: 100, delta: 0 };
  const cur = history[n-1][domain] ?? 100;
  const prev = history[n-2]?.[domain] ?? cur;
  return { position: cur, delta: prev - cur };
}
