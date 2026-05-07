import { useRef, useState } from "react";

const loadPdfLibraries = async () => {
  const [jspdfModule, html2canvasModule] = await Promise.all([
    import('jspdf'),
    import('html2canvas')
  ]);
  return {
    jsPDF: jspdfModule.jsPDF,
    html2canvas: html2canvasModule.default
  };
};

export default function LearnPage({ title }: { title?: string } = {}) {
  const pdfRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    const element = pdfRef.current;
    if (!element) return;

    setIsGenerating(true);
    try {
      const { jsPDF, html2canvas } = await loadPdfLibraries();
      const canvas = await html2canvas(element);
      const data = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(data);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(data, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("Behavioral_Intelligence_Report.pdf");
    } catch (error) {
      console.error('PDF generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#071a2f] text-white p-8">

      <div className="mb-8">
        <h1 className="text-4xl font-bold">{title ?? "Learn"}</h1>
        <p className="text-gray-400 mt-2">
          Understand your mind. Measure your behavior. Improve your execution.
        </p>

        <button
          onClick={generatePDF}
          disabled={isGenerating}
          className="mt-4 bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? "Generating..." : "Download Report (PDF)"}
        </button>
      </div>

      <div ref={pdfRef} className="space-y-8">

        <Section
          title="What ADHD Actually Is"
          content="ADHD is not a lack of intelligence or effort. It is a breakdown in executive function, including task initiation, sustained attention, working memory, and emotional regulation. The core issue is not knowing what to do—it is consistently doing it."
        />

        <Section
          title="Core Executive Functions"
          content="Executive function includes the ability to start tasks, stay focused, remember key information, regulate emotions, and complete what was started. ADHD disrupts these systems unevenly, meaning each person experiences different breakdown points."
        />

        <Section
          title="Why You Struggle to Follow Through"
          content="The issue is not motivation. It is cognitive overload, poor task structure, and environmental triggers. When tasks are not clearly defined or require sustained effort, the brain defaults to avoidance or distraction."
        />

        <Section
          title="Behavior Patterns"
          content="Your brain operates in patterns. Distraction is not random. It is triggered by context, emotion, fatigue, and task difficulty. Identifying patterns is the first step toward control."
        />

        <Section
          title="Distraction and Time Loss"
          content="Each distraction has a cost. It is not just the interruption, but the time required to return to focus. Over time, this creates significant loss in productivity and mental energy."
        />

        <Section
          title="Cognitive Load"
          content="Unfinished thoughts and tasks create mental clutter. This overload reduces clarity, increases stress, and weakens your ability to make decisions and execute tasks effectively."
        />

        <Section
          title="How to Take Control"
          content="Control begins with awareness. Capture thoughts, reduce task size, and remove friction. You do not need more discipline—you need better systems that reduce cognitive demand."
        />

        <Section
          title="System Thinking vs Willpower"
          content="Willpower is unreliable. Systems are consistent. When you design your environment and workflow correctly, behavior becomes easier and more automatic."
        />

        <Section
          title="Execution Gap"
          content="The gap between intention and action is the real problem. Closing that gap requires structured systems, immediate action triggers, and reduced decision fatigue."
        />

        <Section
          title="Progress Measurement"
          content="Improvement must be measured. Track completion rate, distraction frequency, time lost, and recovery speed. Without measurement, progress is assumed, not proven."
        />

        <Section
          title="Behavioral Intelligence"
          content="Behavioral intelligence is the ability to observe, measure, and adjust behavior in real time. This is what allows long-term improvement instead of temporary change."
        />

        <Section
          title="Long-Term Change"
          content="Sustainable improvement happens through small, consistent actions repeated over time. Not intensity, but consistency creates results."
        />

      </div>
    </div>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-blue-900/40 p-6 rounded-xl border border-blue-500/20">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-300 leading-relaxed">{content}</p>
    </div>
  );
}
