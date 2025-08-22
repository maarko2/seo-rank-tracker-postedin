export async function POST(req) {
  try {
    const body = await req.json();
    const q = body.q || body.query || "";
    const gl = body.gl || "cl";
    const hl = body.hl || "es";

    const serperRes = await fetch(process.env.SERPER_ENDPOINT || "https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": process.env.SERPER_API_KEY
      },
      body: JSON.stringify({ q, gl, hl })
    });

    if (!serperRes.ok) {
      const text = await serperRes.text();
      return new Response(JSON.stringify({ error: text }), { status: 500 });
    }

    const json = await serperRes.json();
    const organic = json.organic || [];

    const domains = Array.isArray(body.domains) ? body.domains : [];
    const entries = domains.map(domain => {
      const found = organic.find(item => {
        try { return new URL(item.link).hostname.includes(domain.replace(/^www\./, "")); }
        catch { return false; }
      });
      if (!found) return { domain, position: 100, url: null };
      return { domain, position: found.position ?? null, url: found.link, title: found.title ?? null };
    });

    const today = (new Date()).toISOString().slice(0,10);
    const historyPoint = { date: today, ...Object.fromEntries(entries.map(e => [e.domain, e.position])) };

    return new Response(JSON.stringify({ entries, organic, historyPoint }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
