import { useState } from "react";
import PageHero from "../public/components/PageHero";

export default function About() {
  return (
    <div className="bg-[#0c0c15] text-white min-h-screen">
      <PageHero title="ADHD Next-Generation Behavioral Intelligence Platform" />

      <div className="px-10 py-12">
        <div className="max-w-6xl mx-auto space-y-10">

          <div>
            <h1 className="text-3xl font-bold">
              A Good Thing — ADHD Behavioral Intelligence Engine
            </h1>

            <p className="text-gray-300 mt-3">
              A Next-Generation Behavioral Intelligence Platform for ADHD Assessment, Treatment, and Research Integration
            </p>

            <p className="text-blue-300 mt-2">
              Turn every thought into data, and every piece of data into better decisions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureBox
              title="Real-Time Behavioral Capture"
              text="Captures thoughts, behaviors, and disruptions continuously throughout the day"
            />

            <FeatureBox
              title="Pattern Detection Engine"
              text="Identifies behavioral patterns across time, context, and activity"
            />

            <FeatureBox
              title="Execution Intelligence"
              text="Converts thought patterns into structured actions and measurable outcomes"
            />
          </div>

          <Accordion
            title="Executive Summary"
            content={`Advancing ADHD Assessment and Treatment Through Real-Time Behavioral Intelligence

Leading research institutions consistently acknowledge that ADHD diagnosis remains dependent on behavioral observation, multi-source reporting, and clinical interpretation.

The system introduces continuous behavioral tracking, real-time pattern detection, and execution-based measurement to improve ecological validity and practical application.`}
          />

          <Accordion
            title="Introduction"
            content={`This system was developed and tested over two years within a HUD-VASH environment. It is based on continuous lived-use data, daily behavioral tracking, and repeated real-life application across hundreds of sessions.`}
          />

          <Accordion
            title="Virtual Caregiver Support System"
            content={`A structured daily support system that provides:

Real-time task guidance
Structured prompts to maintain focus
Immediate feedback on disengagement
Task breakdowns to reduce overwhelm

Daily workflow includes morning planning, real-time monitoring, intervention, and end-of-day summaries.`}
          />

          <Accordion
            title="Master Case Study"
            content={`User: Robert Hendrix

This system is based on a multi-year behavioral dataset capturing idea generation, execution breakdown, emotional intensity, and task completion patterns.

It provides a real-world behavioral model rather than theoretical analysis.`}
          />

          <Accordion
            title="Core Engine Algorithm"
            content={`Dynamic behavioral scores based on:

Idea Velocity
Scope Growth
Completion Stability
Sequencing Ability
Emotional Intensity
Execution Conversion

Drift is calculated based on task switching, unfinished work, and branching behavior.`}
          />

          <Accordion
            title="Product Strategy"
            content={`This platform is positioned as a behavioral intelligence support tool.

It does not diagnose conditions.
It enhances clinical care by providing continuous behavioral data between visits.`}
          />

          <Accordion
            title="Impact"
            content={`Transforms subjective reporting into measurable behavioral intelligence.

Enables:
- targeted intervention
- real-time correction
- measurable improvement over time`}
          />

        </div>
      </div>
    </div>
  );
}

function FeatureBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] p-6 rounded-xl shadow-md">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-200">{text}</p>
    </div>
  );
}

function Accordion({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-xl">
      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer px-6 py-4 flex justify-between items-center bg-[#12121f] rounded-xl"
      >
        <h3 className="font-semibold">{title}</h3>
        <span>{open ? "-" : "+"}</span>
      </div>

      {open && (
        <div className="px-6 py-4 text-gray-300 whitespace-pre-line">
          {content}
        </div>
      )}
    </div>
  );
}
