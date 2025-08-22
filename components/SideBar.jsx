"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideBar() {
	const pathname = usePathname();
	const nav = [
		{ href: "/", label: "Resumen", icon: "📊" },
		{ href: "/graphs", label: "Gráficos", icon: "📈" },
		{ href: "/dashboard", label: "Dashboard", icon: "📋" }
	];
	return (
		<aside className="hidden md:flex md:flex-col w-60 shrink-0 bg-gray-900 border-r border-gray-800 min-h-screen sticky top-0">
			<div className="px-7 py-5 border-b border-gray-800">
				<div className="flex items-center gap-2 text-lg font-semibold">
					<div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-300 text-white">in</div>
					<span className="text-xl md:text-3xl">Postedin</span>
				</div>
			</div>
			<nav className="p-2">
				{nav.map(item => {
					const active = pathname === item.href;
					return (
						<Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm mb-1 border ${active ? 'bg-gray-800 border-gray-700 text-white' : 'border-transparent text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
							<span className="text-base">{item.icon}</span>
							<span className="text-base md:text-lg">{item.label}</span>
						</Link>
					);
				})}
			</nav>
		</aside>
	);
}
