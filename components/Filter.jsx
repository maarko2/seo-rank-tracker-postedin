"use client";
import { useState } from "react";

export default function Filter({ onFilterChange }) {
	const [query, setQuery] = useState("");


	return (
		<div className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md">
			<h2 className="text-xl font-bold mb-2">Filtrar por keyword</h2>
			<div className="flex gap-2">
				<input
					type="text"
					placeholder="Escriba una keyword"
					value={query}
					onChange={(e) => {
						const val = e.target.value;
						setQuery(val);
						onFilterChange?.(val);
					}}
					className="border rounded-lg p-2 flex-1 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white"
				/>
			</div>
		</div>
	);
}
