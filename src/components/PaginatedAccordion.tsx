import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Item {
  title: string;
  description?: string;
  value?: string | number;
  tags?: string[];
}

interface Category {
  title: string;
  items: Item[];
}

interface Props {
  data: Category[];
  itemsPerPage?: number;
}

export default function PaginatedAccordion({ data, itemsPerPage = 25 }: Props) {
  const [page, setPage] = useState(1);

  const flatItems = data.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, category: cat.title }))
  );

  const totalPages = Math.max(1, Math.ceil(flatItems.length / itemsPerPage));

  const currentItems = flatItems.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const grouped = currentItems.reduce<Record<string, (Item & { category: string })[]>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const startIndex = (page - 1) * itemsPerPage + 1;
  const endIndex = Math.min(page * itemsPerPage, flatItems.length);

  return (
    <div className="text-white">
      {/* PAGINATION HEADER */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#0a1628] border-b border-white/5 sticky top-0 z-10">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0d2040] text-sm font-mono text-blue-300 hover:bg-[#122a55] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          &laquo;&laquo;&laquo;
        </button>

        <div className="flex flex-col items-center gap-0.5">
          <span className="text-base font-bold font-mono tracking-wider text-white">
            &lt;&lt;&lt; Page {page} of {totalPages} &gt;&gt;&gt;
          </span>
          <span className="text-xs text-gray-500">
            {startIndex}–{endIndex} of {flatItems.length} items
          </span>
        </div>

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0d2040] text-sm font-mono text-blue-300 hover:bg-[#122a55] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          &raquo;&raquo;&raquo;
        </button>
      </div>

      {/* QUICK JUMP */}
      {totalPages > 5 && (
        <div className="flex items-center gap-2 px-6 py-2 bg-[#081220] border-b border-white/5 flex-wrap">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-7 h-7 rounded text-xs font-mono transition-all ${
                p === page
                  ? "bg-blue-600 text-white"
                  : "bg-[#0d2040] text-gray-400 hover:bg-[#122a55] hover:text-white"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* ACCORDION SECTIONS */}
      <div className="p-6 space-y-3">
        {Object.keys(grouped).map((category) => (
          <AccordionSection
            key={category}
            title={category}
            items={grouped[category]}
          />
        ))}
      </div>
    </div>
  );
}

function AccordionSection({ title, items }: { title: string; items: Item[] }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border border-white/8 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3.5 bg-[#0d1b34] hover:bg-[#112040] transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-sm font-semibold text-white tracking-wide">{title}</span>
          <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
            {items.length}
          </span>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-500 transition-transform duration-200 ${open ? "rotate-0" : "-rotate-90"}`}
        />
      </button>

      {open && (
        <div className="bg-[#081224] divide-y divide-white/5">
          {items.map((item, i) => (
            <div key={i} className="px-5 py-3 hover:bg-white/3 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white">{item.title}</div>
                  {item.description && (
                    <div className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                      {item.description}
                    </div>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex gap-1.5 mt-1.5 flex-wrap">
                      {item.tags.map((tag, ti) => (
                        <span
                          key={ti}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-blue-900/40 text-blue-300 border border-blue-800/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {item.value !== undefined && (
                  <div className="flex-shrink-0 text-sm font-mono text-blue-400 bg-blue-900/20 px-2.5 py-1 rounded-lg border border-blue-800/30">
                    {item.value}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
