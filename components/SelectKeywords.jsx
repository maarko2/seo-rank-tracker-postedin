"use client";
import { useState, useEffect } from "react";
export default function SelectKeywords({ keywords = [], selected = [], onChange, max = 8 }) {
	const [local, setLocal] = useState(selected);
	useEffect(()=>{ setLocal(selected); },[selected]);
	const toggle = (kw) => {
		const next = local.includes(kw) ? local.filter(k=>k!==kw) : [...local, kw].slice(0,max);
		setLocal(next);
		onChange?.(next);
	};
	const all = () => { const next = keywords.slice(0,max); setLocal(next); onChange?.(next); };
	const none = () => { setLocal([]); onChange?.([]); };
	return (
		<div className="w-60 shrink-0 border border-slate-800 rounded-lg p-3 bg-slate-950/40 h-[260px] flex flex-col">
			<div className="flex items-center justify-between mb-2">
				<span className="text-xs font-medium text-slate-300">Keywords</span>
				<div className="flex gap-1">
					<button onClick={all} className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-300">Seleccionar todos</button>
					<button onClick={none} className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-300">Ninguno</button>
				</div>
			</div>
			<div className="overflow-y-auto text-xs space-y-1 pr-1 flex-1">
				{keywords.map(kw => {
					const on = local.includes(kw);
						return (
							<label key={kw} className={`flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md border ${on ? 'bg-slate-800 border-slate-700' : 'bg-slate-900/40 border-slate-800 hover:bg-slate-800/50'}`}>
								<input type="checkbox" className="accent-blue-600" checked={on} onChange={()=>toggle(kw)} />
								<span className="truncate" title={kw}>{kw}</span>
							</label>
						);
				})}
			</div>
			<div className="pt-2 text-[10px] text-slate-500 text-right">{local.length}/{Math.min(max, keywords.length)}</div>
		</div>
	);
}
