
import React from 'react';

const Pricing: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="space-y-20 animate-in fade-in duration-700">
      <section className="text-center space-y-6">
        <h1 className="text-5xl font-serif">Invest in Your <span className="italic text-slate-400">Next Self</span></h1>
        <p className="text-lg text-slate-400 max-w-xl mx-auto font-light">
          Simple, session-based access. No subscriptions required for clarity.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Tier 1 */}
        <div className="glass p-10 rounded-[2.5rem] border-white/10 space-y-8 flex flex-col">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-slate-500">Standard</span>
            <h3 className="text-3xl font-serif">The Pathfinder</h3>
            <div className="text-4xl font-light">$0 <span className="text-sm text-slate-500">/ Session</span></div>
          </div>
          <ul className="space-y-4 flex-grow">
            {[
              "5-Stage Mentor Interview",
              "Primary Personality Profile",
              "2 Future Direction Paths",
              "30-Day Basic Roadmap"
            ].map((feature, i) => (
              <li key={i} className="flex items-center space-x-3 text-sm text-slate-400">
                <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <button onClick={onStart} className="w-full py-4 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
            Get Started Free
          </button>
        </div>

        {/* Tier 2 */}
        <div className="bg-white p-10 rounded-[2.5rem] space-y-8 flex flex-col text-black relative shadow-2xl">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest">Most Insightful</div>
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest opacity-50">Premium</span>
            <h3 className="text-3xl font-serif">The Architect</h3>
            <div className="text-4xl font-bold">$29 <span className="text-sm opacity-50 font-normal">/ Session</span></div>
          </div>
          <ul className="space-y-4 flex-grow">
            {[
              "Everything in Pathfinder",
              "Secondary Trait Deep-Dive",
              "3 Enhanced Future Paths",
              "180-Day Granular Roadmap",
              "Market Fit Probability Scoring",
              "Resource Library Access"
            ].map((feature, i) => (
              <li key={i} className="flex items-center space-x-3 text-sm font-medium">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <button onClick={onStart} className="w-full py-4 bg-black text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.02] transition-all">
            Choose Architect Path
          </button>
        </div>
      </div>

      <section className="text-center pt-10">
        <p className="text-xs text-slate-600 uppercase tracking-widest">Secure session payments &bull; No hidden fees &bull; Instant Results</p>
      </section>
    </div>
  );
};

export default Pricing;
