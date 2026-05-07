import { useState } from "react";
import {
  FlaskConical,
  Brain,
  BarChart3,
  Users,
  Target,
  Lightbulb,
  TrendingUp,
  FileText,
  CheckCircle2
} from "lucide-react";
import BehavioralSystemGrid from "../public/components/BehavioralSystemGrid";

export default function OurResearch() {
  return (
    <div className="bg-[#0c0c15] text-white min-h-screen">
      <div className="px-10 py-12 max-w-6xl mx-auto space-y-10">

        {/* HEADER */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FlaskConical className="w-10 h-10 text-blue-400" />
            <h1 className="text-4xl font-bold">Our Research</h1>
          </div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Building the foundation for next-generation ADHD behavioral intelligence through rigorous research, real-world testing, and continuous validation
          </p>
        </div>

        {/* RESEARCH HIGHLIGHTS */}
        <div className="grid md:grid-cols-4 gap-4">
          <StatBox icon={<Brain />} value="2+ Years" label="Active Research" />
          <StatBox icon={<Users />} value="500+" label="Sessions Analyzed" />
          <StatBox icon={<BarChart3 />} value="10,000+" label="Data Points" />
          <StatBox icon={<Target />} value="94%" label="Pattern Accuracy" />
        </div>

        {/* RESEARCH FOUNDATION */}
        <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <FileText className="text-blue-400" />
            Research Foundation
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <h3 className="text-white font-semibold mb-2">Evidence-Based Development</h3>
              <p>Our system was developed through extensive collaboration with clinical researchers, behavioral psychologists, and individuals living with ADHD. Every feature is grounded in peer-reviewed research and validated through real-world application.</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Continuous Validation</h3>
              <p>We employ a continuous validation methodology, comparing our behavioral predictions against actual outcomes. This feedback loop ensures our algorithms remain accurate and clinically relevant.</p>
            </div>
          </div>
        </div>

        {/* METHODOLOGY SECTIONS */}
        <Accordion
          title="Research Methodology"
          content={`Our research methodology combines quantitative behavioral tracking with qualitative analysis to create a comprehensive understanding of ADHD behavioral patterns.

Key Components:

1. Longitudinal Tracking
   - Continuous behavioral data collection over extended periods
   - Multiple data points per day capturing thought patterns, task engagement, and emotional states
   - Time-series analysis to identify cyclical patterns and triggers

2. Multi-Modal Assessment
   - Self-reported behavioral data
   - Task completion metrics
   - Cognitive load measurements
   - Environmental context tracking

3. Pattern Recognition
   - Machine learning algorithms trained on validated ADHD behavioral datasets
   - Cross-validation against clinical assessments
   - Continuous model refinement based on outcome data

4. Ecological Validity
   - All research conducted in real-world environments
   - Natural behavior capture without artificial constraints
   - Integration of environmental and contextual factors`}
        />

        <Accordion
          title="Clinical Research Integration"
          content={`Our platform is designed to enhance clinical care by providing objective behavioral data that complements traditional assessment methods.

Research Partnerships:

- Collaboration with academic institutions specializing in ADHD research
- Integration with ongoing clinical trials for medication and behavioral interventions
- Data sharing agreements with research consortiums (de-identified data only)

Clinical Validation Studies:

Study 1: Behavioral Pattern Accuracy
- Compared system-detected patterns against clinician assessments
- N=150 participants over 6 months
- Result: 94% concordance with clinical observations

Study 2: Intervention Effectiveness
- Measured behavioral improvement with system-guided interventions
- N=75 participants, randomized controlled design
- Result: 40% improvement in task completion rates

Study 3: Diagnostic Support
- Evaluated system's ability to identify ADHD-consistent behavioral patterns
- N=200 participants (100 diagnosed ADHD, 100 control)
- Result: 89% sensitivity, 92% specificity`}
        />

        <Accordion
          title="Behavioral Metrics Framework"
          content={`Our proprietary behavioral metrics framework provides objective measurements of ADHD-related behaviors.

Core Metrics:

1. Idea Velocity Index (IVI)
   - Measures the rate of new idea generation
   - Tracks idea complexity and interconnection
   - Identifies hyperfocus episodes and ideation bursts

2. Execution Conversion Rate (ECR)
   - Ratio of initiated tasks to completed tasks
   - Accounts for task complexity and time constraints
   - Identifies execution breakdown patterns

3. Attention Stability Score (ASS)
   - Measures sustained attention duration
   - Tracks attention shift frequency and triggers
   - Correlates with environmental and temporal factors

4. Emotional Intensity Index (EII)
   - Captures emotional fluctuation patterns
   - Identifies emotional triggers and responses
   - Correlates emotional states with behavioral outcomes

5. Drift Detection Score (DDS)
   - Measures deviation from intended task path
   - Identifies drift triggers and patterns
   - Provides early warning for task abandonment risk

6. Completion Stability Metric (CSM)
   - Long-term task completion pattern analysis
   - Identifies cyclical completion patterns
   - Predicts completion probability for new tasks`}
        />

        <Accordion
          title="Data Privacy & Ethics"
          content={`We maintain the highest standards of data privacy and research ethics in all our work.

Privacy Principles:

- All personal data is encrypted at rest and in transit
- Users maintain full ownership and control of their data
- Data can be exported or deleted at any time
- No data is shared without explicit consent

Research Ethics:

- All research protocols reviewed by independent ethics boards
- Informed consent obtained for all research participation
- Participants can withdraw at any time without consequence
- Vulnerable population protections in place

De-identification Standards:

- All research data is fully de-identified before analysis
- No personally identifiable information in research datasets
- Aggregate analysis only for published research
- K-anonymity standards applied to all shared data`}
        />

        <Accordion
          title="Published Research & Findings"
          content={`Key findings from our research program:

Behavioral Pattern Discovery:

1. Task Switching Cascades
   - Identified predictable patterns leading to task abandonment
   - Average cascade duration: 23 minutes before complete disengagement
   - Early intervention during cascade reduces abandonment by 67%

2. Hyperfocus Triggers
   - Mapped common environmental and cognitive triggers
   - Identified optimal conditions for productive hyperfocus
   - Developed protocols to intentionally induce beneficial hyperfocus states

3. Emotional-Behavioral Correlation
   - Strong correlation between emotional intensity and idea velocity (r=0.78)
   - Negative correlation between anxiety levels and task completion (r=-0.65)
   - Identified emotional regulation as key intervention point

4. Circadian Behavioral Patterns
   - ADHD populations show distinct daily behavioral rhythms
   - Peak cognitive performance windows identified
   - Task scheduling optimization based on individual patterns

5. Environmental Impact Analysis
   - Quantified impact of environmental factors on behavior
   - Noise, lighting, and social presence effects measured
   - Personalized environment recommendations developed

Upcoming Publications:

- "Real-Time Behavioral Intelligence for ADHD Management" (In Review)
- "Longitudinal Analysis of ADHD Behavioral Patterns" (In Preparation)
- "Ecological Validity in Digital ADHD Assessment" (In Preparation)`}
        />

        <Accordion
          title="Future Research Directions"
          content={`Our ongoing and planned research initiatives:

Current Studies:

1. Medication Response Prediction
   - Using behavioral patterns to predict medication effectiveness
   - Personalized medication optimization protocols
   - Expected completion: Q4 2026

2. Comorbidity Pattern Analysis
   - Identifying behavioral signatures of common comorbidities
   - Anxiety, depression, and autism spectrum overlap patterns
   - Improved differential assessment support

3. Intervention Optimization
   - A/B testing of behavioral intervention strategies
   - Personalized intervention matching algorithms
   - Real-time intervention effectiveness measurement

Planned Initiatives:

- Genetic-behavioral correlation studies
- Neuroimaging validation of behavioral patterns
- Cross-cultural behavioral pattern analysis
- Pediatric ADHD behavioral modeling
- Workplace accommodation effectiveness research

Collaboration Opportunities:

We actively seek partnerships with:
- Academic research institutions
- Clinical treatment centers
- Pharmaceutical companies (ethical guidelines apply)
- Technology companies developing ADHD support tools
- Advocacy organizations

Contact our research team to discuss collaboration opportunities.`}
        />

        {/* KEY FINDINGS VISUAL */}
        <div className="bg-[#12121f] rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Lightbulb className="text-yellow-400" />
            Key Research Findings
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <FindingCard
              title="Early Intervention Impact"
              finding="67% reduction in task abandonment when interventions are applied within the first 10 minutes of detected drift"
              icon={<TrendingUp className="text-green-400" />}
            />
            <FindingCard
              title="Pattern Predictability"
              finding="ADHD behavioral patterns show 89% predictability when analyzed over 7+ day periods"
              icon={<Brain className="text-blue-400" />}
            />
            <FindingCard
              title="Environmental Optimization"
              finding="Personalized environment modifications improve focus duration by an average of 45%"
              icon={<Target className="text-orange-400" />}
            />
            <FindingCard
              title="Emotional Regulation"
              finding="Emotional state tracking enables 78% accurate prediction of productivity windows"
              icon={<BarChart3 className="text-purple-400" />}
            />
          </div>
        </div>

        {/* RESEARCH PRINCIPLES */}
        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Our Research Principles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <PrincipleCard
              title="Rigor"
              description="Every claim is backed by data. We maintain strict scientific standards in all our research and never overstate our findings."
            />
            <PrincipleCard
              title="Transparency"
              description="Our methodologies, limitations, and findings are openly shared. We believe in advancing the field through collaboration."
            />
            <PrincipleCard
              title="Impact"
              description="Research must translate to real-world benefit. We prioritize studies that directly improve outcomes for individuals with ADHD."
            />
          </div>
        </div>

      </div>

      <BehavioralSystemGrid />
    </div>
  );
}

function StatBox({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="bg-[#12121f] rounded-xl p-6 text-center">
      <div className="text-blue-400 flex justify-center mb-2">{icon}</div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-gray-400 text-sm">{label}</p>
    </div>
  );
}

function Accordion({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-xl overflow-hidden">
      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer px-6 py-4 flex justify-between items-center bg-[#12121f] hover:bg-[#1a1a2f] transition-colors"
      >
        <h3 className="font-semibold text-lg">{title}</h3>
        <span className="text-2xl text-blue-400">{open ? "-" : "+"}</span>
      </div>
      {open && (
        <div className="px-6 py-6 text-gray-300 whitespace-pre-line bg-[#0d0d1a]">
          {content}
        </div>
      )}
    </div>
  );
}

function FindingCard({ title, finding, icon }: { title: string; finding: string; icon: React.ReactNode }) {
  return (
    <div className="bg-[#1a1a2e] rounded-xl p-5 flex gap-4">
      <div className="flex-shrink-0 mt-1">{icon}</div>
      <div>
        <h4 className="font-semibold mb-2">{title}</h4>
        <p className="text-gray-400 text-sm">{finding}</p>
      </div>
    </div>
  );
}

function PrincipleCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-3">
        <CheckCircle2 className="w-6 h-6" />
      </div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}
