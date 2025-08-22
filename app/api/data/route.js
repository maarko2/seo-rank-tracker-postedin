import { synthHistory, latestAndDelta } from "@/lib/fake";

export async function GET() {
  const domains = ["tu-sitio.cl", "competidor-a.cl", "competidor-b.cl"];

  const keywords = [
    { keyword: "hosting chile", location: "Santiago, CL", device: "Desktop", gl: "cl", hl: "es" },
    { keyword: "zapatos de cuero", location: "Santiago, CL", device: "Mobile", gl: "cl", hl: "es" },
    { keyword: "curso programación web", location: "Santiago, CL", device: "Desktop", gl: "cl", hl: "es" },
    { keyword: "curso programación", location: "Perú, PE", device: "Desktop", gl: "pe", hl: "es" }
  ];

  const rows = await Promise.all(keywords.map(async (k, idx) => {
    const history = synthHistory({ days: 14, base: 8 + idx*2, domains });


    const entries = domains.map(dom => {
      const { position, delta } = latestAndDelta(history, dom);
      return { domain: dom, position, delta, url: `https://${dom}/${k.keyword.replace(/\s+/g, "-")}` };
    });

    return { id: idx+1, ...k, lastChecked: history.at(-1).date, entries, history };
  }));

  const me = domains[0];
  const positions = rows.map(r => r.history.at(-1)[me]);
  const avg = Math.round(positions.reduce((a,b)=>a+b, 0) / positions.length);
  const top3 = positions.filter(p=>p <= 3).length;
  const top10 = positions.filter(p=>p <= 10).length;
  const top50 = positions.filter(p=>p <= 50).length;

  return new Response(JSON.stringify({ domains, keywords: rows, kpis: { total: rows.length, avg, top3, top10, top50 } }), {
    headers: { "Content-Type": "application/json" }
  });
}
