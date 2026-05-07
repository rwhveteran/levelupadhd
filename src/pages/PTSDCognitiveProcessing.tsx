import { useNavigate } from "react-router-dom";
import { Brain, BookOpen, PhoneCall, ArrowRight, Shield, AlertTriangle } from "lucide-react";

export default function PTSDCognitiveProcessing() {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <section className="max-w-6xl mx-auto px-6 py-12">

        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-teal-900/40 border border-teal-700/40 text-teal-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            <Brain size={13} />
            Veteran Mental Health
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4fd1c5] mb-3 leading-tight">
            PTSD Recovery Starts With Understanding
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base leading-relaxed">
            Learn how Cognitive Processing Therapy (CPT) helps veterans challenge trauma-based beliefs
            and regain control of their thoughts, emotions, and actions.
          </p>
        </div>

        <div className="relative w-full mb-10 rounded-2xl overflow-hidden shadow-2xl border border-white/5" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/Jqj5zDbkPxY"
            title="Cognitive Processing Therapy for PTSD"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div
            className="bg-[#0a2a2a] rounded-2xl p-6 shadow-lg border border-teal-800/30 hover:border-teal-600/50 hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
            onClick={() => navigate("/assessment")}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-teal-900/60 flex items-center justify-center flex-shrink-0">
                <Brain size={18} className="text-teal-400" />
              </div>
              <h3 className="text-lg font-semibold text-[#4fd1c5]">Start Assessment</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Identify symptoms, triggers, and behavioral patterns in real time using the platform's assessment engine.
            </p>
            <div className="flex items-center gap-2 text-teal-400 text-sm font-semibold group-hover:gap-3 transition-all">
              Begin Now <ArrowRight size={15} />
            </div>
          </div>

          <div className="bg-[#0a2a2a] rounded-2xl p-6 shadow-lg border border-teal-800/30 hover:border-teal-600/50 hover:-translate-y-1 transition-all duration-200 cursor-pointer group">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-teal-900/60 flex items-center justify-center flex-shrink-0">
                <BookOpen size={18} className="text-teal-400" />
              </div>
              <h3 className="text-lg font-semibold text-[#4fd1c5]">CPT Workbook</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Apply CPT techniques step-by-step with structured exercises designed for veterans in recovery.
            </p>
            <div className="flex items-center gap-2 text-teal-400 text-sm font-semibold group-hover:gap-3 transition-all">
              Get Workbook <ArrowRight size={15} />
            </div>
          </div>

          <div className="bg-[#1a0a0a] rounded-2xl p-6 shadow-lg border border-red-800/50 hover:border-red-600/70 hover:-translate-y-1 transition-all duration-200 group">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-red-900/50 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={18} className="text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-red-400">Need Immediate Help?</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              If you're in crisis or having thoughts of self-harm, reach out now. You are not alone.
            </p>
            <a
              href="tel:988"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors w-fit"
            >
              <PhoneCall size={15} />
              Call 988
            </a>
          </div>

        </div>

        <div className="bg-[#0a1f2a] rounded-2xl border border-white/5 p-8 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <Shield size={20} className="text-teal-400" />
            <h3 className="text-lg font-semibold text-white">What Is Cognitive Processing Therapy?</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-400 leading-relaxed">
            <div className="space-y-4">
              <p>
                Cognitive Processing Therapy (CPT) is a specific type of cognitive behavioral therapy that has been effective for treating PTSD in veterans. It focuses on how traumatic events are understood and how those beliefs affect daily life.
              </p>
              <p>
                CPT typically involves 12 sessions with a therapist, either individually or in a group setting. Sessions focus on identifying and challenging "stuck points" — unhelpful beliefs about why the trauma occurred and how it has affected you.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                Research consistently shows CPT to be one of the most effective treatments for PTSD. Veterans who complete the full course of CPT report significant reductions in PTSD symptoms, depression, and suicidal ideation.
              </p>
              <p>
                The VA and DoD both recommend CPT as a first-line treatment. It is available at all VA medical centers and Vet Centers across the country.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-4 mb-10">
          <button
            onClick={() => navigate("/ptsd-command-module")}
            className="px-6 py-3 border border-teal-700/50 text-teal-400 rounded-xl hover:bg-teal-900/40 hover:border-teal-500 transition-all text-sm font-semibold"
          >
            Combat Brain Framework
          </button>
          <button
            onClick={() => navigate("/va-program")}
            className="px-6 py-3 border border-gray-700/50 text-gray-300 rounded-xl hover:bg-gray-800/40 hover:border-gray-500 transition-all text-sm font-semibold"
          >
            VA Treatment Programs
          </button>
          <button
            onClick={() => navigate("/assessment")}
            className="px-6 py-3 border border-gray-700/50 text-gray-300 rounded-xl hover:bg-gray-800/40 hover:border-gray-500 transition-all text-sm font-semibold"
          >
            Take Assessment
          </button>
        </div>

        <p className="text-xs text-gray-600 text-center max-w-2xl mx-auto">
          This content is provided for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. If you are in crisis, call 988 or go to your nearest emergency room.
        </p>

      </section>
    </div>
  );
}
