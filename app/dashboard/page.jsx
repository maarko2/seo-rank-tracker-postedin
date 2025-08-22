"use client";
import { useEffect, useState, useMemo } from "react";
import { getData } from "../../lib/api";
import StatCard from "../../components/StatCard";
import Filter from "../../components/Filter";
import TrendChart from "../../components/TrendChart";
import SelectKeywords from "../../components/SelectKeywords";

export default function DashboardPage() {
	const [data, setData] = useState(null);
	const [filterText, setFilterText] = useState("");
	const [selectedKeywords, setSelectedKeywords] = useState([]);
	const mainDomain = useMemo(() => data?.domains?.[0] || 'tu-sitio.cl', [data]);

	useEffect(() => { getData().then(setData); }, []);
	useEffect(() => {
		if (data && selectedKeywords.length === 0) {
			setSelectedKeywords(data.keywords.slice(0,2).map(k=>k.keyword));
		}
	}, [data, selectedKeywords.length]);

	const chartData = useMemo(() => {
		if (!data || !selectedKeywords.length) return [];
		const map = Object.fromEntries(selectedKeywords.map(kw => {
			const row = data.keywords.find(k=>k.keyword===kw);
			return [kw, row ? row.history : []];
		}));
		const sample = map[selectedKeywords[0]] || [];
		return sample.map((h, idx) => {
			const o = { date: h.date };
			selectedKeywords.forEach(kw => { const hist = map[kw]; if (hist && hist[idx]) o[kw] = hist[idx][mainDomain]; });
			return o;
		});
	}, [data, selectedKeywords, mainDomain]);

	const simplified = (data?.keywords || [])
		.filter(k => !filterText || k.keyword.toLowerCase().includes(filterText.toLowerCase()))
		.map(k => {
			const entry = k.entries.find(e => e.domain === mainDomain) || {}; 
			return { keyword: k.keyword, position: entry.position, delta: entry.delta, lastChecked: k.lastChecked };
		});

	const firstKeyword = data?.keywords?.[0] || {};

	const loading = !data;
	return (
		<div className="space-y-8">
			<header className="space-y-1">
				<h1 className="text-3xl font-bold text-slate-100">Dashboard • {mainDomain}</h1>
				<p className="text-slate-400 text-sm md:text-base">Resumen detallado del rendimiento de tu sitio web</p>
			</header>
			{loading && (
				<div className="p-8 text-slate-400">Cargando...</div>
			)}
			{!loading && (
			<>
			<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
				<StatCard label="Total KW" value={data.kpis.total} />
				<StatCard label="Promedio" value={data.kpis.avg} />
				<StatCard label="Top 3" value={data.kpis.top3} />
				<StatCard label="Top 10" value={data.kpis.top10} />
				<StatCard label="Top 50" value={data.kpis.top50} />
				<StatCard label="Actualizado" value={firstKeyword.lastChecked} />
			</div>

			<div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow">
				<h2 className="text-sm font-semibold text-slate-300 mb-3">Historial de posiciones</h2>
				<div className="flex gap-6">
					<SelectKeywords keywords={data.keywords.map(k=>k.keyword)} selected={selectedKeywords} onChange={setSelectedKeywords} />
					<div className="flex-1">
						<TrendChart data={chartData} domains={selectedKeywords} />
					</div>
				</div>
			</div>

			<Filter onFilterChange={setFilterText} />

			<div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow">
				<div className="flex items-center justify-between mb-3">
					<h2 className="text-sm font-semibold text-slate-300">Keywords ({simplified.length})</h2>
					{filterText && <span className="text-xs text-slate-500">Filtro: "{filterText}"</span>}
				</div>
				<table className="w-full text-sm">
					<thead>
						<tr className="text-slate-400 text-xs border-b border-slate-800">
							<th className="py-1 pr-2 text-left font-medium">Keyword</th>
							<th className="py-1 px-2 text-right font-medium">Pos</th>
							<th className="py-1 pl-2 text-right font-medium">Δ</th>
							<th className="py-1 pl-2 text-right font-medium">Última</th>
						</tr>
					</thead>
					<tbody>
						{simplified.map(r => (
							<tr key={r.keyword} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/40">
								<td className="py-1 pr-2 max-w-[220px] truncate" title={r.keyword}>{r.keyword}</td>
								<td className="py-1 px-2 text-right font-semibold text-slate-100">{r.position}</td>
								<td className={`py-1 pl-2 text-right text-xs font-medium ${r.delta > 0 ? 'text-green-400' : r.delta < 0 ? 'text-red-400' : 'text-slate-500'}`}>{r.delta > 0 ? '+' : ''}{r.delta}</td>
								<td className="py-1 pl-2 text-right text-slate-400 text-xs">{r.lastChecked}</td>
							</tr>
						))}
						{!simplified.length && (
							<tr>
								<td colSpan={4} className="py-4 text-center text-slate-500">Sin resultados</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</>
		)}
		</div>
	);
}

