"use client";
import { useEffect, useMemo, useState } from "react";
import Header from "../../components/Header";
import { getData } from "../../lib/api";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
function ccToTwemojiUrl(cc) {
  if (!cc) return '';
  try {
    const codePoints = cc
      .toUpperCase()
      .split('')
      .map(c => 127397 + c.charCodeAt(0))
      .map(cp => cp.toString(16))
      .join('-');
    return `https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/${codePoints}.svg`;
  } catch {
    return '';
  }
}

export default function Graphs() {
  const [data, setData] = useState(null);
  const [period, setPeriod] = useState("day");
  const [activeMetrics, setActiveMetrics] = useState(["clicks","impressions","ctr","position"]);
  const [tab, setTab] = useState("consultas");

  const perfHistory = useMemo(() => {
    if (!data) return [];
    const baseDates = data.keywords[0]?.history?.map(h => h.date) ?? [];
    return baseDates.map((d, i) => {
      const clicks = 50 + (i*3) + (i%5)*7;
      const impressions = clicks * (10 + (i%4));
      const position = 3 + Math.sin(i/3) * 0.7;
      const ctr = +( (clicks / impressions) * 100 ).toFixed(2);
      return { date: d, clicks, impressions, ctr, position: +position.toFixed(2) };
    });
  }, [data]);

  useEffect(() => { getData().then(setData); }, []);

  const filteredHistory = useMemo(() => {
    if (!perfHistory.length) return [];
    const len = period === 'day' ? 1 : period === 'week' ? 7 : 28;
    return perfHistory.slice(-len);
  }, [perfHistory, period]);

  const metricsConfig = [
    { key: 'clicks', label: 'Clics totales', color: '#6366f1', formatter: v => v },
    { key: 'impressions', label: 'Impresiones totales', color: '#7e22ce', formatter: v => v.toLocaleString() },
    { key: 'ctr', label: 'CTR medio', color: '#0ea5e9', formatter: v => v + '%' },
    { key: 'position', label: 'Posición media', color: '#d97706', formatter: v => v }
  ];

  const toggleMetric = (k) => {
    setActiveMetrics(m => m.includes(k) ? m.filter(x => x !== k) : [...m, k]);
  };

  const latest = filteredHistory.at(-1) || perfHistory.at(-1) || {};

  const consultas = useMemo(() => {
    if (!data) return [];
    return data.keywords.map(k => {
      const perf = latest;
      return {
        keyword: k.keyword,
        clicks: Math.floor(Math.random()*80)+10,
        impressions: Math.floor(Math.random()*3000)+400,
        ctr: +(Math.random()*8+1).toFixed(2),
        position: +(Math.random()*8+1).toFixed(1)
      };
    });
  }, [data, latest]);

  const paises = useMemo(() => {
    return [
      { country: 'CL', clicks: 420, impressions: 8800, ctr: 4.7, position: 3.2 },
      { country: 'PE', clicks: 180, impressions: 4300, ctr: 4.1, position: 4.1 },
      { country: 'AR', clicks: 95, impressions: 2100, ctr: 3.9, position: 5.0 },
    ];
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
          <h2 className="text-xl font-semibold">Basic metrics</h2>
          <div className="flex items-center gap-2">
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <div className="inline-flex rounded-md overflow-hidden border border-slate-700">
            <button onClick={() => setPeriod("day")} className={`px-3 py-1.5 text-xs font-medium ${period==='day' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>24h</button>
            <button onClick={() => setPeriod("week")} className={`px-3 py-1.5 text-xs font-medium ${period==='week' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>7d</button>
            <button onClick={() => setPeriod("month")} className={`px-3 py-1.5 text-xs font-medium ${period==='month' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>28d</button>
          </div>
          <div className="flex-1" />
          <div className="flex gap-2 flex-wrap">
            {metricsConfig.map(m => {
              const on = activeMetrics.includes(m.key);
              const v = latest[m.key];
              return (
                <button key={m.key} onClick={() => toggleMetric(m.key)} className={`group relative text-left px-4 py-3 rounded-md border text-xs sm:text-sm font-medium transition-colors min-w-[110px] flex flex-col ${on ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-900 border-slate-800 text-slate-500 line-through'}`}> 
                  <span className="text-[10px] uppercase tracking-wide mb-1 flex items-center gap-1">
                    <span className="inline-block w-2 h-2 rounded-sm" style={{ background:m.color }} /> {m.label}
                  </span>
                  <span className="text-base font-semibold" style={{ color: m.color }}>{v !== undefined ? m.formatter(v) : '—'}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow">
           {(!data || filteredHistory.length === 0) ? (
             <div className="h-80 grid place-items-center text-gray-400">Cargando…</div>
           ) : (
             <div className="h-96">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={filteredHistory} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                   <CartesianGrid stroke="#2f3b4a" strokeDasharray="3 3" />
                   <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
                   <YAxis yAxisId="left" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
                   <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
                   <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8, color: '#f8fafc' }} />
                   {metricsConfig.map(m => {
                      const yAxis = m.key === 'position' ? 'right' : 'left';
                      if (!activeMetrics.includes(m.key)) return null;
                      return <Line key={m.key} type="monotone" dataKey={m.key} stroke={m.color} strokeWidth={2} dot={false} yAxisId={yAxis} />; 
                   })}
                 </LineChart>
               </ResponsiveContainer>
             </div>
           )}
         </div>
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-800">
            {['consultas','paises'].map(t => (
              <button key={t} onClick={() => setTab(t)} className={`px-3 py-2 text-sm -mb-px border-b-2 ${tab===t ? 'border-blue-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>{t === 'consultas' ? 'Consultas' : 'Países'}</button>
            ))}
          </div>
          {tab === 'consultas' && (
            <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded-xl">
              <table className="min-w-full text-sm">
                <thead className="text-xs text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">Query</th>
                    <th className="px-3 py-2 text-right font-medium">Clics</th>
                    <th className="px-3 py-2 text-right font-medium">Impresiones</th>
                    <th className="px-3 py-2 text-right font-medium">CTR</th>
                    <th className="px-3 py-2 text-right font-medium">Posición</th>
                  </tr>
                </thead>
                <tbody>
                  {consultas.map(q => (
                    <tr key={q.keyword} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/40">
                      <td className="px-3 py-2 max-w-[240px] truncate" title={q.keyword}>{q.keyword}</td>
                      <td className="px-3 py-2 text-right font-medium">{q.clicks}</td>
                      <td className="px-3 py-2 text-right">{q.impressions.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right text-blue-400">{q.ctr}%</td>
                      <td className="px-3 py-2 text-right">{q.position}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'paises' && (
            <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded-xl">
              <table className="min-w-full text-sm">
                <thead className="text-xs text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">País</th>
                    <th className="px-3 py-2 text-right font-medium">Clics</th>
                    <th className="px-3 py-2 text-right font-medium">Impresiones</th>
                    <th className="px-3 py-2 text-right font-medium">CTR</th>
                    <th className="px-3 py-2 text-right font-medium">Posición</th>
                  </tr>
                </thead>
                <tbody>
                  {paises.map(p => (
                    <tr key={p.country} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/40">
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <img
                            src={ccToTwemojiUrl(p.country)}
                            alt={`Bandera ${p.country}`}
                            className="w-5 h-5"
                            loading="lazy"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                          <span>{p.country}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2 text-right font-medium">{p.clicks}</td>
                      <td className="px-3 py-2 text-right">{p.impressions.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right text-blue-400">{p.ctr}%</td>
                      <td className="px-3 py-2 text-right">{p.position}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
