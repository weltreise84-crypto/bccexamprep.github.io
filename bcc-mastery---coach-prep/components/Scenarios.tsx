
import React, { useState, useEffect } from 'react';
import { generateScenario } from '../services/geminiService';
import { EXAM_LIBRARY } from '../constants';
import { CoachingScenario, BCC_CATEGORIES } from '../types';
import { 
  FileText, 
  Lightbulb, 
  Trophy, 
  RefreshCw, 
  ChevronRight, 
  Brain,
  MessageSquareQuote,
  Loader2,
  AlertCircle,
  Library,
  Sparkles,
  Scale
} from 'lucide-react';

const Scenarios: React.FC = () => {
  const [scenario, setScenario] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'case' | 'resolution'>('case');
  const [mode, setMode] = useState<'ai' | 'library'>('library');
  const [selectedCategory, setSelectedCategory] = useState(BCC_CATEGORIES[3]); 
  const [libraryIdx, setLibraryIdx] = useState(0);

  const loadAI = async () => {
    setLoading(true);
    setView('case');
    try {
      const newScenario = await generateScenario(selectedCategory);
      setScenario(newScenario);
    } catch (error) {
      console.error("Failed to load scenario", error);
    } finally {
      setLoading(false);
    }
  };

  const loadFromLibrary = () => {
    setView('case');
    const questions = EXAM_LIBRARY.filter(q => q.category === selectedCategory);
    if (questions.length > 0) {
      const q = questions[libraryIdx % questions.length];
      setScenario({
        title: `Vignette Analysis ${q.id}`,
        vignette: q.text,
        expertResolution: q.explanation,
        keyCompetencies: [q.category],
        category: q.category
      });
    }
  };

  useEffect(() => {
    if (mode === 'ai') loadAI();
    else loadFromLibrary();
  }, [mode, selectedCategory, libraryIdx]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Mode Toggle & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex bg-gray-100 p-1.5 rounded-2xl w-fit">
          <button 
            onClick={() => setMode('library')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'library' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Library size={16} /> Ethics Library
          </button>
          <button 
            onClick={() => setMode('ai')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'ai' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Sparkles size={16} /> AI Simulator
          </button>
        </div>

        <div className="flex items-center gap-3">
          <select 
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setLibraryIdx(0);
            }}
            className="text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-700"
          >
            {BCC_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {mode === 'library' ? (
             <button 
             onClick={() => setLibraryIdx(prev => prev + 1)}
             className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-md"
           >
             Next Case <ChevronRight size={16} />
           </button>
          ) : (
            <button 
              onClick={loadAI}
              disabled={loading}
              className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors disabled:opacity-50 border border-blue-100"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="h-96 flex flex-col items-center justify-center bg-white rounded-3xl border border-gray-100 shadow-sm">
          <Loader2 size={48} className="text-blue-200 animate-spin mb-4" />
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Generating clinical scenario...</p>
        </div>
      ) : scenario ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-500 relative">
              <div className="absolute top-0 right-0 p-6">
                <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-600 rounded-full border border-orange-100">
                  <Scale size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Ethics Focus</span>
                </div>
              </div>

              <div className="p-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full uppercase tracking-widest">
                    Standard: {scenario.category}
                  </span>
                  <div className="flex gap-2">
                    <div className={`h-1.5 w-6 rounded-full ${view === 'case' ? 'bg-blue-600' : 'bg-gray-200'}`} />
                    <div className={`h-1.5 w-6 rounded-full ${view === 'resolution' ? 'bg-blue-600' : 'bg-gray-200'}`} />
                  </div>
                </div>

                {view === 'case' ? (
                  <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                    <h1 className="text-2xl font-bold text-gray-900 mb-8 leading-tight">{scenario.title}</h1>
                    <div className="relative">
                      <MessageSquareQuote size={48} className="absolute -left-8 -top-6 text-blue-50 opacity-50" />
                      <p className="text-gray-700 leading-relaxed text-xl font-medium pl-8 border-l-4 border-blue-100">
                        {scenario.vignette}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="flex items-center gap-3 text-green-600 mb-6">
                      <Trophy size={32} />
                      <h2 className="text-2xl font-bold">Expert Ethical Rationale</h2>
                    </div>
                    <div className="bg-green-50/40 p-10 rounded-3xl border border-green-100">
                      <p className="text-gray-800 leading-relaxed text-lg font-medium">
                        {scenario.expertResolution}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-gray-50/50 p-6 border-t border-gray-100 flex justify-between items-center">
                <button 
                  onClick={() => setView(view === 'case' ? 'resolution' : 'case')}
                  className="flex items-center gap-2 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all transform hover:-translate-y-1"
                >
                  {view === 'case' ? 'Evaluate Rationale' : 'Review Vignette'}
                  <ChevronRight size={20} />
                </button>
                <div className="hidden md:block text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Board Standard</p>
                  <p className="text-xs font-bold text-gray-600 italic">"First, Do No Harm"</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-4">
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Brain size={18} className="text-blue-500" />
                Study Checklist
              </h4>
              <ul className="space-y-4">
                {[
                  'Identify the primary client',
                  'Assess mandatory reporting',
                  'Verify scope of practice',
                  'Evaluate dual relationships'
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircleIcon size={12} className="text-blue-600" />
                    </div>
                    <span className="text-xs text-gray-600 font-medium leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-blue-800 p-6 rounded-3xl text-white shadow-xl">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Lightbulb className="text-yellow-300" />
                Ethics Insight
              </h3>
              <p className="text-sm text-blue-50 leading-relaxed font-medium">
                Standard 1.B: Conflicts of interest aren't just about money. Any relationship that compromises your objectivity must be disclosed and evaluated.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
           <AlertCircle size={48} className="mx-auto text-gray-200 mb-4" />
           <p className="text-gray-400 font-medium italic">Select a category to begin analysis.</p>
        </div>
      )}
    </div>
  );
};

const CheckCircleIcon: React.FC<{size?: number, className?: string}> = ({size = 16, className}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default Scenarios;
