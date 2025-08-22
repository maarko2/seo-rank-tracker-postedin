"use client";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from "recharts";
import { getLineColor } from "../lib/utils";

export default function ComparativeChart({ history = [], domains = [], highlight }) {
  const [active, setActive] = useState(domains);

  useEffect(() => {
    setActive(prev => {
  const set = new Set(prev);
  return domains.filter(d => set.has(d) || d === highlight);
    });
  }, [domains, highlight]);

  const toggle = (dom) => {
    setActive(a => a.includes(dom) ? a.filter(d => d !== dom) : [...a, dom]);
  };

  const colors = lineArray();

  function lineArray(){
    return Array.from({length: domains.length}, (_,i)=>getLineColor(i));
  }

  return (
    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-100">Evolución posiciones</h3>
        <div className="flex flex-wrap gap-2 text-xs">
          {domains.map((dom, idx) => {
            const on = active.includes(dom);
            return (
              <button
                key={dom}
                onClick={() => toggle(dom)}
                className={`px-2 py-1 rounded-md border flex items-center gap-1 transition-colors ${on ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-800/30 border-slate-700/50 text-slate-500 line-through'}`}
                title={on ? 'Ocultar' : 'Mostrar'}
              >
                <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: colors[idx] }} />
                {dom}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex-1 min-h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} stroke="#334155" />
            <YAxis reversed domain={[1, 100]} tick={{ fontSize: 11, fill: '#64748b' }} stroke="#334155" />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }} />
            <Legend wrapperStyle={{ color: '#94a3b8' }} />
            {domains.map((dom, idx) => (
              <Line
                key={dom}
                type="monotone"
                dataKey={dom}
                stroke={colors[idx]}
                strokeWidth={2}
                dot={false}
                hide={!active.includes(dom)}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
