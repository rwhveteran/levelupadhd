import { ReactNode } from "react";
import ClientHeaderCompact from "../components/ClientHeaderCompact";
import { useClient } from "../contexts/ClientContext";

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function MasterCaseLayout({ title, subtitle, children }: Props) {
  const { client } = useClient();

  return (
    <div className="min-h-screen bg-[#050b1c] text-white">

      {/* COMPACT COMMAND HEADER */}
      <ClientHeaderCompact client={client} />

      {/* PAGE HEADER */}
      <div className="px-10 pt-6 pb-4">
        <div className="text-xs tracking-widest text-blue-300 mb-1">
          MASTER CASE STUDY
        </div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
      </div>

      {/* CONTENT */}
      <div className="px-10 pb-10">
        {children}
      </div>

    </div>
  );
}
