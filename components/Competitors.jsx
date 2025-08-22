"use client";
import { useState } from "react";

export default function Competitors({ domains = [], mainDomain, onChange }) {
  const [value, setValue] = useState("");

  const competitors = domains.filter(d => d !== mainDomain);

  const add = () => {
    const v = value.trim().toLowerCase();
    if (!v || v === mainDomain) return;
    if (domains.includes(v)) { setValue(""); return; }
    onChange?.([...domains, v]);
    setValue("");
  };

  const remove = (dom) => {
    const next = domains.filter(d => d !== dom);
    onChange?.(next);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-300">Competidores</h3>
        <span className="text-[10px] uppercase tracking-wide text-slate-500">{competitors.length} activos</span>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="agregar dominio (sin https)"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') add(); }}
          className="flex-1 bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          onClick={add}
          className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-md disabled:opacity-50"
          disabled={!value.trim()}
        >Añadir</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {competitors.map(dom => (
          <span key={dom} className="group inline-flex items-center gap-1 bg-slate-800/70 border border-slate-700 text-slate-300 text-xs px-2 py-1 rounded-full">
            {dom}
            <button onClick={() => remove(dom)} className="opacity-60 group-hover:opacity-100 hover:text-red-400" title="Eliminar">✕</button>
          </span>
        ))}
        {!competitors.length && <span className="text-xs text-slate-500">Sin competidores añadidos</span>}
      </div>
    </div>
  );
}
