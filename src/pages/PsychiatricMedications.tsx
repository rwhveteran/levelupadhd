import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { medications } from "../data/medications";
import { getDisordersForMedication } from "../lib/crosslinks";

const CLASS_COLORS: Record<string, { border: string; badge: string }> = {
  "Stimulant":             { border: "border-amber-500/30",   badge: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  "SSRI":                  { border: "border-blue-500/30",    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  "SNRI":                  { border: "border-cyan-500/30",    badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
  "NDRI":                  { border: "border-sky-500/30",     badge: "bg-sky-500/10 text-sky-400 border-sky-500/20" },
  "NRI":                   { border: "border-teal-500/30",    badge: "bg-teal-500/10 text-teal-400 border-teal-500/20" },
  "NaSSA":                 { border: "border-teal-500/30",    badge: "bg-teal-500/10 text-teal-400 border-teal-500/20" },
  "Mood Stabilizer":       { border: "border-emerald-500/30", badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  "Atypical Antipsychotic":{ border: "border-rose-500/30",    badge: "bg-rose-500/10 text-rose-300 border-rose-500/20" },
  "Typical Antipsychotic": { border: "border-rose-700/30",    badge: "bg-rose-700/10 text-rose-400 border-rose-700/20" },
  "Benzodiazepine":        { border: "border-red-500/30",     badge: "bg-red-500/10 text-red-400 border-red-500/20" },
  "Azapirone":             { border: "border-blue-500/30",    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  "Alpha-2 Agonist":       { border: "border-zinc-500/30",    badge: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20" },
  "Alpha-1 Blocker":       { border: "border-zinc-500/30",    badge: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20" },
  "Opioid Antagonist":     { border: "border-orange-500/30",  badge: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
  "Opioid Partial Agonist":{ border: "border-orange-500/30",  badge: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
  "GABA/NMDA Modulator":   { border: "border-emerald-500/30", badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  "AChE Inhibitor":        { border: "border-blue-500/30",    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  "NMDA Antagonist":       { border: "border-cyan-500/30",    badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
  "Wakefulness Agent":     { border: "border-yellow-500/30",  badge: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
  "TCA":                   { border: "border-zinc-400/30",    badge: "bg-zinc-400/10 text-zinc-300 border-zinc-400/20" },
};

const ALL_CLASSES = ["All", ...Array.from(new Set(medications.map((m) => m.class)))];

function getColors(cls: string) {
  return CLASS_COLORS[cls] ?? { border: "border-blue-900/40", badge: "bg-zinc-700/20 text-zinc-400 border-zinc-700/30" };
}

function LinkedDisordersPanel({ medId, navigate }: { medId: string; navigate: ReturnType<typeof useNavigate> }) {
  const linked = getDisordersForMedication(medId);
  if (linked.length === 0) return <div className="text-zinc-600 text-sm">No linked disorders mapped</div>;
  return (
    <div className="space-y-1.5">
      {linked.map((d) => (
        <button
          key={d.id}
          onClick={(e) => { e.stopPropagation(); navigate(`/disorder/${d.id}`); }}
          className="block w-full text-left text-blue-400 hover:text-blue-200 text-sm transition-colors hover:underline"
        >
          → {d.name}
        </button>
      ))}
    </div>
  );
}

export default function PsychiatricMedications() {
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const ITEMS_PER_PAGE = 15;

  const filtered = medications.filter((m) => {
    const matchSearch =
      `${m.name} ${m.brand} ${m.class} ${m.uses.join(" ")} ${m.moa}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchClass = filterClass === "All" || m.class === filterClass;
    return matchSearch && matchClass;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleFilter = (cls: string) => { setFilterClass(cls); setPage(1); setOpenId(null); };
  const handleSearch = (val: string) => { setSearch(val); setPage(1); setOpenId(null); };

  return (
    <div className="min-h-screen bg-[#020b18] text-white">

      {/* TOP BAR */}
      <div className="sticky top-0 z-20 bg-[#020b18]/95 border-b border-blue-900/40 px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">Pharmacology Database</span>
            </div>
            <h1 className="text-2xl font-bold mt-1 tracking-tight">Psychiatric Medications A–Z</h1>
          </div>
          <div className="text-right">
            <div className="text-xs font-mono text-zinc-600">TOTAL_RECORDS</div>
            <div className="text-2xl font-bold font-mono text-blue-400">{medications.length}</div>
          </div>
        </div>

        <div className="relative mb-3">
          <input
            placeholder="Search by name, brand, class, MOA, or indication..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full bg-[#030d1e] border border-blue-900/60 rounded px-4 py-2.5 text-sm text-white placeholder-zinc-600 font-mono focus:outline-none focus:border-blue-500/60 transition-colors"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-700 font-mono">
            {filtered.length} results
          </div>
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {ALL_CLASSES.map((cls) => {
            const colors = getColors(cls);
            return (
              <button
                key={cls}
                onClick={() => handleFilter(cls)}
                className={`text-[11px] px-2.5 py-1 rounded font-mono transition-all border ${
                  filterClass === cls
                    ? `${colors.badge} ${colors.border}`
                    : "bg-white/5 text-zinc-500 border-white/10 hover:border-blue-500/30 hover:text-zinc-300"
                }`}
              >
                {cls}
              </button>
            );
          })}
        </div>
      </div>

      {/* STATS */}
      <div className="px-6 py-2.5 bg-[#030d1e] border-b border-blue-900/30">
        <div className="flex items-center gap-6 text-xs font-mono text-zinc-600">
          <span>SHOWING: <span className="text-blue-400">{paginated.length}</span></span>
          <span>FILTERED: <span className="text-blue-400">{filtered.length}</span></span>
          <span>PAGE: <span className="text-blue-400">{page}/{Math.max(1, totalPages)}</span></span>
          <span className="ml-auto">VA_FORMULARY: <span className="text-emerald-500/70">{medications.filter(m => m.vaAvailable).length}</span></span>
        </div>
      </div>

      {/* LIST */}
      <div className="px-6 py-6 space-y-2">
        {paginated.length === 0 ? (
          <div className="text-center py-20 text-zinc-600 font-mono">
            <div className="text-4xl mb-3">∅</div>
            <div>NO RECORDS MATCH QUERY</div>
          </div>
        ) : (
          paginated.map((med) => {
            const colors = getColors(med.class);
            const isOpen = openId === med.id;
            const linkedCount = getDisordersForMedication(med.id).length;

            return (
              <div
                key={med.id}
                className={`bg-[#030d1e] border ${colors.border} rounded overflow-hidden transition-colors`}
              >
                {/* HEADER ROW */}
                <div
                  onClick={() => setOpenId(isOpen ? null : med.id)}
                  className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-[#061528] transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="min-w-0">
                      <div className="font-semibold text-white tracking-wide">{med.name}</div>
                      <div className="text-xs text-zinc-500 font-mono">{med.brand}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-mono hidden sm:inline ${colors.badge}`}>
                      {med.class}
                    </span>
                    {med.schedule !== "Non-scheduled" && (
                      <span className="text-[10px] px-2 py-0.5 rounded border bg-red-500/10 text-red-400 border-red-500/20 font-mono hidden sm:inline">
                        {med.schedule}
                      </span>
                    )}
                    {med.vaAvailable && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                        VA
                      </span>
                    )}
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
                      {linkedCount} disorders
                    </span>
                    <span className="text-zinc-500 text-lg w-5 text-center">{isOpen ? "−" : "+"}</span>
                  </div>
                </div>

                {/* EXPANDED PANEL */}
                {isOpen && (
                  <div className="border-t border-blue-900/30 grid md:grid-cols-4 gap-0 divide-y md:divide-y-0 md:divide-x divide-blue-900/20">
                    <div className="p-4">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Mechanism</div>
                      <div className="text-xs text-zinc-300 leading-relaxed">{med.moa}</div>
                    </div>

                    <div className="p-4">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Indications</div>
                      <div className="space-y-1">
                        {med.uses.map((u) => (
                          <div key={u} className="text-xs text-zinc-300">• {u}</div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Clinical Notes</div>
                      <div className="text-xs text-zinc-300 leading-relaxed">{med.notes}</div>
                    </div>

                    <div className="p-4">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Linked Disorders</div>
                      <LinkedDisordersPanel medId={med.id} navigate={navigate} />
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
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
