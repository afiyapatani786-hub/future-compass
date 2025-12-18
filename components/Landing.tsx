
import React from 'react';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="space-y-24 animate-in fade-in duration-1000">
      <section className="text-center space-y-8 pt-12">
        <h1 className="text-5xl md:text-7xl font-serif leading-tight">
          Not sure where life is going?<br />
          <span className="italic text-slate-400">Let’s design it.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          Clarity before action. Direction before speed. Experience an AI-guided session to map your personality to actionable future paths.
        </p>
        <div className="pt-4">
          <button 
            onClick={onStart}
            className="group relative inline-flex items-center px-8 py-4 bg-white text-black font-medium rounded-full overflow-hidden transition-all hover:scale-105"
          >
            <span className="relative z-10">Start Your Compass Session</span>
            <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-20 transition-opacity"></div>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Life Direction Mapping", desc: "Understand your core drivers and move from confusion to conviction." },
          { title: "Path Prediction", desc: "We map your unique skill sets to career and business models with high fit." },
          { title: "Action Roadmaps", desc: "Don't just dream. Get 30, 90, and 180-day step-by-step implementation plans." }
        ].map((item, i) => (
          <div key={i} className="glass p-8 rounded-3xl space-y-4 hover:border-white/10 transition-colors">
            <h3 className="text-xl font-medium">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-serif">How it works</h2>
        </div>
        <div className="relative max-w-3xl mx-auto space-y-12">
          {[
            { step: 1, title: "Guided Mentor Interview", desc: "A deep, logical 5-stage conversation about your past, skills, and constraints." },
            { step: 2, title: "Deep AI Analysis", desc: "Your data is synthesized to discover your primary personality and execution style." },
            { step: 3, title: "Future Directions", desc: "We present 2–3 viable life paths designed specifically for your temperament." },
            { step: 4, title: "Personalized Roadmap", desc: "Concrete habits and resources to begin your journey immediately." }
          ].map((item, i) => (
            <div key={i} className="flex items-start space-x-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-sm font-bold bg-white/5">
                {item.step}
              </div>
              <div>
                <h4 className="text-lg font-medium">{item.title}</h4>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
          {/* Connector Line */}
          <div className="absolute left-5 top-10 bottom-0 w-px bg-gradient-to-b from-white/10 to-transparent -z-10"></div>
        </div>
      </section>

      <section className="glass rounded-[3rem] p-12 text-center space-y-8">
        <h2 className="text-2xl font-serif">A Philosophy of Clarity</h2>
        <p className="max-w-xl mx-auto text-slate-400 italic font-light">
          "Future Compass does not tell you what to do. It helps you see clearly, decide consciously, and move confidently."
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs tracking-widest uppercase opacity-40">
          <span>Thinker</span>
          <span>&bull;</span>
          <span>Creator</span>
          <span>&bull;</span>
          <span>Builder</span>
          <span>&bull;</span>
          <span>Healer</span>
          <span>&bull;</span>
          <span>Visionary</span>
        </div>
      </section>
    </div>
  );
};

export default Landing;
