"use client";
import { useEffect, useState } from "react";
import Header from "./Header";
import StatCard from "./StatCard";
import Filter from "./Filter";
import TrendChart from "./TrendChart";
import KeywordTable from "./KeywordTable";
import { getData } from "../lib/api";

export default function MainPage() {
  const [data, setData] = useState(null);
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    getData().then(setData);
  }, []);

  if (!data) return <div className="p-8 text-center text-slate-500">Cargando datos...</div>;

  const filtered = filterText
    ? data.keywords.filter(k => k.keyword.toLowerCase().includes(filterText.toLowerCase()))
    : data.keywords;

  return (
    <div className="min-h-screen">
      <Header />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Keywords" value={data.kpis.total} />
        <StatCard label="Promedio posición" value={data.kpis.avg} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-3">
          <TrendChart data={data.keywords[0].history} domains={data.domains} />
        </div>
      </div>
      <div className="mb-6">
        <Filter onFilterChange={setFilterText} />
      </div>
      <KeywordTable keywords={filtered} domains={data.domains} />
    </div>
  );
}
