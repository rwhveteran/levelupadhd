import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import CoreDashboard from "./pages/CoreDashboard";
import CoreEngine from "./pages/CoreEngine";
import EngineWeightSystem from "./pages/EngineWeightSystem";
import Markers from "./pages/Markers";
import BehaviorEngine from "./pages/BehaviorEngine";
import CoreFramework from "./pages/CoreFramework";
import MasterArchitecture from "./pages/MasterArchitecture";
import ADHDCoaching from "./pages/ADHDCoaching";
import ADHDResources from "./pages/ADHDResources";
import NeuroOne from "./pages/NeuroOne";
import NeuroTwo from "./pages/NeuroTwo";
import NeuroThree from "./pages/NeuroThree";
import About from "./pages/About";
import Hypothesis from "./pages/Hypothesis";
import InnovationValidation from "./pages/InnovationValidation";
import OurResearch from "./pages/OurResearch";
import Assessment from "./pages/Assessment";
import Learn from "./pages/Learn";
import Tracker from "./pages/Tracker";
import VAProgram from "./pages/VAProgram";
import Disorders61to100 from "./pages/Disorders61to100";
import DisorderDetail from "./pages/DisorderDetail";
import DisorderEngine from "./pages/DisorderEngine";
import DisorderDirectory from "./pages/DisorderDirectory";
import PsychiatricMedications from "./pages/PsychiatricMedications";
import TherapiesAndMeds from "./pages/TherapiesAndMeds";
import VMDAR from "./pages/VMDAR";
import PTSDCommandModule from "./pages/PTSDCommandModule";
import PTSDCognitiveProcessing from "./pages/PTSDCognitiveProcessing";
import ADHDDailyMaintenance from "./pages/ADHDDailyMaintenance";
import Instructions from "./pages/Instructions";
import PatientFindingsReport from "./pages/PatientFindingsReport";
import NationalResources from "./pages/NationalResources";
import NationalPeerGroups from "./pages/NationalPeerGroups";
import TreatmentPrograms from "./pages/TreatmentPrograms";
import LearningNeuroscience from "./pages/learning-adhd/Neuroscience";
import ADHDNeuroscienceLearning from "./pages/learning-adhd/ADHDNeuroscience";
import IntrusiveThoughts from "./pages/learning-adhd/IntrusiveThoughts";
import VisualIdeaFlood from "./pages/learning-adhd/VisualIdeaFlood";
import LearningDailyMaintenance from "./pages/learning-adhd/DailyMaintenance";
import RescueProtocols from "./pages/learning-adhd/RescueProtocols";
import IntensityCategories from "./pages/learning-adhd/IntensityCategories";
import HundredThoughtPatterns from "./pages/learning-adhd/HundredThoughtPatterns";
import SymptomsPatterns from "./pages/learning-adhd/SymptomsPatterns";
import AssessmentsHub from "./pages/AssessmentsHub";
import CategoryPage from "./pages/CategoryPage";

import Overview from "./pages/master-case/Overview";
import CaseSummary from "./pages/master-case/CaseSummary";
import BehavioralProfile from "./pages/master-case/BehavioralProfile";
import EngineMetricsDashboard from "./pages/master-case/EngineMetricsDashboard";
import ThoughtPatternAnalysis from "./pages/master-case/ThoughtPatternAnalysis";
import EmotionalIntelligence from "./pages/master-case/EmotionalIntelligence";
import ResearchGapAuthority from "./pages/master-case/ResearchGapAuthority";
import SystemArchitecture from "./pages/master-case/SystemArchitecture";
import ProjectSystemModel from "./pages/master-case/ProjectSystemModel";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route element={<Layout />}>
          {/* HOME */}
          <Route path="/home" element={<Home />} />

          {/* PRIMARY */}
          <Route path="/about" element={<About />} />
          <Route path="/innovation-validation" element={<InnovationValidation />} />
          <Route path="/hypothesis" element={<Hypothesis />} />

          {/* CORE SYSTEM */}
          <Route path="/core-dashboard" element={<CoreDashboard />} />
          <Route path="/core-engine" element={<CoreEngine />} />
          <Route path="/core-framework" element={<CoreFramework />} />
          <Route path="/master-architecture" element={<MasterArchitecture />} />
          <Route path="/core-architecture" element={<EngineWeightSystem />} />
          <Route path="/markers" element={<Markers />} />
          <Route path="/behavior-engine" element={<BehaviorEngine />} />

          {/* MASTER CASE STUDY */}
          <Route path="/master-case" element={<Overview />} />
          <Route path="/master-case/summary" element={<CaseSummary />} />
          <Route path="/master-case/behavioral" element={<BehavioralProfile />} />
          <Route path="/master-case/dashboard" element={<EngineMetricsDashboard />} />
          <Route path="/master-case/thoughts" element={<ThoughtPatternAnalysis />} />
          <Route path="/master-case/emotional" element={<EmotionalIntelligence />} />
          <Route path="/master-case/research" element={<ResearchGapAuthority />} />
          <Route path="/master-case/architecture" element={<SystemArchitecture />} />
          <Route path="/master-case/model" element={<ProjectSystemModel />} />
          <Route path="/our-research" element={<OurResearch />} />

          {/* ADHD DAILY MAINTENANCE */}
          <Route path="/adhd-daily-maintenance" element={<ADHDDailyMaintenance />} />

          {/* INSTRUCTIONS */}
          <Route path="/instructions" element={<Instructions />} />
          <Route path="/patient-findings-report" element={<PatientFindingsReport />} />

          {/* ADHD TREATMENT */}
          <Route path="/adhd-coaching" element={<ADHDCoaching />} />
          <Route path="/adhd-resources" element={<ADHDResources />} />

          {/* NEUROSCIENCE */}
          <Route path="/neuro-1" element={<NeuroOne />} />
          <Route path="/neuro-2" element={<NeuroTwo />} />
          <Route path="/neuro-3" element={<NeuroThree />} />

          {/* ASSESSMENT */}
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/assessments" element={<AssessmentsHub />} />
          <Route path="/assessments/:name" element={<CategoryPage />} />

          {/* EVENT / BEHAVIOR LOG */}
          <Route path="/tracking-log" element={<Tracker />} />

          {/* KNOWLEDGE-BASE */}
          <Route path="/learn" element={<Learn />} />
          <Route path="/national-resources" element={<NationalResources />} />
          <Route path="/national-peer-groups" element={<NationalPeerGroups />} />
          <Route path="/treatment-programs" element={<TreatmentPrograms />} />

          {/* LEARNING ADHD */}
          <Route path="/learning/neuroscience" element={<LearningNeuroscience />} />
          <Route path="/learning/adhd-neuroscience" element={<ADHDNeuroscienceLearning />} />
          <Route path="/learning/intrusive-thoughts" element={<IntrusiveThoughts />} />
          <Route path="/learning/visual-idea-flood" element={<VisualIdeaFlood />} />
          <Route path="/learning/daily-maintenance" element={<LearningDailyMaintenance />} />
          <Route path="/learning/rescue-protocols" element={<RescueProtocols />} />
          <Route path="/learning/intensity-categories" element={<IntensityCategories />} />
          <Route path="/learning/100-thought-patterns" element={<HundredThoughtPatterns />} />
          <Route path="/learning/symptoms-patterns" element={<SymptomsPatterns />} />

          {/* VA PROGRAM */}
          <Route path="/va-program" element={<VAProgram />} />
          <Route path="/ptsd-command-module" element={<PTSDCommandModule />} />
          <Route path="/ptsd-command-module/family-guide" element={<PTSDCommandModule />} />
          <Route path="/ptsd-command-module/clinical" element={<PTSDCommandModule />} />
          <Route path="/neuroscience/ptsd-cognitive-processing" element={<PTSDCognitiveProcessing />} />

          {/* DISORDERS DATABASE */}
          <Route path="/disorders-61-100" element={<Disorders61to100 />} />
          <Route path="/disorder/:id" element={<DisorderDetail />} />
          <Route path="/disorder-engine" element={<DisorderEngine />} />
          <Route path="/vmdar" element={<VMDAR />} />
          <Route path="/patient-diagnosis" element={<VMDAR />} />
          <Route path="/disorders" element={<DisorderDirectory />} />
          <Route path="/psychiatric-medications" element={<PsychiatricMedications />} />
          <Route path="/therapies-and-meds" element={<TherapiesAndMeds />} />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/core-dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}
