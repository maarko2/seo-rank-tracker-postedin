"use client";

export default function Header() {
	return (
		<header className="bg-gray-800 text-white border border-gray-700 shadow p-6 rounded-xl mb-6">
			<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
				<div>
					<h1 className="text-2xl md:text-3xl font-bold text-white text-center md:text-left">Rank Tracker SEO - Postedin</h1>
					<p className="text-gray-300 mt-1 text-center md:text-left">Monitorea el posicionamiento de tus keywords y competidores en Google</p>
				</div>
			</div>
		</header>
	);
}
