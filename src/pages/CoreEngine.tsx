import { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp, Check, X, AlertTriangle, TrendingDown, Brain, Download, Activity, ArrowRight } from 'lucide-react';
import { searchMarkers, type MarkerCategory } from '../lib/coreMarkers';
import { analyzeMarks, type PatternResult, type EngineResult } from '../lib/patternEngine';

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

export default function CoreEngine() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedMarks, setSelectedMarks] = useState<string[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [showResults, setShowResults] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredCategories = useMemo(() => {
    return searchMarkers(search);
  }, [search]);

  const analysis = useMemo((): EngineResult | null => {
    if (selectedMarks.length === 0) return null;
    return analyzeMarks(selectedMarks);
  }, [selectedMarks]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const toggleMark = (mark: string) => {
    setSelectedMarks(prev =>
      prev.includes(mark)
        ? prev.filter(m => m !== mark)
        : [...prev, mark]
    );
  };

  const clearSelection = () => {
    setSelectedMarks([]);
    setShowResults(false);
  };

  const generatePDF = async () => {
    if (!resultsRef.current) return;
    setIsGenerating(true);
    try {
      const { jsPDF, html2canvas } = await loadPdfLibraries();
      const canvas = await html2canvas(resultsRef.current, {
        backgroundColor: '#0c0c15',
        scale: 2
      });
      const data = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(data);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(data, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('ADHD_Pattern_Analysis_Report.pdf');
    } catch (error) {
      console.error('PDF generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'severe': return 'text-red-400 bg-red-500/20';
      case 'high': return 'text-orange-400 bg-orange-500/20';
      case 'moderate': return 'text-yellow-400 bg-yellow-500/20';
      default: return 'text-green-400 bg-green-500/20';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-500/50 bg-red-500/10';
      case 'moderate': return 'border-yellow-500/50 bg-yellow-500/10';
      default: return 'border-blue-500/50 bg-blue-500/10';
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0c15] text-white p-8">
      <div className="max-w-6xl mx-auto">

        {/* LIVE COMMAND SYSTEM BANNER */}
        <button
          onClick={() => navigate('/vmdar')}
          className="w-full mb-8 flex items-center justify-between px-5 py-4 rounded-lg border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 hover:border-blue-500/50 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <Activity size={16} className="text-blue-400 group-hover:animate-pulse" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-blue-300 leading-tight">Live Command System</div>
              <div className="text-[11px] text-zinc-500 mt-0.5">Real-time telemetry — moving charts — ICU-style patient grid</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-blue-400 text-xs font-medium">
            <span>Open</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">ADHD Cross Reference Core Engine</h1>
          <p className="text-gray-400">
            This system maps behavioral patterns into measurable markers. Select markers that apply to you for pattern analysis.
          </p>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search behavior marks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
          />
        </div>

        {selectedMarks.length > 0 && (
          <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-blue-400 font-medium">
                {selectedMarks.length} marker{selectedMarks.length !== 1 ? 's' : ''} selected
              </span>
              <div className="flex gap-2">
                <button
                  onClick={clearSelection}
                  className="px-3 py-1 text-sm text-gray-400 hover:text-white transition"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowResults(true)}
                  className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition text-sm font-medium"
                >
                  Analyze Patterns
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedMarks.slice(0, 5).map(mark => (
                <span
                  key={mark}
                  className="px-2 py-1 bg-white/10 rounded text-xs text-gray-300 flex items-center gap-1"
                >
                  {mark.split(':')[0]}
                  <X
                    size={12}
                    className="cursor-pointer hover:text-red-400"
                    onClick={() => toggleMark(mark)}
                  />
                </span>
              ))}
              {selectedMarks.length > 5 && (
                <span className="px-2 py-1 text-xs text-gray-500">
                  +{selectedMarks.length - 5} more
                </span>
              )}
            </div>
          </div>
        )}

        {showResults && analysis && (
          <div ref={resultsRef} className="mb-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Pattern Analysis Results</h2>
              <div className="flex gap-2">
                <button
                  onClick={generatePDF}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition disabled:opacity-50"
                >
                  <Download size={16} />
                  {isGenerating ? 'Generating...' : 'Export PDF'}
                </button>
                <button
                  onClick={() => setShowResults(false)}
                  className="px-4 py-2 bg-white/10 text-gray-300 rounded-lg hover:bg-white/20 transition"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Brain className="text-blue-400" size={20} />
                  <span className="text-gray-400 text-sm">Behavioral Score</span>
                </div>
                <div className="text-4xl font-bold">{analysis.score}</div>
                <div className="text-xs text-gray-500 mt-1">out of 100</div>
              </div>

              <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <AlertTriangle className="text-yellow-400" size={20} />
                  <span className="text-gray-400 text-sm">Risk Level</span>
                </div>
                <div className={`text-2xl font-bold px-3 py-1 rounded inline-block ${getRiskColor(analysis.riskLevel)}`}>
                  {analysis.riskLevel.toUpperCase()}
                </div>
              </div>

              <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingDown className="text-red-400" size={20} />
                  <span className="text-gray-400 text-sm">Patterns Detected</span>
                </div>
                <div className="text-4xl font-bold">{analysis.patterns.length}</div>
              </div>
            </div>

            <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">Summary</h3>
              <p className="text-gray-300 leading-relaxed">{analysis.summary}</p>
            </div>

            {analysis.patterns.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Detected Patterns</h3>
                {analysis.patterns.map((pattern, idx) => (
                  <PatternCard key={idx} pattern={pattern} getSeverityColor={getSeverityColor} />
                ))}
              </div>
            )}

            <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">Selected Markers ({selectedMarks.length})</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {selectedMarks.map((mark, idx) => (
                  <div key={idx} className="text-sm text-gray-400 py-1 border-b border-white/5">
                    {mark}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {filteredCategories.map(category => (
            <CategoryAccordion
              key={category.id}
              category={category}
              isExpanded={expandedCategories.has(category.id)}
              onToggle={() => toggleCategory(category.id)}
              selectedMarks={selectedMarks}
              onMarkToggle={toggleMark}
            />
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No markers found matching "{search}"
          </div>
        )}
      </div>
    </div>
  );
}

interface CategoryAccordionProps {
  category: MarkerCategory;
  isExpanded: boolean;
  onToggle: () => void;
  selectedMarks: string[];
  onMarkToggle: (mark: string) => void;
}

function CategoryAccordion({ category, isExpanded, onToggle, selectedMarks, onMarkToggle }: CategoryAccordionProps) {
  const selectedCount = category.marks.filter(m => selectedMarks.includes(m)).length;

  return (
    <div className="bg-[#15151f] border border-white/10 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition"
      >
        <div className="text-left">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-white">{category.name}</h3>
            {selectedCount > 0 && (
              <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                {selectedCount} selected
              </span>
            )}
          </div>
          <p className="text-sm text-gray-400 mt-1">{category.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-500 text-sm">{category.marks.length} markers</span>
          {isExpanded ? (
            <ChevronUp className="text-gray-400" size={20} />
          ) : (
            <ChevronDown className="text-gray-400" size={20} />
          )}
        </div>
      </button>

      {isExpanded && (
        <div className="px-6 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {category.marks.map((mark, idx) => {
              const isSelected = selectedMarks.includes(mark);
              return (
                <button
                  key={idx}
                  onClick={() => onMarkToggle(mark)}
                  className={`p-3 rounded-lg text-left text-sm transition flex items-start gap-2 ${
                    isSelected
                      ? 'bg-blue-500/20 border border-blue-500/50 text-blue-300'
                      : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center flex-shrink-0 ${
                    isSelected ? 'bg-blue-500' : 'bg-white/10'
                  }`}>
                    {isSelected && <Check size={12} />}
                  </div>
                  <span>{mark}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface PatternCardProps {
  pattern: PatternResult;
  getSeverityColor: (severity: string) => string;
}

function PatternCard({ pattern, getSeverityColor }: PatternCardProps) {
  return (
    <div className={`p-4 rounded-lg border ${getSeverityColor(pattern.severity)}`}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-white">{pattern.pattern}</h4>
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
          pattern.severity === 'high' ? 'bg-red-500/20 text-red-400' :
          pattern.severity === 'moderate' ? 'bg-yellow-500/20 text-yellow-400' :
          'bg-blue-500/20 text-blue-400'
        }`}>
          {pattern.severity.toUpperCase()} ({pattern.count} matches)
        </span>
      </div>
      <p className="text-gray-400 text-sm">{pattern.description}</p>
    </div>
  );
}
