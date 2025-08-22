"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { getLineColor } from "../lib/utils";

export default function TrendChart({ data, domains }) {
	return (
		<div className="bg-white dark:bg-slate-800 p-2 rounded-xl shadow w-full">
			<ResponsiveContainer width="100%" height={220}>
				<LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
					<XAxis dataKey="date" tick={{ fontSize: 12 }} />
					<YAxis reversed domain={[1, 100]} tick={{ fontSize: 12 }} />
					<Tooltip />
					<Legend />
					{domains.map((dom, idx) => (
						<Line key={dom} type="monotone" dataKey={dom} stroke={getLineColor(idx)} strokeWidth={2} dot={false} />
					))}
				</LineChart>
			</ResponsiveContainer>
		</div>
	);
}
