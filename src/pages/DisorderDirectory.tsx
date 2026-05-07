import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { disorders } from "../data/disorders";

const CATEGORIES = ["All", ...Array.from(new Set(disorders.map((d) => d.category)))];
const PER_PAGE = 25;

function severityColor(severity: string) {
  if (severity.includes("Severe") && !severity.includes("Mild")) return "text-red-400 border-red-500/20 bg-red-500/5";
  if (severity.includes("Moderate-Severe")) return "text-orange-400 border-orange-500/20 bg-orange-500/5";
  if (severity.includes("Moderate")) return "text-amber-400 border-amber-500/20 bg-amber-500/5";
  return "text-emerald-400 border-emerald-500/20 bg-emerald-500/5";
}

function manageBar(val: number) {
  if (val >= 75) return "bg-emerald-500";
  if (val >= 55) return "bg-amber-500";
  return "bg-red-500";
}

export default function DisorderDirectory() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = disorders.filter((d) => {
    const matchCat = category === "All" || d.category === category;
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const current = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleCategory = (cat: string) => {
    setCategory(cat);
    setPage(1);
  };

  const handleSearch = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#020b18] text-white">

      {/* TOP BAR */}
      <div className="sticky top-0 z-20 bg-[#020b18]/95 border-b border-blue-900/40 px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Master Disorder Registry</span>
            </div>
            <h1 className="text-2xl font-bold mt-1 tracking-tight">
              Disorder Directory — 100 Entries
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs font-mono text-zinc-600">DSM RECORDS</div>
              <div className="text-2xl font-bold font-mono text-blue-400">{disorders.length}</div>
            </div>
            <button
              onClick={() => navigate("/disorder-engine")}
              className="text-xs text-white bg-blue-600 hover:bg-blue-700 border border-blue-500 px-3 py-1.5 rounded font-mono transition-colors"
            >
              COMMAND INTERFACE
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <div className="relative mb-3">
          <input
            placeholder="Search disorders or categories..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full bg-[#030d1e] border border-blue-900/60 rounded px-4 py-2.5 text-sm text-white placeholder-zinc-600 font-mono focus:outline-none focus:border-blue-500/60 transition-colors"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-700 font-mono">
            {filtered.length} results
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="flex gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`text-[11px] px-2.5 py-1 rounded font-mono transition-all border ${
                category === cat
                  ? "bg-blue-600 text-white border-blue-500"
                  : "bg-white/5 text-zinc-500 border-white/10 hover:border-blue-500/30 hover:text-zinc-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* STATS BAR */}
      <div className="px-6 py-2.5 bg-[#030d1e] border-b border-blue-900/30">
        <div className="flex items-center gap-6 text-xs font-mono text-zinc-600">
          <span>RECORDS: <span className="text-blue-400">{filtered.length}</span></span>
          <span>PAGE: <span className="text-blue-400">{page}/{Math.max(1, totalPages)}</span></span>
          <span>SHOWING: <span className="text-blue-400">{current.length}</span></span>
          <span className="ml-auto">VA_PRIORITY: <span className="text-amber-500/70">{disorders.filter(d => d.vaFlag).length}</span></span>
        </div>
      </div>

      {/* TABLE */}
      <div className="px-6 py-5">
        <div className="bg-[#030d1e] border border-blue-900/40 rounded overflow-hidden">
          {/* TABLE HEADER */}
          <div className="grid grid-cols-12 gap-4 px-4 py-2.5 border-b border-blue-900/40 bg-[#020b18]">
            <div className="col-span-1 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">ID</div>
            <div className="col-span-4 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Disorder</div>
            <div className="col-span-3 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Category</div>
            <div className="col-span-2 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Severity</div>
            <div className="col-span-2 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Manageable</div>
          </div>

          {/* ROWS */}
          {current.length === 0 ? (
            <div className="text-center py-16 text-zinc-600 font-mono">
              <div className="text-3xl mb-2">∅</div>
              <div>NO RECORDS MATCH QUERY</div>
            </div>
          ) : (
            current.map((d) => {
              const sc = severityColor(d.severity);
              const barColor = manageBar(d.manageability);
              return (
                <div
                  key={d.id}
                  className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-blue-900/20 hover:bg-[#061528] transition-colors group cursor-pointer"
                  onClick={() => navigate(`/disorder/${d.id}`)}
                >
                  <div className="col-span-1 text-xs font-mono text-zinc-600">{String(d.id).padStart(3, "0")}</div>

                  <div className="col-span-4 flex items-center gap-2">
                    <span className="text-sm text-zinc-200 group-hover:text-white transition-colors leading-snug">
                      {d.name}
                    </span>
                    {d.vaFlag && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono shrink-0">VA</span>
                    )}
                  </div>

                  <div className="col-span-3 flex items-center">
                    <span className="text-xs text-zinc-500 font-mono">{d.category}</span>
                  </div>

                  <div className="col-span-2 flex items-center">
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-mono ${sc}`}>
                      {d.severity}
                    </span>
                  </div>

                  <div className="col-span-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor} transition-all`}
                        style={{ width: `${d.manageability}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-zinc-400 w-8 text-right">{d.manageability}%</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="px-6 pb-8">
          <div className="flex items-center justify-between bg-[#030d1e] border border-blue-900/40 rounded px-5 py-4">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border border-blue-900/60 text-blue-500 hover:border-blue-500 hover:text-blue-300 disabled:opacity-20 disabled:cursor-not-allowed text-xs font-mono transition-all rounded"
            >
              &laquo; PREV
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded text-xs font-mono transition-all ${
                    p === page
                      ? "bg-blue-600 text-white border border-blue-500"
                      : "border border-blue-900/60 text-zinc-500 hover:border-blue-500/60 hover:text-white"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 border border-blue-900/60 text-blue-500 hover:border-blue-500 hover:text-blue-300 disabled:opacity-20 disabled:cursor-not-allowed text-xs font-mono transition-all rounded"
            >
              NEXT &raquo;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
