
import React from 'react';

const Methodology: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="space-y-24 animate-in fade-in duration-700">
      <section className="text-center space-y-6">
        <h1 className="text-5xl font-serif">The Compass Framework</h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          Our 5-stage architectural analysis engine.
        </p>
      </section>

      <div className="space-y-8">
        {[
          { 
            stage: "1. Past & Present Context", 
            title: "Semantic Analysis", 
            desc: "We analyze the language you use to describe your past successes and failures to identify underlying behavioral patterns." 
          },
          { 
            stage: "2. Skills & Potential", 
            title: "Capability Correlation", 
            desc: "Your self-reported skills are mapped against current market demands and emerging career trends." 
          },
          { 
            stage: "3. Reality Constraints", 
            title: "Boundary Mapping", 
            desc: "We don't ignore finances, location, or time. We use them as necessary constraints to refine viable paths." 
          },
          { 
            stage: "4. Trajectory Synthesis", 
            title: "Future Simulation", 
            desc: "Our engine simulates multiple life paths and presents only the top 3 with the highest probability of fulfillment." 
          },
          { 
            stage: "5. Tactical Roadmap", 
            title: "Execution Design", 
            desc: "The chosen path is broken down into a 180-day granular checklist." 
          }
        ].map((item, i) => (
          <div key={i} className="glass group hover:bg-white/5 p-8 rounded-3xl border-white/5 transition-all">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-blue-400">{item.stage}</span>
              <h3 className="text-2xl font-serif md:col-span-1">{item.title}</h3>
              <p className="text-slate-500 text-sm md:col-span-2 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
         <button 
          onClick={onStart}
          className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-all"
        >
          See It In Action
        </button>
      </div>
    </div>
  );
};

export default Methodology;
