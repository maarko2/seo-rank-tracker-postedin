export const lineColors = [
	'#6366f1', '#10b981', '#f59e0b', '#ef4444', '#0ea5e9', '#a855f7', '#f472b6', '#22d3ee'
];

export function getLineColor(index) {
	return lineColors[index % lineColors.length];
}
