export default function SystemFeatures() {
  return (
    <div className="w-full px-6 py-16 bg-gradient-to-b from-[#0b132b] to-[#071021]">

      <h2 className="text-3xl font-bold text-center text-teal-300 mb-12">
        What This System Does for Veterans
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="relative bg-[#102c45] rounded-2xl p-8 overflow-hidden group border border-cyan-900/30">
          <div className="absolute inset-0 bg-teal-900/30 opacity-0 group-hover:opacity-100 transition duration-500"></div>

          <h3 className="text-xl font-semibold text-teal-300 mb-4">
            Record Intelligence Engine
          </h3>

          <p className="text-gray-300 text-sm leading-relaxed">
            Scans and analyzes thousands of medical records to extract real data — not assumptions.
            Every note is categorized, tracked, and quantified to reveal what treatment was actually
            provided, what was missing, and where care gaps exist.
          </p>

          <ul className="mt-6 text-xs text-gray-400 space-y-2">
            <li>• Total note tracking</li>
            <li>• Treatment vs no-treatment analysis</li>
            <li>• Follow-up and care planning detection</li>
            <li>• Housing + environmental impact tracking</li>
            <li>• Referral approvals vs denials</li>
          </ul>
        </div>

        <div className="relative bg-[#102c45] rounded-2xl p-8 overflow-hidden group border border-cyan-900/30">
          <div className="absolute inset-0 bg-teal-900/30 opacity-0 group-hover:opacity-100 transition duration-500"></div>

          <h3 className="text-xl font-semibold text-teal-300 mb-4">
            Pattern Detection Engine
          </h3>

          <p className="text-gray-300 text-sm leading-relaxed">
            Identifies patterns in how veterans are described across records — including labeling,
            behavioral narratives, and inconsistencies over time. Detects bias, repetition, and
            unsupported conclusions across the full record set.
          </p>

          <ul className="mt-6 text-xs text-gray-400 space-y-2">
            <li>• "Noncompliance" pattern tracking</li>
            <li>• No-show vs context analysis</li>
            <li>• Behavioral labeling detection</li>
            <li>• Contradiction mapping</li>
            <li>• Timeline-based pattern shifts</li>
          </ul>
        </div>

        <div className="relative bg-[#102c45] rounded-2xl p-8 overflow-hidden group border border-cyan-900/30">
          <div className="absolute inset-0 bg-teal-900/30 opacity-0 group-hover:opacity-100 transition duration-500"></div>

          <h3 className="text-xl font-semibold text-teal-300 mb-4">
            Veteran Response & Protection System
          </h3>

          <p className="text-gray-300 text-sm leading-relaxed">
            Every statement made about the veteran is challenged for accuracy. The system provides
            space for the veteran's response, validates claims against actual evidence, and flags
            unsupported or biased documentation.
          </p>

          <ul className="mt-6 text-xs text-gray-400 space-y-2">
            <li>• Side-by-side statement comparison</li>
            <li>• Evidence validation checks</li>
            <li>• Veteran response integration</li>
            <li>• Unsupported claim detection</li>
            <li>• Rights and standards violation flags</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
