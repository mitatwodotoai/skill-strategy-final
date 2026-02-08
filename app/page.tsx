import React, { useState } from 'react';
import { Target, Shield, Zap, AlertCircle, ChevronRight } from 'lucide-react';

export default function SkillApp() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState([]);

  // These are the skill candidates for the engine
  const candidates = [
    { id: 1, name: 'AI Product Strategy', category: 'Core' },
    { id: 2, name: 'Data Storytelling', category: 'Adjacent' },
    { id: 3, name: 'Ecosystem Orchestration', category: 'Hedge' },
    { id: 4, name: 'Regulatory Arbitrage', category: 'Hedge' },
    { id: 5, name: 'Algorithmic Management', category: 'Core' },
    { id: 6, name: 'Fractional Leadership', category: 'Adjacent' },
  ];

  const handleToggleSkill = (skill) => {
    if (selections.find(s => s.id === skill.id)) {
      setSelections(selections.filter(s => s.id !== skill.id));
    } else if (selections.length < 3) {
      setSelections([...selections, skill]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-200">
        
        {/* Header Section */}
        <div className="bg-slate-900 p-8 text-white text-center">
          <h1 className="text-2xl font-black tracking-tighter uppercase">Skill Strategy Engine</h1>
          <p className="text-slate-400 text-sm mt-2 tracking-widest font-bold">10-MINUTE EXECUTIVE AUDIT</p>
        </div>

        <div className="p-8 md:p-12">
          {/* STEP 1: Selection Screen */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Forced Prioritization</h2>
                <p className="text-slate-500 text-lg italic">Select exactly 3 skills to build your defensible plan.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {candidates.map(skill => (
                  <button 
                    key={skill.id}
                    onClick={() => handleToggleSkill(skill)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all duration-200 ${
                      selections.find(s => s.id === skill.id) 
                      ? 'border-indigo-600 bg-indigo-50 shadow-md ring-1 ring-indigo-600' 
                      : 'border-slate-100 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-extrabold text-lg">{skill.name}</span>
                      {selections.find(s => s.id === skill.id) && <Target className="text-indigo-600" size={24}/>}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{skill.category} Candidate</span>
                  </button>
                ))}
              </div>

              <button 
                disabled={selections.length !== 3}
                onClick={() => setStep(2)}
                className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xl shadow-lg hover:bg-indigo-700 disabled:opacity-20 disabled:grayscale transition-all flex items-center justify-center gap-2"
              >
                GENERATE ONE-PAGER <ChevronRight size={24} />
              </button>
            </div>
          )}

          {/* STEP 2: The Executive Output */}
          {step === 2 && (
            <div className="space-y-10 animate-in zoom-in-95 duration-700">
              <div className="text-center border-b-4 border-slate-900 pb-6">
                <h2 className="text-4xl font-black tracking-tight uppercase">Strategic Skill Portfolio</h2>
                <p className="text-slate-500 font-mono mt-2 uppercase tracking-tighter">Confidential Executive Output</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {selections.map((skill, idx) => (
                  <div key={idx} className="relative p-8 bg-slate-50 rounded-3xl border-2 border-slate-100 shadow-sm">
                    <div className="absolute -top-4 left-6 px-3 py-1 bg-slate-900 text-white text-[10px] font-black rounded-full uppercase">
                      {idx === 0 ? 'Core / Must-Win' : idx === 1 ? 'Adjacent' : 'The Hedge'}
                    </div>
                    {idx === 0 && <Target className="mb-4 text-indigo-600" size={32} />}
                    {idx === 1 && <Zap className="mb-4 text-amber-500" size={32} />}
                    {idx === 2 && <Shield className="mb-4 text-emerald-600" size={32} />}
                    <p className="text-2xl font-black leading-tight text-slate-800">{skill.name}</p>
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-widest">Defensible Rationale</p>
                      <p className="text-xs text-slate-600 leading-relaxed italic">
                        Priority based on high career risk mitigation and strategic leverage.
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between text-white gap-6">
                <div className="text-center md:text-left">
                  <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Plan Confidence Score</p>
                  <p className="text-5xl font-black text-emerald-400 tracking-tighter">94%</p>
                </div>
                <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/20">
                  <AlertCircle className="text-amber-400 shrink-0" size={24} />
                  <p className="text-xs text-slate-300 leading-tight">
                    This plan assumes a 12-month window. <br/>Review quarterly for strategic drift.
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setStep(1)} 
                className="w-full text-slate-400 font-bold uppercase tracking-widest text-xs hover:text-indigo-600 transition-colors"
              >
                ← Back to Selections
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
