"use client";
export default function StatCard({ label, value, delta, highlight }) {
	return (
		<div className={`p-4 rounded-xl shadow bg-white dark:bg-slate-800 flex flex-col items-start ${highlight ? 'border-2 border-blue-500' : ''}`}>
			<span className="text-xs text-slate-500 mb-1">{label}</span>
			<span className="text-2xl font-bold text-slate-900 dark:text-white">{value}</span>
			{typeof delta === 'number' && (
				<span className={`text-xs mt-1 ${delta > 0 ? 'text-green-600' : delta < 0 ? 'text-red-600' : 'text-slate-400'}`}>
					{delta > 0 ? '+' : ''}{delta}
				</span>
			)}
		</div>
	);
}
