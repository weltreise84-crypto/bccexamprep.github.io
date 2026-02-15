
import React, { useState, useEffect } from 'react';
import { EXAM_LIBRARY } from '../constants';
import { Question } from '../types';
import { 
  CheckCircle, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  AlertCircle, 
  PlayCircle,
  Trophy,
  History,
  Target,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const Quiz: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const initQuiz = () => {
    const shuffled = [...EXAM_LIBRARY].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 10));
    setCurrentIdx(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setScore(0);
    setIsFinished(false);
    setIsStarted(true);
  };

  const currentQuestion = questions[currentIdx];

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  if (!isStarted) {
    return (
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center">
          <div className="mb-6 inline-flex p-4 bg-blue-50 rounded-full text-blue-600">
            <PlayCircle size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Exam Simulator</h2>
          <p className="text-gray-500 mb-8 leading-relaxed max-w-md mx-auto">
            Experience high-stakes simulations with official-style BCC scenarios. 
            Test your judgment and bridge concepts with our new Connecting Questions.
          </p>
          <button 
            onClick={initQuiz}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl hover:bg-blue-700 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
          >
            Start Practice Session
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Target size={18} className="text-blue-500" />
              Focus Areas
            </h4>
            <div className="space-y-3">
              {['Ethics Scenarios', 'Concept Bridging', 'Domain Mastery'].map(tag => (
                <div key={tag} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-600">{tag}</span>
                  <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">ACTIVE</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center animate-in zoom-in-95 duration-300">
        <div className="mb-6 inline-flex p-5 bg-green-50 rounded-full text-green-600">
          <Trophy size={48} />
        </div>
        <h2 className="text-3xl font-bold mb-2">Simulation Result</h2>
        <p className="text-gray-500 mb-8">You achieved a score of <span className="text-blue-600 font-bold">{score}</span> out of <span className="text-blue-600 font-bold">{questions.length}</span></p>
        
        <div className="p-6 bg-gray-50 rounded-2xl mb-8 text-left">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 font-bold uppercase tracking-widest text-xs">Performance Summary</span>
            <span className={`text-2xl font-bold ${percentage >= 80 ? 'text-green-600' : 'text-orange-500'}`}>{percentage}%</span>
          </div>
          <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-1000 ${percentage >= 80 ? 'bg-green-500' : 'bg-orange-500'}`} style={{width: `${percentage}%`}}></div>
          </div>
        </div>

        <button 
          onClick={initQuiz}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw size={20} /> New Random Set
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      <div className="flex justify-between items-end bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-blue-600 px-3 py-1 bg-blue-50 rounded-full">
              Question {currentIdx + 1} of {questions.length}
            </span>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              ID: {currentQuestion.id}
            </span>
          </div>
          <h4 className="text-lg font-bold text-gray-800">{currentQuestion.category}</h4>
        </div>
      </div>

      <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-medium text-gray-800 leading-relaxed mb-10">
          {currentQuestion.text}
        </h3>

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => {
            let stateClass = "border-gray-100 hover:border-blue-400 hover:bg-blue-50 bg-white";
            let icon = null;

            if (showExplanation) {
              if (idx === currentQuestion.correctAnswer) {
                stateClass = "border-green-500 bg-green-50 text-green-700 font-bold";
                icon = <CheckCircle size={20} className="text-green-500 shrink-0" />;
              } else if (idx === selectedOption) {
                stateClass = "border-red-500 bg-red-50 text-red-700 font-bold";
                icon = <XCircle size={20} className="text-red-500 shrink-0" />;
              } else {
                stateClass = "border-gray-50 bg-gray-50 opacity-40";
              }
            }

            return (
              <button
                key={idx}
                disabled={showExplanation}
                onClick={() => handleSelect(idx)}
                className={`w-full p-5 rounded-2xl border-2 text-left flex items-center gap-4 transition-all duration-200 ${stateClass}`}
              >
                <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-sm font-bold border ${showExplanation && idx === currentQuestion.correctAnswer ? 'bg-green-500 text-white' : 'bg-gray-50 text-gray-500'}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="flex-1 text-sm md:text-base">{option}</span>
                {icon}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-10 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            {/* Standard Rationale */}
            <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl">
              <div className="flex items-center gap-2 mb-3 text-blue-700 font-bold uppercase tracking-widest text-xs">
                <AlertCircle size={16} />
                Professional Rationale
              </div>
              <p className="text-blue-800 text-base leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>

            {/* Connecting Question - Bridge Logic */}
            {currentQuestion.connectingQuestion && (
              <div className="p-6 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-100 border border-indigo-500 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <Sparkles size={60} />
                </div>
                <div className="flex items-center gap-2 mb-3 text-indigo-100 font-bold uppercase tracking-widest text-xs">
                  <ArrowRight size={16} />
                  Bridge Your Knowledge
                </div>
                <p className="text-lg font-semibold leading-relaxed relative z-10 italic">
                  "{currentQuestion.connectingQuestion}"
                </p>
                <div className="mt-4 pt-4 border-t border-indigo-400/30 text-xs text-indigo-100 flex items-center gap-2 font-medium">
                  <Target size={14} /> Think about how the BCC Standards apply to this nuance before continuing.
                </div>
              </div>
            )}

            <button 
              onClick={handleNext}
              className="w-full py-5 bg-gray-900 text-white rounded-2xl font-bold shadow-xl hover:bg-black transition-all flex items-center justify-center gap-2"
            >
              Next Question <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
