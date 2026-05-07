import { Client } from "../contexts/ClientContext";

interface Props {
  client: Client;
}

const metricColor = (val: number) => {
  if (val >= 70) return "text-emerald-400";
  if (val >= 45) return "text-yellow-400";
  return "text-red-400";
};

const statusColor: Record<Client["status"], string> = {
  active: "bg-emerald-400",
  inactive: "bg-gray-400",
  critical: "bg-red-500",
};

export default function ClientHeaderCompact({ client }: Props) {
  return (
    <div className="w-full bg-[#0B1F3A] text-white px-6 py-3 border-b border-white/10 shadow-md">
      <div className="flex items-center justify-between gap-4">

        {/* LEFT — Identity */}
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`w-2 h-2 rounded-full flex-shrink-0 ${statusColor[client.status]}`}
          />
          <div className="flex flex-col leading-tight min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-widest text-blue-300 font-mono">
                {client.id}
              </span>
            </div>
            <span className="text-sm font-bold text-white truncate">
              {client.name}
            </span>
            <span className="text-[11px] text-gray-400 truncate">
              {client.age}y · {client.branch} · {client.diagnosis}
            </span>
          </div>
        </div>

        {/* CENTER — Metrics */}
        <div className="hidden md:flex items-center gap-6 flex-shrink-0">
          {[
            { label: "COG", val: client.metrics.cognitive },
            { label: "BEH", val: client.metrics.behavioral },
            { label: "EMO", val: client.metrics.emotional },
            { label: "EXE", val: client.metrics.executive },
          ].map((m) => (
            <div key={m.label} className="flex flex-col items-center">
              <span className={`text-sm font-bold ${metricColor(m.val)}`}>
                {m.val}
              </span>
              <span className="text-[10px] text-gray-500 tracking-wider">
                {m.label}
              </span>
            </div>
          ))}
        </div>

        {/* RIGHT — Meta */}
        <div className="flex flex-col items-end text-xs text-gray-400 flex-shrink-0">
          <span className="text-white text-[11px] font-medium">
            {client.provider}
          </span>
          <span>{client.facility}</span>
          <span>Last visit: {client.lastVisit}</span>
        </div>

      </div>
    </div>
  );
}
