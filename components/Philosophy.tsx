
import React from 'react';

const Philosophy: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="space-y-20 animate-in fade-in duration-700">
      <section className="text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-serif">Logic Over <span className="italic text-slate-400">Hype</span></h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          The world doesn't need more motivation. It needs more clarity.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif">A Mentor, Not a Coach.</h2>
          <p className="text-slate-400 leading-relaxed font-light">
            Coaching often relies on short-term inspiration. Mentorship relies on long-term structure. Future Compass was built on the belief that when you see your path logically, you don't need "motivation" to walk it—you simply move because it makes sense.
          </p>
          <ul className="space-y-4">
            {[
              "Evidence-based personality mapping",
              "Constraint-aware decision engines",
              "Radical honesty about market realities",
              "Zero-fluff actionable roadmaps"
            ].map((text, i) => (
              <li key={i} className="flex items-center space-x-3">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <span className="text-sm text-slate-300">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass p-12 rounded-[3rem] border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px]"></div>
          <p className="text-lg italic font-serif text-slate-300 relative z-10">
            "We aren't here to tell you that you can do anything. We are here to help you figure out exactly what you SHOULD do based on your unique blueprint."
          </p>
          <div className="mt-8 pt-8 border-t border-white/5">
            <span className="text-xs uppercase tracking-widest text-slate-500">Founder's Note</span>
          </div>
        </div>
      </div>

      <section className="text-center space-y-8 py-20">
        <h2 className="text-3xl font-serif">Ready to move with conviction?</h2>
        <button 
          onClick={onStart}
          className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-all"
        >
          Begin Your Journey
        </button>
      </section>
    </div>
  );
};

export default Philosophy;
