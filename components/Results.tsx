
import React, { useState } from 'react';
import { PersonalityProfile, Direction } from '../types';
import { PERSONALITY_TRAITS } from '../constants';

interface ResultsProps {
  profile: PersonalityProfile;
  directions: Direction[];
}

const Results: React.FC<ResultsProps> = ({ profile, directions }) => {
  const [selectedDirection, setSelectedDirection] = useState<Direction | null>(directions[0]);

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Profile Header */}
      <section className="text-center space-y-6">
        <div className="inline-block px-4 py-1 glass rounded-full text-[10px] tracking-[0.3em] font-bold uppercase text-blue-400 mb-2">
          Synthesis Complete
        </div>
        <h1 className="text-5xl font-serif">
          The <span className="italic">{profile.primary}</span> Profile
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto font-light leading-relaxed">
          {PERSONALITY_TRAITS[profile.primary].description} You are naturally oriented toward <span className="text-slate-200">{profile.executionStyle} execution</span> with a secondary affinity for the <span className="text-slate-200">{profile.secondary}</span> path.
        </p>
      </section>

      {/* Trait Map */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Risk Tolerance", value: profile.riskTolerance },
          { label: "Discipline", value: profile.disciplineLevel },
          { label: "Learning Style", value: profile.learningStyle },
          { label: "Execution", value: profile.executionStyle }
        ].map((item, i) => (
          <div key={i} className="glass p-6 rounded-2xl border-white/5 flex flex-col items-center text-center space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-slate-500">{item.label}</span>
            <span className="text-sm font-medium">{item.value}</span>
          </div>
        ))}
      </section>

      {/* Future Directions */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="text-2xl font-serif">Proposed Directions</h2>
          <span className="text-xs text-slate-500 italic">2 Paths Discovered</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {directions.map((d) => (
            <button 
              key={d.id}
              onClick={() => setSelectedDirection(d)}
              className={`text-left p-8 rounded-3xl transition-all border ${
                selectedDirection?.id === d.id 
                ? 'bg-white text-black border-white' 
                : 'glass text-slate-300 border-white/5 hover:border-white/10'
              }`}
            >
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-serif">{d.title}</h3>
                  <div className={`text-[10px] font-bold px-2 py-1 rounded border ${
                    selectedDirection?.id === d.id ? 'border-black/20' : 'border-white/10 text-blue-400'
                  }`}>
                    {d.horizon} Horizon
                  </div>
                </div>
                <p className={`text-sm leading-relaxed ${selectedDirection?.id === d.id ? 'text-black/70' : 'text-slate-500'}`}>
                  {d.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {d.skills.slice(0, 3).map((s, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-widest border border-current/20 px-2 py-1 rounded-full opacity-60">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="pt-4 flex justify-between items-center text-xs font-bold border-t border-current/10">
                  <span>POTENTIAL: {d.earningPotential}</span>
                  <span className="opacity-60">{d.successProbability}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Selected Roadmap */}
      {selectedDirection && (
        <section className="glass rounded-[3rem] p-8 md:p-12 space-y-12 animate-in fade-in zoom-in-95 duration-500">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-serif">{selectedDirection.title} Roadmap</h2>
            <p className="text-slate-500 font-light">From first step to conscious mastery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { period: "30 Days", data: selectedDirection.roadmap.thirtyDay },
              { period: "90 Days", data: selectedDirection.roadmap.ninetyDay },
              { period: "6 Months", data: selectedDirection.roadmap.sixMonth }
            ].map((phase, i) => (
              <div key={i} className="space-y-4">
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-blue-400">
                  <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                  <span>{phase.period}</span>
                </div>
                <h4 className="text-lg font-medium">{phase.data.title}</h4>
                <ul className="space-y-3">
                  {phase.data.tasks.map((t, j) => (
                    <li key={j} className="flex items-start space-x-3 text-sm text-slate-400 leading-snug">
                      <span className="text-slate-600 font-mono mt-0.5">{j+1}.</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/5 pt-12">
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500">Daily Rituals</h4>
              <div className="flex flex-wrap gap-3">
                {selectedDirection.roadmap.habits.map((h, i) => (
                  <div key={i} className="glass border-white/5 px-4 py-2 rounded-xl text-sm italic">
                    {h}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500">Resource Ecosystem</h4>
              <div className="flex flex-wrap gap-3">
                {selectedDirection.roadmap.resources.map((r, i) => (
                  <div key={i} className="glass border-white/5 px-4 py-2 rounded-xl text-sm flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-slate-600 rounded-full"></div>
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="pt-8 text-center">
            <button 
              onClick={() => window.print()} 
              className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
            >
              Export This Direction [PDF]
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default Results;
