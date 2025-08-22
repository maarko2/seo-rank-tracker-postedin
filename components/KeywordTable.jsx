"use client";

function LocationCell({ location }) {
	const parts = String(location || "").split(",");
	const city = parts[0]?.trim() || "-";
	const cc = parts[1]?.trim() || "";
	return <span className="text-sm text-gray-200">{city}{cc ? ", " + cc : ""}</span>;
}

export default function KeywordTable({ keywords = [], domains = [] }) {
	const hasRows = keywords && keywords.length > 0;
	return (
		<div className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md">
			<h2 className="text-lg font-bold mb-3">Tabla de Keywords</h2>
			<table className="min-w-full text-sm">
				<thead className="sticky top-0 z-10">
					<tr className="bg-slate-100 dark:bg-slate-800">
						<th className="p-3 text-left font-semibold">Keyword</th>
						<th className="p-3 text-left font-semibold">Ubicación</th>
						<th className="p-3 text-left font-semibold">Dispositivo</th>
						<th className="p-3 text-left font-semibold">Última revisión</th>
						{domains.map(dom => (
							<th key={dom} className="p-3 text-right font-semibold whitespace-nowrap">{dom}</th>
						))}
					</tr>
				</thead>
				<tbody className="divide-y">
					{!hasRows && (
						<tr>
							<td colSpan={4 + domains.length} className="p-6 text-center text-gray-400 dark:bg-slate-800">Sin resultados</td>
						</tr>
					)}
					{keywords.map(row => (
						<tr key={row.id} className="hover:bg-gray-800/50 transition-colors">
							<td className="p-3 font-medium whitespace-nowrap">{row.keyword}</td>
							<td className="p-3"><LocationCell location={row.location} /></td>
							<td className="p-3">{row.device}</td>
							<td className="p-3">{row.lastChecked}</td>
							{row.entries.map(e => (
								<td key={e.domain} className="p-3 text-right whitespace-nowrap">
									<span className="inline-flex items-center gap-2">
										<span className="font-bold">{e.position}</span>

									</span>
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
