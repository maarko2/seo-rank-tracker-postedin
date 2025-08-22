export async function getData() {
  const res = await fetch('/api/data', { cache: 'no-store' });
  return res.json();
}