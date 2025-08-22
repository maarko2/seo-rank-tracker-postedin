"use client";
import { useEffect, useState, useMemo } from "react";
import { getData } from "../lib/api";
import ComparativeChart from "./ComparativeChart";
import Competitors from "./Competitors";
import StatCard from "./StatCard";
import Filter from "./Filter";
import Header from "./Header";

export default function OverviewPage() {
  const [data, setData] = useState(null);
  const [dynamicDomains, setDynamicDomains] = useState([]); 
  const [filterText, setFilterText] = useState("");
  const mainDomain = useMemo(() => data?.domains?.[0] || 'tu-sitio.cl', [data]);
  const mergedDomains = useMemo(() => {
    const base = data?.domains || [];
    const extra = dynamicDomains.filter(d => !base.includes(d));
    return [...base, ...extra];
  }, [data, dynamicDomains]);

  useEffect(() => { getData().then(setData); }, []);
  if (!data) return <div className="p-8">Cargando...</div>;

  const firstKeyword = data.keywords[0];
  const history = firstKeyword?.history || [];

  const rowsForMain = data.keywords
    .filter(k => !filterText || k.keyword.toLowerCase().includes(filterText.toLowerCase()))
    .map(k => {
  const entry = k.entries.find(e => e.domain === mainDomain) || {}; 
      return { keyword: k.keyword, position: entry.position, delta: entry.delta };
    });

  return (
    <div className="space-y-8">
      <Header></Header>
      <Filter onFilterChange={setFilterText} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-slate-300 text-sm font-medium">Keyword principal</h2>
                <p className="text-lg font-semibold text-slate-100">{firstKeyword?.keyword}</p>
              </div>
              {(() => {
                const mainEntry = firstKeyword?.entries.find(e => e.domain === mainDomain) || {};
                return (
                  <div className="text-right">
                    <div className="text-3xl font-bold text-slate-100 leading-none">{mainEntry.position ?? '-'}</div>
                    <div className={`text-xs mt-1 ${mainEntry.delta > 0 ? 'text-green-400' : mainEntry.delta < 0 ? 'text-red-400' : 'text-slate-500'}`}>Posición {mainEntry.delta > 0 ? '+' : ''}{mainEntry.delta}</div>
                  </div>
                );
              })()}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center mt-4">
              <StatCard label="Total KW" value={data.kpis.total} />
              <StatCard label="Avg" value={data.kpis.avg} />
              <StatCard label="Top10" value={data.kpis.top10} />
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-300">Resumen Keywords ({mainDomain})</h3>
              {filterText && <span className="text-xs text-slate-500">Filtro: "{filterText}"</span>}
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 text-xs border-b border-slate-800">
                  <th className="py-1 pr-2 text-left font-medium">Keyword</th>
                  <th className="py-1 px-2 text-right font-medium">Pos</th>
                  <th className="py-1 pl-2 text-right font-medium">Δ</th>
                </tr>
              </thead>
              <tbody>
                {rowsForMain.map(r => (
                  <tr key={r.keyword} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/40">
                    <td className="py-1 pr-2 max-w-[140px] truncate" title={r.keyword}>{r.keyword}</td>
                    <td className="py-1 px-2 text-right font-semibold text-slate-100">{r.position}</td>
                    <td className={`py-1 pl-2 text-right text-xs font-medium ${r.delta > 0 ? 'text-green-400' : r.delta < 0 ? 'text-red-400' : 'text-slate-500'}`}>{r.delta > 0 ? '+' : ''}{r.delta}</td>
                  </tr>
                ))}
                {!rowsForMain.length && (
                  <tr>
                    <td colSpan={3} className="py-3 text-center text-slate-500 text-xs">Sin resultados</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="lg:col-span-2">
          <ComparativeChart history={history} domains={mergedDomains} highlight={mainDomain} />
          <div className="mt-6">
            <Competitors
              domains={mergedDomains}
              mainDomain={mainDomain}
              onChange={setDynamicDomains}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

