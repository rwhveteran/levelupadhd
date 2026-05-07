import MasterCaseLayout from "../../layouts/MasterCaseLayout";

export default function MasterCaseOverview() {
  return (
    <MasterCaseLayout
      title="Behavioral Intelligence Profile"
      subtitle="Real-world behavioral tracking, execution analysis, and pattern intelligence built across 2+ years."
    >

      <div className="grid grid-cols-3 gap-6 mb-10">

        {[
          { value: "35", label: "Behavioral Score", color: "text-red-400" },
          { value: "High", label: "Risk Level", color: "text-orange-400" },
          { value: "9/9", label: "Domains Impacted", color: "text-blue-400" },
          { value: "2+ Years", label: "Research Duration" },
          { value: "500+", label: "Tracked Sessions" },
          { value: "10,000+", label: "Data Points" },
          { value: "94%", label: "Pattern Accuracy" },
          { value: "135", label: "Markers Mapped" },
          { value: "9", label: "Behavioral Domains" },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-[#0f1f3a] border border-white/10 rounded-xl p-6 text-center"
          >
            <div className={`text-2xl font-bold ${item.color || "text-white"}`}>
              {item.value}
            </div>
            <div className="text-sm text-gray-400 mt-1">
              {item.label}
            </div>
          </div>
        ))}

      </div>

    </MasterCaseLayout>
  );
}